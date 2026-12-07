# ⚡ Optimización de búsqueda en `documentosV2` — Del `.collect()` al filtro por índice

> **ID:** TASK-OPT-001
> **Fecha:** 2026-07-01
> **Versión:** 1.0
> **Prioridad:** Media (no urgente, prevenir futuros cuellos de botella)
> **Impacto actual:** Cero (50 documentos, filtrado instantáneo)
> **Impacto futuro:** Crítico (> 500 documentos, latencia perceptible)

---

## 1. Problema

Actualmente la query `buscar` en `src/convex/entidades/documentosV2/queries.ts` hace:

```typescript
handler: async (ctx, { categoria, subcategoria, etiquetas }) => {
	let docs = await ctx.db.query('documentosV2').collect(); // ← TRAE TODO

	if (categoria) {
		docs = docs.filter((d) => d.categoria === categoria); // ← FILTRA EN JS
	}
	if (subcategoria) {
		docs = docs.filter((d) => d.subcategoria === subcategoria); // ← FILTRA EN JS
	}
	if (etiquetas && etiquetas.length > 0) {
		docs = docs.filter(
			(d) => etiquetas.some((etq) => (d.etiquetas as readonly string[]).includes(etq)) // ← FILTRA EN JS
		);
	}

	return docs;
};
```

**Problema:** `.collect()` trae **todos los documentos** de la tabla `documentosV2` desde Convex a la memoria de la función serverless, y luego filtra en JavaScript.

### ¿Por qué funciona hoy?

| Factor                     | Valor actual |
| -------------------------- | ------------ |
| Documentos totales         | ~50          |
| Latencia del `.collect()`  | < 10ms       |
| Latencia del filtrado JS   | < 1ms        |
| **Experiencia de usuario** | Instantánea  |

### ¿Cuándo dejará de funcionar?

| Documentos | Latencia estimada `.collect()` | Latencia estimada filtrado JS | Experiencia       |
| ---------- | ------------------------------ | ----------------------------- | ----------------- |
| 50         | ~10ms                          | ~1ms                          | ✅ Instantáneo    |
| 200        | ~40ms                          | ~4ms                          | ✅ Rápido         |
| 500        | ~100ms                         | ~10ms                         | ✅ Aceptable      |
| 2,000      | ~400ms                         | ~40ms                         | ⚠️ Notable        |
| 10,000     | ~2s                            | ~200ms                        | ❌ Lento          |
| 50,000     | ~10s                           | ~1s                           | ❌❌ Insostenible |

**El umbral de dolor** empieza entre 500 y 2,000 documentos. Hoy estamos en ~50, así que hay margen. Pero la especificación de `/preguntas/[slug]` planea añadir más documentos, y el agente puede generar más contenido con el tiempo.

---

## 2. Causa raíz

Convex provee índices por campo que permiten filtrar **del lado de la base de datos**, sin traer documentos innecesarios a la función serverless.

**Índices existentes** (definidos en `schema.ts`):

```typescript
.index("byCategoria", ["categoria"])
.index("bySubcategoria", ["subcategoria"])
```

**No existe índice sobre `etiquetas`.** Convex no soporta índices compuestos con arrays de forma nativa, por lo que `etiquetas` siempre requerirá filtrado en JS (o una arquitectura diferente).

---

## 3. Archivos involucrados

| Archivo                                                     | Rol                                 | Cambio necesario                                           |
| ----------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------- |
| `src/convex/schema.ts`                                      | Define la tabla e índices           | ✅ Ya tiene `byCategoria` y `bySubcategoria`. Sin cambios. |
| `src/convex/entidades/documentosV2/queries.ts`              | Query `buscar` que usa `.collect()` | ❌ **Archivo principal a modificar**                       |
| `src/convex/agentV2/tools/documentosV2/buscarDocumentos.ts` | Tool que invoca la query            | ✅ Sin cambios (solo consume la query)                     |

---

## 4. Solución propuesta

Reemplazar `.collect()` + filtros JS por `.withIndex()` cuando sea posible, y dejar el filtrado JS solo para `etiquetas` (que no tiene índice).

### 4a. Caso: solo `categoria`

```typescript
if (categoria && !subcategoria && !etiquetas) {
	return await ctx.db
		.query('documentosV2')
		.withIndex('byCategoria', (q) => q.eq('categoria', categoria))
		.collect();
}
```

### 4b. Caso: solo `subcategoria`

```typescript
if (subcategoria && !categoria && !etiquetas) {
	return await ctx.db
		.query('documentosV2')
		.withIndex('bySubcategoria', (q) => q.eq('subcategoria', subcategoria))
		.collect();
}
```

### 4c. Caso: `categoria` + `subcategoria`

Convex **no soporta índices compuestos** de dos campos independientes de forma nativa (solo índices compuestos con campos exactos). Sin embargo, podemos encadenar dos `.withIndex()`?

**No.** Convex no permite encadenar `withIndex`. Hay que elegir el índice más selectivo y filtrar el resto en JS.

```typescript
// Elegir el índice más selectivo (el que reduce más documentos)
// Si ambos existen, cualquiera sirve. Elegimos byCategoria.
let docs = await ctx.db
	.query('documentosV2')
	.withIndex('byCategoria', (q) => q.eq('categoria', categoria))
	.collect();

// Filtrar subcategoria en JS
docs = docs.filter((d) => d.subcategoria === subcategoria);
return docs;
```

### 4d. Caso general (con `etiquetas`)

```typescript
// Usar índice si hay categoria o subcategoria para reducir el set
let docs;
if (categoria) {
	docs = await ctx.db
		.query('documentosV2')
		.withIndex('byCategoria', (q) => q.eq('categoria', categoria))
		.collect();
} else if (subcategoria) {
	docs = await ctx.db
		.query('documentosV2')
		.withIndex('bySubcategoria', (q) => q.eq('subcategoria', subcategoria))
		.collect();
} else {
	docs = await ctx.db.query('documentosV2').collect();
}

// Filtrar resto en JS
if (subcategoria && categoria) {
	docs = docs.filter((d) => d.subcategoria === subcategoria);
}
if (etiquetas?.length) {
	docs = docs.filter((d) => etiquetas.some((etq) => d.etiquetas.includes(etq)));
}

return docs;
```

---

## 5. Estrategia de implementación

### Fase 1 — Refactor seguro

Reescribir `buscar` con la lógica de `withIndex` + fallback a `.collect()`. Mantener la misma interfaz. Sin cambios en la tool ni en el agente.

**Tiempo estimado:** 30 minutos

**Riesgo:** Bajo. La función devuelve exactamente los mismos datos, solo que más rápido.

### Fase 2 — Benchmark

| Escenario                           | Antes (`.collect()` + JS) | Después (`.withIndex()` + JS mínimo) |
| ----------------------------------- | ------------------------- | ------------------------------------ |
| 50 docs, sin filtros                | ~10ms                     | ~10ms (igual, no hay índice)         |
| 50 docs, con categoría              | ~10ms + filter            | ~3ms (solo 5-10 docs del índice)     |
| 500 docs, con categoría             | ~100ms + filter           | ~5ms (solo 5-10 docs del índice)     |
| 500 docs, con categoría + etiquetas | ~100ms + doble filter     | ~5ms + filter pequeño                |
| 5,000 docs, sin filtros             | ~1s                       | ~1s (igual, no hay índice)           |
| 5,000 docs, con categoría           | ~1s + filter              | ~10ms                                |

**Herramienta:** Usar `console.time()` en la query para medir latencia real antes y después.

### Fase 3 — Futuro: índice compuesto (si Convex lo permite)

Si Convex en el futuro soporta índices compuestos con arrays, se podría indexar `(categoria, subcategoria, etiquetas)` y eliminar todo el filtrado JS. Por ahora no es posible.

---

## 6. Código final propuesto (para `queries.ts`)

```typescript
/**
 * Busca documentos por categoría, subcategoría y/o etiquetas.
 * Optimizado: usa índices de Convex cuando es posible,
 * filtra en JS solo lo que no tiene índice (etiquetas).
 */
export const buscar = query({
	args: {
		categoria: v.optional(categoriaValidator),
		subcategoria: v.optional(subcategoriaValidator),
		etiquetas: v.optional(v.array(v.string()))
	},
	handler: async (ctx, { categoria, subcategoria, etiquetas }) => {
		// Paso 1: Usar índice de Convex para reducir el set inicial
		let docs;
		if (categoria) {
			docs = await ctx.db
				.query('documentosV2')
				.withIndex('byCategoria', (q) => q.eq('categoria', categoria))
				.collect();
		} else if (subcategoria) {
			docs = await ctx.db
				.query('documentosV2')
				.withIndex('bySubcategoria', (q) => q.eq('subcategoria', subcategoria))
				.collect();
		} else {
			docs = await ctx.db.query('documentosV2').collect();
		}

		// Paso 2: Filtrar en JS lo que no tiene índice
		if (categoria && subcategoria) {
			docs = docs.filter((d) => d.subcategoria === subcategoria);
		} else if (subcategoria && !categoria) {
			// Ya filtramos por subcategoria en el índice
		}

		if (etiquetas && etiquetas.length > 0) {
			docs = docs.filter((d) =>
				etiquetas.some((etq) => (d.etiquetas as readonly string[]).includes(etq))
			);
		}

		return docs;
	}
});
```

**Optimización adicional:** Si `categoria` y `subcategoria` están presentes, elegir el índice más selectivo. En este caso `categoria` porque hay menos categorías (6) que subcategorías (10), lo que significa que el índice `bySubcategoria` devolvería menos documentos en promedio. Se puede medir y ajustar.

---

## 7. Criterios de aceptación

- [ ] La query `buscar` usa `.withIndex()` cuando se filtra por `categoria` o `subcategoria`
- [ ] Sin filtros, sigue haciendo `.collect()` (no hay índice que usar)
- [ ] Con filtro de `etiquetas` solo, sigue haciendo `.collect()` + JS (no hay índice)
- [ ] La tool `buscarDocumentos` funciona exactamente igual sin cambios
- [ ] El agente v2 responde igual que antes (misma interfaz, datos idénticos)
- [ ] `bun run check` pasa sin errores
- [ ] `bun run build` pasa sin errores
- [ ] Benchmark documentado con tiempos antes/después

---

## 8. Anti-patrones (lo que NO se hace)

| ❌ No                                                     | ✅ Sí                                     |
| --------------------------------------------------------- | ----------------------------------------- |
| Crear un índice compuesto artificial solo para esta query | Usar los índices existentes + JS fallback |
| Optimizar antes de tener métricas                         | Benchmark primero, optimizar después      |
| Cambiar la interfaz de la tool o la query                 | Solo cambiar la implementación interna    |
| Agregar dependencias externas (librerías de indexing)     | Aprovechar lo que Convex ya provee        |

---

## 9. Preguntas abiertas

1. **¿Vale la pena optimizar ahora?** — Con ~50 documentos, no. Pero la spec de `/preguntas/[slug]` va a multiplicar los documentos. Conviene hacerlo antes de esa implementación.
2. **¿Medir con `console.time` o con métricas de Convex?** — `console.time` es suficiente para el benchmark inicial. Convex dashboard puede mostrar latencia de queries en producción después.
3. **¿Y si en el futuro se agregan más filtros?** — La misma lógica aplica: cada nuevo filtro con índice = menos JS. Sin índice = más JS. Hay que decidir por cada campo si vale la pena el índice.

# 📝 LECCIONES APRENDIDAS

> **Índice de lecciones aprendidas.**
> Cada archivo aquí documenta una decisión clave, un error evitado o un aprendizaje importante.
> La estructura permite ir directo a la lección específica sin leer un documento gigante.

## ¿Por qué existe esta carpeta?

Para no repetir errores del pasado. Cada vez que se toma una decisión significativa o se aprende algo que vale la pena recordar, se crea un archivo aquí con fecha y contexto.

## Formato de los archivos

Cada lección sigue esta estructura:

```
YYYY-MM-DD-TITULO-BREVE.md
```

### Contenido de cada lección

- **Fecha** — Cuándo ocurrió
- **Contexto** — Qué estábamos haciendo
- **Problema / Decisión** — Qué pasó o qué decidimos
- **Solución / Resolución** — Cómo lo resolvimos
- **Lección** — Qué aprendimos para no repetirlo
- **Archivos afectados** — Rutas del proyecto relacionadas

## Lecciones registradas

### 2026-12-05

- [`2026-12-05-COMPATIBILIDAD-CON-AGENTES.md`](./2026-12-05-COMPATIBILIDAD-CON-AGENTES.md) — Prerenderizado y hooks, error de symlink en Windows, sitemap y verificación.

### 2026-06-04

- [`2026-06-04-CONVEX-COMO-BASE-DE-DATOS.md`](./2026-06-04-CONVEX-COMO-BASE-DE-DATOS.md) — Schema escalable (documentos, chunks, embeddings), vector search solo en actions, seed de embeddings, migraciones widen-migrate-narrow.
- [`2026-06-04-CONVEX-COMO-AGENTE.md`](./2026-06-04-CONVEX-COMO-AGENTE.md) — Component Agent, tools con createTool + zod, listUIMessages, Vercel AI Gateway con openai.chat(), env vars correctas, rate limiting, seguridad.
- [`2026-06-04-SVELTE-5-BEST-PRACTICES.md`](./2026-06-04-SVELTE-5-BEST-PRACTICES.md) — Svelte 5 runes, snippets, SvelteKit patterns, migracion Svelte 4 → 5.

### 2026-06-06

- [`2026-06-06-CONVEX-DEPLOY-PRODUCCION.md`](./2026-06-06-CONVEX-DEPLOY-PRODUCCION.md) — Deploy a produccion con Vercel: `PUBLIC_CONVEX_URL` la inyecta `convex deploy`, `CONVEX_DEPLOY_KEY` en Vercel, `AI_GATEWAY_API_KEY` en Convex Dashboard (produccion).

### 2026-06-08

- [`2026-06-08-PI-CONVEX-INTERACCION.md`](./2026-06-08-PI-CONVEX-INTERACCION.md) — Pi puede ejecutar `npx convex run` desde bash sin MCP, sintaxis correcta, alternativas para volumen.
- [`2026-06-08-SVELTEKIT-CONVEX-PATRONES.md`](./2026-06-08-SVELTEKIT-CONVEX-PATRONES.md) — Patrones correctos SvelteKit 5 + Convex: `useQuery` reactivo vs SSR con `+page.server.ts`, prohibido `$effect` + `.then()`.

### 2026-06-17

- [`2026-06-17-CONVEX-SYNC-DEV-TO-PROD.md`](./2026-06-17-CONVEX-SYNC-DEV-TO-PROD.md) — Sincronizar datos de dev a prod con `npx convex export` / `npx convex import`.
- [`2026-06-17-GAAS-METODOLOGIA.md`](./2026-06-17-GAAS-METODOLOGIA.md) — Redefinicion de WaaS a GaaS (Generative Agent-as-a-Service). Histórico: el posicionamiento vigente está en `POSICIONAMIENTO.md`.
- [`2026-06-17-RESOLVE-RUTAS-DINAMICAS.md`](./2026-06-17-RESOLVE-RUTAS-DINAMICAS.md) — `resolve()` con rutas dinamicas en SvelteKit 5, compatibilidad con `svelte-check` y `svelte-mcp`.
- [`2026-06-17-SITEMAP-LASTMOD-FRESH.md`](./2026-06-17-SITEMAP-LASTMOD-FRESH.md) — `lastmod` fresco en sitemap para que Google indexe paginas que comparten template.
- [`2026-06-17-VERCEL-REDIRECTS-301.md`](./2026-06-17-VERCEL-REDIRECTS-301.md) — Redirecciones 301 en `vercel.json` para limpiar 404 heredados de versiones anteriores.

### 2026-06-19

- [`2026-06-19-SVELTE5-DERIVED-VS-EFFECT.md`](./2026-06-19-SVELTE5-DERIVED-VS-EFFECT.md) — `$derived` vs `$state` + `$effect` en Svelte 5, cuando usar cada uno.

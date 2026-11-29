# 🧠 Vanchi UI — Sistema de Componentes de Doble Capa

> **¿Qué es esto?** Una biblioteca de componentes Svelte 5 diseñada bajo la **Arquitectura de Doble Capa (Dual-Layer)**:
>
> - **Capa 1 (Componentes):** Contenedores estrictos que encapsulan las reglas visuales de Paper Ledger. SE IMPORTAN.
> - **Capa 2 (Snippets):** El agente inyecta contenido personalizado usando `{#snippet}` de Svelte 5.
>
> **Filosofía:** No confiar en que el agente recuerde reglas visuales. Forzarlas desde el componente.

---

## 📋 ¿Por qué esta arquitectura?

| Enfoque                                      | Problema                                                          |
| -------------------------------------------- | ----------------------------------------------------------------- |
| ❌ Copiar y adaptar el código en cada página | 12 fuentes de verdad. Cambiar un padding = modificar 12 archivos. |
| ❌ Componentes tradicionales con 50 props    | Rígidos, limitan la variabilidad visual                           |
| ✅ **Doble Capa (importar + snippets)**      | Reglas forzadas + contenido flexible                              |

---

## 🎯 Reglas globales (forzadas por los componentes)

Estas reglas están **encapsuladas en los componentes**. El agente NO puede romperlas aunque quiera:

- ✅ Paper Ledger light. Superficies sólidas (`bg-base-100`, `bg-base-200`).
- ✅ 3 voces tipográficas: Newsreader (H1/H2), Inter (body), JetBrains Mono (UI/code).
- ✅ Separación: solo bordes 1px `border-base-300`. Sin sombras.
- ✅ border-radius: máximo 4px (`rounded`). Sin `rounded-full` (excepto agent dot).
- ✅ Sin gold, sin gradientes, sin glass, sin blur, sin backdrop-filter.
- ✅ Matcha solo como dot de 6px vía `SystemStatus` + bullets activos en ledger.
- ✅ Motion mínimo: `duration-200`, `hover:-translate-y-0.5`.
- ✅ Composición asimétrica. Nunca 3 elementos iguales en fila.
- ✅ Solo tokens Paper Ledger (`base-content`, `secondary`, `accent`, etc.). Sin colores fijos.
- ✅ DaisyUI es legacy: no crear componentes nuevos con clases DaisyUI.

---

## 📦 Inventario de componentes

| Componente       | Propósito                            | Niveles / Variants                                 | Snippets                                                                                                                            |
| ---------------- | ------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Hero/`          | Encabezado de expediente             | `primary`, `secondary`, `profile`, `tertiary`      | Contenido vía props                                                                                                                 |
| `SystemStatus/`  | Dot indicador de estado              | `active`, `idle`, `error`                          | —                                                                                                                                   |
| `CommandAction/` | Botón/link CTA                       | `primary`, `outline-primary`, `ghost`, `secondary` | `href` (renderiza `<a>`), `onclick` (renderiza `<button>`), `icon`, `target`, `rel`. Links externos auto-detectados → nueva pestaña |
| `DataBlock/`     | Contenedor universal de cards        | `default`, `compact`, `elevated`                   | `children`, `hover`, `padding`                                                                                                      |
| `SectionLayout/` | Esqueleto de sección con eyebrow     | `primary` (grid 5/7), `secondary` (1 columna)      | `children`, `children_left`                                                                                                         |
| `Dropdown/`      | Lista colapsable de items (acordeón) | `with_borders` (toggle)                            | —                                                                                                                                   |

---

## 🔍 Cómo usar un componente (para el agente)

```
1. LEO el .agent.md del componente
2. IMPORTO el componente desde $lib/components/ui/<Componente>/<Componente>.svelte
3. USO snippets ({#snippet}) cuando necesito inyectar contenido personalizado
4. NUNCA reescribo las reglas visuales (bordes, fondos, tipografía)
```

```svelte
<!-- ✅ CORRECTO: Importar + snippets -->
<script lang="ts">
  import Hero from '$lib/components/ui/Hero/Hero.svelte';
  import SectionLayout from '$lib/components/ui/SectionLayout/SectionLayout.svelte';
  import DataBlock from '$lib/components/ui/DataBlock/DataBlock.svelte';
  import Dropdown from '$lib/components/ui/Dropdown/Dropdown.svelte';
</script>

<Hero level="primary" title="..." subtitle="..." />

<SectionLayout variant="primary" number="01" label="SECCIÓN" title="..." italic_word="...">
  <DataBlock level="compact" hover={true}>
    <!-- contenido -->
  </DataBlock>
</SectionLayout>

<!-- FAQ con Dropdown -->
<SectionLayout variant="secondary" number="03" label="FAQ">
  <Dropdown
    items={[
      { title: "¿Pregunta frecuente?", content: "Respuesta aquí." }
    ]}
  />
</SectionLayout>

<!-- ❌ INCORRECTO: No copiar el HTML manualmente -->
<section class="flex min-h-[90dvh] ...">  <!-- NO -->
```

---

## 📐 Niveles de profundidad

| Nivel       | Cuándo               | Rutas                                         |
| ----------- | -------------------- | --------------------------------------------- |
| `primary`   | Landing principal    | `/` (Home)                                    |
| `secondary` | Páginas de sección   | `/servicios`, `/sectores`, `/proyectos`, etc. |
| `tertiary`  | Sub-páginas, legales | Políticas, detalles                           |

---

## 📁 Estructura

```
src/lib/components/ui/
├── README.md
├── Hero/
│   ├── Hero.svelte            ← IMPORTABLE. Contenedor estricto.
│   └── Hero.agent.md          ← Reglas para el agente.
├── SystemStatus/
│   ├── SystemStatus.svelte
│   └── SystemStatus.agent.md
├── CommandAction/
│   ├── CommandAction.svelte
│   └── CommandAction.agent.md
├── DataBlock/
│   ├── DataBlock.svelte       ← Contenedor universal de cards (3 niveles)
│   └── DataBlock.agent.md
├── SectionLayout/
│   ├── SectionLayout.svelte   ← Esqueleto de seccion (eyebrow + grid)
│   └── SectionLayout.agent.md
├── Dropdown/
│   ├── Dropdown.svelte        ← Lista colapsable de items (acordeón)
│   └── Dropdown.agent.md      ← Reglas para el agente
└── ...
```

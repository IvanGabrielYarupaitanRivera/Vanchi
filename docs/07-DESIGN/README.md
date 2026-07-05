# 🎨 07-DESIGN — Design System (The Invisible Ledger)

> Referencia rápida del design system de Vanchi.
> **Source of truth:** [`/DESIGN.md`](../../DESIGN.md) en la raíz.

---

## 🎯 Propósito

Vanchi es un portafolio **dark-only archival tech**. Dirección visual: **"The Invisible Ledger"** — interfaz de archivo de alta fidelidad, no dashboard.

**Golden rule:** Show, don't tell. Poco texto. Cada sección lidera con un artefacto visual. Si un bloque supera 3 líneas de texto sin interrupción visual (artefacto, ícono, dato, whitespace) → sobra texto.

---

## 🎨 Tokens de color

| Token | Hex | Uso |
|-------|-----|-----|
| `base-100` | `#14191E` | Fondo principal — charcoal ink sólido |
| `base-200` | `#1A2127` | Contenedores — limestone |
| `base-300` | `#242B33` | Bordes 1px — stone |
| `base-content` | `#EBEDF0` | Texto principal, botones primarios — chalk white |
| `primary` | `#EBEDF0` | Igual a base-content (monocromo intencional) |
| `secondary` | `#8892A0` | Metadatos, timestamps, helper text — muted grey |
| `accent` | `#00C288` | **Solo:** dot de agente (6px) + bullets activos en ledger |
| `neutral` | `#2A313A` | Contenedor elevado (máx 1 por página) |

### Guardrails

- ❌ Prohibido: colores raw de Tailwind (`bg-black`, `text-yellow-500`)
- ❌ Prohibido: dorado, amarillo, colores metálicos cálidos
- ❌ Prohibido: vidrio (`backdrop-blur`, `bg-opacity`, `bg-white/10`)
- ❌ Prohibido: gradientes (texto, bg, bordes, imágenes)
- ✅ Verde fósforo solo en dot de agente + bullets activos de ledger
- ✅ Separación solo con bordes 1px (`base-300`), nunca sombras

---

## 🖋️ Tipografía — Tres voces

| Voz | Fuente | Uso |
|-----|--------|-----|
| **Editorial** | Newsreader (serif) | H1, H2, pull quotes |
| **Reading** | Inter (sans-serif) | Párrafos, cuerpo |
| **System** | JetBrains Mono | H3, nav, botones, labels, inputs, código, timestamps |

### Jerarquía

| Nivel | Fuente | Mobile | Desktop | Tracking |
|-------|--------|--------|---------|----------|
| H1 | Newsreader | `text-5xl` | `lg:text-7xl` | `-0.02em` |
| H2 | Newsreader | `text-3xl` | `lg:text-5xl` | `-0.01em` |
| H3 | JetBrains Mono | `text-xl` uppercase | `text-2xl` uppercase | `0.15em` |
| Body | System sans | `text-sm` | `lg:text-base` | normal |
| Label | JetBrains Mono | `text-xs` uppercase | `text-xs` uppercase | `0.18em` |

### Reglas

- Body `line-height: 1.7`, max-width: `60ch–68ch`
- H3 siempre uppercase + tracking ancho — etiqueta mecánica, no heading
- Itálica permitida en **una palabra** por H1/H2. Nunca en body
- ❌ Prohibido: mono para body. ❌ Prohibido: gradiente en texto

---

## 🖼️ Imaginería — Artefactos visuales

Las imágenes son **evidencia**, no decoración. Cada una responde: *"¿Qué prueba dejó el sistema?"*

### Tipos de artefacto
- **Blueprint:** Diagramas de pipeline/arquitectura (line-art, sin rellenos)
- **Terminal:** Output de CLI, logs, en `mockup-code`
- **Forensic:** Capturas de documentos procesados reales
- **Ledger:** Tablas monocromáticas con dots de estado

### AI Image Prompt Template

Rellenar `[SUBJECT]` con lo que la sección necesita mostrar:

```
Technical line-art illustration of [SUBJECT], blueprint style. Monochrome: charcoal black background (#14191E), chalk white lines (#EBEDF0). Thin precise strokes (1px–2px). No fills, no gradients, no shadows. Phosphor green (#00C288) used only for small highlight markers (<5% of image). Diagrammatic, geometric, annotated with small monospace labels. Engineering patent drawing aesthetic. Clean, minimal, sober.

Negative: no 3D, no isometric, no photography, no color, no gradients, no shading, no shadows, no glow, no people, no characters, no icons, no cartoon, no illustration, no hand-drawn.
```

| Sección | [SUBJECT] = |
|---------|-------------|
| Hero | the core automation pipeline showing agents processing documents end-to-end |
| How it works | the agent execution flow with stages (ingest → process → verify → log) |
| Proyectos | the workflow connecting [client domain] systems with automated agents |
| Arquitectura | the system architecture showing SvelteKit, Convex, and agent runtime layers |
| Results / Ledger | a data ledger table with processed entries, status dots, and timestamps |

### Reglas de artefacto
- Un artefacto dominante por sección. Texto apoya, artefacto lidera.
- Artefacto debe ocupar 40–60% del peso visual de la sección
- **3-line rule:** >3 líneas de texto sin interrupción visual → cortar texto

---

## 🧩 Iconos

- Librería: `@lucide/svelte`
- Tamaño: **20px** fijo. Nunca más grande.
- Color: `text-secondary`. **Nunca `text-accent`.**
- Icon-only buttons requieren `aria-label`.

| Icono | Significado |
|-------|-------------|
| `FileText` | Documento procesado |
| `Terminal` | Log de ejecución de agente |
| `Folder` | Lote / colección |
| `GitBranch` | Workflow / pipeline |
| `Check` | Entrada completada |
| `Clock` | Pendiente / programado |
| `ArrowRight` | Navegación / CTA |

---

## 🪟 Superficies y elevación

| Elemento | Regla |
|----------|-------|
| Página | `bg-base-100`, sin borde |
| Contenedor | `bg-base-200` + `border-base-300` (1px solid) |
| Elevado | `bg-neutral` + `border-base-300` (1px) — máx 1/página |
| Border radius | **4px máximo** en todo |
| Agent dot | 6px circle, `rounded-full`, `bg-accent` — **única excepción** |

**Sin sombras. Sin vidrio. Sin transparencia.** Separación = bordes, siempre.

---

## 🧩 Componentes clave

| Componente | Clase |
|------------|-------|
| Navbar | Sticky, `bg-base-200`, `border-b base-300` 1px |
| Primary CTA | `btn bg-base-content text-base-100` |
| Secondary CTA | `btn bg-transparent border-base-300 text-base-content` |
| Card | `bg-base-200 border-base-300 rounded-[4px]` |
| Agent dot | `span w-[6px] h-[6px] rounded-full bg-accent` |
| Data Ledger | Tabla monocromática, 1px `base-300` dividers, sin zebra |
| Form input | `bg-base-200 border-base-300 rounded-[4px]`, focus → `border-base-content` |
| Footer | `bg-base-200`, mínimo, solo links legales |

---

## 🎬 Motion

- Hover lift: `hover:-translate-y-0.5 transition-all duration-200 ease-out`
- Agent dot: solo opacity pulse
- Sin animaciones de scroll, parallax, fade, fly
- `prefers-reduced-motion`: matar todas las transiciones/animaciones

---

## 📁 Referencias

| Recurso | Ubicación |
|---------|-----------|
| Design System completo | [`/DESIGN.md`](../../DESIGN.md) |
| Tokens CSS | [`/src/routes/layout.css`](../../src/routes/layout.css) |
| UI Component Library | [`/src/lib/components/ui/README.md`](../../src/lib/components/ui/README.md) |

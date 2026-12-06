<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`src/convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->

# Vanchi — Instrucciones para agentes

## Fuentes de verdad

- **Negocio / qué vende Vanchi:** `docs/01-PROJECT/POSICIONAMIENTO.md`
- **Stack / estructura:** `docs/00-GUIDE/CONTEXT.md`
- **Reglas Svelte 5 / Tailwind / Paper Ledger:** `docs/00-GUIDE/STACK-PATTERNS.md`
- **Sistema de diseño:** `DESIGN.md` + `src/routes/layout.css`
- **Flujo de trabajo:** `docs/00-GUIDE/WORKFLOW.md`
- **Skills instaladas:** `.agents/skills/` (usar `find-skills` para descubrir más en https://www.skills.sh/)
- **UI Component Library:** `src/lib/components/ui/README.md` (Dual-Layer Architecture)
- **Convex:** `src/convex/README.md` + `src/convex/_generated/ai/guidelines.md`
- **Docs hub:** `docs/README.md` + `docs/00-GUIDE/NAVIGATION.md`

## Antes de codificar

Leer en este orden:

1. `docs/01-PROJECT/POSICIONAMIENTO.md`
2. `docs/00-GUIDE/CONTEXT.md`
3. `docs/00-GUIDE/STACK-PATTERNS.md`
4. `docs/00-GUIDE/NAVIGATION.md`
5. `src/lib/components/ui/README.md` si se toca UI
6. `src/convex/_generated/ai/guidelines.md` si se toca Convex

## No usar `.github`

Este workflow **no usa `.github`** para instrucciones, skills, agentes ni workflows.
No crear `.github/copilot-instructions.md`, no añadir reglas en `.github/workflows`, no referenciar `.github`.
Usar **`.agents/skills/`** para skills, y `AGENTS.md` + `docs/00-GUIDE/` para instrucciones.

## Skills

- Instalar skills con `npx skills add <owner/repo> --skill <nombre>`.
- Buscar skills con `npx skills find [query]` o en https://www.skills.sh/.
- `find-skills` está instalada en `.agents/skills/find-skills`.
- No inventar skills; verificar fuente e instalaciones antes de recomendar.
- `src/convex/_generated/*` es generado: no editar a mano.

## Estilo

- SvelteKit 2 + Svelte 5 runes.
- TypeScript estricto; `lang="ts"`; interfaces para props.
- Eventos `onclick`, `oninput`, `onsubmit`; no `on:click`.
- No `export let`, no `$:`, no slots Svelte 4, no stores salvo justificación.
- Tailwind v4 + Paper Ledger; tokens semánticos; mobile-first; solo `lg:`.
- DaisyUI está en retirada: no usar en código nuevo. Ver `docs/07-DESIGN/MIGRATION-DAISYUI.md`.
- Sin sombras, sin gradientes, sin glass, sin colores raw. Radius: 8px controles, 16px cards/panels, full para pills y agent dot.
- Vercel AI Gateway para LLM; Convex Cloud para backend; Bun; Vercel.

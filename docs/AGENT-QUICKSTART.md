# AGENT-QUICKSTART — Reglas de oro

> 6 reglas que todo agente debe saber antes de escribir una sola línea de código en Vanchi.
> **No `.github`.** Reglas/workflow/skills viven en `.agents/`.

## Regla 0 — Humildad técnica

Lee `AGENTS.md` y `docs/00-GUIDE/REGLAS-DEL-AGENTE.md`. No inventes APIs, versiones, rutas, skills ni resultados. Si no sabes, revisa docs, skills, Svelte MCP o las guías de Convex, o pregunta.

## Regla 1 — Contexto obligatorio

Antes de cualquier tarea lee `docs/01-PROJECT/POSICIONAMIENTO.md`, `docs/00-GUIDE/CONTEXT.md` y `STACK-PATTERNS.md`. Si se toca Convex, `src/convex/_generated/ai/guidelines.md`. Si se toca UI, `DESIGN.md`, `src/routes/layout.css` y `src/lib/components/ui/README.md`.

## Regla 2 — Svelte 5 runes

✅ `$props()`, `$state()`, `$derived()`, `$effect()`, snippets, `{@render children()}`.
✅ Eventos `onclick`, `oninput`, `onsubmit`.
❌ No `export let`, `$:`, `on:click`, slots Svelte 4, stores salvo justificación, `any`.
Si se crea/edita Svelte, usar `svelte-code-writer` + Svelte MCP.

## Regla 3 — Tokens, no colores raw

✅ Tokens Paper Ledger; `DESIGN.md`; `layout.css`.
❌ No `bg-black`, `text-yellow-500`, `text-gray-500`, gradientes, sombras, glass, raw colors.
Radius: 8px controles, 16px cards, full pills. Tema claro.

## Regla 4 — Mobile-first, solo `lg:`

Base mobile. `lg:` desktop. No `md:`. `max-w-5xl`/`max-w-6xl`. No `duration-300`+. Respetar reduced-motion.

## Regla 5 — Skills en `.agents`, nada en `.github`

- Skills instaladas en `.agents/skills/`.
- `npx skills find [query]`; `npx skills add <owner/repo@skill>`.
- No crear ni usar `.github`.

## Regla 6 — Workflow

Spec → Code → Verify. `bun run check`, `bun run lint`, `bun run build`, `bun run verify:agentic`. Cambios significativos → `docs/CHANGELOG.md`. No actualizar librerías salvo pedido. No editar `src/convex/_generated/*`.

## Checklist pre-código

- [ ] Leí `AGENTS.md`, posicionamiento, `CONTEXT.md` y `STACK-PATTERNS.md`?
- [ ] Revisé `NAVIGATION.md`?
- [ ] Cargué skills relevantes?
- [ ] Svelte → `svelte-code-writer` + Svelte MCP?
- [ ] Convex → guías generadas, sin editar generated?
- [ ] UI → `DESIGN.md` + `layout.css`?
- [ ] Verificación planificada?

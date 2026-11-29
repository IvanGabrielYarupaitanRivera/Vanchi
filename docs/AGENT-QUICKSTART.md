# AGENT-QUICKSTART — Reglas de oro

> 6 reglas que todo agente debe saber antes de escribir una sola línea de código en Vanchi.
> **No `.github`.** Reglas/workflow/skills viven en `.agents/`.

## Regla 0 — Humildad técnica

Lee `.agents/copilot-instructions.md` y `docs/00-GUIDE/REGLAS-DEL-AGENTE.md`. No inventes APIs, versiones, rutas, skills ni resultados. Si no sabes, revisa docs/skills/Svelte MCP/Convex guidelines o pregunta.

## Regla 1 — Contexto obligatorio

Antes de cualquier tarea lee `docs/00-GUIDE/CONTEXT.md`, `docs/00-GUIDE/STACK-PATTERNS.md`, `.agents/copilot-instructions.md`. Si se toca Convex lee `src/convex/_generated/ai/guidelines.md`. Si se toca UI lee `DESIGN.md`, `src/routes/layout.css`, `src/lib/components/ui/README.md`.

## Regla 2 — Svelte 5 runes

✅ `$props()`, `$state()`, `$derived()`, `$effect()`, snippets, `{@render children()}`.
✅ Eventos `onclick`, `oninput`, `onsubmit`.
❌ No `export let`, `$:`, `on:click`, slots Svelte 4, stores salvo justificación, `any`.
Si se crea/edita Svelte, usar `svelte-code-writer` + Svelte MCP.

## Regla 3 — Tokens, no colores raw

✅ Tokens Paper Ledger; `DESIGN.md`; `layout.css`.
❌ No `bg-black`, `text-yellow-500`, `text-gray-500`, gradientes, sombras, glass, raw colors.
No sombras; radius máx 4px salvo agent dot; Paper Ledger light.

## Regla 4 — Mobile-first, solo `lg:`

Base mobile. `lg:` desktop. No `md:`. `max-w-5xl`/`max-w-6xl`. No `duration-300`+. Respetar reduced-motion.

## Regla 5 — `.agents`, no `.github`

- `.agents/copilot-instructions.md`
- `.agents/WORKFLOW.md`
- `.agents/skills/`
- `npx skills find [query]`; `npx skills add <owner/repo@skill>`; https://www.skills.sh/
- No crear ni usar `.github/copilot-instructions.md`, `.github/workflows`, skills en `.github`.
- `find-skills` instalada.

## Regla 6 — Workflow

Spec → Code → Verify. `bun run check`, `bun run lint`, `bun run build`. Cambios significativos → `docs/CHANGELOG.md`. No actualizar librerías salvo pedido. No editar `src/convex/_generated/*`.

## Checklist pre-código

- [ ] Leí `.agents/copilot-instructions.md`?
- [ ] Leí `CONTEXT.md` + `STACK-PATTERNS.md`?
- [ ] Revisé `NAVIGATION.md`?
- [ ] Cargué skills relevantes de `.agents/skills`?
- [ ] Svelte → `svelte-code-writer` + Svelte MCP?
- [ ] Convex → generated guidelines? no generated edits?
- [ ] UI → `DESIGN.md` + `layout.css` + UI README?
- [ ] Sigo `.agents/WORKFLOW.md`?
- [ ] No `.github`?
- [ ] Verificación planificada?

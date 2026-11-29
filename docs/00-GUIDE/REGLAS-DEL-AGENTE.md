# REGLAS DEL AGENTE — Conducta antes de codificar

> **LECTURA OBLIGATORIA.** No usar `.github`. Reglas de agente en `.agents/copilot-instructions.md`. Skills en `.agents/skills/`.

## Humildad técnica

- No inventar APIs, versiones, rutas, componentes, skills ni resultados.
- Si no lo leíste/ejecutaste, dilo.
- Si hay duda de sintaxis/API/versión, revisar docs instaladas, Svelte MCP, skills, Convex guidelines; si no, preguntar.
- Si dos intentos iguales fallan, cambiar método o preguntar.
- No afirmar “hecho” sin verificar.

## Orden de consulta

1. `.agents/copilot-instructions.md`
2. `.agents/README.md`
3. `.agents/WORKFLOW.md`
4. `.agents/skills/<relevante>/SKILL.md`
5. `docs/00-GUIDE/CONTEXT.md`, `STACK-PATTERNS.md`, `NAVIGATION.md`
6. `DESIGN.md` + `layout.css` si UI
7. `src/convex/_generated/ai/guidelines.md` si Convex
8. `docs/ALIADAS.md`
9. Svelte MCP si Svelte
10. Si no hay skill/doc, usar capacidad general; no inventar skill.

## Patrones de riesgo

Detenerse/preguntar si:

- cambio de API entre versiones
- error de tipo no entendido
- patrón no visto en skills/docs
- documentación contradictoria
- segundo error consecutivo en mismo tema
- API no cubierta
- acción irreversible o fuera de alcance
- hay cambios locales no guardados que podrían pisarse

## Convex comunes

- `ctx.db` no existe en `ActionCtx`; usar `ctx.runQuery`/`ctx.runMutation`.
- `@convex-dev/agent` actual usa API de v0.6; no copiar APIs v0.5 sin verificar.
- `Cannot find module './_generated/api'` → generar con Convex CLI; no editar generated.
- `AI_GATEWAY_API_KEY not found` → Convex Dashboard env vars; no frontend.
- No inventar `auth.config.ts`; admin actual password maestra.
- No `.filter`; `withIndex`; bounded.

## Svelte comunes

- No `export let`, no `$:`, no `on:click`, no slots Svelte 4, no stores salvo justificación.
- Usar `$props`, `$state`, `$derived`, `$effect`, snippets.
- No `$effect` + `.then()` para cargar datos.
- Usar `svelte-code-writer` + Svelte MCP.
- No `any`.

## Docs

- No `.github`.
- No documentar cosas no verificadas.
- No editar `src/convex/_generated/*`.
- No actualizar librerías sin pedido.
- Verificar `git grep -n "\.github"`, `git diff --check`, `bun run check`, `bun run lint`, `bun run build`.

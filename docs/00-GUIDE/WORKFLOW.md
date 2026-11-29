# WORKFLOW — Spec → Code → Verify

> Flujo estándar. No usar `.github`. Operativo en `.agents/WORKFLOW.md`.

## Fase 1 — Spec

Antes de código significativo, crear spec en `tasks/` con `tasks/todo-TEMPLATE.md`.

- **Objetivo**
- **Contexto**
- **Alcance / no-alcance**
- **Criterios de verificación**
- **Pasos secuenciales**
- **Archivos afectados**
- **Riesgos / rollback**

Nombre `todo-nombre-descriptivo.md`; estado `Pendiente`.

## Fase 2 — Code

1. Leer `.agents/copilot-instructions.md`, `AGENTS.md`, `CONTEXT.md`, `NAVIGATION.md`.
2. Cargar skills relevantes de `.agents/skills/`.
3. Convex → `src/convex/_generated/ai/guidelines.md`; no editar generated.
4. Svelte → `svelte-code-writer` + Svelte MCP.
5. UI → `DESIGN.md`, `layout.css`, `ui/README.md`, `vanchi-design-system`.
6. Implementar siguiendo spec; marcar pasos.
7. No actualizar librerías salvo pedido; no tocar `.github`.

## Fase 3 — Verify

```bash
bun run check
bun run lint
bun run build
```

- Docs: verificar enlaces; `git grep -n "\.github"`; `git diff --check`.
- Convex: no generated edits; tipos ok.
- Svelte: confirmar con Svelte MCP / `svelte-code-writer`.
- UI: `DESIGN.md`, no sombras/gradientes/glass, solo `lg:`, tokens, accesibilidad.
- Librerías: `bun outdated`; no `bun update` sin pedido; majors aparte.
- Si falla → volver a Code.

## Fase 4 — Archive

- Cambio significativo → `docs/CHANGELOG.md`.
- No borrar specs; mover a `tasks/archived/`.
- Añadir lección si hay aprendizaje.

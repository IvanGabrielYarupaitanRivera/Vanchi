# Aliados IA — Skills disponibles

> **No `.github`.** Skills viven en `.agents/skills/`. Buscar en https://www.skills.sh/ con `find-skills`. No referenciar skills no instaladas como si existieran.

## Hub `.agents`

- `.agents/copilot-instructions.md`
- `.agents/README.md`
- `.agents/WORKFLOW.md`
- `.agents/skills/<skill>/SKILL.md`
- `skills-lock.json`
- `AGENTS.md`

## Skills relevantes para Vanchi

| Skill                                                     | Cuándo usarla                                        |
| --------------------------------------------------------- | ---------------------------------------------------- |
| `find-skills`                                             | Descubrir/instalar skills desde skills.sh            |
| `vanchi-design-system`                                    | Diseño Vanchi / The Invisible Ledger                 |
| `redesign-existing-projects`                              | Rediseñar proyecto existente                         |
| `full-output-enforcement`                                 | Outputs largos sin truncar                           |
| `svelte-code-writer`                                      | Crear/editar Svelte 5 + docs; usar Svelte MCP        |
| `svelte-core-bestpractices`                               | Reactividad, eventos, estilos, integración           |
| `svelte5-best-practices`                                  | Runes, snippets, SvelteKit, TS                       |
| `sveltekit-convex-integration`                            | SvelteKit 5 + Convex, SSR, reactivo, tipado          |
| `convex`                                                  | Convex general                                       |
| `convex-create-component`                                 | Componentes Convex reutilizables                     |
| `convex-migration-helper`                                 | Migraciones schema/datos widen-migrate-narrow        |
| `convex-performance-audit`                                | Reads, writes, OCC, suscripciones                    |
| `convex-quickstart`                                       | Nuevo Convex / agregar Convex                        |
| `convex-setup-auth`                                       | Auth Convex (no confundir con admin password actual) |
| `tailwind-best-practices`                                 | Tailwind en Vanchi                                   |
| `tailwind-css-patterns`                                   | Patrones responsive/layout/tokens                    |
| `typescript-advanced-types`                               | Tipos avanzados                                      |
| `seo`                                                     | SEO meta/sitemap/structured data                     |
| `geo-best-practices`                                      | GEO llms.txt/crawlers IA                             |
| `frontend-design` / `design-taste-frontend` / `gpt-taste` | Calidad UI (no romper Vanchi)                        |
| `vite`                                                    | Vite config/plugins/SSR                              |
| `full-output-enforcement`                                 | Completitud                                          |

## No usar / no inventar

- No usar `.github` como home de skills/instrucciones.
- No listar `accessibility`/`bun` como skills si el runtime dice no disponibles; accesibilidad se revisa manualmente; Bun se usa como runtime, no como skill.
- No referenciar `tailwind-css` si no está instalada; usar `tailwind-css-patterns` + `tailwind-best-practices`.
- No inventar skills; verificar `.agents/skills` + `npx skills find`.
- No instalar skills sin pedido.
- No editar skills externas salvo pedido.

## Buscar/instalar

```bash
npx skills find [query]
npx skills add <owner/repo@skill>
npx skills add https://github.com/vercel-labs/skills --skill find-skills
npx skills update
npx convex ai-files install
```

## Flujo recomendado

1. Leer `.agents/copilot-instructions.md`.
2. Leer `docs/00-GUIDE/CONTEXT.md`.
3. Leer `docs/00-GUIDE/NAVIGATION.md`.
4. Cargar skills relevantes.
5. Seguir `.agents/WORKFLOW.md`.
6. Convex → generated guidelines.
7. Svelte → `svelte-code-writer` + Svelte MCP.
8. Verificar `bun run check`, `bun run lint`, `bun run build`; no `.github`.

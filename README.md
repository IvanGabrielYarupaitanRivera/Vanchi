# Vanchi

> Agencia que pone a trabajar **empleados digitales** (asistentes de IA) en las empresas. La dirige **Ivan Gabriel Yarupaitan Rivera**.
> Ver [`docs/01-PROJECT/POSICIONAMIENTO.md`](./docs/01-PROJECT/POSICIONAMIENTO.md).

## Stack

| Capa      | Tecnologia                     |
| --------- | ------------------------------ |
| Framework | SvelteKit 2 (Svelte 5)         |
| UI        | Svelte 5 (runes)               |
| Estilos   | Tailwind CSS v4 + Paper Ledger |
| Backend   | Convex Cloud                   |
| Runtime   | Bun                            |
| Hosting   | Vercel + Convex Cloud          |

## Documentacion

La documentacion completa del proyecto esta en [`docs/`](./docs/README.md).

**Antes de codificar, lee:**

- `AGENTS.md` — Convenciones de codigo para el agente
- [`docs/00-GUIDE/CONTEXT.md`](./docs/00-GUIDE/CONTEXT.md) — Contexto del proyecto, stack, estructura e identidad visual

## Comandos rapidos

```bash
bun dev          # Servidor de desarrollo
bun build        # Build de produccion
bun run check    # Type-check + lint
bun run format   # Prettier --write
```

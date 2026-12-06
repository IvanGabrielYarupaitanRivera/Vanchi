# Migración — salida de DaisyUI

> **Decisión:** Vanchi deja DaisyUI como sistema de diseño.
> **Realidad (2026-12-05):** tras el rediseño, una búsqueda de clases típicas solo las encuentra en el chat y el panel admin. La búsqueda no es exhaustiva y el plugin sigue activo en `layout.css`.
> **Estrategia:** compatibilidad temporal + migración incremental + eliminar dependencia al final.

## Fase 0 — Congelar

- No crear componentes nuevos con DaisyUI.
- No añadir `btn`, `card`, `input`, `navbar`, `footer`, `badge`, `collapse`, `tabs`, `modal`, etc.
- Si se toca un componente existente, migrar sus clases DaisyUI en ese cambio.
- `docs/07-DESIGN` ya no documenta DaisyUI como estándar.

## Fase 1 — Tokens propios

- `layout.css` mantiene `@plugin 'daisyui'` **solo como compatibilidad**.
- Los tokens Paper Ledger viven en `@theme` y en el theme de DaisyUI temporal.
- Los componentes nuevos usan tokens semánticos + utilidades Vanchi.
- No depender de `btn-primary`/`card` para nuevas piezas.

## Fase 2 — Componentes compartidos

Migrar primero:

1. `src/lib/components/ui/` (Hero, CommandAction, DataBlock, Dropdown, SectionLayout, SystemStatus).
2. `Header.svelte`, `Footer.svelte`.
3. Formularios admin.
4. Cards de home/proyectos/servicios/sectores.

Cada componente migrado debe:

- dejar de usar clases DaisyUI;
- conservar API/props;
- usar `bg-base-*`, `text-base-content`, `border-base-300`;
- no usar sombras/glass/gradientes;
- pasar `bun run check` y revisión visual.

## Fase 3 — Eliminar plugin

- Quitar `@plugin 'daisyui'` y `@plugin 'daisyui/theme'` de `layout.css`.
- Verificar que `base-*`, `primary`, `secondary`, `accent`, `neutral` sigan existiendo vía `@theme`.
- Revisar clases DaisyUI residuales con:
  ```bash
  git grep -n -E '\b(btn|card|input|navbar|footer|badge|collapse|modal|dropdown|menu|alert|toggle|checkbox|radio|select|textarea|table|tabs|join|stat|avatar|progress|loading|tooltip|divider|link)\b' -- 'src/**/*.svelte'
  ```

## Fase 4 — Eliminar dependencia

- Quitar `daisyui` de `package.json` y `bun.lock`.
- `bun install`.
- `bun run check`, `bun run lint`, `bun run build`.
- Verificar visualmente home, proyectos, servicios, sectores, precios, admin, chat.
- Actualizar `docs/00-GUIDE/CONTEXT.md`, `STACK-PATTERNS.md`, `02-FRONTEND`, `04-ARCHITECTURE/ADR.md`, `README.md`, `AGENTS.md`, `llms.txt`, `llms-full.txt`.

## No hacer

- No borrar `daisyui` de `package.json` antes de migrar las clases.
- No mezclar migración DaisyUI con cambios de contenido o backend.
- No introducir otra librería de componentes para “reemplazar” DaisyUI sin decisión explícita.
- No usar prefijos `daisy-` como deuda permanente.

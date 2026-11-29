# Componentes — Paper Ledger

## Navbar

- Sticky, `bg-base-100/95` o `bg-base-100`; sin blur.
- `border-b border-base-300` 1px.
- Links en JetBrains Mono, `text-xs`, uppercase, tracking amplio.
- Activo: `text-base-content` + peso; no background.
- CTA: `btn bg-base-content text-base-100`.
- No pills; radius 4px.

## CTA

### Primary

`btn bg-base-content text-base-100 border border-base-content`

- Hover: `-translate-y-0.5`, sin sombra.

### Secondary

`btn bg-transparent border border-base-300 text-base-content`

- Hover: `border-base-content`.

### Ghost

`btn bg-transparent text-secondary`

- Hover: `text-base-content`.

## Card

- `bg-base-200 border border-base-300 rounded` (4px).
- Una idea por card.
- Datos concretos: número, rol, fecha, resultado.
- No 3 cards idénticas en fila.
- Hover permitido: `-translate-y-0.5`, `border-base-content/30`.
- Prohibido: sombra, glass, blur, gradiente.

## DataBlock / SectionLayout

- Mantener la UI library dual-layer.
- `DataBlock`: `default`, `compact`, `elevated`.
- `SectionLayout`: `primary` grid 5/7, `secondary` 1 columna.
- Si se migra DaisyUI, conservar API y apariencia Paper Ledger.

## Formularios

- Label: JetBrains Mono, `text-xs`, uppercase, `text-secondary`.
- Input/textarea/select: `bg-base-200 border border-base-300 rounded`.
- Focus: `border-base-content` + `ring-1 ring-base-content/20`.
- Error: `border-error`, texto `text-error`.
- Sin sombras internas.

## Tablas / Ledger

- Filas monocromas.
- Divisores 1px `base-300`.
- Sin zebra.
- Número de entrada: mono, secondary.
- Descripción: Inter, base-content.
- Estado: dot 6px (matcha activo / secondary idle / error beni).
- Timestamp: mono, secondary.

## Footer

- `bg-base-200`, `border-t border-base-300`.
- Mínimo: navegación, legal, redes.
- Sin CTA gigante, sin sombras.

## Imagery / artefacto

- Un artefacto dominante por sección.
- B/N, dither, halftone, papel, piedra, arquitectura, documento, textura.
- No 3D verde, no gradientes, no stock decorativo.
- No cerezos/torii/anime por defecto.
- La imagen debe responder: “¿qué evidencia deja el sistema?”.

## Estados

- `SystemStatus`: matcha activo, secondary idle, beni error.
- Agent dot: 6px, `rounded-full`, único círculo permitido.

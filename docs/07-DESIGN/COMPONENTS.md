# Componentes — Paper Ledger

## Header / Navbar

- Wrapper sticky transparente; **sin bloque de fondo full-width**.
- Pill flotante `bg-base-content text-base-100`, `rounded-full`, borde 1px `base-content`.
- Altura: 56px mobile / 64px desktop.
- Marca: icono blanco + wordmark VANCHI en Manrope.
- Desktop: índice centrado, links en Inter `text-sm`, caja normal.
- Activo: `text-base-100` + underline 1px; inactivo `text-base-100/55`.
- CTA desktop: `Hablemos` paper pill + `Chat` outline; pills `rounded-full`.
- Mobile: botón `Menú/Cerrar` de 44px mínimo, pill.
- Panel mobile **absolute overlay** debajo del pill, `rounded-2xl`, numerado `01…06`, **sin layout shift**.
- Cerrar con Escape, click fuera y al navegar.
- Foco al panel al abrir; retorno al botón al cerrar.
- **Header 100% sin DaisyUI.** No `navbar`, `btn`, `btn-ghost`.

## CTA

### Primary

`rounded-full bg-base-content text-base-100 border border-base-content`

- Hover: `-translate-y-0.5`, sin sombra.

### Secondary

`rounded-full bg-transparent border border-base-300 text-base-content`

- Hover: `border-base-content`.

### Ghost

`btn bg-transparent text-secondary`

- Hover: `text-base-content`.

## Card

- `bg-base-200 border border-base-300 rounded-2xl` (16px).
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

- Label: Inter, `text-sm`, `text-secondary`.
- Input/textarea/select: `bg-base-200 border border-base-300 rounded`.
- Focus: `border-base-content` + `ring-1 ring-base-content/20`.
- Error: `border-error`, texto `text-error`.
- Sin sombras internas.

## Tablas / Ledger

- Filas monocromas.
- Divisores 1px `base-300`.
- Sin zebra.
- Número de entrada: Inter, secondary.
- Descripción: Inter, base-content.
- Estado: dot 6px (matcha activo / secondary idle / error beni).
- Timestamp: Inter, secondary.

## Footer

- `bg-base-200`, `border-t border-base-300`.
- Mínimo: navegación, legal, redes.
- Sin CTA gigante, sin sombras.

## Imagery / artefacto

- Un artefacto dominante por sección.
- Stippling / pointillism / halftone de puntos: manos, fichas de dominó, secuencias, causa-efecto y flujos simples.
- Ivory, tinta y micro-puntos matcha que marcan la reacción en cadena.
- No circuitos, terminales, robots, papeles, carpetas, detective/pixel art, 3D verde, gradientes ni still life genérico.
- No cerezos/torii/anime por defecto.
- La imagen debe responder: “¿qué proceso se está automatizando?”.

## Estados

- Agent dot: 6px, `rounded-full`; matcha activo, secondary idle, beni error.
- Pills también permitidos.

# Componentes — Clean Corporate

## Header / Navbar

- Wrapper sticky transparente; **sin bloque de fondo full-width**.
- Pill flotante `bg-base-content text-base-100`, `rounded-full`, borde 1px `base-content`.
- Altura: 56px mobile / 64px desktop.
- Arriba es una barra ancha transparente; al bajar se vuelve píldora. No animar el ancho: el fondo
  se recorta (`clip-path`) y la marca y el botón se deslizan (`translate`).
- Marca: icono + wordmark VANCHI en Manrope.
- Desktop: índice centrado, links en Inter `text-sm`.
- Activo: `text-base-100` + underline 1px; inactivo `text-base-100/55`.
- CTA desktop: `Hablemos` paper pill + `Chat` outline; pills `rounded-full`.
- Mobile: botón `Menú/Cerrar` de 44px mínimo, pill.
- Panel mobile **absolute overlay** debajo del pill, `rounded-2xl`, **sin layout shift**.
- Cerrar con Escape, click fuera y al navegar.
- Foco al panel al abrir; retorno al botón al cerrar.
- **Header 100% sin DaisyUI.** No `navbar`, `btn`, `btn-ghost`.

## Hero (patrón Botpress/Lindy)

- Canvas liso centrado, sin arte de fondo. Textura solo en márgenes si acaso.
- H1 dos tonos: línea 1 tinta, línea 2 `text-accent`.
- Prueba en una línea (rating, clientes o dato) sobre o bajo el H1.
- Un solo CTA primario. Secundario tipo link ("Ver casos ↗").
- Opcional: caja interactiva (input + píldoras de casos reales) estilo Lindy.
- Opcional: muro de logos en tarjetas + un dato (estilo Botpress).
- Prohibido: arte a sangre con texto encima, tarjetas que encierren el hero,
  píldoras y textos de relleno.

## CTA

### Primary

`rounded-full bg-base-content text-base-100 border border-base-content`

- Hover: `-translate-y-0.5`, sin sombra.

### Secondary

`rounded-full bg-transparent border border-base-300 text-base-content`

- Hover: `border-base-content`.

### Ghost / link

Texto + flecha, sin caja. Hover: `text-accent`.

## Card

- `bg-base-200 border border-base-300 rounded-2xl` (16px).
- Una idea por card.
- Datos concretos: número, rol, fecha, resultado.
- No 3 cards idénticas en fila.
- Hover permitido: `-translate-y-0.5`, `border-base-content/30`.
- Prohibido: sombra, arte de fondo con texto encima.

## Prueba social

- Una línea: rating, clientes o dato. Encima del fold.
- Logo wall: grilla en tarjetas + un dato destacado.
- Sin marquees infinitos salvo justificación.
- Sin números inventados. Solo datos reales (ej. "95% satisfacción ENCAP").

## UI library dual-layer

- `CommandAction`, `DataBlock`, `Dropdown`, `Hero`, `SectionLayout`, `SystemStatus`.
- Ver `src/lib/components/ui/README.md` + cada `.agent.md`.
- `DataBlock`: `default`, `compact`, `elevated`.
- `SectionLayout`: `primary` grid 5/7, `secondary` 1 columna.
- Si se migra DaisyUI, conservar API y apariencia.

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

## Imagery / textura

- Halftone en márgenes o como evidencia aparte. Nunca fondo de texto.
- Motivos: manos, dominó, cordilleras, nubes, formas abstractas.
- Ivory, tinta y micro-puntos matcha.
- No circuitos, terminales, robots, papeles, carpetas, detective/pixel art, 3D verde,
  gradientes ni still life genérico.
- No cerezos/torii/anime.
- La imagen debe responder: "¿qué proceso se está automatizando?" o "¿qué prueba muestra?".

## Estados

- Agent dot: 6px, `rounded-full`; matcha activo, secondary idle, beni error.
- Pills también permitidos.

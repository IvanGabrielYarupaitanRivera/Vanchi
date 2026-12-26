---
theme: 'Paper Ledger'
direction: 'Clean Corporate'
---

## Dirección

**Limpio, profesional, balanceado.** Vanchi es una empresa que vende a empresas:
canvas cálido liso, tipografía enorme, prueba inmediata y textura solo donde no
estorba. Nada detrás del texto. Nada que haya que descifrar.

Referencia primaria: **Botpress** — crema, H1 centrado gigante, prueba en una línea,
un solo CTA, formas con textura flotando en los márgenes, muro de logos con dato.
Apoyan: **Lindy** (titular dos tonos + caja interactiva + prueba), **Voiceflow**
(titular + demo con input + captura de producto), **Retell** (serif + evidencia viva),
**Fin** (aire extremo + burbuja de chat).

**Regla madre:** el texto siempre tiene zona garantizada. El fondo del texto es
papel liso — siempre. La textura vive en los bordes, al lado o debajo. Nunca detrás
de un titular.

**No usar:** dark-only, arte a sangre con texto encima, tarjetas que encierran lo
importante, texto de relleno, cerezos, torii, anime, kanji decorativo, olas, grullas.

**Claridad:** lenguaje humano, beneficios antes que mecanismos. Sin mono, sin `//`,
sin etiquetas SYSTEM.

## Colors (semantic tokens only — never Tailwind raw colors)

| Token               | Hex       | Role                                        |
| ------------------- | --------- | ------------------------------------------- |
| `base-100`          | `#F7F3EA` | Fondo papel cálido                          |
| `base-200`          | `#EFE9DE` | Cards, contenedores, inputs                 |
| `base-300`          | `#D8D0C2` | Bordes 1px                                  |
| `base-content`      | `#17130F` | Texto principal / tinta                     |
| `primary`           | `#17130F` | CTA principal / ink                         |
| `primary-content`   | `#F7F3EA` | Texto sobre primary                         |
| `secondary`         | `#635D54` | Metadata, labels, helper text               |
| `secondary-content` | `#F7F3EA` | Texto sobre secondary                       |
| `accent`            | `#5E7A65` | Matcha: segundo tono de H1, acentos mínimos |
| `accent-content`    | `#F7F3EA` | Texto sobre accent                          |
| `neutral`           | `#E7E0D4` | Superficie elevada (máx 1 por página)       |
| `neutral-content`   | `#17130F` | Texto sobre neutral                         |
| `info`              | `#5B7C99` | Estado informativo                          |
| `success`           | `#5E7A65` | Éxito                                       |
| `warning`           | `#B58B4A` | Aviso                                       |
| `error`             | `#B43A2F` | Error / beni                                |
| `base-400`          | `#C9BFB0` | Borde fuerte / énfasis                      |
| `base-500`          | `#E7E0D4` | Superficie CTA banner                       |

### Color rules

- `base-100` is paper, not white.
- `base-content` is ink, not black.
- `accent` is muted matcha, not phosphor green. Segundo tono de titulares (estilo Lindy).
- `error` is beni, not saturated red.
- One accent per view. Never more.
- No raw Tailwind colors: no `bg-black`, `text-white`, `text-gray-500`, `border-white/10`.
- `whatsapp` / `whatsapp-content`: verde de WhatsApp, solo en los botones que abren WhatsApp en el chat (`BotonWhatsapp.svelte`). Texto oscuro, nunca blanco.
- No gold, yellow metal, gradients, glass, blur, backdrop-filter.
- No surface transparency, salvo fondos de etiquetas sobre imagen (máx `/80`).
- Never `bg-white/5` or `border-white/10`.

## Typography — Two Voices

| Voice          | Font                     | Use for                                            |
| -------------- | ------------------------ | -------------------------------------------------- |
| **Display**    | `Manrope` (rounded sans) | H1, H2, pull quotes                                |
| **Reading/UI** | **Inter** (sans)         | Body, H3, nav, buttons, labels, inputs, timestamps |

### Scale

| Level | Font    | Mobile                  | Desktop                     | Tracking  |
| ----- | ------- | ----------------------- | --------------------------- | --------- |
| H1    | Manrope | `text-5xl`              | `lg:text-7xl`–`lg:text-8xl` | `-0.02em` |
| H2    | Manrope | `text-3xl`              | `lg:text-5xl`               | `-0.01em` |
| H3    | Inter   | `text-xl` font-semibold | `text-2xl` font-semibold    | normal    |
| Body  | Inter   | `text-sm`               | `lg:text-base`              | normal    |
| Label | Inter   | `text-xs` font-medium   | `text-xs` font-medium       | normal    |

- H1 en dos tonos: primera línea tinta, segunda línea `text-accent` (Lindy).
- Body `line-height: 1.7`, max-width `60ch–68ch`.
- H3 en Inter semibold, caja normal. Sin etiquetas mecánicas.
- Italic permitida en **una palabra** por H1/H2; nunca en body.
- Sin monospace en UI; tipografía humana.
- No gradient text.

## Imagery — Texture at the Margins

El halftone queda como **textura**, no como protagonista. Vive en los bordes,
al lado o debajo del contenido. Nunca detrás del texto.

- **Técnica:** stippling / halftone de puntos de tinta sobre ivory.
- **Motivos:** manos, dominó, cordilleras, nubes, formas abstractas.
- **Paleta:** ivory, tinta, micro-puntos matcha.
- **Nunca:** circuitos, terminales, robots, 3D verde, gradientes, glow, glass,
  still life genérico, cerezos/torii/anime.

### Reglas de colocación

- El fondo del texto es papel liso — siempre, sin excepciones.
- Textura solo en márgenes (estilo cubos de Botpress) o como banda separada.
- Evidencia (capturas, conversaciones, demos) al lado o debajo, nunca de fondo.
- Una pieza de evidencia por sección. Si no aporta prueba, se elimina.
- **3-line rule:** más de 3 líneas sin interrupción visual → cortar texto.

## Logo — Sol y luna

Un sol de diez puntas inclinadas, como si girara, con una luna recortada que también se lee como sonrisa. Va junto al nombre "Vanchi".

- Solo sol y luna: no agregar ojos, estrellas ni otros elementos. Los ojos existen únicamente en la animación.
- La luna es un hueco transparente: el logo se pinta de un solo color, tinta sobre papel o papel sobre tinta.
- La luna mantiene siempre su inclinación.
- En tamaños muy pequeños (pestaña del navegador) se usa la versión de ocho puntas.
- Fuente: `src/lib/assets/icons/icon.svg`. `node scripts/iconos.mjs` regenera el logo y los íconos.

## Icons

- Library: `@lucide/svelte`.
- Size: **20px** fixed. Never larger.
- Color: `text-secondary`. **Never `text-accent`.**
- Icon-only buttons require `aria-label`.

## Layout

- Single column mobile. Only breakpoint: `lg:`.
- Container: `max-w-5xl` to `max-w-6xl`, centered.
- Section spacing: 96px mobile / 128–160px desktop. Multiples of 8px.
- Hero centrado y calmado; secciones divididas para tensión.
- **Never:** 3 equal cards in a row, Bento Grid, dashboard metric grids.

## Elevation & Shapes

| Element       | Rule                                                      |
| ------------- | --------------------------------------------------------- |
| Page          | `bg-base-100`, no border                                  |
| Container     | `bg-base-200` + `border-base-300` (1px solid)             |
| Elevated      | `bg-neutral` + `border-base-300` (1px solid) — max 1/page |
| Border radius | 8px controles, 16px cards/paneles, full pills             |
| Agent dot     | 6px circle, `rounded-full`, `bg-accent`                   |

**No shadows. No glass. No transparency (salvo etiquetas sobre imagen). Separation = borders, always.**

## Components

**Header:** Sticky wrapper transparente; pill flotante `bg-base-content text-base-100`,
`rounded-full`, sin bloque full-width ni borde inferior. Desktop: índice centrado;
activo = underline 1px. Mobile: panel absolute overlay `rounded-2xl`, sin layout shift.
44px touch target.

**Hero (patrón Botpress/Lindy):** canvas liso centrado. H1 dos tonos. Prueba en una
línea (rating o clientes). Un solo CTA primario. Textura solo en márgenes. Opcional:
caja interactiva (input + píldoras de casos) y muro de logos con dato.

**Primary CTA:** pill `rounded-full bg-base-content text-base-100`. Hover: `-translate-y-0.5`.
`duration-200`.

**Secondary CTA:** pill `rounded-full bg-transparent border-base-300 text-base-content`.
Hover: `border-base-content`.

**Card:** `bg-base-200 border-base-300 rounded-2xl` (16px). One idea per card. Never 3 in a row.

**Logo wall:** grilla de logos en tarjetas + un dato (estilo Botpress: "95% ...").
Sin marquee infinito salvo justificación.

**Agent dot:** `span w-[6px] h-[6px] rounded-full`. Matcha = running (`bg-accent`),
grey = idle (`bg-secondary`), beni = error (`bg-error`). Opacity pulse only.

**Data Ledger:** Monochrome rows, 1px `base-300` dividers. No zebra, no colored rows.

**Form:** Label = Inter `text-sm text-secondary`. Input = `bg-base-200 border-base-300 rounded-lg`.
Focus = `border-base-content`.

**Footer:** `bg-base-200`. Minimal. Legal links only.

## Motion

- Hover lift: `hover:-translate-y-0.5 transition-all duration-200 ease-out`.
- Agent dot: opacity pulse only.
- Ambient float allowed ONLY for hero margin texture (`vanchi-float-a/b`, 9s/13s, ±12px) + subtle mousemove parallax (max ±14px per depth layer). Never on text, CTAs or cards.
- Scroll parallax allowed ONLY in the margins of the inner-page hero (`Hero.svelte`, `secondary`): the clouds lag behind the text. No floating drawings there. Desktop only. No other scroll animations, no entrance effects.
- Chat (`/chat`) es la excepción aprobada: el logo gira, frena y guiña; la pregunta viaja del cuadro al título; las ilustraciones se imprimen punto a punto. Todo ocurre dentro de la conversación, sin paneles ni ventanas.
- La noche existe solo en `/chat` y se enciende al tocar el sol (`chat.css`).
- Respect `prefers-reduced-motion`: kill all transitions/animations.

## DaisyUI

- **DaisyUI is legacy.** Do not use it for new components.
- Migration: `docs/07-DESIGN/MIGRATION-DAISYUI.md`.
- No new `btn`, `card`, `input`, `navbar`, `badge`, `collapse`, `tabs`, `modal`, etc.
- If you touch a component, migrate its DaisyUI classes.

## Rules (non-negotiable)

**Do:**

- Semantic tokens only. Paper + ink + matcha, one accent.
- Manrope → H1/H2, Inter → UI/body. Sin monospace.
- Borders for separation (1px `base-300`). Never shadows.
- Texto siempre sobre papel liso. Textura en márgenes o como evidencia aparte.
- Una prueba visible por encima del fold (rating, clientes o dato).
- Lucide icons 20px in `text-secondary`.
- Mobile-first, only `lg:`.
- Radius: 8px controles, 16px cards/paneles, full pills.
- Respect accessibility and contrast.

**Don't:**

- No arte a sangre con texto encima. Nunca.
- No tarjetas que encierren lo importante del hero.
- No texto de relleno ni píldoras decorativas.
- No dark-only, no theme toggle.
- No black/white raw colors.
- No gold, yellow metal, gradients, glass, blur, backdrop-filter.
- No radius arbitrario fuera de la escala.
- No shadows.
- No 3 identical cards in a row.
- No Bento Grid, dashboard widgets.
- No AI purple/cyan/blue gradients.
- No 3D green organic renders.
- No anime/torii/cherry blossom decoration.
- No decorative images.
- No walls of text.
- No DaisyUI in new code.

---
theme: 'Paper Ledger'
---

## Dirección

**Paper Ledger / Japanese Editorial Light.** Vanchi deja el dark-only. Es un archivo editorial claro: papel cálido, tinta sumi, espacio negativo, tipografía editorial y un solo acento. La referencia es wabi-sabi aplicado a producto digital, no una web japonesa literal.

- **ma:** espacio negativo como estructura.
- **kanso:** simplicidad; quitar antes que añadir.
- **shizen:** materiales naturales, sin clichés.
- **shibui:** sobriedad, belleza contenida.
- **yugen:** sugerir más que mostrar.

**No usar:** cerezos, torii, anime, kanji/katakana decorativos, olas, grullas, rising sun.

**Claridad Cloudflare-inspired:** la interfaz debe explicar en lenguaje humano, con foco en beneficios, no en mecanismos internos. Sin mono, sin `//`, sin etiquetas SYSTEM.

## Colors (semantic tokens only — never Tailwind raw colors)

| Token               | Hex       | Role                                          |
| ------------------- | --------- | --------------------------------------------- |
| `base-100`          | `#F7F3EA` | Fondo papel cálido                            |
| `base-200`          | `#EFE9DE` | Cards, contenedores, inputs                   |
| `base-300`          | `#D8D0C2` | Bordes 1px                                    |
| `base-content`      | `#17130F` | Texto principal / tinta sumi                  |
| `primary`           | `#17130F` | CTA principal / ink                           |
| `primary-content`   | `#F7F3EA` | Texto sobre primary                           |
| `secondary`         | `#6F675C` | Metadata, labels, helper text                 |
| `secondary-content` | `#F7F3EA` | Texto sobre secondary                         |
| `accent`            | `#5E7A65` | Matcha: agente, bullets activos, micro-acento |
| `accent-content`    | `#F7F3EA` | Texto sobre accent                            |
| `neutral`           | `#E7E0D4` | Superficie elevada (máx 1 por página)         |
| `neutral-content`   | `#17130F` | Texto sobre neutral                           |
| `info`              | `#5B7C99` | Estado informativo                            |
| `success`           | `#5E7A65` | Éxito                                         |
| `warning`           | `#B58B4A` | Aviso                                         |
| `error`             | `#B43A2F` | Error / beni                                  |
| `base-400`          | `#C9BFB0` | Borde fuerte / énfasis                        |
| `base-500`          | `#E7E0D4` | Superficie CTA banner                         |

### Color rules

- `base-100` is paper, not white.
- `base-content` is ink, not black.
- `accent` is muted matcha, not phosphor green.
- `error` is beni, not saturated red.
- One accent per page. Never more.
- No raw Tailwind colors: no `bg-black`, `text-white`, `text-gray-500`, `border-white/10`.
- No gold, yellow metal, gradients, glass, blur, backdrop-filter.
- No surface transparency. Opacity only for secondary text/borders.
- Never `bg-white/5` or `border-white/10`.

## Typography — Two Voices

| Voice          | Font                     | Use for                                            |
| -------------- | ------------------------ | -------------------------------------------------- |
| **Display**    | `Manrope` (rounded sans) | H1, H2, pull quotes                                |
| **Reading/UI** | **Inter** (sans)         | Body, H3, nav, buttons, labels, inputs, timestamps |

### Scale

| Level | Font    | Mobile                  | Desktop                  | Tracking  |
| ----- | ------- | ----------------------- | ------------------------ | --------- |
| H1    | Manrope | `text-5xl`              | `lg:text-7xl`            | `-0.02em` |
| H2    | Manrope | `text-3xl`              | `lg:text-5xl`            | `-0.01em` |
| H3    | Inter   | `text-xl` font-semibold | `text-2xl` font-semibold | normal    |
| Body  | Inter   | `text-sm`               | `lg:text-base`           | normal    |
| Label | Inter   | `text-xs` font-medium   | `text-xs` font-medium    | normal    |

- Body `line-height: 1.7`, max-width `60ch–68ch`.
- H3 uses Inter semibold, normal case. No labels mecánicos ni tracking de terminal.
- Italic allowed on **one word** per H1/H2. Never on body.
- No monospace en UI; tipografía humana.
- No gradient text.

## Imagery — Visual Artifacts

**Every section MUST have a dominant visual artifact.**

Images are evidence, not decoration. Each artifact answers: _"What evidence did the system leave?"_

### Graphic Line: Stippled Operations

- **Technique:** stippling / pointillism / fine halftone made of ink dots; editorial illustration.
- **Motif:** hands, domino chains, cause-and-effect sequences, flows, simple systems, process.
- **Palette:** warm ivory paper, ink dots, matcha micro-dots marking the chain reaction.
- **Tone:** human, calm, precise, premium.
- **Never:** circuits, terminals, robots, detective/pixel art, green 3D renders, gradients, glow, glass, generic still life, stock decoration.
- **Never:** cherry blossoms, torii, anime, decorative kanji, rising sun.

### Artifact Rules

- One dominant artifact per section.
- Artifact should occupy 50–65% of the section's visual weight.
- **3-line rule:** if text exceeds 3 lines without an artifact, icon, data point, or whitespace break → cut text.
- No artifact if it does not carry evidence; in that case use data, icon, or whitespace.

## Icons

- Library: `@lucide/svelte`.
- Size: **20px** fixed. Never larger.
- Color: `text-secondary`. **Never `text-accent`.**
- Icon-only buttons require `aria-label`.

## Layout

- Single column mobile. Only breakpoint: `lg:`.
- Container: `max-w-5xl` to `max-w-6xl`, centered.
- Section spacing: 96px mobile / 128–160px desktop. Multiples of 8px.
- Asymmetric for tension. Centered for calm.
- **Never:** 3 equal cards in a row, Bento Grid, dashboard metric grids.

## Elevation & Shapes

| Element       | Rule                                                      |
| ------------- | --------------------------------------------------------- |
| Page          | `bg-base-100`, no border                                  |
| Container     | `bg-base-200` + `border-base-300` (1px solid)             |
| Elevated      | `bg-neutral` + `border-base-300` (1px solid) — max 1/page |
| Border radius | 8px controls, 16px cards/panels, full pills               |
| Agent dot     | 6px circle, `rounded-full`, `bg-accent`                   |

**No shadows. No glass. No transparency. Separation = borders, always.**

## Components

**Header:** Sticky wrapper transparente; pill flotante `bg-base-content text-base-100`, `rounded-full`, sin bloque full-width ni borde inferior. Desktop: índice centrado; activo = underline 1px. Mobile: panel absolute overlay `rounded-2xl`, sin layout shift. 44px touch target.

**Primary CTA:** pill `rounded-full bg-base-content text-base-100`. Hover: `-translate-y-0.5`. `duration-200`.

**Secondary CTA:** pill `rounded-full bg-transparent border-base-300 text-base-content`. Hover: `border-base-content`.

**Card:** `bg-base-200 border-base-300 rounded-2xl` (16px). One idea per card. Never 3 in a row.

**Agent dot:** `span w-[6px] h-[6px] rounded-full`. Matcha = running (`bg-accent`), grey = idle (`bg-secondary`), beni = error (`bg-error`). Opacity pulse only.

**Data Ledger:** Monochrome rows, 1px `base-300` dividers. No zebra, no colored rows.

**Form:** Label = Inter `text-sm text-secondary`. Input = `bg-base-200 border-base-300 rounded-lg`. Focus = `border-base-content`.

**Footer:** `bg-base-200`. Minimal. Legal links only.

## Motion

- Hover lift: `hover:-translate-y-0.5 transition-all duration-200 ease-out`.
- Agent dot: opacity pulse only.
- No scroll animations, no parallax, no entrance effects.
- Respect `prefers-reduced-motion`: kill all transitions/animations.

## DaisyUI

- **DaisyUI is legacy.** Do not use it for new components.
- It remains temporarily as compatibility because 52 `.svelte` files still use DaisyUI classes.
- Migration: `docs/07-DESIGN/MIGRATION-DAISYUI.md`.
- No new `btn`, `card`, `input`, `navbar`, `badge`, `collapse`, `tabs`, `modal`, etc.
- If you touch a component, migrate its DaisyUI classes.

## Rules (non-negotiable)

**Do:**

- Semantic Paper Ledger tokens only.
- Paper + ink + matcha, one accent.
- Manrope → H1/H2, Inter → UI/body. Sin monospace.
- Borders for separation (1px `base-300`). Never shadows.
- Every section has a dominant artifact or data point.
- Lucide icons 20px in `text-secondary`.
- Mobile-first, only `lg:`.
- Radius: 8px controls, 16px cards/panels, full pills.
- Respect accessibility and contrast.

**Don't:**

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

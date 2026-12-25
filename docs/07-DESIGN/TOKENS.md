# Tokens — Paper Ledger

> Valores de referencia. La implementación real vive en `src/routes/layout.css`.
> Usar tokens semánticos; nunca colores raw de Tailwind.

## Color

| Token               | Hex referencia | Uso                                                   |
| ------------------- | -------------- | ----------------------------------------------------- |
| `base-100`          | `#F7F3EA`      | Fondo papel cálido                                    |
| `base-200`          | `#EFE9DE`      | Cards, contenedores, inputs                           |
| `base-300`          | `#D8D0C2`      | Bordes 1px                                            |
| `base-content`      | `#17130F`      | Texto principal, tinta sumi                           |
| `primary`           | `#17130F`      | CTA principal, mismo ink                              |
| `primary-content`   | `#F7F3EA`      | Texto sobre primary                                   |
| `secondary`         | `#635D54`      | Metadata, labels, helper text                         |
| `secondary-content` | `#F7F3EA`      | Texto sobre secondary                                 |
| `accent`            | `#5E7A65`      | Matcha apagado; agente, bullets activos, micro-acento |
| `accent-content`    | `#F7F3EA`      | Texto sobre accent                                    |
| `neutral`           | `#E7E0D4`      | Superficie elevada; máx 1 por página                  |
| `neutral-content`   | `#17130F`      | Texto sobre neutral                                   |
| `info`              | `#5B7C99`      | Estado informativo                                    |
| `success`           | `#5E7A65`      | Éxito                                                 |
| `warning`           | `#B58B4A`      | Aviso                                                 |
| `error`             | `#B43A2F`      | Error / beni                                          |
| `base-400`          | `#C9BFB0`      | Borde fuerte / énfasis                                |
| `base-500`          | `#E7E0D4`      | Superficie CTA banner                                 |

### Reglas de color

- `base-100` no es blanco; es papel.
- `base-content` no es negro; es tinta.
- `accent` es matcha; no usar verde fósforo anterior.
- `error` es beni; no usar rojo saturado.
- Prohibido: `bg-black`, `text-white`, `text-gray-*`, `bg-white/5`, `border-white/10`.
- Prohibido: dorado, amarillo metálico, gradientes, glass, blur, backdrop-filter.
- Prohibido: más de un acento por página.
- Prohibido: transparencias de superficie. Si se usa opacidad, solo en texto/bordes auxiliares.

## Superficies

| Elemento   | Regla                                                  |
| ---------- | ------------------------------------------------------ |
| Página     | `bg-base-100`, sin borde                               |
| Contenedor | `bg-base-200` + `border-base-300` 1px                  |
| Elevado    | `bg-neutral` + `border-base-300` 1px; máx 1 por página |
| Card       | `bg-base-200` + `border-base-300` 1px                  |
| Input      | `bg-base-200` + `border-base-300` 1px                  |
| Focus      | `border-base-content`                                  |
| Radius     | 8px controles, 16px cards/paneles, full pills          |
| Agent dot  | 6px circle; pills también usan full                    |

**Sin sombras. Sin glass. Sin transparencia. Separación = borde + espacio.**

## Espaciado

- Base 8px.
- Secciones: 96px mobile / 128–160px desktop.
- Contenedor: `max-w-5xl` o `max-w-6xl` centrado.
- Mobile-first; solo `lg:`.

## Motion

- `transition-all duration-200 ease-out`.
- Hover: `hover:-translate-y-0.5`.
- Flotación y parallax (cursor y scroll) solo en los márgenes del hero, en escritorio (ver `DESIGN.md`).
- Sin partículas ni efectos de entrada.
- **Por resolver:** `DESIGN.md` prohíbe animaciones al hacer scroll, pero `HowItWorks` cambia de paso al desplazarse y `EncapCase` reacciona al entrar en pantalla.
- `prefers-reduced-motion`: matar transiciones/animaciones.

## Iconos

- `@lucide/svelte`.
- 20px fijo.
- `text-secondary`.
- Nunca `text-accent`.
- Icon-only con `aria-label`.

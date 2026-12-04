# 07-DESIGN — Paper Ledger

> **Sistema visual oficial:** Paper Ledger / Japanese Editorial Light.
> **Source of truth:** `DESIGN.md` + `src/routes/layout.css`.
> **DaisyUI:** en retirada. No es parte del sistema. Ver `MIGRATION-DAISYUI.md`.

## Qué es Paper Ledger

Vanchi deja el dark-only y pasa a un **archivo editorial claro**: papel cálido, tinta sumi, espacio negativo, tipografía editorial y un único acento. La referencia no es “web japonesa” literal; es **wabi-sabi aplicado a producto digital**:

- `ma` — espacio negativo como estructura.
- `kanso` — simplicidad, quitar antes que añadir.
- `shizen` — materiales y texturas naturales, sin imitar clichés.
- `shibui` — sobriedad, belleza contenida.
- `yugen` — sugerir más que mostrar.

**No usar** como decoración: cerezos, torii, anime, kanji/katakana sin función, olas, grullas, rising sun.

## Documentos

| Archivo                | Contenido                                      |
| ---------------------- | ---------------------------------------------- |
| `README.md`            | Este documento: dirección, principios y reglas |
| `TOKENS.md`            | Paleta, superficies, radius, bordes, motion    |
| `TYPOGRAPHY.md`        | Tres voces, escala, reglas                     |
| `COMPONENTS.md`        | Navbar, CTA, cards, formularios, footer        |
| `MIGRATION-DAISYUI.md` | Plan de retirada de DaisyUI                    |
| `REFERENCES.md`        | Referencias aprobadas y qué tomar de cada una  |

## Golden rules

1. **Show, don't tell.** Un artefacto visual domina cada sección; el texto apoya.
2. **Papel, no blanco clínico.** `base-100` es papel cálido.
3. **Tinta, no negro puro.** `base-content` es sumi.
4. **Un solo acento.** Matcha por defecto; beni solo para error/alertas.
5. **Sin sombras, sin glass, sin gradientes, sin transparencias.**
6. **Separación con 1px borders y espacio**, nunca con sombras.
7. **Radius:** 8px controles, 16px cards/paneles, full pills. Agent dot 6px.
8. **Mobile-first, solo `lg:`.** Sin `md:`.
9. **No 3 cards idénticas en fila.** Si hay 3, deben tener jerarquía o datos distintos.
10. **No DaisyUI en código nuevo.** Si se toca un componente, migrar sus clases.
11. **Claridad para personas:** lenguaje directo, sin jerga técnica, sin etiquetas de terminal, sin `//`, sin mono, sin “SYSTEM”.

## Relación con el resto del repo

- `DESIGN.md` — fuente de verdad.
- `src/routes/layout.css` — tokens reales.
- `src/lib/components/ui/README.md` — componentes dual-layer.
- `docs/00-GUIDE/STACK-PATTERNS.md` — reglas de stack.
- `docs/02-FRONTEND/README.md` — rutas/componentes.
- `docs/00-GUIDE/CONTEXT.md` — contexto general.

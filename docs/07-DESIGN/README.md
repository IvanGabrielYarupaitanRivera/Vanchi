# 07-DESIGN — Clean Corporate

> **Dirección visual:** limpio, profesional, balanceado. Referencia primaria: Botpress.
> **Source of truth:** `DESIGN.md` + `src/routes/layout.css`.
> **DaisyUI:** en retirada. No es parte del sistema. Ver `MIGRATION-DAISYUI.md`.

## Qué es

Vanchi se ve como las empresas que venden IA a empresas: canvas cálido liso,
tipografía enorme, prueba inmediata y textura solo donde no estorba.

**Regla madre:** el texto siempre tiene zona garantizada. El fondo del texto es
papel liso — siempre. La textura vive en los bordes, al lado o debajo. Nunca
detrás de un titular.

## Documentos

| Archivo                | Contenido                                      |
| ---------------------- | ---------------------------------------------- |
| `README.md`            | Este documento: dirección, principios y reglas |
| `TOKENS.md`            | Paleta, superficies, radius, bordes, motion    |
| `TYPOGRAPHY.md`        | Dos voces, escala, reglas                      |
| `COMPONENTS.md`        | Header, hero, CTA, cards, prueba, formularios  |
| `MIGRATION-DAISYUI.md` | Plan de retirada de DaisyUI                    |
| `REFERENCES.md`        | Referencias aprobadas y qué tomar de cada una  |
| `PROMPTS-IMAGENES.md`  | Prompts de imágenes (revisar su estado)        |

## Golden rules

1. **Zona garantizada.** Texto siempre sobre papel liso. Textura en márgenes o aparte.
2. **Papel, no blanco clínico.** `base-100` es papel cálido.
3. **Tinta, no negro puro.** `base-content` es tinta.
4. **Un solo acento.** Matcha; segundo tono de titulares. Beni solo error/alertas.
5. **Sin sombras, sin glass, sin gradientes.**
6. **Separación con 1px borders y espacio**, nunca con sombras.
7. **Radius:** 8px controles, 16px cards/paneles, full pills. Agent dot 6px.
8. **Mobile-first, solo `lg:`.** Sin `md:`.
9. **Una prueba por encima del fold.** Rating, clientes o dato. Sin texto de relleno.
10. **No 3 cards idénticas en fila.** Jerarquía o datos distintos.
11. **No DaisyUI en código nuevo.** Si se toca un componente, migrar sus clases.
12. **Claridad para personas:** lenguaje directo, sin jerga técnica, sin etiquetas de terminal, sin `//`, sin mono, sin "SYSTEM".

## Relación con el resto del repo

- `DESIGN.md` — fuente de verdad.
- `src/routes/layout.css` — tokens reales.
- `src/lib/components/ui/README.md` — componentes dual-layer.
- `docs/00-GUIDE/STACK-PATTERNS.md` — reglas de stack.
- `docs/02-FRONTEND/README.md` — rutas/componentes.
- `docs/00-GUIDE/CONTEXT.md` — contexto general.

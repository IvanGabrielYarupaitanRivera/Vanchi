# Tipografía — Paper Ledger

## Tres voces

| Voz       | Fuente             | Uso                                                  |
| --------- | ------------------ | ---------------------------------------------------- |
| Editorial | **Newsreader**     | H1, H2, pull quotes                                  |
| Reading   | **Inter**          | Párrafos y cuerpo                                    |
| System    | **JetBrains Mono** | H3, nav, botones, labels, inputs, código, timestamps |

Opcional para contexto japonés: fallback **Noto Serif JP / Noto Sans JP**. No cargar si no se usa contenido japonés.

## Escala

| Nivel | Fuente         | Mobile              | Desktop              | Tracking  |
| ----- | -------------- | ------------------- | -------------------- | --------- |
| H1    | Newsreader     | `text-5xl`          | `lg:text-7xl`        | `-0.02em` |
| H2    | Newsreader     | `text-3xl`          | `lg:text-5xl`        | `-0.01em` |
| H3    | JetBrains Mono | `text-xl` uppercase | `text-2xl` uppercase | `0.15em`  |
| Body  | Inter          | `text-sm`           | `lg:text-base`       | normal    |
| Label | JetBrains Mono | `text-xs` uppercase | `text-xs` uppercase  | `0.18em`  |

## Reglas

- Body `line-height: 1.7`, max-width `60ch–68ch`.
- H3 siempre uppercase + tracking ancho; es etiqueta mecánica.
- Itálica permitida en **una palabra** por H1/H2; nunca en body.
- No mono para párrafos.
- No gradiente en texto.
- No más de 3 líneas de texto sin interrupción visual.
- El H1 puede ser grande, pero no gritar: la fuerza viene del espacio y la tinta, no del tamaño solo.
- No usar blanco puro ni negro puro.

# Tipografía — Paper Ledger

## Dos voces

| Voz        | Fuente      | Uso                                                |
| ---------- | ----------- | -------------------------------------------------- |
| Display    | **Manrope** | H1, H2, pull quotes                                |
| Reading/UI | **Inter**   | Body, H3, nav, botones, labels, inputs, timestamps |

Opcional para contexto japonés: fallback **Noto Sans JP**. No cargar si no se usa contenido japonés.

## Escala

| Nivel | Fuente  | Mobile                  | Desktop                  | Tracking  |
| ----- | ------- | ----------------------- | ------------------------ | --------- |
| H1    | Manrope | `text-5xl`              | `lg:text-7xl`            | `-0.02em` |
| H2    | Manrope | `text-3xl`              | `lg:text-5xl`            | `-0.01em` |
| H3    | Inter   | `text-xl` font-semibold | `text-2xl` font-semibold | normal    |
| Body  | Inter   | `text-sm`               | `lg:text-base`           | normal    |
| Label | Inter   | `text-xs` font-medium   | `text-xs` font-medium    | normal    |

## Reglas

- Body `line-height: 1.7`, max-width `60ch–68ch`.
- H3 en Inter semibold, caja normal. Sin etiquetas mecánicas.
- Itálica permitida en **una palabra** por H1/H2; nunca en body.
- Sin monospace en UI; tipografía humana.
- No gradiente en texto.
- No más de 3 líneas de texto sin interrupción visual.
- El H1 puede ser grande, pero no gritar: la fuerza viene del espacio y la tinta, no del tamaño solo.
- No usar blanco puro ni negro puro.

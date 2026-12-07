# 00-GUIDE — Guía principal

> Guía esencial que **todo agente (humano o IA) debe leer primero** antes de trabajar en Vanchi.

## Orden de lectura

1. `AGENTS.md`
2. `docs/01-PROJECT/POSICIONAMIENTO.md`
3. `docs/00-GUIDE/CONTEXT.md`
4. `docs/00-GUIDE/NAVIGATION.md`
5. `docs/00-GUIDE/WORKFLOW.md`
6. `docs/00-GUIDE/STACK-PATTERNS.md`
7. `docs/00-GUIDE/REGLAS-DEL-AGENTE.md`
8. `.agents/skills/` según tarea
9. `docs/00-GUIDE/LECCIONES-APRENDIDAS/` cuando aplique

## Archivos

| Archivo                 | Propósito                                     |
| ----------------------- | --------------------------------------------- |
| `CONTEXT.md`            | Stack, estado actual, estructura del proyecto |
| `NAVIGATION.md`         | Qué documentos leer según la tarea            |
| `WORKFLOW.md`           | Ciclo Spec → Code → Verify                    |
| `STACK-PATTERNS.md`     | Reglas obligatorias del stack                 |
| `REGLAS-DEL-AGENTE.md`  | Conducta ante incertidumbre técnica           |
| `LECCIONES-APRENDIDAS/` | Decisiones clave; 1 archivo = 1 lección       |

## No `.github`

Las reglas viven en `AGENTS.md` y `docs/00-GUIDE/`; las skills en `.agents/skills/`. No usar ni referenciar `.github`.

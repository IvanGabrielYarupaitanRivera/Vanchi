# 00-GUIDE — Guía principal

> Guía esencial que **todo agente (humano o IA) debe leer primero** antes de trabajar en Vanchi.

## Orden de lectura

1. `.agents/copilot-instructions.md`
2. `docs/00-GUIDE/CONTEXT.md`
3. `docs/00-GUIDE/NAVIGATION.md`
4. `docs/00-GUIDE/WORKFLOW.md`
5. `docs/00-GUIDE/STACK-PATTERNS.md`
6. `docs/00-GUIDE/REGLAS-DEL-AGENTE.md`
7. `.agents/skills/` según tarea
8. `docs/00-GUIDE/LECCIONES-APRENDIDAS/` cuando aplique

## Archivos

| Archivo | Propósito |
|---------|-----------|
| `CONTEXT.md` | Stack, estado actual, estructura del proyecto |
| `NAVIGATION.md` | Qué documentos leer según la tarea |
| `WORKFLOW.md` | Ciclo Spec → Code → Verify |
| `STACK-PATTERNS.md` | Reglas obligatorias del stack |
| `REGLAS-DEL-AGENTE.md` | Conducta ante incertidumbre técnica |
| `LECCIONES-APRENDIDAS/` | Decisiones clave; 1 archivo = 1 lección |

## No `.github`

Reglas de agente, workflow y skills viven en **`.agents/`**. No usar `.github/copilot-instructions.md`, `.github/workflows`, ni referenciar `.github`.

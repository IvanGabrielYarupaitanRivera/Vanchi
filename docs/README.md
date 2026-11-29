# Vanchi — Documentation Hub

> **Portal central de documentación.** Reemplaza cualquier flujo antiguo basado en `.github`.
> Workflow, instrucciones y skills para agentes viven en **`.agents/`**.
> Fuentes de verdad: `AGENTS.md`, `.agents/copilot-instructions.md`, `.agents/README.md`, `.agents/WORKFLOW.md`, `.agents/skills/`, `DESIGN.md`, `src/routes/layout.css`, `src/convex/_generated/ai/guidelines.md`.

## Empezar aquí

1. **`AGENTS.md`** — instrucciones raíz.
2. **`.agents/copilot-instructions.md`** — antes de codificar.
3. **`.agents/README.md`** — hub `.agents`, skills, no `.github`.
4. **`.agents/WORKFLOW.md`** — Spec → Code → Verify.
5. **`docs/00-GUIDE/CONTEXT.md`** — stack, estado actual, estructura.
6. **`docs/00-GUIDE/NAVIGATION.md`** — qué leer según tarea.
7. **`docs/00-GUIDE/STACK-PATTERNS.md`** — reglas obligatorias.
8. **`docs/ALIADAS.md`** — skills disponibles.

## Estructura

```
docs/
├── README.md                           # portal central
├── AGENT-QUICKSTART.md                 # reglas de oro para agentes
├── ALIADAS.md                          # skills y aliados IA; apunta a .agents/skills
├── CHEATSHEET.md                       # comandos, helpers, convenciones
├── CHANGELOG.md                        # historial de cambios significativos
├── 00-GUIDE/                           # guía principal
│   ├── README.md
│   ├── CONTEXT.md                      # contexto real del proyecto
│   ├── NAVIGATION.md                   # GPS documental
│   ├── WORKFLOW.md                     # Spec → Code → Verify
│   ├── STACK-PATTERNS.md               # reglas obligatorias
│   ├── REGLAS-DEL-AGENTE.md            # conducta del agente
│   └── LECCIONES-APRENDIDAS/           # 1 archivo = 1 lección
├── 01-PROJECT/                         # visión, roadmap
├── 02-FRONTEND/                        # rutas, componentes, patrones UI
├── 04-ARCHITECTURE/                    # overview, data-flow, ADR
├── 05-SETUP/                           # local-dev, env, integrations
├── 06-BUSINESS-RULES/                  # principios y reglas
├── 07-DESIGN/                          # referencia rápida de design system
└── 08-FILOSOFIA-AGENTE/                # filosofía del agente
```

> **Nota:** no existe `03-BACKEND` porque el backend vive en Convex dentro del mismo repo; la arquitectura Convex está en `src/convex/README.md`, `docs/04-ARCHITECTURE/`, `src/convex/_generated/ai/guidelines.md`, y skills `.agents/skills/convex*`. El salto `02` → `04` es intencional y no implica carpeta faltante.

## No `.github`

- No se usa `.github/copilot-instructions.md`.
- No se usa `.github/workflows`.
- No se guardan skills en `.github`.
- Instrucciones/workflow/skills → **`.agents/`**.
- `.github/copilot-instructions.md` fue reemplazado por **`.agents/copilot-instructions.md`**.

## Otros docs reales

| Archivo | Ubicación |
|---------|-----------|
| `AGENTS.md` | raíz |
| `.agents/copilot-instructions.md` | raíz `.agents` |
| `.agents/WORKFLOW.md` | raíz `.agents` |
| `.agents/skills/` | raíz `.agents` |
| `skills-lock.json` | raíz |
| `DESIGN.md` | raíz |
| `README.md` | raíz |
| `src/lib/components/ui/README.md` | UI Component Library |
| `src/convex/README.md` | backend Convex |
| `src/convex/_generated/ai/guidelines.md` | Convex generated, no editar |
| `tasks/` | specs activas |
| `tasks/archived/` | specs archivadas |

## Reglas documentales

- Español; Markdown; enlaces relativos; nombres MAYÚSCULA.
- No inventar versiones, rutas, componentes ni resultados.
- No documentar `.github`.
- No editar `src/convex/_generated/*`.
- Cambios significativos → `CHANGELOG.md`.
- Nueva lección → `00-GUIDE/LECCIONES-APRENDIDAS/YYYY-MM-DD-TITULO.md` + índice.
- Nueva skill → `.agents/skills/<skill>/SKILL.md` + `skills-lock.json` si se instala con CLI.

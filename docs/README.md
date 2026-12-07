# Vanchi — Documentation Hub

> **Portal central de documentación.**
> Fuentes de verdad: [`POSICIONAMIENTO.md`](./01-PROJECT/POSICIONAMIENTO.md) (negocio), `AGENTS.md` (agentes), `DESIGN.md` + `src/routes/layout.css` (diseño), `src/convex/_generated/ai/guidelines.md` (Convex).

## Empezar aquí

1. [`01-PROJECT/POSICIONAMIENTO.md`](./01-PROJECT/POSICIONAMIENTO.md) — qué es Vanchi.
2. `AGENTS.md` — instrucciones raíz.
3. [`00-GUIDE/CONTEXT.md`](./00-GUIDE/CONTEXT.md) — stack, estado actual, estructura.
4. [`00-GUIDE/NAVIGATION.md`](./00-GUIDE/NAVIGATION.md) — qué leer según la tarea.
5. [`00-GUIDE/STACK-PATTERNS.md`](./00-GUIDE/STACK-PATTERNS.md) — reglas obligatorias.
6. [`00-GUIDE/WORKFLOW.md`](./00-GUIDE/WORKFLOW.md) — Spec → Code → Verify.
7. [`ALIADAS.md`](./ALIADAS.md) — skills instaladas.

## Estructura

```
docs/
├── README.md                           # portal central
├── AGENT-QUICKSTART.md                 # reglas de oro para agentes
├── ALIADAS.md                          # skills instaladas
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
├── 01-PROJECT/                         # posicionamiento, visión, roadmap
├── 02-FRONTEND/                        # rutas, componentes, patrones UI
├── 04-ARCHITECTURE/                    # overview, data-flow, ADR
├── 05-SETUP/                           # local-dev, env, integrations, agentes
├── 06-BUSINESS-RULES/                  # principios y reglas
├── 07-DESIGN/                          # referencia rápida de design system
└── 08-FILOSOFIA-AGENTE/                # filosofía del agente
```

> **Nota:** no existe `03-BACKEND` porque el backend vive en Convex dentro del mismo repo; la arquitectura Convex está en `src/convex/README.md`, `docs/04-ARCHITECTURE/`, `src/convex/_generated/ai/guidelines.md`, y skills `.agents/skills/convex*`. El salto `02` → `04` es intencional y no implica carpeta faltante.

## Otros documentos

| Archivo                                  | Ubicación                   |
| ---------------------------------------- | --------------------------- |
| `AGENTS.md`, `README.md`, `DESIGN.md`    | raíz                        |
| `.agents/skills/`                        | skills instaladas           |
| `src/lib/components/ui/README.md`        | UI Component Library        |
| `src/convex/_generated/ai/guidelines.md` | Convex, generado, no editar |
| `tasks/`, `tasks/archived/`              | specs                       |

No se usa `.github`.

## Reglas documentales

- Español; Markdown; enlaces relativos; nombres MAYÚSCULA.
- No inventar versiones, rutas, componentes ni resultados.
- No documentar `.github`.
- No editar `src/convex/_generated/*`.
- Cambios significativos → `CHANGELOG.md`.
- Nueva lección → `00-GUIDE/LECCIONES-APRENDIDAS/YYYY-MM-DD-TITULO.md` + índice.
- Nueva skill → `.agents/skills/<skill>/SKILL.md` + `skills-lock.json` si se instala con CLI.

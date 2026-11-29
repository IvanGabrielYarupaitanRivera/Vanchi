# CONTEXT — Contexto del proyecto

> **LECTURA OBLIGATORIA — LEER PRIMERO ANTES DE CUALQUIER TAREA.**

## Identidad

**Vanchi** es el portafolio profesional de **Ivan Gabriel Yarupaitan Rivera**, desarrollador full-stack y consultor tecnológico. Es carta de presentación, vitrina de proyectos, canal de contacto, páginas de servicios/sectores/precios/metodología/soluciones legales, panel admin de conocimiento, y **asistente IA** con base de conocimiento propia.

## Stack tecnológico real

| Capa             | Tecnología                                                                                         |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Framework        | SvelteKit 2                                                                                        |
| UI runtime       | Svelte 5 (runes, snippets)                                                                         |
| Lenguaje         | TypeScript 5.x                                                                                     |
| Estilos          | Tailwind CSS v4                                                                                    |
| Componentes UI   | `src/lib/components/ui/` Dual-Layer + Tailwind v4; DaisyUI en retirada                             |
| Iconos           | `@lucide/svelte` 0.577.x                                                                           |
| Runtime / PM     | Bun 1.3.x                                                                                          |
| Backend          | Convex Cloud                                                                                       |
| Agente IA        | `@convex-dev/agent` v0.6+                                                                          |
| LLM Gateway      | Vercel AI Gateway                                                                                  |
| Modelo LLM       | `inception/mercury-2`                                                                              |
| Hosting frontend | Vercel adapter                                                                                     |
| Hosting backend  | Convex Cloud                                                                                       |
| SEO/GEO          | `static/llms.txt`, `static/llms-full.txt`, `sitemap.xml` dinámico                                  |
| Imágenes         | `@sveltejs/enhanced-img`; AVIF/WebP cuando aplique                                                 |
| Skills / agentes | `.agents/`, `.agents/skills/`, `.agents/copilot-instructions.md`, `.agents/WORKFLOW.md`, skills.sh |
| No usado         | `.github` para instrucciones/workflow/skills                                                       |

## Estructura real

```
Vanchi/
├── AGENTS.md
├── .agents/
│   ├── copilot-instructions.md
│   ├── README.md
│   ├── WORKFLOW.md
│   └── skills/
├── docs/
├── tasks/
├── src/
│   ├── convex/
│   │   ├── schema.ts                 # documentosV2
│   │   ├── admin.ts                  # validarPassword, verificarPassword
│   │   ├── agentV2/                  # agente minimalista
│   │   ├── entidades/documentosV2/   # CRUD queries + mutations
│   │   ├── convex.config.ts
│   │   └── _generated/               # generado, no editar
│   ├── lib/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/                   # Dual-Layer Component Library
│   │   │   ├── home/                 # AboutMe, Services, FeaturedProjects, CtaBanner, etc.
│   │   │   ├── chat/                 # ChatHeader, ChatInput, ChatSuggestions
│   │   │   ├── proyectos/
│   │   │   ├── servicios/
│   │   │   ├── sectores/
│   │   │   ├── precios/
│   │   │   ├── contacto/
│   │   │   ├── metodologia/
│   │   │   ├── ivan-yarupaitan-rivera/
│   │   │   ├── soluciones-legales/
│   │   │   ├── Header.svelte
│   │   │   ├── Footer.svelte
│   │   │   └── SEO.svelte
│   │   ├── server/convex.ts          # cliente Convex SSR
│   │   └── ...
│   └── routes/
│       ├── +layout.svelte
│       ├── +error.svelte
│       ├── layout.css
│       ├── (main)/                   # portfolio + admin
│       │   ├── +layout.svelte        # Header + Footer
│       │   ├── +page.svelte          # Home
│       │   ├── proyectos/
│       │   ├── servicios/
│       │   ├── sectores/
│       │   ├── precios/
│       │   ├── soluciones-legales/
│       │   ├── metodologia/
│       │   ├── contacto/
│       │   ├── ivan-yarupaitan-rivera/
│       │   ├── admin/login/
│       │   ├── admin/(protegido)/documentos/
│       │   ├── dev/
│       │   ├── transparencia/
│       │   ├── politica-de-privacidad/
│       │   ├── condiciones-del-servicio/
│       │   ├── eliminacion-de-datos-de-usuario/
│       │   ├── sitemap.xml/+server.ts
│       │   └── ...
│       └── (chat)/chat/              # asistente IA sin Header/Footer
├── static/llms.txt
├── static/llms-full.txt
├── DESIGN.md
├── package.json
├── bun.lock
├── skills-lock.json
├── svelte.config.js
├── vite.config.ts
└── vercel.json
```

## Fuentes de verdad

- **Agente:** `.agents/copilot-instructions.md`, `.agents/README.md`, `.agents/WORKFLOW.md`, `.agents/skills/`, `AGENTS.md`.
- **Diseño:** `DESIGN.md`, `src/routes/layout.css`, `docs/07-DESIGN/README.md`, `src/lib/components/ui/README.md`, `.agents/skills/vanchi-design-system/SKILL.md`.
- **Convex:** `src/convex/_generated/ai/guidelines.md`, `src/convex/README.md`, `src/convex/schema.ts`, `.agents/skills/convex*`.
- **Svelte:** `.agents/skills/svelte-code-writer`, `.agents/skills/svelte-core-bestpractices`, `.agents/skills/svelte5-best-practices`, `.agents/skills/sveltekit-convex-integration`, Svelte MCP.
- **No `.github`.**

## Identidad visual resumen

**Paper Ledger / Japanese Editorial Light**. Tokens reales en `src/routes/layout.css`. No sombras, no gradientes, no glass, no raw colors, radius máx 4px salvo agent dot.

| Token          | Hex referencia | Uso                                                     |
| -------------- | -------------- | ------------------------------------------------------- |
| `base-100`     | `#14191E`      | Fondo                                                   |
| `base-200`     | `#1A2127`      | Cards                                                   |
| `base-300`     | `#242B33`      | Bordes 1px                                              |
| `base-content` | `#EBEDF0`      | Texto                                                   |
| `primary`      | `#EBEDF0`      | Monocromo                                               |
| `secondary`    | `#8892A0`      | Metadata                                                |
| `accent`       | `#00C288`      | Agent dot + active ledger bullets + permitido en DESIGN |

Tipografía real: **Newsreader** H1/H2, **Inter** body, **JetBrains Mono** H3/nav/botones/labels/inputs/código/timestamps. Fuente completa: `DESIGN.md`.

## UI Component Library

`.agents/skills` + `src/lib/components/ui/` dual-layer: componentes importables + `.agent.md`. Componentes: `Hero`, `SystemStatus`, `CommandAction`, `DataBlock`, `SectionLayout`, `Dropdown`. No reescribir reglas visuales; usar snippets. No crear componentes UI sin pedido.

## Convex real

- Tabla única `documentosV2`; no RAG/vector search salvo ADR nueva.
- `agentV2` minimalista; tool `buscarDocumentos`.
- Admin CRUD `documentosV2`; password maestra `ADMIN_PASSWORD`; cookie `admin_session`.
- `AI_GATEWAY_API_KEY` en Convex Dashboard; nunca frontend.
- `src/convex/_generated/*` no editar.

## Estado actual

- Producción activa Vercel + Convex Cloud.
- Home incluye `CtaBanner` y assets AVIF en `src/lib/assets/images/home/ctaBanner/`.
- UI heroes migrados a `ui/Hero`.
- `find-skills` instalada en `.agents/skills/find-skills`.
- **Rediseño documental completo + `.agents`, sin `.github`.**
- `bun run check` baseline anterior: 0 errores/0 warnings antes de este rediseño docs.

## Enlaces

- `docs/README.md`
- `docs/00-GUIDE/NAVIGATION.md`
- `docs/00-GUIDE/STACK-PATTERNS.md`
- `docs/ALIADAS.md`
- `.agents/copilot-instructions.md`
- `.agents/WORKFLOW.md`
- `docs/CHANGELOG.md`

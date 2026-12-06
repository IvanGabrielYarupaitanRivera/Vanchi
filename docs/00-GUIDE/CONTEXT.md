# CONTEXT — Contexto del proyecto

> **LECTURA OBLIGATORIA — LEER PRIMERO ANTES DE CUALQUIER TAREA.**

## Identidad

**Vanchi** es una agencia que pone a trabajar empleados digitales (asistentes de IA) en las empresas, dirigida por **Ivan Gabriel Yarupaitan Rivera**. Fuente de verdad del negocio: [`../01-PROJECT/POSICIONAMIENTO.md`](../01-PROJECT/POSICIONAMIENTO.md). La web es vitrina de proyectos, canal de contacto, páginas de servicios/sectores/precios/metodología/soluciones legales, panel admin de conocimiento, y **asistente IA** con base de conocimiento propia.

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
| Skills / agentes | `.agents/skills/`, `AGENTS.md`, skills.sh |
| No usado         | `.github` para instrucciones/workflow/skills                                                       |

## Estructura real

```
Vanchi/
├── AGENTS.md
├── DESIGN.md
├── .agents/skills/                   # skills instaladas
├── docs/
├── tasks/
├── scripts/verify-agentic.mjs        # pruebas de compatibilidad con agentes
├── src/
│   ├── hooks.server.ts               # Markdown para agentes, 404 y rutas alternativas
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
│   │   │   ├── home/                 # HomeHero, ClientShowcase, HowItWorks, EncapCase, Sectors...
│   │   │   ├── chat/ proyectos/ servicios/ sectores/ precios/
│   │   │   ├── contacto/ metodologia/ ivan-yarupaitan-rivera/ soluciones-legales/
│   │   │   └── Header, Footer, PageEnd, ImageSlot, SEO
│   │   ├── constants/                # contact, projects, services
│   │   ├── data/projects/            # casos en TypeScript
│   │   ├── server/                   # convex.ts, agents/markdown.ts
│   │   └── services/ types/ utils/
│   └── routes/
│       ├── +layout.svelte, +error.svelte, layout.css
│       ├── (main)/                   # web pública + admin
│       └── (chat)/chat/              # asistente IA sin Header/Footer
├── static/                           # llms.txt, llms-full.txt, robots.txt
├── package.json, bun.lock, skills-lock.json
└── svelte.config.js, vite.config.ts, vercel.json
```

## Fuentes de verdad

- **Negocio:** `docs/01-PROJECT/POSICIONAMIENTO.md`.
- **Agente de código:** `AGENTS.md`, `docs/00-GUIDE/`, `.agents/skills/`.
- **Diseño:** `DESIGN.md`, `src/routes/layout.css`, `docs/07-DESIGN/README.md`, `src/lib/components/ui/README.md`.
- **Convex:** `src/convex/_generated/ai/guidelines.md`, `src/convex/schema.ts`, `.agents/skills/convex*`.
- **Svelte:** `.agents/skills/svelte*`, Svelte MCP.
- **No `.github`.**

> Versiones anteriores citaban `.agents/copilot-instructions.md`, `.agents/README.md` y `.agents/WORKFLOW.md`. No están en el repositorio ni en su historial. El flujo vigente es [`WORKFLOW.md`](./WORKFLOW.md).

## Identidad visual resumen

**Paper Ledger, dirección Clean Corporate** (tema claro). Tokens reales en `src/routes/layout.css`. Sin sombras, gradientes, glass ni colores raw. Radius: 8px controles, 16px cards/paneles, full pills y agent dot.

| Token          | Hex referencia | Uso                   |
| -------------- | -------------- | --------------------- |
| `base-100`     | `#F7F3EA`      | Fondo papel cálido    |
| `base-200`     | `#EFE9DE`      | Cards                 |
| `base-300`     | `#D8D0C2`      | Bordes 1px            |
| `base-content` | `#17130F`      | Texto, tinta          |
| `secondary`    | `#6F675C`      | Metadata              |
| `accent`       | `#5E7A65`      | Matcha: acento mínimo |

Tipografía: **Manrope** H1/H2, **Inter** UI/body. Sin monospace. Fuente completa: `DESIGN.md`.

## UI Component Library

`src/lib/components/ui/`, dual-layer: componente + `.agent.md`. Componentes: `Hero`, `SystemStatus`, `CommandAction`, `DataBlock`, `SectionLayout`, `Dropdown`. No crear componentes UI sin pedido.

## Convex real

- Tabla única `documentosV2`; no RAG/vector search salvo ADR nueva.
- `agentV2` minimalista; tool `buscarDocumentos`.
- Admin CRUD `documentosV2`; password maestra `ADMIN_PASSWORD`; cookie `admin_session`.
- `AI_GATEWAY_API_KEY` en Convex Dashboard; nunca frontend.
- `src/convex/_generated/*` no editar.

## Estado actual (2026-12-05)

- Rama de trabajo: `redesign/clean-corporate`, con cambios **sin commit**. Los cambios no están publicados en `vanchi.pro`.
- Rediseño de la web pública en curso. Portada: `HomeHero` (con visor de clientes), `HowItWorks`, `EncapCase`, `Sectors`, `AboutMe`, `FinalCta`.
- Compatibilidad con agentes implementada en local: [`COMPATIBILIDAD-AGENTES.md`](../05-SETUP/COMPATIBILIDAD-AGENTES.md).
- El prompt y la base de conocimiento del chat todavía presentan Vanchi como portafolio.

## Enlaces

- [Hub](../README.md)
- [Posicionamiento](../01-PROJECT/POSICIONAMIENTO.md)
- [Navegación](./NAVIGATION.md)
- [Reglas del stack](./STACK-PATTERNS.md)
- [Historial](../CHANGELOG.md)

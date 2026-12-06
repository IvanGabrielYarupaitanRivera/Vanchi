# STACK-PATTERNS — Reglas obligatorias del stack

> Todo código en Vanchi debe seguir estas reglas. Ignorarlas rompe consistencia, rendimiento o despliegue.
> **No `.github`.** Reglas de agente en `AGENTS.md`.

## 1. SvelteKit 5 runes

Usar SvelteKit 2 + Svelte 5.

✅ Siempre:

```svelte
<script lang="ts">
	let { name = 'default' } = $props();
	let count = $state(0);
	let doubled = $derived(count * 2);
</script>
```

❌ No usar Svelte 4:

- `export let`
- `$:`
- slots Svelte 4; usar `{@render children()}` + snippets
- stores `writable`/`derived` salvo justificación

Eventos: `onclick`, `oninput`, `onsubmit`. No `on:click`, `on:input`.

Svelte: si se crea/edita `.svelte`, `.svelte.ts`, `.svelte.js`, usar `svelte-code-writer` + Svelte MCP; no inventar runes/APIs.

## 2. TypeScript estricto

- `lang="ts"`.
- `interface` para props de componentes.
- Tipos explícitos en server endpoints.
- No `any`.
- No `$effect` + `.then()` para cargar datos.
- Preferir `resolve()` para rutas internas.
- Convex types generated; no editar `src/convex/_generated/*`.

## 3. Tailwind CSS v4

✅ Reglas:

- Solo tokens semánticos Paper Ledger para colores.
- No colores raw de Tailwind: `bg-black`, `text-yellow-500`, `text-gray-500`, etc.
- Mobile-first.
- Breakpoint único desktop: **solo `lg:`**. No `md:`.
- Contenedor `max-w-5xl` o `max-w-6xl` + `mx-auto`.
- Animaciones `transition-all duration-200 ease-out`.
- `prefers-reduced-motion`: matar transiciones/animaciones.

❌ No usar:

- `@apply`.
- colores hardcodeados.
- `duration-300`+.
- sombras `shadow-*`.
- radius fuera de la escala: 8px controles, 16px cards/panels, full pills y agent dot.
- gradientes/glass/blur/transparencias.

## 4. Paper Ledger tokens

Tokens semánticos: `base-100`, `base-200`, `base-300`, `base-content`, `primary`, `secondary`, `neutral`, `accent`, `info`, `success`, `warning`, `error`.

- `base-100` = papel cálido; no blanco puro.
- `base-content` = tinta sumi; no negro puro.
- `primary` = tinta.
- `secondary` = gris cálido.
- `neutral` = superficie elevada; máx 1 por página.
- `accent` = matcha; segundo tono de titulares, agent dot y micro-acentos que permita `DESIGN.md`.
- Utilidades Vanchi: `vanchi-container`, `vanchi-display`, `vanchi-reading`, `vanchi-eyebrow`, `vanchi-agent-dot`, `vanchi-hairline`.
- No sombras. No gradientes. No glass. No raw colors.
- **DaisyUI está en retirada:** no usar en código nuevo; ver `docs/07-DESIGN/MIGRATION-DAISYUI.md`.

## 5. UI Component Library

- `src/lib/components/ui/`.
- Dual-layer: componente + `.agent.md`.
- Leer README + `.agent.md`.
- Importar; no reescribir.
- Snippets para contenido.
- Componentes: `Hero`, `SystemStatus`, `CommandAction`, `DataBlock`, `SectionLayout`, `Dropdown`.
- No crear UI nueva sin pedido.

## 6. Convex

- Leer `src/convex/_generated/ai/guidelines.md`.
- No editar `src/convex/_generated/*`.
- Schema `documentosV2`; validators siempre.
- No `filter`; `withIndex`; bounded queries; no `.collect().length`.
- No `ctx.db` en actions.
- No `"use node"` con queries/mutations.
- No inventar auth OAuth; admin actual password maestra.
- No reintroducir RAG/vector sin ADR.

## 7. Imágenes

- `@sveltejs/enhanced-img`.
- Preferir **AVIF/WebP**; PNG/JPEG solo si no hay optimización.
- Organizar en `src/lib/assets/images/`.
- No imágenes decorativas innecesarias.
- No gradientes/glass en imágenes salvo `DESIGN.md`.

## 8. Despliegue Vercel

- `@sveltejs/adapter-vercel`.
- No Node-only APIs en edge/serverless.
- Sitemap prerenderizado en `src/routes/(main)/sitemap.xml/+server.ts`.
- `hooks.server.ts` no debe leer `event.url.search` al prerenderizar.
- Convex separado en Convex Cloud.
- No `.github` workflows; no añadir CI en `.github`.

## 9. Agente / skills

- No `.github`.
- Reglas en `AGENTS.md`; flujo en `docs/00-GUIDE/WORKFLOW.md`.
- Skills instaladas en `.agents/skills/`.
- `npx skills find [query]`; `npx skills add <owner/repo@skill>`.

## 10. Compatibilidad con agentes

- Si cambian servicios, precios o contacto, actualizar `static/llms.txt`, `static/llms-full.txt` y `src/lib/server/agents/markdown.ts`.
- Verificar con `bun run verify:agentic`.

# Compatibilidad con agentes

> **Fecha:** 2026-12-05
> **Contexto:** Corregir las fallas del informe de Is Agentic (78/100 en producción).

## Qué aprendimos

- En `hooks.server.ts`, leer `event.url.search` rompe el prerenderizado (`500 /sitemap.xml` en `bun run build`). Leerlo solo dentro de la rama que redirige.
- `bun run check` y el servidor de desarrollo no detectan ese error; la compilación sí.
- En Windows, `bun run build` falla al final con `EPERM ... symlink` en `adapter-vercel`. La compilación y el prerenderizado sí terminan.
- El espacio de nombres del sitemap usa `http://`, no `https://`.
- Un resultado local no es el puntaje oficial: hay que publicar y volver a escanear.

## Archivos afectados

- `src/hooks.server.ts`
- `src/routes/(main)/sitemap.xml/+server.ts`
- `scripts/verify-agentic.mjs`

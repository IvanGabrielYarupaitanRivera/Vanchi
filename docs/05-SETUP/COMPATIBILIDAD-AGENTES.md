# Compatibilidad con agentes de IA

> Referencia externa: [Is Agentic](https://is-agentic.com). Vercel opera la herramienta y Ora ejecuta las pruebas.

## Estado (2026-12-05)

| Entorno                            | Resultado                               |
| ---------------------------------- | --------------------------------------- |
| Producción `vanchi.pro`            | 78/100 en Is Agentic, sin estos cambios |
| Local (`redesign/clean-corporate`) | 10/10 en `verify:agentic`               |

Falta publicar y volver a escanear.

## Qué se implementó

| Prueba                   | Solución                                       | Archivo                                                    |
| ------------------------ | ---------------------------------------------- | ---------------------------------------------------------- |
| Markdown en la portada   | Negociación por `Accept`, con `Vary: Accept`   | `src/hooks.server.ts`, `src/lib/server/agents/markdown.ts` |
| 404 útil                 | Estado 404 con enlaces en Markdown             | los mismos                                                 |
| Cuándo usar el servicio  | Sección en `llms.txt`                          | `static/llms.txt`                                          |
| Datos de la organización | `contactPoint` y `address` en JSON-LD          | `src/lib/components/SEO.svelte`                            |
| Páginas de confianza     | Redirecciones `/about`, `/privacy`, `/contact` | `src/hooks.server.ts`                                      |

No está comprobado que el escáner acepte redirecciones como páginas de confianza.

## SEO y Lighthouse

- Google no usa `llms.txt` ni pide marcado especial para sus respuestas con IA: es SEO normal ([guía oficial](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). `llms.txt` se mantiene para otros agentes.
- La organización, el fundador y el sitio se describen solo en `SEO.svelte`; las páginas los citan por `@id`.
- `FAQPage` solo si las preguntas se ven en la página.
- Sin límite de texto en `robots` (`max-snippet:-1`): el límite también recorta las respuestas con IA.
- Títulos hasta 60 caracteres y descripciones hasta 155.
- Medir siempre la versión compilada (`vite preview`), no la de desarrollo.

## Verificar

```bash
bun run verify:agentic                          # servidor local en marcha
bun run verify:agentic https://www.vanchi.pro   # después de publicar
```

## Mantener

Al cambiar servicios, precios, casos o contacto, actualizar `static/llms.txt`, `static/llms-full.txt` y `markdown.ts`.

# 📜 CHANGELOG — Historial de cambios

> Registro cronológico de cambios significativos en el proyecto.

## ✍️ Cómo agregar una entrada

Copia y pega este bloque al inicio de la lista (después de esta sección) y complétalo:

```markdown
## YYYY-MM-DD

**Qué cambió:** [Descripción breve del cambio]

**Por qué:** [Razón del cambio]

**Archivos afectados:**

- `ruta/al/archivo` — [Propósito]
```

---

## Formato de cada entrada

| Campo                  | Qué escribir                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| **Qué cambió**         | Descripción en 1 línea, presente simple                                                                 |
| **Por qué**            | Contexto: problema que resolvía o decisión que se tomó                                                  |
| **Archivos afectados** | Lista de archivos con ruta relativa desde la raíz del proyecto. Incluir `tasks/*` si la spec se archivó |

## 2026-12-25 — Precio con IGV incluido

**Qué cambió:** El precio desde S/ 1,000 indica que incluye IGV en la página de precios, las condiciones del servicio, los datos para buscadores y los textos para agentes.

**Por qué:** El cliente debe saber cuánto pagará en total.

**Archivos afectados:**

- `src/lib/components/precios/PriceSheet.svelte`, `CaseFinder.svelte`, `src/routes/(main)/precios/+page.svelte` — Precio visible y datos estructurados
- `src/routes/(main)/condiciones-del-servicio/+page.svelte` — Precio y pagos
- `static/llms.txt`, `static/llms-full.txt`, `src/lib/server/agents/markdown.ts` — Textos para agentes
- `docs/01-PROJECT/POSICIONAMIENTO.md` — Decisión de precio

## 2026-12-25 — Logo nuevo

**Qué cambió:** El logo Sol y luna reemplaza a la V cursiva en el menú, el pie, la pestaña del navegador, los íconos de celular y las imágenes al compartir, incluidas las nueve de proyectos. En el inicio, su animación reemplaza al retrato en «Quién está detrás».

**Por qué:** La V con fondo degradado ya no correspondía con el diseño actual de la web.

**Archivos afectados:**

- `scripts/iconos.mjs` — Genera el logo y todos los íconos
- `src/lib/assets/icons/icon.svg`, `src/lib/assets/icons/logos/vanchi.svg`, `src/lib/assets/favicon.svg` — Logo
- `static/favicon.*`, `static/icons/*`, `static/pwa-*.png` — Íconos
- `static/images/og-vanchi.jpg`, `static/images/og-image.webp`, `static/images/proyectos/og-*.webp` — Imágenes al compartir
- `src/lib/components/Header.svelte`, `src/lib/components/Footer.svelte` — Tamaño del logo
- `src/lib/components/home/LogoAnimation.svelte`, `src/lib/components/home/AboutMe.svelte`, `src/lib/assets/video/*` — Animación del logo
- `DESIGN.md` — Reglas de uso del logo

## 2026-12-25

**Qué cambió:** Condiciones del servicio v3.0 (pago por hitos, código entregado al terminar de pagar, mantenimiento opcional sin permanencia). Los casos ya no muestran cifras sin verificar ni enlaces a sitios caídos. Chat y sectores sin «GaaS», y margen corregido en las páginas legales. Logos centrados en las tarjetas de casos. Página de precios rehecha: qué incluye y qué se paga aparte, tres preguntas que arman el mensaje de WhatsApp, pago por fases y qué pasa después de la entrega. Contacto con el logo de cada red y los pasos ilustrados. Ocho ilustraciones nuevas y textos más cortos en ambas páginas. Metodología rehecha con once ilustraciones, un tercio del texto y sin «GaaS». Hero de las páginas internas sin stickers, solo con nubes y parallax suave. Transición del header más fluida al bajar. SEO rehecho en todas las páginas: títulos, descripciones, datos estructurados, ícono e imagen al compartir. Tipografías propias e imágenes adaptadas al celular.

**Por qué:** Las condiciones anteriores contradecían `POSICIONAMIENTO.md`, que además prohíbe publicar métricas sin verificar.

**Archivos afectados:**

- `src/routes/(main)/condiciones-del-servicio/+page.svelte` — Condiciones nuevas
- `src/lib/data/projects/*.ts`, `src/lib/constants/projects.ts` — Resultados y enlaces
- `src/routes/(chat)/chat/+page.svelte`, `src/lib/components/chat/*`, `src/lib/components/sectores/*/Body.svelte` — Textos
- `src/lib/components/precios/*`, `src/routes/(main)/precios/+page.svelte`, `src/lib/constants/contact.ts` — Página de precios
- `src/lib/components/contacto/*`, `src/routes/(main)/contacto/+page.svelte`, `src/lib/assets/icons/network/SocialLogo.svelte` — Contacto y logos de redes
- `src/lib/assets/images/site/contacto-*.avif`, `precio-*.avif`, `docs/07-DESIGN/PROMPTS-IMAGENES.md` — Ilustraciones y sus prompts
- `src/lib/components/metodologia/Body.svelte`, `src/routes/(main)/metodologia/+page.svelte`, `static/llms.txt`, `site/metodo-*.avif` — Metodología
- `src/lib/components/Header.svelte` — Transición del header
- `src/lib/components/SEO.svelte`, `src/routes/**/+page.svelte`, `src/lib/data/projects/*.ts` — SEO y datos estructurados
- `src/app.html`, `src/routes/layout.css`, `src/lib/assets/fonts/*`, `src/lib/constants/images.ts`, `src/imagetools.d.ts` — Velocidad de carga
- `static/icons/*`, `static/favicon.*`, `static/images/og-vanchi.jpg`, `static/manifest.json`, `static/llms-full.txt` — Íconos, imagen al compartir y texto para agentes
- `src/routes/(main)/sectores/[sector]`, `servicios/[servicio]` — Eliminadas: respondían 200 a direcciones que no existen
- `src/lib/components/ui/Hero/*`, `site/hero-nubes-internas.avif`, `DESIGN.md` — Hero interno
- `src/lib/components/sectores/*/Body.svelte` — Desborde lateral a 1024 px
- `src/lib/components/proyectos/Body.svelte`, `project/NextCase.svelte` — Encuadre de los logos
- `src/routes/(main)/politica-de-privacidad/+page.svelte`, `eliminacion-de-datos-de-usuario/+page.svelte`, `transparencia/+page.svelte` — Margen y enlace de GitHub

## 2026-12-07

**Qué cambió:** Vanchi Corporation se define como empresa de tecnología e IA con tres líneas (software a medida, formación y productos propios), con misión y visión. El rumbo es dar cada vez más peso a los productos.

**Por qué:** Los clientes también llegan por software a medida y por clases, así que ambos deben verse; la meta a futuro son sistemas propios.

**Archivos afectados:**

- `docs/01-PROJECT/POSICIONAMIENTO.md`, `VISION.md`, `ROADMAP.md`, `README.md` — Definición, misión, visión y pendientes
- `README.md`, `docs/00-GUIDE/CONTEXT.md` — Descripción de Vanchi
- `docs/04-ARCHITECTURE/MOTOR-DE-PUESTOS.md` — Estado del stack
- `docs/04-ARCHITECTURE/ADR.md` — ADR-017 reemplaza a ADR-015
- `src/routes/(main)/precios/`, `soluciones-legales/`, `metodologia/`, `(chat)/chat/`, `src/lib/components/precios/`, `soluciones-legales/PhaseDetails.svelte`, `src/lib/server/agents/markdown.ts`, `static/llms*.txt` — Precio desde S/ 1,000; se retira la landing page mensual
- `docs/01-PROJECT/` — Voz, condiciones del software, formación, sectores, puestos y prioridad; misión y visión aprobadas
- `docs/08-FILOSOFIA-AGENTE/README.md`, `docs/06-BUSINESS-RULES/CORE-PRINCIPLES.md`, `docs/00-GUIDE/LECCIONES-APRENDIDAS/README.md`, `tasks/README.md` — Coherencia con lo anterior

---

## 2026-12-05

**Qué cambió:** Vanchi se define como agencia de empleados digitales; deja de presentarse como portafolio personal. Se añade compatibilidad con agentes (Markdown, `llms.txt`, `verify:agentic`).

**Por qué:** Nuevo posicionamiento del negocio.

**Archivos afectados:**

- `docs/01-PROJECT/POSICIONAMIENTO.md` — Fuente de verdad del negocio
- `src/hooks.server.ts`, `static/llms.txt`, `scripts/verify-agentic.mjs` — Compatibilidad con agentes
- `src/lib/components/**`, `src/routes/**` — Rediseño Clean Corporate de la web pública (en curso)
- `docs/**`, `AGENTS.md` — Revisión completa de la documentación

---

## 2026-06-23

**Que cambio:** UI Component Library: Hero profile level con imagen + migracion de todas las rutas del portafolio.

**Por que:** Se completo la migracion de las 15 rutas a ui/Hero/, se agrego el nivel profile con estructura identica a primary + columna de imagen.

**Archivos afectados:**

- `src/lib/components/ui/Hero/Hero.svelte` — Nuevo nivel profile con imagen
- `src/lib/components/ui/Hero/Hero.agent.md` — Documentacion actualizada
- `src/routes/(main)/ivan-yarupaitan-rivera/+page.svelte` — Migrado a ui/Hero level=profile
- `src/routes/(main)/proyectos/+page.svelte` — Migrado a ui/Hero level=secondary
- `src/lib/components/ivan-yarupaitan-rivera/Hero.svelte` — Eliminado
- `src/lib/components/proyectos/Hero.svelte` — Eliminado

## 2026-06-22

**Que cambio:** Chat visual redesign + Admin docs redesign + ChatMessages eliminado.

**Por que:** Chat tenia 23 violaciones de diseno detectadas. Admin docs necesitaba identidad The Invisible Ledger.

**Archivos afectados:**

- `src/lib/components/chat/ChatInput.svelte` — Mobile coarse pointer detection
- `src/lib/components/chat/ChatMessages.svelte` — Eliminado (no usado)
- `src/routes/(main)/admin/(protegido)/documentos/+page.svelte` — Redisenado

## 2026-06-21

**Que cambio:** Dual-Layer Component Architecture + UI Component Library.

**Por que:** Sistema de componentes importables con documentacion para agentes IA.

**Archivos afectados:**

- `src/lib/components/ui/README.md` — Arquitectura Dual-Layer
- `src/lib/components/ui/Hero/` — Hero.svelte + Hero.agent.md
- `src/lib/components/ui/SystemStatus/` — SystemStatus.svelte + .agent.md
- `src/lib/components/ui/CommandAction/` — CommandAction.svelte + .agent.md
- `src/routes/(main)/dev/` — Dev routes para UI components
- `tasks/archived/todo-ui-components.md` — Especificacion

## 2026-06-20

**Que cambio:** Footer y Header con editorial Gemini rewrite.

**Por que:** Se aplico rewrite editorial de Gemini (indices numerados, E-E-A-T badge, // INDEX.SRC, // LEGAL.PRT).

**Archivos afectados:**

- `src/lib/components/Header.svelte` — Gemini rewrite
- `src/lib/components/Footer.svelte` — Gemini rewrite, E-E-A-T badge

## 2026-06-19

**Que cambio:** SEO/GEO audit + Chat copy rewrite + 3 sub-rutas de servicios con contenido real.

**Por que:** Correccion de voseo, keywords regionales, GaaS en body visible.

**Archivos afectados:**

- `src/lib/components/servicios/agentes-ia/Body.svelte` — Contenido real
- `src/lib/components/servicios/automatizacion/Body.svelte` — Contenido real
- `src/lib/components/servicios/consultoria/Body.svelte` — Contenido real
- `src/routes/(chat)/chat/+page.svelte` — Chat copy rewrite

## 2026-06-17

**Que cambio:** Lecciones aprendidas (Convex sync dev→prod, GaaS metodologia, resolve() rutas dinamicas, sitemap lastmod, Vercel redirects 301).

**Por que:** Documentar decisiones tecnicas y patrones descubiertos durante el desarrollo.

**Archivos afectados:**

- `docs/00-GUIDE/LECCIONES-APRENDIDAS/` — 5 nuevas lecciones
- `src/routes/(main)/sitemap.xml/+server.ts` — lastmod actualizado
- `vercel.json` — 9 redirecciones 301
- `src/convex/entidades/documentosV2/literals.ts` — Literal "gaas" agregado

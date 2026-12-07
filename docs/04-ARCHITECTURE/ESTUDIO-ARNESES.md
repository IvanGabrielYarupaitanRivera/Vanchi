# Estudio: arneses para los empleados digitales

> Fecha: 2026-12-05. Estado: **estudio con recomendación; la decisión sigue pendiente.**
> Las versiones y el estado de cada proyecto cambian rápido: volver a comprobarlos antes de decidir.

## La necesidad

Un mismo puesto debe poder venderse a muchas empresas (ver [POSICIONAMIENTO](../01-PROJECT/POSICIONAMIENTO.md)). Eso pide: datos separados por empresa, canales como WhatsApp, aprobación humana, conversaciones que sobreviven a fallos y medición de consumo.

## Comparación

| Opción                                                                                 | Versión npm                        | Qué aporta                                                                                                                                                                                                      | Qué cuesta o falta                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Convex Agent](https://github.com/convex/agent)                                        | `@convex-dev/agent` 0.7.11         | Hilos y mensajes en la base de datos, [aprobación de herramientas](https://docs.convex.dev/agents/tool-approval), [respuestas de una persona](https://docs.convex.dev/agents/human-agents), registro de consumo | No encontré una guía de multiempresa: la separación la ponemos nosotros. 0.7 pide `ai` 7 y `convex` 1.46 o superior; este repo usa 0.6                                                                     |
| [Eve (Vercel)](https://github.com/vercel/eve)                                          | `eve` 1.9.0                        | El agente es una carpeta (instrucciones, herramientas, skills, canales, horarios), patrones de multiempresa, canales como Twilio y WhatsApp por adaptador, evals                                                | Fuera de Vercel hay que operar [servidor y almacenamiento](https://github.com/vercel/eve/tree/main/docs/guides/deployment); al subir de versión de Eve autoalojado, las sesiones anteriores no se reanudan |
| [Pi Durable en Cloudflare](https://developers.cloudflare.com/agents/harnesses/pi/)     | `@earendil-works/pi-durable` 1.8.0 | Mínimo y moldeable, se recupera de caídas, cada sesión en un Durable Object, pausas para aprobación con `beforeTool`                                                                                            | [Experimental](https://earendil.com/posts/pi-durable/): la API puede cambiar. `agents` fija Pi en `~1.6.1`. Panel, datos de negocio y canales los construimos nosotros                                     |
| [OpenCode en Cloudflare](https://developers.cloudflare.com/agents/harnesses/opencode/) | `@opencode/sdk` 2.4.5              | OpenCode 2.0 dentro de un Durable Object, MCP y plugins                                                                                                                                                         | Experimental y nacido como agente de programación                                                                                                                                                          |

## Experiencia propia

- Convex Agent: chat de vanchi.pro y Sofía (ENCAP).
- Eve: un agente personal autoalojado.
- Pi Durable: prueba aprobada en octubre de 2026 y migración en curso de ese agente personal.

## Recomendación (por confirmar)

> Posterior a esta sección: si cada empleado debe tener su propia computadora, ver la propuesta [MOTOR-DE-PUESTOS](./MOTOR-DE-PUESTOS.md), que cambia el motor a Cloudflare y deja Convex como administración.

1. **No crear un arnés propio.** La flexibilidad que se vende está en una capa nuestra: la **ficha de puesto**, guardada como datos por empresa (instrucciones, conocimiento, herramientas, qué requiere aprobación, canales, límites, forma de medir).
2. **Base inicial: Convex Agent**, porque ya hay un puesto funcionando sobre él y trae la base de datos.
3. **Pi Durable** queda para puestos que trabajen solos en tareas largas; seguir su madurez.
4. Tomar de Eve la idea de describir un puesto como instrucciones, herramientas, skills, canales y horarios.
5. Primer paso: extraer la ficha de puesto a partir de Sofía y probarla con una segunda empresa.

## Qué se comenta y qué se usa (consultado el 2026-12-05)

Fuentes: Reddit y X (desde el navegador del usuario con Browse), Hacker News, npm y GitHub. Las descargas incluyen instalaciones automáticas y dependencias: sirven como señal, no como número de usuarios.

| Paquete                          | Descargas npm en la última semana |
| -------------------------------- | --------------------------------- |
| `ai` (Vercel AI SDK)             | 46,3 millones                     |
| `@anthropic-ai/claude-agent-sdk` | 20,5 millones                     |
| `@langchain/langgraph`           | 5,1 millones                      |
| `agents` (Cloudflare)            | 3,6 millones                      |
| `@mastra/core`                   | 3,5 millones                      |
| `@openai/agents`                 | 2,3 millones                      |
| `eve`                            | 1,9 millones                      |
| `@earendil-works/pi-durable`     | 1,7 millones                      |
| `@flue/runtime`                  | 0,6 millones                      |
| `@convex-dev/agent`              | 0,6 millones                      |

- Los agentes duraderos son tema activo: el [anuncio de Pi Durable en Hacker News](https://news.ycombinator.com/item?id=49925969) tuvo gran repercusión, con comentarios sobre su complejidad y la falta de aislamiento incluido.
- Un [resumen publicado en X](https://x.com/JoshARosen/article/2092579404735988149) sostiene que los arneses están convergiendo en las mismas piezas (instrucciones, herramientas, skills, MCP, aprobaciones).
- [Mastra](https://mastra.ai/llms.txt) es la alternativa más fuerte a probar: TypeScript, adaptador [Convex](https://mastra.ai/integrations/databases/convex.md) y canal [WhatsApp](https://mastra.ai/integrations/channels/whatsapp.md). Sus carpetas `ee/` (por ejemplo, autenticación avanzada) tienen [otra licencia](https://github.com/mastra-ai/mastra/blob/main/LICENSE.md). En Hacker News hay elogios y también quejas por ser muy opinado.
- [Flue](https://github.com/withastro/flue) está orientado a agentes autónomos con entorno de trabajo.
- OpenClaw y Hermes son muy populares como agentes personales; no los veo como base de un producto para muchas empresas.

### Reddit y X

Muestra pequeña, no un consenso.

- Meta Business Agent: opiniones mezcladas. En [r/NegociosArgentina](https://www.reddit.com/r/NegociosArgentina/comments/1y5jb9k/) alguien lo desactivó por respuestas pobres y otros recomiendan darle contexto o usarlo para sugerir respuestas. En [r/WhatsappBusinessAPI](https://www.reddit.com/r/WhatsappBusinessAPI/comments/1x1qfy4/) se advierte que calla cuando otra bandeja escribe en el chat, hasta que se le devuelve el control. Un [negocio reporta bloqueos de cuenta](https://www.reddit.com/r/WhatsappBusinessAPI/comments/1ycbipz/) tras activarlo (causa no comprobada). En X hay publicaciones que lo presentan como un empleado de soporte barato.
- Aprobaciones: una [prueba publicada en r/AI_Agents](https://www.reddit.com/r/AI_Agents/comments/1xoqoyq/) afirma que una acción aprobada se ejecutó dos veces tras una caída en LangGraph, Pydantic AI y OpenAI Agents SDK. No se probó con Convex Agent. Regla para la ficha de puesto: registrar cada acción antes de ejecutarla, con una clave que impida repetirla.
- En X, con las búsquedas hechas, aparecieron sobre todo Mastra y Pi Durable; de Convex, proyectos construidos sobre la plataforma.

## WhatsApp: costos y competencia de Meta

Según la [página oficial de precios](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing):

- Desde el 1 de octubre de 2026 los mensajes de servicio se cobran a partir del 1.001 de cada mes por número. Sin método de pago, los que superen el nivel gratuito no se entregan.
- Meta ofrece su propio **Meta Business Agent**, a US$2 por millón de tokens (Meta estima 4 a 5 centavos por mensaje).
- Según [TechCrunch](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/), responde preguntas, recomienda productos, agenda citas, califica interesados y deriva a una persona. No se verificó su disponibilidad ni sus condiciones en Perú.

Implicación: una recepcionista o asesora de ventas básica compite con Meta. Vanchi debe diferenciarse en el trabajo dentro de los sistemas de la empresa, la supervisión y el acompañamiento.

## Referencia de mercado: Dodge AI

[getdodge.ai](https://www.getdodge.ai/) ofrece agentes que mantienen y modernizan sistemas ERP de grandes empresas (SAP y otros). Hoy no es competencia directa: otro cliente, otro problema y otra escala. Sus cifras son declaradas por ellos.

- **Sirve como referencia:** casos de uso concretos, capa de contexto compartida, aprobación humana antes de cambiar algo, presentar el agente como un compañero de equipo.
- **No copiar:** métricas que no podamos demostrar, lenguaje corporativo, foco en ERP.

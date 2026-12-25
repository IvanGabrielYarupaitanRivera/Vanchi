# 🔗 INTEGRATIONS — Servicios externos

> Servicios externos con los que el proyecto Vanchi está integrado.

---

## Vercel (Hosting frontend)

| Ítem          | Detalle                                                       |
| ------------- | ------------------------------------------------------------- |
| **Propósito** | Hosting del frontend SvelteKit, SSR, CDN, deploys automáticos |
| **Adapter**   | `@sveltejs/adapter-vercel`                                    |
| **Plan**      | Gratuito (Hobby)                                              |
| **Deploy**    | Automático desde GitHub (push a main)                         |

### URL del sitio

```
https://www.vanchi.pro
```

---

## Convex (Backend IA + Base de datos)

| Ítem            | Detalle                                                                |
| --------------- | ---------------------------------------------------------------------- |
| **Propósito**   | Backend serverless: agente IA, tabla documentosV2, autenticación admin |
| **Componentes** | `@convex-dev/agent` v0.6+                                              |
| **Plan**        | Gratuito (Generoso tier gratis)                                        |
| **Dashboard**   | `dashboard.convex.dev` (proyecto: personal-ivan/vanchi)                |

### Variables de entorno en Convex Dashboard

| Variable           | Propósito                              |
| ------------------ | -------------------------------------- |
| `OPENCODE_API_KEY` | API key de OpenCode Go (LLM calls)     |
| `ADMIN_PASSWORD`   | Contraseña maestra para el panel admin |

---

## OpenCode Go (LLM)

| Ítem                 | Detalle                                      |
| -------------------- | -------------------------------------------- |
| **Propósito**        | Modelos de IA del chat                       |
| **Modelo principal** | `muse-ember-1.1`, razonamiento mínimo        |
| **URL base**         | `https://opencode.ai/inference/go/openai/v1` |
| **Configuración**    | `src/convex/agentV2/config/modelo.ts`        |

---

## Is Agentic (auditoría externa)

Sin integración en el código. Ver [`COMPATIBILIDAD-AGENTES.md`](./COMPATIBILIDAD-AGENTES.md).

---

## GitHub (Control de versiones)

| Ítem                 | Detalle                       |
| -------------------- | ----------------------------- |
| **Propósito**        | Repositorio del código fuente |
| **Branch principal** | `main`                        |

---

## Servicios NO integrados (a propósito)

| Servicio                  | Razón                                       |
| ------------------------- | ------------------------------------------- |
| Base de datos tradicional | Convex reemplaza DB + backend               |
| CMS                       | Contenido gestionado en código + CRUD admin |
| Auth externo              | Autenticación simple por contraseña maestra |

# 🔄 DATA-FLOW — Flujos de datos

> Cómo viajan los datos desde que el usuario hace un request hasta que ve el resultado renderizado.

---

## Flujo general (SSR + WebSocket)

### SSR (páginas estáticas)

```
1. NAVEGADOR                 2. SVELTEKIT SERVER
   hace request                  recibe la petición
   GET /proyectos/encap     →   identifica la ruta
                                  │
                                  ▼
                             3. +PAGE.TS (load)
                                ProjectService.getById("encap")
                                  │
                                  ▼
                             4. DATA LAYER
                                lib/data/projects/encap.ts
                                Retorna: { project }
                                  │
                                  ▼
                             5. +PAGE.SVELTE
                                Recibe data via $props()
                                Renderiza componentes
                                  │
                                  ▼
                             6. HTML + CSS
                                Enviado al navegador
                                  │
                                  ▼
                             7. NAVEGADOR
                                Renderiza (SSR)
                                Hidrata (interactividad)
```

### WebSocket (asistente IA / CRUD en tiempo real)

```
1. CLIENTE (SvelteKit)            2. CONVEX CLOUD
   useQuery(api.modulo.query, {})  →   Abre WebSocket
                                      Ejecuta query
                                      Retorna datos iniciales
                                      │
                                      ▼
                                  Suscripción reactiva
                                  Si datos cambian → push automático
                                      │
                                      ▼
   $state se actualiza solo        ←   Recibe nuevo snapshot
   (sin recargar página)
```

---

## Flujo de datos por ruta

### Home (`/`)

```
+page.svelte            → SEO + JSON-LD
├── HomeHero.svelte     → estático; incluye ClientShowcase (clientes definidos en el componente)
├── HowItWorks.svelte   → tres pasos; StepScene
├── EncapCase.svelte    → estático; EncapSalesScene
├── Sectors.svelte      → estático
├── AboutMe.svelte      → estático
└── FinalCta.svelte     → estático
```

### Petición de un agente

```
GET → hooks.server.ts
├── ruta alternativa (/about, /pricing…)  → 308
├── "/" pidiendo text/markdown            → lib/server/agents/markdown.ts
├── 404 pidiendo text/markdown            → Markdown con enlaces
└── resto                                 → HTML con Vary: Accept
```

### Proyectos - Detalle (`/proyectos/[projectId]`)

```
1. URL: /proyectos/encap
2. +page.ts (load)
   ├── params.projectId = "encap"
   ├── ProjectService.getById("encap")
   │   └── Busca en lib/data/projects/index.ts
   │       └── Retorna objeto del proyecto
   └── Retorna { project }
3. +page.svelte recibe { data }
   └── Pasa data.project a subcomponentes:
       ├── Context.svelte     → project.context
       ├── Role.svelte        → project.role
       ├── Solution.svelte    → project.solution
       ├── UI.svelte          → project.ui
       ├── Tech.svelte        → project.tech
       ├── Research.svelte    → project.research
       ├── Results.svelte     → project.results
       └── Assets.svelte      → project.assets
```

### Sitemap (`/sitemap.xml`)

```
1. Ruta prerendered (prerender = true)
2. +server.ts (GET)
   ├── Combina rutas estáticas + slugs de projectsData
   ├── Genera XML con <url>, <loc>, <changefreq>, <priority>
   └── Retorna Response con Content-Type: application/xml
```

### Otras rutas estáticas

Todas las siguientes rutas tienen datos estáticos definidos directamente en sus componentes o páginas. No requieren `load()` ni data layer:

| Ruta                               | Archivo                                        | Tipo de datos                                |
| ---------------------------------- | ---------------------------------------------- | -------------------------------------------- |
| `/soluciones-legales`              | `soluciones-legales/+page.svelte`              | Contenido estático + componentes específicos |
| `/ivan-yarupaitan-rivera`          | `ivan-yarupaitan-rivera/+page.svelte`          | Contenido estático en el componente          |
| `/precios`                         | `precios/+page.svelte`                         | Contenido estático + componentes de precios  |
| `/politica-de-privacidad`          | `politica-de-privacidad/+page.svelte`          | Contenido estático                           |
| `/condiciones-del-servicio`        | `condiciones-del-servicio/+page.svelte`        | Contenido estático                           |
| `/eliminacion-de-datos-de-usuario` | `eliminacion-de-datos-de-usuario/+page.svelte` | Contenido estático                           |

---

## Data layer interno

```
lib/
├── data/
│   └── projects/
│       ├── index.ts                → Exporta projectsData (Record<string, Project>)
│       ├── encap.ts                → Proyecto: Encap
│       ├── colegio-educere.ts      → Proyecto: Colegio Educere
│       ├── diapis.ts               → Proyecto: Diapis
│       ├── farmape.ts              → Proyecto: Farmape
│       ├── junin360.ts             → Proyecto: Junín360
│       ├── mediroosevelt.ts        → Proyecto: Med Roosevelt
│       ├── molaric.ts              → Proyecto: Molaric
│       ├── obstetraconecta.ts      → Proyecto: ObstetraConecta
│       └── peralta-asociados.ts    → Proyecto: Peralta Asociados
├── services/
│   └── projects.service.ts         → ProjectService.getById(slug)
├── types/
│   └── project.ts                  → Interfaz Project
└── constants/
    ├── contact.ts                  → WhatsApp, correo y redes
    ├── projects.ts                 → Constantes de proyectos (listado /proyectos)
    └── services.ts                 → Constantes de servicios
```

---

## Flujo de error

```
1. URL inválida o proyecto inexistente
2. +page.ts detecta !project
3. throw error(404, { message })
4. SvelteKit renderiza +error.svelte
5. Usuario ve pagina de error personalizada
```

---

## Flujo Convex: Chat (Agente V2)

```
1. La persona pregunta → mutation conversations.enviar({ threadId?, clave, pregunta })
   ├── Crea la conversación si no existe; guarda la pregunta
   └── Programa responder (internalAction): el agente busca documentos, elige un gráfico y escribe
2. La página está suscrita → useQuery conversations.ver({ threadId, clave })
   └── Turno[]: pregunta, estado, pasos reales, texto y gráfico
3. Turno.svelte muestra los pasos, el texto palabra por palabra y el gráfico
```

- **Memoria:** `threadId` y `clave` quedan en `localStorage` (`vanchi-chat`). La `clave` es un secreto aleatorio; sin ella `ver` devuelve `null`.
- **Gráficos:** el modelo llama a una tool y la web dibuja. Precios, plazos e imágenes viven en `lib/components/chat/graficos/`, nunca los escribe el modelo.
- **Sugerencia:** al terminar la respuesta, `agentV2/sugerencia.ts` pide al modelo lo próximo que la persona podría decir y lo guarda en `sugerenciasChat`. Aparece en gris dentro del cuadro: Tab lo acepta, Enter lo envía. Si falla, el chat sigue sin él.
- **Detener:** marca como fallido el mensaje pendiente; el agente deja de escribir.
- **Fallo o 45 s sin respuesta:** se ofrece WhatsApp.
- **Resumen:** action `conversations.resumir`. La persona lo edita y lo envía ella.

### Admin CRUD con Convex

```

LISTAR (reactivo WebSocket)
useQuery(api.entidades.documentosV2.queries.listar)
├── Suscripcion WebSocket
├── Retorna documentos[]
└── Se actualiza solo cuando cambian los datos

CREAR (mutacion)
form action → mutation: api.entidades.documentosV2.mutations.crear({ data, password })
├── Validar password
├── Insertar en tabla documentosV2
├── Invalidar cache de queries (reactivo)
└── Redirect a /admin/documentos

EDITAR (SSR + mutacion)
+page.server.ts → convex.query(obtener, { id }) // SSR para pre-cargar datos
form action → mutation: api.entidades.documentosV2.mutations.actualizar({ id, data, password })

ELIMINAR (mutacion)
form action → mutation: api.entidades.documentosV2.mutations.eliminar({ id, password })

```

```

```

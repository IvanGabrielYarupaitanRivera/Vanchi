# 🌳 Árbol de Keywords — Vanchi v2 (BOFU + Pain-Point)

> **Fecha:** 2026-06-17
> **Última actualización:** 2026-06-23
> **Versión:** 3.0
> **Basado en:** Doble feedback de Gemini + GaaS + E-E-A-T + Pain-Point SEO
> **Principio:** Cada página lidera con el dolor del cliente, no con la tecnología.
> **Anti-patrón:** "Síndrome del Ingeniero" — vender el CÓMO en vez del PARA QUÉ.

---

## ✅ Estado de implementación

| Prioridad | Acción                                                           | Estado                            |
| --------- | ---------------------------------------------------------------- | --------------------------------- |
| 1         | Refinar títulos/metas/H1 con lenguaje pain-point                 | ✅ Completado                     |
| 2         | Home: H1 "Tu empresa debería funcionar sola"                     | ✅ Completado                     |
| 3         | JSON-LD E-E-A-T en todas las páginas                             | ✅ Completado                     |
| 4         | Páginas individuales de proyecto con narrativa problema→solución | ✅ Completado                     |
| 5         | `/servicios` + sub-rutas con pain-point                          | ✅ Completado                     |
| 6         | `/sectores/salud`, `/legal`, `/educacion`                        | ✅ Completado                     |
| 7         | Sistema `/preguntas/[slug]`                                      | ⏸ En planificación (spec aparte) |
| 8         | Backlinks externos a `/metodologia` para validación GEO          | ⏸ No es código (outreach)        |
| 9         | Molaric como caso de aprendizaje honesto                         | ✅ Completado                     |
| 10        | `/chat` con JSON-LD WebApplication + FAQPage                     | ✅ Completado                     |
| 11        | Link a `/metodologia` en ENCAP y Molaric                         | ✅ Completado                     |

> ✅ **Nota:** Este árbol está completamente definido y la mayoría de acciones ya están implementadas en código. Solo queda pendiente el sistema `/preguntas/[slug]` (spec aparte) y los backlinks externos (trabajo de outreach).

---

## Filosofía

```
❌ ANTES:  "Vendo agentes de IA con GaaS"         ← centrado en tecnología
❌ ANTES:  "Soy especialista en inteligencia        ← centrado en mí
           artificial"
✅ AHORA:  "Resuelvo el caos operativo de tu        ← centrado en el cliente
           empresa con agentes que trabajan solos"
```

**Regla de oro:** Cada H1 de cada página debe responder a un dolor concreto.
El dueño de una clínica no busca "GaaS". Busca "cómo dejar de perder 4 horas
al día agendando citas". Si la página no empieza con el problema, perdiste al
usuario en 3 segundos.

---

## Estrategia regional

**Primero dominás tu casa, después tu país, después el continente.**

| Fase           | Alcance                              | Motivo                                                                                         |
| -------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 1 **(hoy)**    | **Huancayo, Junín, centro del Perú** | Donde tenés 9 casos de éxito reales. Cero competencia seria en IA. Low-hanging fruit absoluto. |
| 2 (3-6 meses)  | Perú                                 | Escalar cuando tengas autoridad de dominio ganada en región.                                   |
| 3 (6-12 meses) | LATAM hispanohablante                | Cuando GaaS esté validado por fuentes externas (LinkedIn, blogs, medios).                      |

⚠️ **No compitas por "IA Perú" desde el día uno.** Las agencias limeñas tienen más presupuesto y backlinks. Dominá Huancayo/Junín primero y dejá que la autoridad escale sola.

---

## Árbol completo

```
/
├── /servicios
│   ├── /servicios/agentes-ia
│   ├── /servicios/automatizacion
│   └── /servicios/consultoria
├── /sectores
│   ├── /sectores/salud
│   ├── /sectores/legal
│   └── /sectores/educacion
├── /proyectos
│   ├── /proyectos/molaric
│   ├── /proyectos/mediroosevelt
│   ├── /proyectos/farmape
│   ├── /proyectos/obstetraconecta
│   ├── /proyectos/encap
│   ├── /proyectos/junin360
│   ├── /proyectos/diapis
│   ├── /proyectos/peralta-asociados
│   └── /proyectos/colegio-educere
├── /metodologia
├── /precios
├── /contacto
└── /chat (agente demo)
```

---

## 📊 ESTADO REAL DE LOS PROYECTOS

**6 proyectos pagados por clientes reales.** No es un portafolio de ejercicios.

| Proyecto          | Pagado        | En uso hoy                       | Tipo                                                            |
| ----------------- | ------------- | -------------------------------- | --------------------------------------------------------------- |
| **ENCAP** ⭐      | ✅ S/ 2,000   | ✅ Activo (empresa seria)        | Agente conversacional 24/7                                      |
| MediRoosevelt     | ✅ Pagado     | ❓                               | Plataforma médica con IA                                        |
| Farmape           | ✅ Pagado     | ❓                               | Gestión de farmacia con IA                                      |
| Obstetra Conecta  | ✅ Pagado     | ❓                               | Telemedicina obstétrica                                         |
| Colegio Educere   | ✅ Pagado     | ⚠️ Activo (dominio puede vencer) | Plataforma educativa                                            |
| Junín360          | ✅ Pagado     | ⚠️ Activo (dominio puede vencer) | Gestión legal                                                   |
| Diapis            | ❌ Iniciativa | Usado por estudiantes Roosevelt  | Plataforma educativa con IA                                     |
| Peralta Asociados | ❌ Familiar   | —                                | Sitio web (inicios freelancer)                                  |
| Molaric           | ❌ No resultó | ❌                               | Emprendimiento fallido. **El que más me enseñó sobre agentes.** |

---

## ⭐ PROYECTO ESTRELLA: ENCAP Chat

**Antes de definir el árbol, definimos quién es el héroe.**

ENCAP es el proyecto que mejor demuestra GaaS en producción real:

- **Cliente real** que pagó S/ 2,000 y **sigue en uso**.
- **Agente conversacional** donde estudiantes chatean con IA para resolver dudas sobre sus cursos.
- **Recomendaciones personalizadas** basadas en la información académica del estudiante.
- **24/7 sin docente conectado.** El agente trabaja solo.
- Es la prueba más cercana de GaaS en producción real.

**Narrativa para la página de aterrizaje de ENCAP:**

- "ENCAP: Cómo un agente de IA resuelve dudas académicas sin un docente conectado"
- Problema: Estudiantes con dudas fuera de horario, docentes saturados repitiendo lo mismo.
- Solución: 1 agente disponible 24/7 que responde, recomienda y personaliza según el perfil del alumno.
- Resultado: Alumnos atendidos al instante. Docentes liberados de consultas repetitivas.

Todas las páginas de sector (especialmente `/sectores/educacion`) deben enlazar a ENCAP como "la prueba" de que GaaS funciona en el mundo real.

### Molaric: El fracaso que me enseñó GaaS

Molaric no consiguió clientes. Fue un intento de emprender que no resultó. **Pero fue el proyecto que más me enseñó sobre agentes inteligentes.**

- Un agente comunicándose con una base de datos real.
- Integración con WhatsApp como canal de entrada/salida.
- Ahí entendí que un agente puede reemplazar procesos humanos completos.

**Dónde vive Molaric en el portafolio:**

- En `/metodologia` como historia de aprendizaje: "El fracaso que definió GaaS".
- En `/proyectos/molaric` con honestidad: qué intenté, qué falló, qué aprendí.
- **Nunca** como caso de éxito. Como caso de aprendizaje. La honestidad construye E-E-A-T.

---

## 1. HOME `/`

**Intención del usuario:** "¿Quién es este y qué hace?"
**Funnel:** Top — Conocimiento de marca

| Tipo        | Keyword                                                                 |
| ----------- | ----------------------------------------------------------------------- |
| Primaria    | `automatizo procesos de mi empresa`                                     |
| Secundarias | `desarrollador de ia huancayo`, `automatizacion de procesos junin`      |
| Long-tail   | `quien hace agentes inteligentes en huancayo`, `empresa de ia en junin` |
| Marca       | `ivan yarupaitan`, `vanchi`                                             |

**Contenido obligatorio:**

- H1: **"Tu empresa debería funcionar sola"**
- Subtítulo: "Construyo agentes de IA que trabajan en background. Vos definís el objetivo, el agente lo ejecuta."
- Hero con 3 bullets de dolor → solución:
  - "¿Tus estudiantes tienen dudas sin resolver fuera de clase?" → ENCAP
  - "¿Tus abogados navegan expedientes sin orden?" → Junín360
  - "¿Tu colegio tiene padres desinformados?" → Educere
- Prueba social inmediata: ENCAP como proyecto estrella destacado
- CTA primario: /contacto
- CTA secundario: /chat ("Probá vos mismo cómo funciona")

**JSON-LD E-E-A-T:** `Person` (Ivan, con sameAs a GitHub/LinkedIn) + `Organization` (Vanchi) + `SoftwareApplication` (GaaS) interconectados.

---

## 2. SERVICIOS `/servicios`

**Intención del usuario:** "¿Qué problema concreto me resuelve?"  
**Funnel:** Consideración

| Tipo        | Keyword                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------- |
| Primaria    | `servicios de automatizacion inteligente para empresas`                                       |
| Secundarias | `como automatizar procesos repetitivos de mi negocio`, `soluciones de ia para pymes huancayo` |
| Long-tail   | `que procesos de mi empresa puedo automatizar`, `automatizacion administrativa con ia`        |

**Contenido obligatorio:**

- H1: **"Dejá de operar software. Empezá a recibir resultados."**
- Cada servicio **lidera con el dolor**, no con la tecnología:
  - ❌ "Agentes de IA con GPT-4"
  - ✅ "¿Tu personal pierde horas en tareas repetitivas?"
- 3 cards:
  - **Agentes IA** → "Responden clientes, agendan citas, procesan datos. Sin humanos."
  - **Automatización** → "Conectamos tus sistemas actuales para que trabajen solos."
  - **Consultoría** → "Te ayudo a identificar qué procesos automatizar primero."
- Cada card con caso de éxito concreto
- CTA: /contacto

**Diferenciación vs Homepage (sin canibalismo):**

- Homepage (`/`): `automatizo procesos de mi empresa` → **Descubrimiento.** "¿Quién es este?"
- Servicios (`/servicios`): `servicios de automatizacion inteligente para empresas` → **Consideración.** "¿Qué ofrece?"
- Son dos momentos distintos del funnel de compra. Google entiende la diferencia de intención.

**Sub-rutas:**

- `/servicios/agentes-ia` → KW: `agente virtual para atencion al cliente 24/7`, `chatbot que agenda citas solo`
- `/servicios/automatizacion` → KW: `automatizar procesos administrativos repetitivos`, `conectar sistemas con ia`
- `/servicios/consultoria` → KW: `consultoria ia para empresas huancayo`, `por donde empezar a automatizar mi negocio`

---

## 3. SECTORES `/sectores`

**Intención del usuario:** "¿Tiene experiencia en mi industria?"  
**Funnel:** Consideración → Decisión

Página índice con 3 cards: Salud, Legal, Educación. Cada una enlaza a su sub-ruta.

### 3a. `/sectores/salud`

| Tipo        | Keyword                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| Primaria    | `automatizar citas medicas con ia`                                                                                  |
| Secundarias | `reducir carga administrativa en clinicas`, `agente virtual para consultorios huancayo`                             |
| Long-tail   | `confirmar citas por whatsapp automatico`, `evitar que pacientes falten a sus citas`, `gestion de citas multi sede` |

**Proyectos vinculados:** MediRoosevelt, Farmape, Obstetra Conecta, Molaric

**Contenido obligatorio:**

- H1: **"¿Tu clínica pierde plata cada vez que un paciente falta a su cita?"**
- Narrativa: dolor del sector → por qué el software tradicional no lo resuelve → cómo GaaS sí
- CTA: /contacto

### 3b. `/sectores/legal`

| Tipo        | Keyword                                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Primaria    | `gestion de expedientes legales con ia`                                                                                            |
| Secundarias | `reducir errores en documentos juridicos`, `automatizar seguimiento de casos legales`                                              |
| Long-tail   | `evitar que venzan plazos procesales`, `organizar expedientes judiciales automaticamente`, `software legal para estudios en junin` |

**Proyectos vinculados:** Junín360 (pagado), Peralta Asociados (inicios freelancer, sitio web)

**Contenido obligatorio:**

- H1: **"¿Cuántos plazos procesales perdiste este mes?"**
- Narrativa: dolor del abogado saturado de papeles → GaaS como antídoto

### 3c. `/sectores/educacion`

| Tipo        | Keyword                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Primaria    | `atencion a padres de familia automatizada`                                                                                  |
| Secundarias | `reducir carga administrativa en colegios`, `automatizar matricula y calificaciones`                                         |
| Long-tail   | `recordatorio de pagos escolares por whatsapp`, `informar notas a padres automaticamente`, `gestion escolar con ia huancayo` |

**Proyectos vinculados:** ENCAP ⭐ (agente 24/7, pagado, sigue en uso), Colegio Educere (pagado), Diapis (iniciativa usada por estudiantes reales de la Univ. Roosevelt)

**Contenido obligatorio:**

- H1: **"¿Tus administrativos pasan más tiempo llenando planillas que ayudando alumnos?"**
- Narrativa: dolor del colegio saturado de papeleo → GaaS libera a los docentes

---

## 4. PROYECTOS `/proyectos`

**Intención del usuario:** "¿Ya lo hizo antes? ¿Funciona?"  
**Funnel:** Decisión

| Tipo        | Keyword                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| Primaria    | `casos de exito automatizacion con ia`                                                |
| Secundarias | `empresas que usan inteligencia artificial en peru`, `proyectos de ia implementados`  |
| Long-tail   | `sistema de gestion clinica molaric`, `automatizacion de estudios juridicos junin360` |

**Datos reales de los 9 proyectos (ver tabla completa al inicio del spec):**

- 6 fueron pagados por clientes reales.
- ENCAP es el único agente autónomo que sigue en uso hoy.
- Molaric fue un fracaso comercial pero el mayor aprendizaje técnico.
- Peralta Asociados y Diapis fueron proyectos no comerciales que muestran trayectoria.

**Cambio narrativo:** Cada proyecto debe contarse con honestidad. No todo fue GaaS ni todo fue éxito:

| Actual               | Propuesto                                                                          |
| -------------------- | ---------------------------------------------------------------------------------- |
| "Proyecto: ENCAP" ⭐ | "ENCAP: El agente de IA que resuelve dudas académicas 24/7 (cliente real, en uso)" |
| "Proyecto: Molaric"  | "Molaric: El fracaso que me enseñó cómo un agente puede reemplazar a un humano"    |
| "Proyecto: Junín360" | "Junín360: Gestión de expedientes legales automatizada (cliente pagó)"             |

**Regla narrativa por tipo de proyecto:**

- **Pagado + en uso** (ENCAP): Caso de éxito completo. Problema → solución → métrica.
- **Pagado** (MediRoosevelt, Farmape, Obstetra Conecta, Educere, Junín360): Caso de éxito. Narrar el valor entregado aunque ya no esté activo.
- **No pagado, con usuarios reales** (Diapis): Iniciativa con impacto. Estudiantes reales lo usaron.
- **No pagado, familiar/inicios** (Peralta Asociados): Mostrar con orgullo como trayectoria, sin pretender que es GaaS.
- **Fracaso con aprendizaje** (Molaric): El más honesto. "Esto intenté, esto falló, esto aprendí." Construye E-E-A-T.

**Cada proyecto debe incluir:**

- Problema del cliente (antes)
- Agente implementado (el qué)
- Resultado concreto (el después)
- Tecnologías usadas (secundario, no protagonista)
- Link a /metodologia (explica cómo se hizo)

**Estado actual:** Los 9 proyectos YA tienen ruta dedicada (`/proyectos/molaric`, `/proyectos/encap`, etc.). Lo que falta es reescribir el contenido de esas páginas con la narrativa problema → solución en vez de la ficha técnica que muestran hoy.

---

## 5. METODOLOGÍA `/metodologia`

**Intención del usuario:** "¿Por qué su enfoque es distinto?"  
**Funnel:** Consideración (diferenciador)  
**Rol GEO:** Página de referencia para LLMs. Tráfico directo bajo, valor de autoridad altísimo.

| Tipo        | Keyword                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| Primaria    | `software que trabaja solo`                                                           |
| Secundarias | `por que mi software deberia ser autonomo`, `diferencia entre saas y agentes ia`      |
| Long-tail   | `que es gaas`, `software sin intervencion humana`, `automatizacion real vs dashboard` |

**Contenido obligatorio:**

- H1: **"El software no debería necesitarte para funcionar"**
- Narrativa problema: "Compraste un SaaS, capacitaste a tu equipo, y aún así todo depende de que alguien haga clic."
- Comparación visual SaaS vs WaaS vs GaaS (formato historia, no tabla técnica)
- Las 10 características explicadas con ejemplos concretos:
  - ENCAP: cómo se ve GaaS cuando funciona (éxito).
  - Molaric: cómo se ve GaaS cuando falla comercialmente pero triunfa técnicamente (aprendizaje).
- Caso narrativo doble: "Lo que ENCAP me enseñó sobre el éxito" + "Lo que Molaric me enseñó sobre el fracaso"
- JSON-LD: `TechArticle` con `about: GaaS`, `author: Ivan Yarupaitan`, `citation` a fuentes de NVIDIA

**Estrategia GEO:** Esta página sola no alcanza. Necesita backlinks externos (LinkedIn Pulse, Medium, blogs de tecnología) que validen el concepto. Sin co-citación externa, los LLMs ignoran definiciones que solo existen en un dominio.

---

## 6. PRECIOS `/precios`

**Intención del usuario:** "¿Me alcanza? ¿Cuánto sale?"  
**Funnel:** Transaccional (BOFU puro)

| Tipo        | Keyword                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------- |
| Primaria    | `cuanto cuesta implementar inteligencia artificial`                                         |
| Secundarias | `precio de agente virtual para empresa`, `costo de automatizar procesos con ia`             |
| Long-tail   | `cuanto cobra un desarrollador de ia en peru`, `precio de chatbot inteligente para clinica` |

**Contenido obligatorio:**

- H1: "Precios transparentes. Pagás por resultados, no por horas."
- Rangos claros con ejemplos concretos (agente simple / intermedio / avanzado)
- Modelo de pago por hitos, no por suscripción
- Pregunta frecuente directa: "¿Por qué no publico un precio fijo?" → Respuesta honesta
- CTA: /contacto

**Rol SEO:** Esta página existe para capturar Featured Snippets. Nadie en LATAM publica precios de IA. Google premia respuestas directas a "cuánto cuesta X".

---

## 7. CONTACTO `/contacto`

**Intención del usuario:** "Quiero contratarlo."  
**Funnel:** Cierre

| Tipo        | Keyword                                                                       |
| ----------- | ----------------------------------------------------------------------------- |
| Primaria    | `contratar especialista en inteligencia artificial`                           |
| Secundarias | `consultoria ia peru`, `desarrollador de agentes inteligentes contacto`       |
| Long-tail   | `programador ia huancayo contacto`, `consultor inteligencia artificial junin` |

**Contenido obligatorio:**

- Formulario mínimo (nombre, email, mensaje)
- WhatsApp directo
- Tiempo de respuesta esperado
- Sin captchas, sin fricción
- JSON-LD: `ContactPoint` con WhatsApp y email

---

## 8. CHAT `/chat`

**Intención del usuario:** "Quiero probarlo ya."  
**Funnel:** Demostración / Diferenciador

| Tipo        | Keyword                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------- |
| Primaria    | `probar inteligencia artificial gratis`                                                        |
| Secundarias | `demo de agente ia huancayo`, `chat con ia sobre automatizacion de empresas`                   |
| Long-tail   | `preguntarle a una ia cuanto cuesta automatizar`, `asistente virtual que sabe de programacion` |

**Contenido obligatorio (fuera del chat, SSR indexable):**

- H1 antes del input: **"Hablá con el agente. Sin demo armada, sin truco."**
- 3 preguntas sugeridas pre-renderizadas (clickeables, indexables por Google)
- Texto SSR explicando qué puede hacer el agente (usa datos reales de la knowledge base)
- JSON-LD: `WebApplication` con `applicationCategory: AIApplication`

⚠️ **El chat es invisible para Googlebot.** Todo lo que el agente responde debe estar duplicado en páginas SSR estáticas. Ver punto 10 (Sistema /preguntas).

---

## Prioridades de implementación

| #   | Acción                                                                                      | Impacto     | Esfuerzo |
| --- | ------------------------------------------------------------------------------------------- | ----------- | -------- |
| 1   | Refinar títulos/metas/H1 de rutas existentes (/, /proyectos, /chat) con lenguaje pain-point | Alto        | Bajo     |
| 2   | Crear /precios con rangos outcome-based (BOFU)                                              | Muy alto    | Medio    |
| 3   | Crear /sectores/salud con keywords pain-point para el sector clínico                        | Muy alto    | Medio    |
| 4   | Crear /metodologia con JSON-LD TechArticle (base GEO)                                       | Estratégico | Medio    |
| 5   | JSON-LD E-E-A-T en TODAS las páginas (Person→Org→Projects→Clients)                          | Muy alto    | Medio    |
| 6   | Crear /contacto mínimo sin fricción                                                         | Medio       | Bajo     |
| 7   | Crear /servicios + /servicios/agentes-ia + /servicios/automatizacion                        | Alto        | Alto     |
| 8   | Crear /sectores/legal y /sectores/educacion                                                 | Medio       | Medio    |
| 9   | Páginas individuales por proyecto (9 rutas con narrativa problema→solución)                 | Alto        | Alto     |
| 10  | Sistema /preguntas/[slug] desde knowledge base (SEO indexable masivo)                       | Muy alto    | Alto     |

---

## Métricas de éxito (a 6 meses)

| Indicador                                                                        | Objetivo                 |
| -------------------------------------------------------------------------------- | ------------------------ |
| Posición Google para `automatizar citas medicas con ia` en Huancayo/Junín        | Top 1                    |
| Posición Google para `cuanto cuesta implementar inteligencia artificial` en Perú | Top 3 (Featured Snippet) |
| Posición Google para `automatizar procesos de mi empresa huancayo`               | Top 3                    |
| Posición Google para `gestion de expedientes legales con ia` en Junín            | Top 5                    |
| Tráfico orgánico mensual                                                         | > 1,000 visitas          |
| Consultas recibidas vía /contacto                                                | > 5/mes                  |
| Menciones en LLMs (ChatGPT, Perplexity) para "GaaS" + "Perú"                     | > 1                      |
| Backlinks externos a /metodologia                                                | > 3                      |

---

## Anti-patrones (lo que NO hacemos)

| ❌ No                                         | ✅ Sí                                                                                           |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| H1: "Agentes de IA con tecnología GPT-4"      | H1: "¿Tu clínica pierde plata por citas mal agendadas?"                                         |
| "Soy especialista en inteligencia artificial" | "Automatizo el proceso que más plata te hace perder"                                            |
| "Implemento GaaS"                             | "El software trabaja solo. Vos definís el objetivo."                                            |
| Centrar la página en el stack técnico         | Centrar la página en el problema del cliente. Stack va al final, como respaldo de credibilidad. |
| Competir por "IA Perú" sin backlinks          | Dominar "IA Huancayo" con 9 casos reales, luego escalar.                                        |
| Asumir que /metodologia sola genera citas GEO | Construir co-citación externa (LinkedIn, Medium, blogs) que validen GaaS.                       |

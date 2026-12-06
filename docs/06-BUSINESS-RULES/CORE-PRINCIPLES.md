# 🧠 CORE-PRINCIPLES — Principios fundamentales

> Principios que todo código y diseño en Vanchi debe seguir.

---

## 🎯 KISS — Keep It Simple, Stupid

**Regla:** Preferir la solución más simple que funcione.

**Ejemplos:**

- Datos estáticos en TypeScript en vez de CMS o base de datos
- Sin estado global complejo (stores) — props directas entre componentes
- Sin librerías externas innecesarias que añadan peso

---

## 🎯 Single Responsibility

**Regla:** Cada componente, archivo o función debe tener una sola responsabilidad clara.

**Ejemplos:**

- `ProjectService.getById()` solo busca proyectos — no renderiza UI
- `Hero.svelte` solo renderiza el hero — no contiene lógica de negocio
- Cada proyecto en `lib/data/projects/` es un archivo independiente

---

## 🎯 Mobile-first

**Regla:** Diseñar primero para mobile, luego extender a desktop.

**Práctica:**

- Los estilos base (sin media queries) son para mobile
- Solo se usa `lg:` como breakpoint para escritorio
- El layout base es single-column en mobile

---

## 🎯 Un solo tema claro

**Regla:** El sitio usa el tema claro `paper-ledger`. No hay toggle.

**Razón:** un solo tema reduce mantenimiento y sostiene la identidad papel y tinta.

---

## 🎯 Un solo acento

**Regla:** Matcha (`accent`) es el único acento: segundo tono de titulares, agent dot y micro-acentos que permita `DESIGN.md`.

- CTA principal en tinta, no en acento
- Sin otros colores de acento ni gradientes

---

## 🎯 Texto con zona garantizada

**Regla:** El texto va sobre papel liso. La textura vive en márgenes o como evidencia aparte.

---

## 🎯 Honestidad comercial

**Regla:** No presentar prototipos como casos con clientes ni publicar métricas o testimonios sin verificar.

---

## 🎯 Premium sobre feature-rich

**Regla:** Preferir una experiencia cuidada y premium sobre muchas funcionalidades.

**Práctica:**

- Menos componentes, más espaciado
- Menos badges, pills y stats compitiendo por atención
- Una idea fuerte por sección, no muchas ideas débiles

---

## 🎯 Subtraction over addition

**Regla:** En caso de duda, restar antes que sumar.

**Práctica:**

- Si un elemento no aporta claridad, se elimina
- Si un componente se puede simplificar, se simplifica
- Si una página tiene demasiadas secciones, se reducen

---

## 🎯 Type safety primero

**Regla:** Siempre tipar explícitamente los datos que cruzan fronteras de componentes o archivos.

**Práctica:**

- Interfaces en `lib/types/` para todos los modelos de datos
- Props de componentes tipadas con interfaces
- Server endpoints con tipos explícitos

---

## 🎯 Backend minimalista con Convex

**Regla:** El backend debe ser simple, serverless y sin costos fijos. Preferir soluciones autónomas sobre infraestructura tradicional.

**Práctica:**

- Convex Cloud como backend serverless (base de datos + funciones + WebSockets)
- Tabla única `documentosV2` para conocimiento del agente (sin RAG, sin vectores)
- `@convex-dev/agent` para el asistente IA, no API routes de SvelteKit
- Admin CRUD con autenticación por contraseña maestra (sin OAuth, sin sessions complejas)
- Datos estáticos en TypeScript para portfolios y proyectos (sin DB)

**Razón:**

- El frontend estático + Convex híbrido elimina costos de servidor dedicado
- Convex reemplaza DB + API + WebSockets en un solo servicio
- No exceder el free tier de Vercel (el agente corre en Convex, no en API routes)

---

## 🎯 Rendimiento como feature

**Regla:** El rendimiento no es negociable. El sitio debe cargar rápido.

**Práctica:**

- Imágenes en AVIF o WebP optimizadas
- Sin librerías JS pesadas
- Sin animaciones costosas que bloqueen el render
- Lighthouse scores > 90 en todas las categorías

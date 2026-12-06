# ⚡ CHEATSHEET — Referencia rápida

> Comandos, helpers y convenciones del proyecto Vanchi en una sola página.

---

## 🧰 Comandos básicos

```bash
bun dev             # Iniciar servidor de desarrollo
bun build           # Build de producción
bun preview         # Previsualizar build localmente
bun run check       # Type-check
bun run prepare     # Sincronizar SvelteKit (svelte-kit sync)
bun add <pkg>       # Instalar dependencia
bun remove <pkg>    # Eliminar dependencia
bunx <cmd>          # Ejecutar comando sin instalar
```

---

## 🐙 Git

```bash
git status                    # Ver estado del working tree
git add -A                    # Agregar todos los cambios
git commit -m "mensaje"       # Crear commit
git push origin main          # Subir cambios a main
git pull origin main          # Traer cambios remotos
git log --oneline             # Ver historial resumido
git diff                      # Ver cambios sin staged
git checkout -b feature/xxx   # Crear y cambiar a nueva rama
git branch                    # Listar ramas
git merge feature/xxx         # Fusionar rama a la actual
git stash                     # Guardar cambios temporalmente
git stash pop                 # Recuperar cambios guardados
```

> **Nota:** El proyecto usa `.prettierrc` y `.prettierignore`. Siempre ejecuta `bun run format` antes de commitear para mantener el estilo consistente.

---

## 🧪 Testing & calidad

```bash
bun run check        # SvelteKit sync + svelte-check
bun run lint         # Prettier + ESLint
bun run format       # Prettier --write
bun run verify:agentic  # Compatibilidad con agentes
npx convex dev       # Iniciar backend Convex local
npx convex deploy    # Desplegar funciones Convex a producción
npx convex run       # Ejecutar función Convex desde CLI
npx convex import    # Importar datos a tabla Convex
npx convex export    # Exportar datos de Convex
```

---

## 🗂️ Estructura del proyecto

```
Vanchi/
├── src/
│   ├── lib/
│   │   ├── assets/             # Íconos, imágenes, SVGs
│   │   ├── components/
│   │   │   ├── ui/             # ← COMPONENT LIBRARY (Dual-Layer)
│   │   │   │   ├── Hero/       # Hero.svelte + Hero.agent.md
│   │   │   │   ├── SystemStatus/ # SystemStatus.svelte + .agent.md
│   │   │   │   ├── CommandAction/ # CommandAction.svelte + .agent.md
│   │   │   │   ├── DataBlock/   # DataBlock.svelte + .agent.md
│   │   │   │   ├── Dropdown/    # Dropdown.svelte + .agent.md
│   │   │   │   └── SectionLayout/ # SectionLayout.svelte + .agent.md
│   │   │   ├── chat/           # Componentes del asistente IA v2
│   │   │   ├── home/           # HomeHero, HowItWorks, EncapCase, Sectors
│   │   │   ├── proyectos/      # Body, Footer, project/
│   │   │   ├── contacto/       # Canales, Expectativas, Redes
│   │   │   ├── servicios/      # ServiceCards, Footer, subdirectorios
│   │   │   ├── sectores/       # SectorCards, Footer, subdirectorios
│   │   │   ├── precios/        # PriceSheet, PaymentModel, Faq
│   │   │   ├── metodologia/    # Body, Footer
│   │   │   ├── ivan-yarupaitan-rivera/ # Story, Stack
│   │   │   ├── soluciones-legales/ # PhaseBentoGrid, FAQ, etc.
│   │   │   ├── Header.svelte   # Navegación principal
│   │   │   └── Footer.svelte   # Footer del sitio
│   │   └── server/             # Cliente Convex para SSR
│   ├── convex/                 # Backend Convex (agentes, schema, entidades)
│   └── routes/                 # Páginas y endpoints de SvelteKit
│       ├── +layout.svelte      # Raíz: Convex setup
│       ├── (main)/             # Portfolio + Admin (Header + Footer)
│       │   ├── +layout.svelte
│       │   ├── +page.svelte    # Home
│       │   ├── admin/          # Login + CRUD protegido
│       │   ├── proyectos/      # Listado + detalle dinámico
│       │   ├── servicios/      # Listado + subrutas
│       │   ├── sectores/       # Listado + subrutas
│       │   ├── precios/
│       │   ├── contacto/
│       │   ├── metodologia/
│       │   ├── soluciones-legales/
│       │   ├── ivan-yarupaitan-rivera/
│       │   ├── dev/            # UI component labs
│       │   │   ├── +page.svelte        # Index
│       │   │   ├── heroes/
│       │   │   ├── system-status/
│       │   │   ├── command-action/
│       │   │   ├── data-block/
│       │   │   ├── dropdown/
│       │   │   └── section-layout/
│       └── (chat)/             # Asistente IA (layout aislado)
│           └── chat/
│               ├── +layout.svelte  # h-[100dvh] + visualViewport
│               └── +page.svelte    # Chat completo
├── static/               # Archivos estáticos
├── docs/                 # 📚 Hub de documentación
├── tasks/                # 📋 Especificaciones activas / archivadas
├── .agents/              # skills instaladas en .agents/skills
├── DESIGN.md             # Design system (source of truth visual)
├── package.json
├── svelte.config.js
├── vite.config.ts
└── vercel.json
```

---

## 🎨 Estilo rápido

> ⚠️ **Las reglas completas del stack están en [`00-GUIDE/STACK-PATTERNS.md`](./00-GUIDE/STACK-PATTERNS.md).**
> Aquí solo un recordatorio mínimo.

| Concepto    | Regla                                                  |
| ----------- | ------------------------------------------------------ |
| Colores     | Solo tokens Paper Ledger (`base-100`, `primary`, etc.) |
| Breakpoint  | Solo `lg:` para escritorio                             |
| Layout      | Mobile-first, `max-w-5xl` a `max-w-6xl` centrado       |
| Animaciones | `transition-all duration-200 ease-out`                 |

### Tipografía

| Uso       | Font    |
| --------- | ------- |
| Display   | Manrope |
| UI / body | Inter   |

---

## 🔍 SEO — Checklist rápido

### Meta tags esenciales

Cada página debe tener:

```html
<!-- SEO.svelte se encarga de esto -->
<title>Vanchi | Empleados digitales con IA para tu empresa</title>
<meta
	name="description"
	content="Implementamos asistentes de IA que hacen tareas concretas."
/>
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://www.vanchi.pro/ruta" />
```

### Rendimiento (Core Web Vitals)

- Imágenes en **AVIF/WebP** optimizadas
- `@sveltejs/enhanced-img` para lazy loading automático
- Sin librerías JS pesadas
- Animaciones solo `transition-all duration-200 ease-out`

### Estructura

- Sitemap en `/sitemap.xml` (generado en build)
- Headers de seguridad desde `vercel.json` (HSTS, X-Frame-Options, etc.)
- URLs limpias (sin `.html`, sin query params)
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)

---

## 🔗 Enlaces útiles

| Recurso                    | Ruta                                                                        |
| -------------------------- | --------------------------------------------------------------------------- |
| Documentación del proyecto | [`/docs/README.md`](./README.md)                                            |
| Design System completo     | [`/DESIGN.md`](../DESIGN.md)                                                |
| UI Component Library       | [`/src/lib/components/ui/README.md`](../src/lib/components/ui/README.md) |
| Especificaciones activas   | [`/tasks/`](../tasks/)                                                      |
| Aliados IA / Skills        | [`ALIADAS.md`](./ALIADAS.md)                                                |

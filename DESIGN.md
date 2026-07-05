---
theme: 'The Invisible Ledger'
---

## Colors (use semantic tokens only — never Tailwind raw colors)

| Token | Hex | Role |
|-------|-----|------|
| `base-100` | `#14191E` | Page background |
| `base-200` | `#1A2127` | Cards, containers, code blocks |
| `base-300` | `#242B33` | 1px borders between containers |
| `base-content` | `#EBEDF0` | Primary text, primary buttons |
| `primary` | `#EBEDF0` | Same as base-content (monochrome) |
| `primary-content` | `#14191E` | Text on primary surfaces |
| `secondary` | `#8892A0` | Metadata, timestamps, helper text |
| `accent` | `#00C288` | **Only:** agent status dot (6px) + active ledger bullets |
| `accent-content` | `#0A1A14` | Text on accent surfaces |
| `neutral` | `#2A313A` | Elevated container (max 1 per page) |
| `info` | `#6EA8D9` | Informational state |
| `success` | `#00C288` | Success (same as accent) |
| `warning` | `#D4A843` | Warning state |
| `error` | `#C74B4B` | Error state |
| `error-content` | `#FFFFFF` | Text on error surfaces |

## Typography — Three Voices

| Voice | Font | Use for |
|-------|------|---------|
| **Editorial** | `Newsreader` (serif) | H1, H2, pull quotes |
| **Reading** | System sans-serif | Body paragraphs |
| **System** | `JetBrains Mono` | H3, nav, buttons, labels, inputs, code, timestamps |

### Scale

| Level | Font | Mobile | Desktop | Tracking |
|-------|------|--------|---------|----------|
| H1 | Newsreader | `text-5xl` | `lg:text-7xl` | `-0.02em` |
| H2 | Newsreader | `text-3xl` | `lg:text-5xl` | `-0.01em` |
| H3 | JetBrains Mono | `text-xl` uppercase | `text-2xl` uppercase | `0.15em` |
| Body | System sans | `text-sm` | `lg:text-base` | normal |
| Label | JetBrains Mono | `text-xs` uppercase | `text-xs` uppercase | `0.18em` |

- Body `line-height: 1.7`, max-width: `60ch–68ch`.
- H3 is always uppercase, wide tracking — a mechanical section label, not a heading.
- Italic allowed on **one word** per H1/H2. Never on body.

## Imagery — Visual Artifacts

Images are **evidence**, not decoration. Each answers: *"What proof did the system leave?"*

### Artifact Types
- **Blueprint:** Pipeline/architecture diagrams (line-art, no fills)
- **Terminal:** Styled CLI output, logs, mocked in `mockup-code`
- **Forensic:** Screenshots of real processed documents
- **Ledger:** Monochrome tables with status dots

### AI Image Prompt Template

To generate an image, fill `[SUBJECT]` with what the section needs to show, then paste the resulting prompt into the AI image tool.

**Base template (fill `[SUBJECT]`, then paste as-is):**

```
Technical line-art illustration of [SUBJECT], blueprint style. Monochrome: charcoal black background (#14191E), chalk white lines (#EBEDF0). Thin precise strokes (1px–2px). No fills, no gradients, no shadows. Phosphor green (#00C288) used only for small highlight markers (<5% of image). Diagrammatic, geometric, annotated with small monospace labels. Engineering patent drawing aesthetic. Clean, minimal, sober.

Negative: no 3D, no isometric, no photography, no color, no gradients, no shading, no shadows, no glow, no people, no characters, no icons, no cartoon, no illustration, no hand-drawn.
```

**How to fill [SUBJECT] per section:**

| Section | [SUBJECT] = | Example full prompt |
|---------|-------------|---------------------|
| Hero | the core automation pipeline showing agents processing documents end-to-end | "Technical line-art illustration of an automated document pipeline with agents processing legal contracts end-to-end, blueprint style..." |
| How it works | the agent execution flow with stages (ingest → process → verify → log) | "Technical line-art illustration of an agent execution flow with ingest, process, verify, and log stages, blueprint style..." |
| Projects / Portfolio | the workflow connecting [client domain] systems with automated agents | "Technical line-art illustration of a workflow connecting health clinic systems with automated document processing agents, blueprint style..." |
| Architecture | the system architecture showing SvelteKit, Convex, and agent runtime layers | "Technical line-art illustration of a layered system architecture with web frontend, database, and agent runtime components, blueprint style..." |
| Results / Ledger | a data ledger table with processed entries, status dots, and timestamps | "Technical line-art illustration of a monochrome data ledger with entry rows, status indicators, and timestamp columns, blueprint style..." |

**Agent instructions:** When asked to generate an image for a section, use this template. Replace `[SUBJECT]` with a concise description of what that specific section shows. Append the negative prompt verbatim. Output the full prompt ready to copy/paste.

### Artifact Rules
- One dominant artifact per section. Text supports, artifact leads.
- If a block exceeds **3 consecutive lines of text** without an artifact, icon, data point, or whitespace break → cut text.
- Artifact should occupy 40–60% of the section's visual weight.

## Icons

- Library: `@lucide/svelte`
- Size: **20px** fixed. Never larger.
- Color: `text-secondary` (muted grey). **Never `text-accent`.**
- Icon-only buttons require `aria-label`.

| Icon | Meaning |
|------|---------|
| `FileText` | Processed document |
| `Terminal` | Agent execution log |
| `Folder` | Batch / collection |
| `GitBranch` | Workflow / pipeline |
| `Check` | Completed entry |
| `Clock` | Pending / scheduled |
| `ArrowRight` | Navigation / CTA |

## Layout

- Single column mobile. Only breakpoint: `lg:`.
- Container: `max-w-5xl` to `max-w-6xl`, centered.
- Section vertical spacing: `160px`. All spacing multiples of `8px`.
- Asymmetric for tension. Centered for calm.
- **Never:** 3 equal cards in a row, Bento Grid, dashboard metric grids.

## Elevation & Shapes

| Element | Rule |
|---------|------|
| Page | `bg-base-100`, no border |
| Container | `bg-base-200` + `border-base-300` (1px solid) |
| Elevated | `bg-neutral` + `border-base-300` (1px solid) — max 1/page |
| Border radius | **4px max** on everything |
| Agent dot | 6px circle, `rounded-full`, `bg-accent` — the ONLY exception |

**No shadows. No glass. No transparency.** Separation = borders, always.

## Components

**Navbar:** Sticky, `bg-base-200`, `border-b base-300` 1px. Active link = weight change, no background.

**Primary CTA:** `btn bg-base-content text-base-100`. Hover: `-translate-y-0.5`. `duration-200`.

**Secondary CTA:** `btn bg-transparent border-base-300 text-base-content`. Hover: `border-base-content`.

**Card:** `bg-base-200 border-base-300 rounded-[4px]`. One idea per card. Never 3 in a row.

**Agent dot:** `span w-[6px] h-[6px] rounded-full`. Green = running (`bg-accent`), grey = idle (`bg-secondary`), red = error (`bg-error`). Opacity pulse only.

**Data Ledger (table):** Monochrome rows, 1px `base-300` dividers. Columns: entry # (mono, secondary), description (sans, base-content), status dot (6px), timestamp (mono, secondary). No zebra, no colored rows.

**Form:** Label = JetBrains Mono uppercase `text-xs text-secondary` above input. Input = `bg-base-200 border-base-300 rounded-[4px]`. Focus = `border-base-content`.

**Footer:** `bg-base-200`. Minimal. Legal links only.

## Motion

- Hover lift: `hover:-translate-y-0.5 transition-all duration-200 ease-out`.
- Agent dot: opacity pulse only.
- No scroll animations, no parallax, no entrance effects (fade/fly).
- Respect `prefers-reduced-motion`: kill all transitions/animations.

## Rules (non-negotiable)

**Do:**
- Semantic tokens only. No Tailwind raw colors (`bg-black`, `text-yellow-500`).
- Three voices: Newsreader → H1/H2, system sans → body, JetBrains Mono → UI/code.
- Borders for separation (1px `base-300`). Never shadows.
- Phosphor green only as agent dot + active ledger bullets.
- Visual artifacts lead. Text supports. **Cut text, not add decoration.**
- Lucide icons 20px in `text-secondary`.

**Don't:**
- No gold, yellow, warm metallic colors.
- No glass (`backdrop-blur`, `bg-opacity`, `bg-white/10`).
- No border-radius > 4px (except agent dot).
- No gradients (text, bg, borders, images).
- No 3 identical cards in a row.
- No shadows (`shadow-lg`, `shadow-md`, `shadow-sm`).
- No scroll animations, parallax, particles.
- No purple/blue/cyan AI gradients.
- No Bento Grid. No dashboard widgets.
- No light mode. No theme toggle.
- No mono for body paragraphs.
- No decorative images, 3D renders, illustrations, abstract blobs.
- No icons >20px or in green.
- No walls of text (>3 lines without visual break).

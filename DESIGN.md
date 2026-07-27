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
| **Reading** | Inter (sans-serif) | Body paragraphs |
| **System** | `JetBrains Mono` | H3, nav, buttons, labels, inputs, code, timestamps |

### Scale

| Level | Font | Mobile | Desktop | Tracking |
|-------|------|--------|---------|----------|
| H1 | Newsreader | `text-5xl` | `lg:text-7xl` | `-0.02em` |
| H2 | Newsreader | `text-3xl` | `lg:text-5xl` | `-0.01em` |
| H3 | JetBrains Mono | `text-xl` uppercase | `text-2xl` uppercase | `0.15em` |
| Body | Inter | `text-sm` | `lg:text-base` | normal |
| Label | JetBrains Mono | `text-xs` uppercase | `text-xs` uppercase | `0.18em` |

- Body `line-height: 1.7`, max-width: `60ch–68ch`.
- H3 is always uppercase, wide tracking — a mechanical section label, not a heading.
- Italic allowed on **one word** per H1/H2. Never on body.

## Imagery — Visual Artifacts (MANDATORY)

**Every section MUST have a dominant visual artifact. Zero exceptions.**

Images are the **visual anchor** of each section. They are not decoration — they carry the emotional and conceptual weight. Each artifact answers: *"What timeless structure is being processed by the system?"*

### Graphic Line: Dither + Classical Textures

All generated images follow a single unified aesthetic:

- **Technique:** Halftone / Dither — images built from thousands of tiny dots and textured grain patterns
- **Motif:** Classical Greco-Roman fragments — marble sculptures, broken columns, friezes, architectural stone details, pantheon textures
- **Palette:** Monochrome — charcoal black (#14191E) background, chalk white (#EBEDF0) grain forming the shapes
- **Accent:** Phosphor green (#00C288) micro-dots as faint digital corruption at the edges (<3% of image)
- **Tone:** Editorial, sophisticated, mysterious. An ancient artifact being scanned, processed, archived through a computational lens. The dither is the medium, the classical form is the subject

**Concept:** The fusion of the eternal (classical stone) with the computational (digital grain). Every image should feel like something excavated and rendered — timeless structure dissolving into digital noise.

### Visual Artifact Decision Tree

When building a section, choose the artifact type in this order:

```
1. Generated Dither Image
   → Use the AI prompt template below. Best for: Hero, feature sections, About.
   ↓ If not applicable
2. Lucide Icon (20px, text-secondary)
   → Use as section eyebrow companion. Best for: small feature lists, contact channels.
   ↓ If not applicable
3. DataBlock with concrete data
   → A number, a stat, a metric. Best for: social proof, results.
   ↓ If none of the above
4. CUT TEXT. You have too much text. Rewrite the section.
```

**Never:** decorative abstract blobs, stock photography, 3D renders, isometric illustrations, dashboard widgets, generic tech icons, blueprints, terminal screenshots, data tables as hero images.

### AI Image Prompt Template

To generate an image for any section, fill `[SUBJECT]` with what the section is about, then paste the resulting prompt into the AI image tool.

**Base template (fill `[SUBJECT]`, then paste as-is):**

```
Artistic halftone composition representing [SUBJECT], rendered in a dither effect style with classical Greco-Roman textures. The image is built from thousands of tiny dots and textured grain patterns — like a newspaper halftone meets weathered stone. Integrate classical architectural or sculptural fragments: marble textures, broken column details, frieze patterns, pantheon stone surfaces. Monochrome palette: deep charcoal black (#14191E) background, chalk white (#EBEDF0) dots and grain forming the classical forms, with extremely sparse phosphor green (#00C288) micro-dots as faint digital accent at the edges (<3% of image). The piece should feel like an ancient artifact being digitally processed — something excavated and rendered through a computational lens. Editorial magazine aesthetic, sophisticated, warm despite being digital, organic grain. No flat vector shapes, no blueprints, no terminals, no screenshots, no tables, no 3D renders, no photography, no people, no icons, no literal devices.
```

**How to fill [SUBJECT] per section:**

| Section | [SUBJECT] = |
|---------|-------------|
| Hero | automated systems processing knowledge through time, ancient wisdom meeting modern computation |
| Projects / Portfolio | the transformation of [client domain] through systematic automation |
| Services | intelligent agents operating on structured information |
| Architecture / How it works | layered systems where each component processes and passes knowledge |
| Results / Evidence | structured knowledge emerging from systematic processing |
| About / Personal | a mind that builds systems bridging past and future |

**Agent instructions:** When asked to generate an image for a section, use this template. Fill `[SUBJECT]` based on the table above. Output the full prompt ready to copy/paste. Do NOT generate blueprint, terminal, or table-style images.

### Artifact Rules
- **Every section gets one dominant artifact.** No exceptions. Text supports, artifact leads.
- Artifact should occupy **50–65%** of the section's visual weight.
- **3-line rule (mandatory):** If any block exceeds 3 consecutive lines of text without an artifact, icon, data point, or whitespace break → **cut text**, do not add decoration.
- One artifact per section. Don't compete for attention.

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
- Three voices: Newsreader → H1/H2, Inter → body, JetBrains Mono → UI/code.
- Borders for separation (1px `base-300`). Never shadows.
- Phosphor green only as agent dot + active ledger bullets + micro-accent in dither images (<3%).
- **Every section MUST have a dominant visual artifact.** Use the decision tree: Dither Image → Lucide Icon → DataBlock → Cut Text.
- All generated images follow the **Dither + Classical Textures** graphic line (halftone grain, Greco-Roman fragments, monochrome + sparse green).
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
- **No blueprint, terminal, CLI, or ledger-style images.** All generated images use the Dither + Classical Textures graphic line.
- **No sections without a visual artifact.** Every section gets one. Zero exceptions.

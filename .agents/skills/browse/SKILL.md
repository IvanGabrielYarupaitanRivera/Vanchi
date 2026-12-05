---
name: browse
description: Drive the user's real Edge browser via the OpenCode Browse extension for this project. Use to generate/download images in Google Flow with the user's login, verify pages on localhost:5173 (desktop + mobile), and gather visual inspiration (Pinterest). Follows Vanchi asset rules: .avif only, sharp conversion, Paper Ledger imagery.
---

# Browse — Vanchi project usage

Follows the global `browse` skill (tool syntax, loops, download pattern, troubleshooting).
This file adds project-only rules. On conflict, project rules win.

**More info on the tool itself:** https://github.com/anomalyco/browse ·
https://opencode.ai/product/browse

## Flow project

- Project: `https://flow.google.com/project/98babe8c-7d2c-4960-9e22-a2593f1b3cad`
- Model: Imagen, x3 variants. Download ONLY the chosen one.
- Prompt box: `div[aria-label="¿Qué quieres crear?"]` (contenteditable, no stable
  ref — coordinates + selector pattern from the global skill).
- Generate: click the arrow / `Iniciar generación`, or Enter in the box.
- Aspect: 3:4 vertical for hero artifacts, 16:9 wide for section backgrounds.
- High-res variant: replace `=sNUMBER-rw` with `=s2048-rw`, prefix
  `data:image/webp;base64,`.

## Asset pipeline (mandatory)

- Images end in `.avif`. NEVER leave a `.webp` behind.
- Convert: `sharp` AVIF `{quality: 55-62, effort: 6}` (backgrounds 50-55).
- Destinations:
  - hero: `src/lib/assets/images/home/hero/`
  - home sections: `src/lib/assets/images/home/`
- Approved temp: `C:\\Users\\Admin\\AppData\\Local\\Temp\\opencode`.
- Background removal / smart cutouts: `rembg` (pip, Python 3.12), session
  `isnet-general-use` (best edges on this machine; default bria model is CC BY-NC
  and BiRefNet OOMs here) → transparent PNG → `sharp.trim({threshold: 10})`
  → AVIF with alpha.

## Imagery rules (Paper Ledger)

- Technique: stippling / halftone ink dots on warm ivory paper.
- Motifs: hands, domino chains, cause-effect, ridges/clouds for backgrounds.
- Never: circuits, robots, terminals, neon, gradients, glass, stock decoration.

## Verification

- `bun run check` → 0 errors, 0 warnings.
- `npx eslint <touched .svelte files>` → 0 errors.
- Preview on desktop (1440px) + mobile (390px) via `emulate` + screenshot.
- Dev server: `localhost:5173` (keep that port).

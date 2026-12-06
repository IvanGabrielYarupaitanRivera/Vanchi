# Vanchi: imágenes y verificación

## Flow project

- Project: `https://flow.google.com/project/98babe8c-7d2c-4960-9e22-a2593f1b3cad`
- Model: Imagen, x3 variants. Download ONLY the chosen one (pedir permiso antes de descargar).
- Prompt box: `div[aria-label="¿Qué quieres crear?"]` (contenteditable, sin ref estable: usar el selector).
- Generate: click the arrow / `Iniciar generación`, or Enter in the box.
- Aspect: 3:4 vertical for hero artifacts, 16:9 wide for section backgrounds.
- High-res variant: replace `=sNUMBER-rw` with `=s2048-rw`, prefix `data:image/webp;base64,`.

## Asset pipeline (mandatory)

- Images end in `.avif`. NEVER leave a `.webp` behind.
- Convert: `sharp` AVIF `{quality: 55-62, effort: 6}` (backgrounds 50-55).
- Destinations:
  - hero: `src/lib/assets/images/home/hero/`
  - home sections: `src/lib/assets/images/home/`
- Temporales: una carpeta temporal propia fuera del repo (la ruta anterior, `C:\Users\Admin\...`, era de otra máquina).
- Background removal / smart cutouts: `rembg` (pip, Python 3.12), session `isnet-general-use` (best edges; default bria model is CC BY-NC and BiRefNet OOMs) → transparent PNG → `sharp.trim({threshold: 10})` → AVIF with alpha.

## Imagery rules (Paper Ledger)

- Technique: stippling / halftone ink dots on warm ivory paper.
- Motifs: hands, domino chains, cause-effect, ridges/clouds for backgrounds.
- Never: circuits, robots, terminals, neon, gradients, glass, stock decoration.

## Verification

- `bun run check` → 0 errors, 0 warnings.
- `npx eslint <touched .svelte files>` → 0 errors.
- Preview on desktop (1440px) + mobile (390px) via `emulate` + screenshot.
- Dev server: `localhost:5173` (keep that port).

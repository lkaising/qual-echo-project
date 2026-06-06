# Presentation

A reusable environment for generating a PowerPoint deck programmatically with
[`pptxgenjs`](https://gitbrent.github.io/PptxGenJS/), plus a PPTX → PDF → JPEG
loop for visually inspecting the result.

## Folder structure

- `slides.js` — the deck implementation (edit this).
- `source/` — project-specific source materials (your content, notes, text).
- `assets/` — images, figures, logos, icons, screenshots, fonts.
- `dist/` — generated `output.pptx` and `output.pdf` (gitignored).
- `qa/` — rasterized `slide-*.jpg` images for visual inspection (gitignored).
- `PROJECT_BRIEF.md` — purpose, audience, slide count, content, design notes.

## Setup

Install dependencies once:

```bash
npm install
```

This environment relies on two command-line tools for the QA loop:

- `soffice` — LibreOffice CLI, converts `.pptx` → `.pdf`.
- `pdftoppm` — Poppler tool, rasterizes PDF pages into JPEGs.

## Commands

| Command          | What it does                                         |
| ---------------- | ---------------------------------------------------- |
| `npm run build`  | Run `slides.js` → `dist/output.pptx`                 |
| `npm run pdf`    | Convert `dist/output.pptx` → `dist/output.pdf`       |
| `npm run raster` | Rasterize `dist/output.pdf` → `qa/slide-*.jpg`       |
| `npm run qa`     | Full loop: build + pdf + raster                      |
| `npm run clean`  | Delete generated `dist/` and `qa/` outputs           |

## Workflow

1. Fill in `PROJECT_BRIEF.md` (purpose, audience, slide count, content, design).
2. Add source material to `source/` and visual assets to `assets/`.
3. Implement the deck in `slides.js` using `pptxgenjs`.
4. Run `npm run qa`.
5. Inspect every `qa/slide-*.jpg` for overflow, clipped text, weak contrast,
   crowding, inconsistent margins, and broken/missing assets.
6. Revise and rerun the QA loop until the deck is visually clean.

The deck is not finished until the rasterized JPEGs have been inspected.

## Implementation notes

- `slides.js` ships with a neutral theme (`PALETTE`, `FONTS`, `SLIDE`) and
  reusable helpers (`addTitle`, `addFooter`, `addLine`, `rasterizeIcon`).
  Replace the placeholder slide in `main()` with your own content.
- When a design decision repeats across slides, encode it as a helper function
  or theme constant rather than duplicating raw positioning.
- `rasterizeIcon` recolors and rasterizes [`lucide-static`](https://lucide.dev/)
  SVG icons through `sharp`, since pptxgenjs embeds PNGs more reliably than SVGs.

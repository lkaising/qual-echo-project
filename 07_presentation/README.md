# Presentation

A reusable environment for generating a PowerPoint deck programmatically with
[`pptxgenjs`](https://gitbrent.github.io/PptxGenJS/), plus a PPTX → PDF → JPEG
loop for visually inspecting the result. Built to stay clean as the deck grows:
one file per slide, a registry that owns ordering, and a fast single-slide
preview loop.

## Folder structure

```
build.js               Build orchestrator (assembles the deck from the registry).
src/
  registry.js          Source of truth for which slides exist and in what order.
  registry_template.js Alternate registry: the layout-archetype demo deck.
  theme.js             Palette, fonts, type scale, geometry, deck identity (LOCKED: E-Minimal).
  deck.js              Creates/configures the shared pptx instance.
  helpers.js           Reusable drawing helpers (addTitle, addFooter, addLine, icons).
slides/                One folder per deck section (01_title_slide/, 02_outline.../, ...);
                       each holds its slide modules as <nn>-<name>.js files. Tiny
                       modules; the heavy lifting is shared.
  00_template/         Copy-paste layout archetypes (the qa:template deck).
assets/                Images, figures, logos, icons, fonts.
PROJECT_BRIEF.md       Purpose, audience, slide count, content, design notes.
```

Section folders follow `<nn>_<section_name>` (lowercase, `&` → `and`, slashes and
spaces → `_`), mirroring the deck sections in `PROJECT_BRIEF.md`. Empty sections
hold a `.gitkeep` placeholder until their first real slide lands; remove the
`.gitkeep` once a module is added.

`dist/` (generated `.pptx`/`.pdf`) and `qa/` (rasterized JPEGs) are created by
the build and gitignored, so they don't appear in the tracked tree.

## Setup

Install dependencies once:

```bash
npm install
```

The QA loop relies on two command-line tools:

- `soffice` — LibreOffice CLI, converts `.pptx` → `.pdf`.
- `pdftoppm` — Poppler tool, rasterizes PDF pages into JPEGs.

## Commands

| Command                      | What it does                                              |
| ---------------------------- | -------------------------------------------------------- |
| `npm run qa`                 | Full deck: build + pdf + raster → `qa/slide-*.jpg`        |
| `npm run qa:one -- <id>`     | One slide: build + pdf + raster → `qa/preview-*.jpg`      |
| `npm run qa:template`        | Template deck: same pipeline, alt registry/output        |
| `npm run list`               | Print the deck outline (positions + ids), no build       |
| `npm run build`              | Full deck → `dist/output.pptx` (no QA pass)              |
| `npm run clean`              | Delete the generated `dist/` and `qa/` directories       |

`qa:one` is the fast iteration loop — it renders a single slide to
`dist/preview.pptx` (so it never clobbers the full-deck outputs) and rasters it
to `qa/preview-*.jpg`. Target a slide by its `id`, or by position:

```bash
npm run qa:one -- title   # by id
npm run qa:one -- 1       # by position
```

## Adding a slide

1. Create `slides/<nn>_<section>/<nn>-<name>.js` inside the relevant section
   folder, exporting a slide module:

   ```js
   module.exports = {
     id: "intro",                 // stable; targeted by --only
     notes: "",                   // speaker notes (optional)
     render(slide, ctx) {         // ctx = { pptx, theme, h, slideNumber }
       const { theme, h } = ctx;
       slide.background = { color: theme.PALETTE.bg };
       h.addTitle(slide, "Intro", { caption: "Subtitle" });
       h.addFooter(slide, { left: "Presentation" });
     },
   };
   ```

   If the section folder still has a `.gitkeep` placeholder, delete it now that
   it holds a real module.
2. Register it in `src/registry.js` in the position you want, requiring its full
   path (e.g. `require("../slides/01_title_slide/01-title")`). Ordering lives in
   the registry, not in filenames — reorder by moving lines, not renaming files.
3. `npm run qa:one -- intro` to preview just that slide; `npm run qa` for the
   full deck.

## Notes

- A broken slide renders a visible red error card (and logs its id) instead of
  failing the whole build, so the rest of the deck still previews.
- `src/theme.js` is LOCKED (E-Minimal): palette, fonts, type scale, and
  geometry are tuned tokens the slides depend on. Change them deliberately.
- When a design decision repeats across slides, encode it as a helper or theme
  constant rather than duplicating raw positioning.
- The deck is not finished until the rasterized JPEGs have been inspected for
  overflow, clipped text, weak contrast, crowding, and missing assets.

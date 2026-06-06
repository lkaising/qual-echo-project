# Presentation — TODO

Roadmap for the ~40-minute talk deck. **Pass 1 (infra foundation) is complete**:
modular build, registry + per-slide modules, helpers, single-slide QA loop,
per-slide error isolation, registry validation + `--list`. What remains is below.

---

## Pass 2 — infra & scaffolding

Reusable plumbing to build before/while authoring slides. None of this requires
locking content.

- [ ] **Layout library** — reusable slide archetypes wired into `ctx.layouts`:
      title, section divider, content (title + bullets/body), two-column,
      full-bleed image, quote, comparison/table, closing. Each new slide becomes
      "pick a layout, fill content."
- [ ] **Registry-driven footer + slide numbering** — auto from registry position,
      so inserting a slide never means hand-renumbering.
- [ ] **Section grouping** — optional `section` field on slide modules; optional
      auto-generated section-divider slides; running section label in the footer.
- [ ] **Multi-slide / range preview** — `--only a,b,c` or `--from/--to` to preview
      a section of a long deck without the full slow build.
- [ ] **QA index / contact sheet** — map `slide-N.jpg → title`, or a montage, so a
      40-slide deck is navigable when inspecting rasters.
- [ ] **Speaker notes + duration** — per-slide `notes` and an estimated duration;
      build summary totals minutes to track against the 40-minute budget.
- [ ] **Safe-area debug overlay** — `DEBUG=1` draws margins/regions to eyeball
      overflow at scale (visual aid; pptxgenjs can't measure text).

## Optional infra (nice-to-have)

- [ ] Friendly preflight for `soffice` / `pdftoppm` (clear message if missing).
- [ ] Pin Node version (`engines` field or `.nvmrc`).
- [ ] Prettier/lint config for consistency across many slide files.

## Content & design — your decisions (the actual talk)

These are intentionally NOT locked by the infra; decide them when ready.

- [x] **Decide theme** — LOCKED: **E-Minimal** (light master + cobalt semantic
      accent + dark ultrasound aim dividers; Optima / Helvetica Neue / Menlo).
      Wired into `src/theme.js`; sample layouts live in
      `explorations/eminimal/`. Next: port those layouts into a `ctx.layouts`
      library + real slide modules.
- [ ] **Define deck structure** — sections + approximate slide count for ~40 min.
- [ ] **Fill in `PROJECT_BRIEF.md`** — purpose, audience, core message, outline.
- [ ] **Gather assets** — figures, diagrams, screenshots into `assets/`.
- [ ] **Author slide modules** in `slides/` (the bulk of the work).
- [ ] **Delete `slides/00-placeholder.js`** (and its registry line) once real
      slides exist.
- [ ] **QA + rehearse** — inspect rasters for overflow/contrast/spacing; fix;
      run through aloud to confirm timing.

# Slide Authoring Guide — Slides 19–38

This guide briefs an agent to author ONE slide module (a `slides/<section>/<nn>-<name>.js`
file) that matches the quality and visual language of the already-shipped slides 1–18.
It is the single source of truth for the design system, the conventions, the citation
policy, and the per-slide content spec. Read it together with the example slide files it
points you to.

The deck is a 40-minute qualifying-exam talk built with `pptxgenjs`. Theme is LOCKED
(E-Minimal): light content master, cobalt SEMANTIC accent, flat dark surface for
dividers. Your job is to translate a precise content spec into a clean, airy, committee-
facing slide that reads at projector distance.

---

## 0. Before you write — read these files

- `src/theme.js` — palette, type scale, geometry tokens (do not edit; import via ctx).
- `src/helpers.js` — every drawing helper you may call (`ctx.h.*`). Read the JSDoc.
- The example slide(s) named in your per-slide spec under §6. Match their structure,
  GEO-constant style, and density. **Copy their idioms; do not invent new ones.**

Your spec names 2–3 example files. Open them. The closest visual analogue is your
template. Re-use its layout skeleton and only change content + tuned geometry.

---

## 1. Module shape (exact)

```js
// <nn>-<name>.js
const GEO = { /* all tuned positions/sizes as named constants, inches & pt */ };

module.exports = {
  id: "<stable-kebab-id>",          // unique across the deck; see §6 for the exact id
  notes: "<speaker notes>",          // see §5 — REQUIRED, substantial
  render(slide, ctx) {               // async render(...) only if you rasterize SVG/icons
    const { theme, h } = ctx;        // pptx is also on ctx if you need ShapeType
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;        // 0.9
    const cw = SLIDE.W - 2 * mx;     // content width 11.533

    const c = { /* all visible strings live here, grouped */ };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);                 // see §2
    /* subtitle, body, takeaway, footer ... */
    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};
```

Rules:
- Put ALL tuned numbers in a top-level `GEO` object (named keys). No magic numbers inline.
- Put ALL visible copy in a `c` object inside render. No prose buried in layout calls.
- Use `async render` when you call `h.rasterizeSvgString`, `h.rasterizeIcon`, or
  `h.rasterizeAsset` (they return promises). Otherwise a plain `render`.
- A slide that throws renders a red error card — so a broken slide won't block the deck,
  but your slide must not throw.

---

## 2. The header (every content slide)

Use `h.addTitle(slide, c.title)` — NO kicker (the section lives in the footer, not a
kicker). Then place the italic muted **subtitle** directly under the title with these
exact tokens (verbatim from slides 16–18):

```js
h.text(slide, c.subtitle, {
  x: mx, y: 1.24, w: cw, h: 0.34,
  fontFace: FONTS.body, fontSize: 14, italic: true,
  color: PALETTE.muted, valign: "top",
});
```

Title is Optima bold 26pt ink (handled by addTitle). The subtitle is the aim-specific
question/thesis (see each spec). Content begins around y ≈ 1.9.

Section dividers do NOT use addTitle; they follow the dark-divider pattern (§4b).

---

## 3. The design system (tokens you will actually use)

**Palette** (`PALETTE.*`): `bg` FAFBFC, `panel` EEF1F5, `ink` 1A2230 (primary text),
`muted` 586475 (secondary: subtitles, labels, captions, axes), `hairline` D6DCE4
(borders/dividers), `grid` E4E9EF, `accent` 2B6CB0 (cobalt — SEMANTIC only),
`accentSoft` DCE8F4, `integrated` 2B6CB0, `poseOnly` 99A3B0 (neutral comparator series).
Card fill is white `FFFFFF` with a `hairline` border.

**Accent discipline (critical):** cobalt is SEMANTIC, not decoration. Use it ONLY for:
the runtime signal `s` / threshold `s*`, the integrated-control condition, the single key
threshold number, and the one accented phrase in the takeaway. Everything structural
(labels, kickers, captions, footers, axis lines, dividers, most headings) stays muted
gray or ink. When in doubt, do NOT use cobalt. A typical slide has cobalt on ~1–3 spans.

**Fonts** (`FONTS.*`): `header` Optima (titles only), `body` Helvetica Neue (all body),
`mono` Menlo (the signal glyph `s`/`s*`, equations, code-like tokens, numerals).

**Type scale** (`TYPE.*`, pt): contentTitle 26, body 21, bodyDense 15, caption 13,
kicker 12, footer 9. Aim slides run denser than the deck default: subtitles 14, section
sub-labels 12–13 (all-caps, letter-spaced), body 13–16, takeaway 15–16. Match the example
you were given rather than the airy default.

**Geometry:** 16:9, W 13.333 × H 7.5 in. Margins: marginX 0.9, marginY 0.7. Keep all
content within mx..(W-mx) horizontally and above the footer band (footer text top ≈ 7.04;
keep content above ~6.8). The takeaway bar typically sits around y 6.0–6.5.

**All-caps section sub-label** (the "FORMAL AIM" / "OBJECT UNDER TEST" style label):
```js
fontFace: FONTS.body, fontSize: 12, bold: true,
color: PALETTE.muted, charSpacing: 1.5, valign: "top"
```

---

## 4. Helpers you will use (from `ctx.h`)

- `addTitle(slide, text, {caption?, titleH?, titleSize?})` → returns y below header. Use
  WITHOUT kicker on these slides. For a long two-line title pass `titleH`.
- `addFooter(slide, {center, right})` → name·dept left (default), CAPS letter-spaced
  section label center, slide number right. On content slides pass
  `{ center: c.section, right: ctx.slideNumber }`. On dark dividers pass
  `{ right: ctx.slideNumber, color: DARK.muted }`.
- `text(slide, content, opts)` → thin wrapper over addText (margin:0 default). `content`
  is a string OR a runs/array of `{text, options}`.
- `runs(pairs, {mono?})` → builds accent-aware rich text from `[[str, isAccent], ...]`.
  Accent spans render bold cobalt (mono face if `mono:true`); neutral spans ink.
- `bullets(slide, x, y, w, items, {size?, step?})` → muted square tick + body per item.
  Each item is a string or a runs-pairs array. Returns y below last item.
- `takeaway(slide, x, y, w, pairs, {size?, label?})` → muted "Takeaway:" label + sentence
  whose key phrase is the accented pair. Place near bottom. Most content slides have one.
- `rect(slide, x, y, w, h, {fill?, line?, lineW?, round?, radius?})` → card/box primitive.
  White card = `{round:true, radius:0.09–0.12, fill:"FFFFFF", line:PALETTE.hairline, lineW:1}`.
  Subtle panel = `{round:true, fill:PALETTE.panel, line:PALETTE.hairline, lineW:1}`.
- `addLine(slide, x1, y1, x2, y2, {color, width, dashType})` → straight rule/divider.
  Vertical column divider = `color:PALETTE.hairline, width:1`.
- `hArrow / vArrow(slide, ...)` → arrowed connectors (neutral hairline by default).
- `rasterizeIcon(name, colorHex, sizePx?, strokeWidth?)` → lucide icon → PNG data URI
  (async). Recolor to `PALETTE.muted` (≈ strokeWidth 1.7) for neutral tile icons, accent
  only when semantic. Use ONLY these VERIFIED-available lucide names (a missing name throws
  at render): `scan-search`, `image-off`, `unplug`, `activity`, `heart-pulse`, `wind`,
  `gauge`, `shield-check`, `git-branch`, `target`, `radio`, `waves`, `move`, `move-3d`,
  `circle-dot`, `timer`, `repeat`, `check`, `circle-check`, `users`, `flask-conical`,
  `waypoints`, `crosshair`, `ruler`, `stethoscope`, `route`, `workflow`, `signal`, `radar`.
  If you want another icon, fall back to one of these rather than guessing a new name.
- `rasterizeSvgString(svg, density?)` → raster an inline SVG (curves, axes, Harvey balls,
  baked connector overlays). Author the SVG at 144 px/inch. See slides 17 & 18 for the two
  patterns (a small hero curve vs. a full-bleed opaque connector overlay).
- `framedImage(...)` → hairline-framed image + optional caption.

NOTE on shadows: pptxgenjs shape shadows abort the LibreOffice PDF export. Do NOT use
shadows. For any baked connective tissue (arrows, multiply nodes, curved spines), render
it into ONE opaque full-bleed SVG raster (`rect` background = PALETTE.bg) and layer
pptxgenjs cards/text on top — exactly as slide 18 does.

---

## 4b. Section dividers (slides 22, 29) — dark surface

Copy `slides/06_aim1_runtime_signal_qualification/15-aim1-divider.js` EXACTLY in
structure; change only the title and orienting line. Dark bg (`DARK.bg`), Optima
`TYPE.sectionTitle` 34pt title in `DARK.ink` at y≈3.3, italic orienting line in
`DARK.secondary` 17pt at y≈4.85, footer `{ right: ctx.slideNumber, color: DARK.muted }`.
`notes: ""` is acceptable for dividers. Set `c.section` only if you use a footer center
(dividers do NOT — match slide 15).

---

## 5. Speaker notes (REQUIRED, substantial)

Every content slide carries a `notes` string in the gold-standard style (see slides
16–18). Include, in this order:
1. A 30–55 s spoken script of the slide's argument in plain committee-facing language.
   End with the approximate spoken duration, e.g. "(~40 s.)".
2. A "Transition in (from Slide N): ..." and "Transition out (to Slide N): ..." line.
3. A "Note:" paragraph recording design intent: what this slide deliberately includes vs.
   defers to backup or other slides, which themes/advisor points it serves, and — IMPORTANT
   — the proposal citation numbers for any scientific claim spoken but kept off the slide.

Citations belong in NOTES, not on the slide face (see §5b). In notes, reference the
PROPOSAL reviewer numbers from `04_proposal_development/outlines/final_proposal_reviewer_citations.md`.

Key proposal reviewer-citation numbers you may cite in notes:
[2] ASRT 2025 vacancy 12.4%; [4] Sabo real-time DL operator guidance; [5] Han recognition-
to-action TTE review; [6] Mitchell ASE comprehensive TTE; [9] Narang novice DL guidance;
[10] Su autonomous thyroid US; [11] Shida robotic PLAX acquisition (2 s temporal-aggregation
precedent); [12] Zakeri DRL visual-servoing echo; [13] Li real-time echo quality scoring;
[15] Laurent Echo-Robot (~78% A4C attainment, z-axis-only force, terminates on acquisition);
[16] An respiratory compensation, dual-host timestamped bench (latency leg); [17] Ulrich
obstetric probe-force bound (conservative reference); [19] Alquwaynim inter-rater kappa
~0.62–0.64; [20] Raina AURA-CVC autonomous surface approach (future work); [21] Robinson BSE
minimum dataset; [24] Bolwin anthropomorphic cardio-respiratory motion phantom.

## 5b. On-slide citation policy

Match the gold-standard aim slides: the visible slide face is **citation-free**, with one
narrow exception. Slides 16 and 17 show zero citations; slide 18 shows exactly one
asset/anchor reference. So:
- Default: NO visible citation numbers on the slide. Put the claim + proposal number in notes.
- The ONE allowed visible anchor across Aim 2/3: the Echo-Robot field baseline. When a
  slide visibly states the ~78% A4C attainment anchor (Aim 2 endpoints/outcomes), cite it
  as `Echo-Robot [8]` using the DECK bibliography number (deck numbering differs from the
  proposal: [5] Arbeille, [6] Narang, [7] Su, [8] Laurent/Echo-Robot, [9] Zakeri, [10] Tang,
  [11] Show me the POCUS). Render it like slide 18's reference line: small muted, bottom-right.
- Do NOT put any other deck/proposal number on the slide face. When unsure, omit it.

---

## 6. Per-slide specs

Each spec gives: file path, id, section (footer center), subtitle, the example file(s) to
template from, the layout, the exact content, the takeaway, and scope (defer-to-backup).
Stay faithful to the proposal; do not invent numbers, methods, or claims beyond it.

Cross-cutting claim discipline (holds on every aim slide):
- The runtime signal `s` drives control + stopping; independent BLINDED readers judge
  diagnostic adequacy. Scalar-high / quality-low = a failure, never a success.
- Each aim inherits only what the prior earned; name the re-confirmation gate briefly.
- State bounded scope plainly (near-view starts / capture basin), never defensively. Do
  NOT repeat the non-replacement disclaimer (it is stated once elsewhere; only slide 36
  restates the bounded-claims list).

---

### Slide 19 — Aim 1: Study Design and Comparators
- File: `slides/06_aim1_runtime_signal_qualification/19-aim1-study-design-and-comparators.js`
- id: `aim1-study-design`
- section (footer center): `Aim 1: Runtime Signal Qualification`
- subtitle: `Bench and replay tests compare the runtime score against simpler signals.`
- Template from: `slides/03_background_and_significance/07-prior-work-capability-matrix.js`
  (Harvey-ball matrix), plus slide 18 for the substrate split.
- Layout: a compact capability MATRIX. Rows = the signal under test + 3 baselines.
  Columns = the properties each can support, grouped by substrate. Use the same
  filled / half / empty circle glyphs and legend as slide 07 (`demonstrated /
  partial-or-adjacent / not-applicable`), but relabel the legend to fit: filled =
  "property this signal can support", half = "partial / coarse", empty = "not applicable".
  Keep it lighter than slide 07 (4 rows). Add a short "decision rule" line beneath.
- Rows (top = signal under test, accent its label):
  1. `Runtime signal s` (sub: "view-identity × adequacy") — the candidate.
  2. `Binary contact gate` (sub: "contact / no-contact") — proposal baseline [18].
  3. `Offline classifier only` (sub: "same model, archived clips") — latency N/A by construction.
  4. `Image-entropy scalar` (sub: "feature-engineered") — baseline [10].
- Columns (group A "BENCHTOP LIVE PATH": Latency, Stability, Graded coupling response,
  Local pose-response; group B "OFFLINE REPLAY": Physiologic stability, Expert-adequacy
  agreement, Off-target rejection). That is 7 columns — if too wide, collapse group B to
  3 columns and keep a vertical divider between the two groups like slide 07. Fill glyphs
  honestly: runtime signal supports all; offline-classifier-only has empty Latency
  (excluded by construction); binary contact gate supports few (mostly coupling/contact);
  image-entropy partial on most. Keep glyph judgments reasonable and consistent with the
  proposal's "each compared on every property it can support" framing.
- Decision-rule line (below matrix, muted with one accented clause): "The runtime-control
  claim fails only if a baseline matches `s` on **every** property it can support; a
  single-property match narrows the claim, it does not defeat it."
- Takeaway: "The runtime signal is **not assumed superior** — it is tested against the
  strongest simpler alternatives."
- Defer to backup: comparator definitions, datasets, statistical machinery, signal-validity
  disentanglement. Keep numeric thresholds OFF (those are slide 20).

### Slide 20 — Aim 1: Endpoints and Decision Rules (VISUAL-HEAVY)
- File: `slides/06_aim1_runtime_signal_qualification/20-aim1-endpoints-and-decision-rules.js`
- id: `aim1-endpoints`
- section: `Aim 1: Runtime Signal Qualification`
- subtitle: `Four measurable properties define the control-eligible operating envelope.`
- Template from: slide 14 (row framework w/ headers + left structure) and slide 18 (cards).
- Layout: a four-row PROPERTY FRAMEWORK. Column headers (all-caps muted): `PROPERTY` |
  `MEASURED BEHAVIOR` | `WHAT IT DECIDES`. Four primary rows, each a clean band (use a
  small accent dot or icon at left). Then a slim secondary row for validity checks, then
  the envelope/operating-point line.
- Four primary properties (behavior in plain words; NO numeric thresholds on slide — those
  are backup):
  1. `Latency` — "Sensor-to-formed-signal delay and update rate" → "Fast enough to act on."
  2. `Stability` — "Scatter of s held constant" → "A quiet noise floor to measure against."
  3. `Graded coupling response` — "s declines as acoustic coupling is lost" → "Degradation
     is visible, not a cliff."
  4. `Local pose-response` — "s changes with bounded probe-pose offsets" → "Better and worse
     nearby poses are distinguishable (a capture basin)."
- Secondary validity checks (one muted line): "Secondary checks — agreement with expert-
  rated adequacy, and off-target view rejection — confirm the score still means what it
  should." (kappa numbers stay in backup; cite [19] in notes.)
- Envelope line (the gate): "Pre-specified rules decide each property; together they define
  the **control-eligible operating envelope** and select the temporal-aggregation operating
  point — the fastest frame-level output is not assumed best."
- Primary contrast note (small): the primary contrast is `s` vs. the strongest non-integrated
  baseline (from slide 19).
- Takeaway: "Aim 1 produces the **operating envelope** inside which the score is allowed to
  drive control."
- Defer to backup: every number (100/150 ms, 10 Hz, MAD ≤0.05, |ρ|≥0.7, p<0.05, kappa
  band), independent units, effect sizes/CIs, trend estimators, coupling levels, pose
  protocol. This slide is conceptual rigor, not a stats table.

### Slide 21 — Aim 1: Expected Outcomes and Fallback Logic
- File: `slides/06_aim1_runtime_signal_qualification/21-aim1-expected-outcomes-and-fallback-logic.js`
- id: `aim1-outcomes`
- section: `Aim 1: Runtime Signal Qualification`
- subtitle: `Aim 1 qualifies the signal, narrows the downstream claim, or stops runtime control.`
- Template from: slide 14 (banded structure), slide 16 (boundary handoffs).
- Layout: a DECISION GATE with three outcome lanes. A small left node/spine or three
  stacked bands. Each lane: an outcome label, a one-line condition, and the resulting
  downstream consequence (arrow → consequence, like slide 16's claim-boundary rows).
- Three lanes:
  1. `PASS — qualify` (accent): "Signal meets the four criteria." → "Selected operating
     point and envelope carry into Aim 2, after re-confirmation at the handoff."
  2. `NARROW`: two sub-cases — (a) "Weak expert agreement" → "narrow the view subset,
     likely PLAX + A4C"; (b) "Weak local pose structure" → "narrow the controller to a
     bounded scripted sweep with image-quality stopping."
  3. `STOP`: "No usable pose-response range" → "withdraw the runtime-control claim; Aim 1
     stands as a defensible benchtop + offline negative characterization."
- New-knowledge line (muted): "Every outcome is informative — a qualified signal advances
  the field; a failed one falsifies the assumption before any controller depends on it."
- Takeaway: "Aim 1 determines **where the signal is allowed to drive the loop** — Aim 2
  never inherits an untested assumption."
- Defer: detailed thresholds; full fallback mechanics.

---

### Slide 22 — Aim 2 Divider (DARK)
- File: `slides/07_aim2_diagnostic_view_attainment/22-aim2-divider.js`
- id: `aim2-divider`
- Template from: slide 15 divider (copy structure exactly).
- title: `Aim 2: Diagnostic-View Attainment`
- orienting line: `A qualified signal is not yet a closed loop: this aim tests bounded
  image-guided attainment and whether adaptive force adds benefit over pose alone.`
- footer: `{ right: ctx.slideNumber, color: DARK.muted }`. notes: "" ok.

### Slide 23 — Aim 2: What This Aim Tests
- File: `slides/07_aim2_diagnostic_view_attainment/23-aim2-what-this-aim-tests.js`
- id: `aim2-what-tests`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `Can the qualified signal guide bounded diagnostic-view attainment?`
- Template from: slide 16 (this is the Aim 2 analogue — match it closely: FORMAL AIM panel,
  OBJECT UNDER TEST, CLAIM BOUNDARY two-column).
- FORMAL AIM (panel, accent the two key phrases): "Test whether **bounded image-guided
  force-pose control** can reliably and efficiently **attain diagnostic-quality selected
  TTE views**."
- OBJECT UNDER TEST: "The closed loop itself: the qualified Aim 1 signal driving bounded
  pose refinement, with contact force adapting to image quality in the integrated arm."
- CLAIM BOUNDARY (positive handoffs, like slide 16):
  - `Static attainment` → "disturbance & maintenance tested in Aim 3"
  - `Near-view starts` → "global chest search is out of scope"
  - `Diagnostic adequacy` → "judged by independent blinded readers, not the signal"
- Inherited element to name briefly: inherits the qualified Aim 1 signal `s` and its
  capture basin (re-confirmed on the phantom).
- Takeaway: "Aim 2 tests the **first closed-loop consequence** of a qualified signal."
- Defer: methods, endpoints, arms.

### Slide 24 — Aim 2: Why This Test Is Necessary
- File: `slides/07_aim2_diagnostic_view_attainment/24-aim2-why-this-test-is-necessary.js`
- id: `aim2-why-necessary`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `A qualified signal does not yet prove closed-loop acquisition.`
- Template from: slide 17 (two-band structure: an assumption vs. the hidden risk), slide 16.
- Layout: expose the hidden risk. A clean two-part contrast: what Aim 1 earned (a qualified
  signal) vs. what is still unproven (that a controller driven by it reliably attains a
  diagnostically adequate view). Then a compact row of the three hidden risks. Optionally a
  small motif: "co-regulate pose AND contact force" (the rationale).
- Content:
  - Left/top "WHAT AIM 1 EARNED": a control-ready signal — timely, stable, graded, pose-
    informative.
  - Right/top "WHAT IS STILL UNPROVEN": that driving a controller with it produces reliable,
    efficient, diagnostically adequate attainment.
  - Three hidden risks (compact cards/row): (1) "Control-ready but still unreliable at
    attainment"; (2) "Pose-only feedback may match integrated — no static force benefit";
    (3) "s crosses threshold while blinded readers still fail the view."
  - Rationale line (muted): "Diagnostic-quality acquisition requires co-regulating probe
    pose and contact force; a static phantom gives attribution before disturbance is added."
- Takeaway: "Aim 1 qualified the signal; Aim 2 tests whether a controller **can act on it**."
- Defer: comparator mechanics, phantom detail.

### Slide 25 — Aim 2: Experimental System (VISUAL-HEAVY)
- File: `slides/07_aim2_diagnostic_view_attainment/25-aim2-experimental-system.js`
- id: `aim2-experimental-system`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `A static TTE phantom tests bounded image-guided force-pose attainment.`
- Template from: slide 18 (baked connector overlay + cards pipeline). This is a visual-heavy
  slide. Do NOT redraw the closed-loop concept figure from slide 10; show the PHYSICAL
  bench + the bounded-search workflow.
- Diagram (left→right pipeline, baked neutral connectors as in slide 18):
  `Matched start pose (inside Aim 1 capture basin)` → `Scripted geometric move to local
  search region` → `Collaborative manipulator + probe (wrist F/T sensor)` → controller box
  that consumes `s` (cobalt) + contact wrench → `Derivative-free bounded local search`
  (sample s at small probe-frame moves, keep moves that raise it) → `Attained view`.
  Use a lucide icon set (e.g. `target`, `move`, `git-branch`/`waypoints`, `circle-dot`).
  Show the static adult TTE training phantom as the substrate (a labeled card; an icon like
  `activity`/`heart-pulse` is fine — no real phantom asset exists).
- Fixed vs under test band (two muted lanes like slide 18's substrates):
  - `FIXED ACROSS ARMS`: hardware, safety floor / force cap / abort rule, the s* stopping rule.
  - `UNDER TEST`: whether `s` also modulates contact force (the integration variable).
- Two short notes (muted, like slide 18's force line):
  - "The signal never drives global search; the approach into the basin is scripted geometry."
  - "The actuator and control-execution latency leg is measured here, closing the budget
    Aim 1's sensor-to-signal half left open."
- Capture-basin scope: introduce it plainly here (the local neighborhood where `s` reliably
  improves toward the target) — matter-of-fact, one clause, not a defense.
- Takeaway: "`s` drives **bounded local refinement** inside the capture basin — not a
  whole-chest search."
- Defer: inverse kinematics, impedance/admittance detail, IK, AURA-CVC generalization (notes
  cite [20]), exact 2 s / 120 s numbers (those are slide 27).

### Slide 26 — Aim 2: Study Design and Comparators (VISUAL-HEAVY)
- File: `slides/07_aim2_diagnostic_view_attainment/26-aim2-study-design-and-comparators.js`
- id: `aim2-study-design`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `Four matched arms isolate the added value of adaptive force coupling.`
- Template from: slide 07 (matrix) and slide 14 (banded rows). A FOUR-ARM comparator.
- Layout: four arm cards/rows, each showing what it has (image feedback? adaptive force?
  pose refinement?). Visually mark the PRIMARY CONTRAST (integrated vs pose-only) — e.g. a
  cobalt bracket/box around the top two arms. Columns: `IMAGE-GUIDED POSE` | `ADAPTIVE
  FORCE` | `ROLE`. Use filled/empty glyphs or check/—.
- Four arms:
  1. `Integrated control` (accent): image-guided pose ✓, adaptive force ✓ → "the integration claim"
  2. `Pose-only image feedback`: pose ✓, force fixed/decoupled ✗ → "primary comparator"
  3. `Force-only stabilization`: pose ✗, force ✓ → "no-image floor reference"
  4. `Open-loop scripted scanning`: pose ✗, force ✗ → "no-image floor reference"
- Primary contrast callout: "Integrated vs. pose-only — both share the same image-driven
  pose refinement; they differ **only** in whether contact force adapts to image quality."
- Attribution line (muted): "Matched start-pose blocks; signal `s` is logged for all four
  arms as a common yardstick but drives control and the s* stop only in the two perception
  arms. ~50 blocks × 4 arms ≈ 200 trials."
- Takeaway: "The design **attributes any gain** to adaptive force coupling, not to the
  platform or unequal starts."
- Defer: full statistical model, MMD numbers (slide 27).

### Slide 27 — Aim 2: Endpoints and Decision Rules
- File: `slides/07_aim2_diagnostic_view_attainment/27-aim2-endpoints-and-decision-rules.js`
- id: `aim2-endpoints`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `Attainment succeeds only if speed and signal crossing preserve diagnostic quality.`
- Template from: slide 14/20 (row framework) and slide 16 (two-column separation).
- Layout: the two-criteria-kept-separate is the spine. Show TWO parallel tracks that must
  BOTH hold: (A) CONTROLLER ATTAINMENT (defined by the signal) and (B) DIAGNOSTIC QUALITY
  (defined by blinded readers). Then the endpoint/decision rows beneath.
- Track A — Controller attainment: "`s` crosses and holds ≥ s* for a sustained interval
  (not a single best frame)."  Track B — Diagnostic quality: "Two independent blinded
  readers score each view against view-specific BSE/ASE criteria." (cite [21],[6] in notes).
  Make explicit: these are SEPARATE endpoints; s never grades its own success.
- Endpoints + rules (compact rows):
  - Primary: `Attainment success rate` — decision rule: declare the force-coupling benefit
    only if the **lower bound of the 95% CI on integrated − pose-only clears +10 pp** (the
    pre-specified minimum meaningful difference).
  - Supporting: `Time-to-view` — efficiency contrast vs. the same comparator.
  - Guardrail: `Diagnostic-quality rate at attainment` — preserved only if its 95% CI lower
    bound stays above −15 pp (read from the interval). Guards against trading quality for speed.
  - Secondary: repeatability, contact-force variance & peak.
  - Failed-trial accounting (muted): "Timeouts (120 s window) and force-safety aborts stay
    in the denominator — no arm wins by excluding them."
- The Echo-Robot baseline anchor MAY appear here OR on slide 28: "~78% A4C attainment sets
  the expected pose-only level the integrated arm must beat" → visible cite `Echo-Robot [8]`
  (deck number; bottom-right small). Put it on 27 OR 28, not both — prefer 28.
- Takeaway: "Attainment counts **only when both** the signal crosses and blinded readers
  pass the view."
- Defer: full mixed-model, power, independent-unit detail, exact s* value.

### Slide 28 — Aim 2: Expected Outcomes and Fallback Logic
- File: `slides/07_aim2_diagnostic_view_attainment/28-aim2-expected-outcomes-and-fallback-logic.js`
- id: `aim2-outcomes`
- section: `Aim 2: Diagnostic-View Attainment`
- subtitle: `Aim 2 establishes a force-coupling benefit, narrows to pose refinement, or exposes proxy failure.`
- Template from: slide 21 you are also authoring (same outcome-lane pattern) and slide 14.
- Layout: an EXPECTED result band on top, then outcome lanes (like slide 21).
- Expected (accent): "Integrated control improves static attainment over pose-only while
  preserving diagnostic quality." Anchor against the Echo-Robot ~78% pose-only baseline →
  visible cite `Echo-Robot [8]` (bottom-right, small) IF not used on slide 27.
- Lanes:
  1. `Force benefit shown` (accent): CI lower bound clears +10 pp → "adaptive force coupling
     adds static attainment benefit."
  2. `Pose-only matches`: CI does not clear the MMD → "no phantom-stage force benefit; narrow
     the claim to image-guided pose refinement and pass force coupling to Aim 3."
  3. `Scalar–quality divergence`: s ≥ s* but blinded review fails the view → "control-proxy
     failure; if frequent, the interpretation narrows."
  4. (small) `Signal re-confirmation fails on phantom` → "route to the inherited Aim 1 fallback."
- Transition: "Attainment alone does not prove a view can be **held or recovered** under
  disturbance — that is Aim 3."
- Takeaway: "Every outcome is **interpretable** — benefit, a narrowed claim, or a measured
  proxy failure."
- Defer: deep stats.

---

### Slide 29 — Aim 3 Divider (DARK)
- File: `slides/08_aim3_maintenance_and_recovery/29-aim3-divider.js`
- id: `aim3-divider`
- Template from: slide 15 divider.
- title: `Aim 3: Maintenance and Recovery`
- orienting line: `Reaching a view is not holding one: this aim tests whether integrated
  force-pose control maintains and recovers diagnostic-quality views under disturbance.`
- footer dark; notes "" ok.

### Slide 30 — Aim 3: What This Aim Tests
- File: `slides/08_aim3_maintenance_and_recovery/30-aim3-what-this-aim-tests.js`
- id: `aim3-what-tests`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `Can integrated force-pose control maintain and recover diagnostic-quality views under disturbance?`
- Template from: slide 16 (FORMAL AIM / OBJECT / CLAIM BOUNDARY).
- FORMAL AIM (accent key phrases): "Evaluate whether **integrated closed-loop control**
  improves view **maintenance, perturbation recovery, and robustness** across staged validation."
- OBJECT UNDER TEST: "The integration claim itself — not first acquisition, but whether the
  attained view is held and recovered once the acoustic window moves."
- CLAIM BOUNDARY:
  - `Begins after attainment` → "first acquisition is Aim 2"
  - `Within the attained-view / capture-basin regime` → "not whole-chest search"
  - `Volunteers = staged feasibility` → "not clinical validation"
- Carries the proposal's MAIN integration claim — say so plainly.
- Takeaway: "Aim 3 carries the proposal's **main integration claim**, under disturbance."
- Defer: phantom/volunteer detail, endpoints.

### Slide 31 — Aim 3: Why This Test Is Necessary
- File: `slides/08_aim3_maintenance_and_recovery/31-aim3-why-this-test-is-necessary.js`
- id: `aim3-why-necessary`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `Static attainment does not prove robustness once the acoustic window moves.`
- Template from: slide 17 (two-band contrast + a small sketch).
- Core contrast: HOLDING A FIXED POSE vs. TRACKING A MOVING ACOUSTIC WINDOW. Optional small
  sketch (baked SVG like slide 17): a steady target line vs. a respiration-displaced window
  the probe must follow. Respiration moves the window itself → maintenance is tracking, not
  holding; adaptive force can track a compliant moving wall, pose correction alone cannot.
- Hidden risks (compact row): (1) "Integrated may attain yet fail to hold or recover";
  (2) "Pose-only may match integrated under disturbance"; (3) "The signal's operating point
  may shift once the window moves" (→ re-confirmed per stage).
- Prior-work limitation (muted, cite [15],[25] in notes): "Prior cardiac work reaches a view
  and stops; maintenance and recovery under disturbance are rarely the measured outcome."
- Takeaway: "Respiration **moves the target** — that is the test pose correction alone
  cannot pass."
- Defer: rig detail, endpoints.

### Slide 32 — Aim 3: Experimental System (VISUAL-HEAVY)
- File: `slides/08_aim3_maintenance_and_recovery/32-aim3-experimental-system.js`
- id: `aim3-experimental-system`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `A motion phantom and an exploratory volunteer stage test increasing realism.`
- Template from: slide 18 (cards + baked connectors) and slide 14 (staged structure). Show a
  TWO-STAGE pathway of increasing realism.
- Stage 1 — PHANTOM (PRIMARY): Aim 2 adult TTE training phantom on a programmable single-axis
  motion stage. Core committed disturbance = respiratory motion. Show a small severity strip:
  ~5 / 10 / 15 mm peak-to-peak near 0.25 Hz, plus an irregular-breathing condition, plus a
  discrete imposed-loss event (for recovery). Modular add-ons (rib-like shadowing, limited
  window geometry, coupling loss) labeled "added only if reproducible — else reported as not
  built." Cite [24],[16] in notes.
- Stage 2 — VOLUNTEER (EXPLORATORY): ~8–12 healthy adults across sex & body habitus. Operator
  places the probe near the window, hands off to the robot for fine refinement + maintenance.
  Natural breathing only; NO robot-imposed loss; integrated + pose-only arms only; no clinical
  validation claim.
- Gate line (muted): "The operating point and capture basin are re-validated under respiratory
  motion before Aim 3 and before any volunteer use — the static Aim 1 characterization can
  shift once the window moves."
- Visually distinguish committed (phantom) from exploratory (volunteer) — e.g. solid vs.
  lighter/dashed card treatment.
- Takeaway: "Realism increases in **stages** — a committed phantom core, then bounded,
  supervised volunteer feasibility."
- Defer: IRB detail, exact rig build.

### Slide 33 — Aim 3: Study Design and Comparators
- File: `slides/08_aim3_maintenance_and_recovery/33-aim3-study-design-and-comparators.js`
- id: `aim3-study-design`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `Disturbance trials compare integrated control against pose-only feedback.`
- Template from: slide 26 (you are authoring it) and slide 14. Reuse the four-arm vocabulary
  from Aim 2 but compress — the arms are inherited.
- Content:
  - Phantom trials begin from attained, in-basin views; controlled disturbance is applied
    while maintenance and recovery are logged.
  - All four Aim 2 arms run on the phantom under disturbance; show them compactly. Mark the
    PRIMARY CONTRAST integrated vs pose-only (accent). Pose-only is the strongest comparator:
    it keeps image-guided pose refinement but removes adaptive force coupling. Open-loop and
    force-only are floor references.
  - Volunteers: only integrated + pose-only arms.
  - Matched safety floor / force cap / abort across arms → differences trace to the control
    law, not the safety architecture.
- A small "what changes from Aim 2" note: Aim 2 = matched STARTS on a static phantom; Aim 3 =
  matched starts THEN disturbance, on a motion phantom (+ exploratory volunteers).
- Takeaway: "The same matched, safety-bounded design — now with the **window in motion**."
- Defer: per-trial counts detail (some go to slide 34), full stats.

### Slide 34 — Aim 3: Endpoints and Decision Rules (VISUAL-HEAVY)
- File: `slides/08_aim3_maintenance_and_recovery/34-aim3-endpoints-and-decision-rules.js`
- id: `aim3-endpoints`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `Maintenance duration and recovery are judged with diagnostic-quality and safety guardrails.`
- Template from: slide 18/20 (cards + a small schematic) — optionally a baked time-to-event /
  maintenance-recovery TIMELINE sketch (a horizontal s(t) trace staying above s*, an imposed
  loss dropping below s*, then recovery re-crossing s* — accent the s* line and the s trace).
- Endpoint hierarchy (this is the locked structure — keep it exact):
  - LEAD PRIMARY: `Maintenance duration` above the s* threshold WITH blinded diagnostic-quality
    confirmation. Effect = hazard ratio for loss of maintenance (integrated vs pose-only);
    the **RMST-to-60 s difference** carries the pre-specified minimum meaningful difference
    (declared only if the 95% CI lower bound clears the MMD). Right-censored at the 60 s window.
  - SUPPORTING (do NOT co-gate): `Recovery time` (among recovered trials) and `Recovery
    success` (across all loss-subjected trials) — each carries its own MMD under the same
    CI rule; 30 s recovery budget. Plus `Severity-dependent degradation` (change in the
    maintenance effect across the sweep).
  - CONSTRAINT (within-bounds, NO MMD / non-inferiority test): `Force safety` — peak force,
    contact-force variance, dwell within the envelope.
- Rigor notes (muted): Kaplan-Meier + shared-frailty survival model absorbing nested
  within-condition repeats; maintenance cannot reward holding a bad view — scalar-high /
  quality-low segments are failures; every endpoint preserves its denominator, non-recoveries
  retained (not assigned a max); volunteer analysis is descriptive, participant-level.
- Takeaway: "Maintenance is the **lead primary**; recovery supports it; force safety only
  constrains it — none can be gamed by holding a bad view."
- Defer: KM math, censoring rules (~0.5 s dip tolerance, 2 s re-attainment), per-arm counts,
  exact survival-model spec — all backup. Keep the slide conceptual.

### Slide 35 — Aim 3: Expected Outcomes and Fallback Logic
- File: `slides/08_aim3_maintenance_and_recovery/35-aim3-expected-outcomes-and-fallback-logic.js`
- id: `aim3-outcomes`
- section: `Aim 3: Maintenance and Recovery`
- subtitle: `Aim 3 supports disturbance-tolerant integration or narrows the robustness claim.`
- Template from: slide 21/28 (outcome lanes) plus a tiny severity-vs-benefit motif.
- Expected (accent): "The integrated arm maintains longer, recovers faster, and degrades less
  as disturbance severity rises — matching pose-only at low severity and diverging as severity
  increases (the benefit widens with disturbance)." A small inline sketch of two diverging
  curves (integrated cobalt vs pose-only neutral) over rising severity is ideal (baked SVG).
- Lanes:
  1. `Integration supported` (accent): integrated maintains/recovers better → "disturbance-
     tolerant force-pose integration."
  2. `Pose-only matches`: → "no demonstrated force-coupling advantage in the tested regime —
     a bounded negative, independent of Aim 2."
  3. `Optional modules unbuilt`: rib/window/coupling not reproducible → "report as unbuilt;
     the respiratory-motion core claim stands."
  4. (small) `Signal re-confirmation fails` → "inherited Aim 1 fallback." And: "volunteer
     results stay feasibility/descriptive even if favorable."
- Transition: "Together, Aims 1–3 characterize the signal, attain the view, and **hold it
  under disturbance** — the acquisition-side foundation."
- Takeaway: "A match is **lack of demonstrated advantage, not equivalence** — and still a
  result."
- Defer: deep stats.

---

### Slide 36 — Overall Impact and Future Directions
- File: `slides/09_overall_impact_and_future_directions/36-overall-impact-future-directions.js`
- id: `overall-impact`
- section (footer center): `Overall Impact and Future Directions`
- subtitle: `An acquisition-side foundation — characterized, externally judged, disturbance-tested.`
- Template from: slide 11 (innovation commitments / three-part framework) and slide 14.
- Three columns/regions:
  1. `WHAT THIS WORK ESTABLISHES` (5 outputs, tie to aims): characterized runtime image-
     quality control signal (Aim 1); bounded image-guided acquisition strategy + independently
     judged view-attainment capability (Aim 2); a measured account of maintenance and recovery
     under disturbance (Aim 3); → an acquisition-side foundation for future shared-autonomy.
  2. `BOUNDED CLAIMS` (stated once, plainly — this is the one place the disclaimer list
     appears): not autonomous diagnosis · not sonographer replacement · not clinical
     deployment · not whole-chest autonomous search · not patient-outcome improvement · not
     broad clinical validation.
  3. `FUTURE DIRECTIONS`: broader view subsets · global surface/window search · more realistic
     disturbance combinations · patient-population studies · expanded clinical feasibility ·
     teleoperation / shared-control integration. (Present as future, not outcomes.)
- Optional: a slim staged-sequence strip (signal → integration → static attainment → motion
  maintenance/recovery → volunteer feasibility → analysis) showing feasibility — keep it light;
  the full Gantt is backup.
- Takeaway: "The contribution is a **foundation to study one responsibly**, not a deployable
  system."
- Defer: 36-month Gantt (backup).

### Slide 37 — Conclusion / Impact
- File: `slides/10_conclusion_and_impact/37-conclusion.js`
- id: `conclusion`
- section (footer center): `Conclusion`
- subtitle: `From a classification output to a control-relevant signal.`
- Template from: slide 13 (text-forward, one strong recitable sentence with restrained cobalt)
  and slide 16.
- Layout: text-forward, calm, confident close. A short lead returning to the central problem
  (operator dependence is the bedside acquisition bottleneck), then the contribution stated as
  three earned things, then one closing line.
- Core (the three earned things — light structure, e.g. three short stacked lines with a
  small left tick): "a **characterized image signal**, an **externally judged force-pose
  controller**, and a **measured account of its behavior under disturbance**." (cobalt on the
  three noun phrases, restrained.)
- Closing sentence (paraphrase of the advisor close, recitable): "This work does not seek a
  deployable autonomous echocardiography system — it establishes the acquisition-side
  foundation required to study one responsibly, and a generalizable framework for future
  shared-autonomy ultrasound." (Full advisor paragraph lives in notes.)
- Takeaway: optional — a single centered closing line may replace the takeaway bar (like the
  hypothesis slide). If used: "Image-derived feedback, **characterized as a control signal** —
  the precondition for everything downstream."
- Defer: future-direction list (slide 36).

### Slide 38 — Thank You / Closing
- File: `slides/11_closing_slides/38-thank-you.js`
- id: `thank-you`
- Template from: slide 15 divider (DARK surface) + title slide tone. Dark, minimal, elegant.
- Layout (dark `DARK.bg`): a large `Thank you` (Optima, DARK.ink, ~40pt), the deck title or
  presenter line as a quiet sub-line in DARK.secondary, then a small `SELECTED REFERENCES`
  block (DARK.muted, letter-spaced label) listing 6–8 key deck references in deck numbering,
  and a one-line muted `Acknowledgements` placeholder (names added after confirmation — keep
  it generic, e.g. "Advisor and committee · Department of Biomedical Engineering").
- Selected references (deck numbers, abbreviated): [5] Arbeille 2014 · [6] Narang 2021 ·
  [7] Su 2024 · [8] Laurent (Echo-Robot) 2025 · [9] Zakeri 2026 · [10] Tang 2024 ·
  [11] Show me the POCUS. Keep them small and muted; this is a backstop reference list, not a
  full bibliography. Two-column or wrapped is fine.
- footer: `{ right: ctx.slideNumber, color: DARK.muted }`. notes: a brief close cue is fine.

---

## 7. Quality bar (self-check before finishing)

- Title Optima bold; subtitle italic muted 14 at y 1.24; footer center = the section label;
  slide number via `ctx.slideNumber`.
- Cobalt only on semantic spans (signal/threshold/integrated/key number/takeaway phrase).
  Count them — if >4 spans, you over-used it.
- No content past the right margin (W−0.9 = 12.433) or into the footer band (keep above ~6.8).
- Cards are white with hairline borders, rounded radius 0.09–0.12; panels use PALETTE.panel.
- No shadows anywhere. Bake any connectors/curves into one opaque full-bleed SVG raster.
- Numbers/thresholds that the spec sends to backup are NOT on the slide.
- Substantial speaker notes with transitions + a design-intent "Note:" carrying proposal
  citation numbers.
- The slide reads in one breath at projector distance: one main idea, generous whitespace.
```

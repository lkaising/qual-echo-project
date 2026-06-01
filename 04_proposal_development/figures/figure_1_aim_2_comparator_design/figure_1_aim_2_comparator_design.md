# Figure 1: Aim 2 Four-Arm Comparator Design

**Source spec for rendering.** This file documents the rendered Aim 2
controller-comparator figure. Rendered assets share the basename
(`figure_1_aim_2_comparator_design.*`) in this directory: an SVG vector master
plus a >= 300 DPI PNG.

**Provenance.** Structure locked in
`04_proposal_development/research_strategy/approach/aim_2/phase_1/decisions.md`
§4.4; cell content from §3.1 (conditions) and §3.3 (matched factors);
primary-contrast roles from §3.2. Revised per the locked revision spec
`99_archive/raw_dumps/5-31/figure_1_revision_spec_LOCKED.md` (Sections 0-10) and
its companion preconditions doc. The build script
`figure_1_aim_2_comparator_design.py` is authoritative for layout; this card
documents the rendered result.

**Precondition resolution (Item 10, P1 1a).** The Force-only pose cell is the
one CONTINGENT cell. It uses the spec default: box "scripted" / subtext
"scripted path", and the Force-only role line stays "Force adaptation alone, no
perception." This preserves a clean pose x force 2x2 with Open-loop (the two
non-perception arms differ only in the force channel). The "held / holds start,
no motion" variant is not used.

---

## Layout: condition x attribute matrix

Five columns, four data rows. The header bar is black with white text. Columns
toggle the perception input and the two adaptive control channels so the
ablation logic reads down the columns. The bottom two rows (Pose-only with
image, Integrated closed-loop) are the pre-specified PRIMARY CONTRAST, marked by
a dark-gray bracket and a very light neutral row band.

| Condition | Perception input *(Aim 1 runtime adequacy signal)* | Pose control | Force control | Role / what it isolates |
|---|:---:|:---:|:---:|---|
| **Open-loop scripted scanning** | absent (gray en-dash) | box **scripted** / scripted path | box **fixed** / no active regulation | No adaptation in either channel. *Lower-bound reference* |
| **Force-only stabilization** | absent (gray en-dash) | box **scripted** / scripted path | box **adaptive** / force/impedance-sensed | Force adaptation alone, no perception. *Mechanistic ablation* |
| **Pose-only with image** | present (filled accent dot) | box **adaptive** / image-driven | box **fixed** / no active regulation | Image-driven pose, no force adaptation. *Primary comparator (primary falsifying risk)* |
| **Integrated closed-loop** | present (filled accent dot) | box **adaptive** / image-driven | box **adaptive** / image-driven | Image-driven pose and force combined. *Test condition* |

**Box styling has exactly two states.** Non-adaptive ("scripted", "fixed"):
light gray fill, gray border, gray text. Adaptive ("adaptive"): white fill,
accent border, near-black text, drawn on an opaque white chip so the
primary-contrast band never bleeds into the fill. Adaptive boxes are pixel-style
identical across all rows. Signal source is carried only by the subtext, never
by box color.

**Color discipline.** The accent (teal, `#0b6e99`) encodes one idea only: an
active, perception-linked element. It appears on exactly two things: the border
of adaptive boxes and the filled "present" perception dot. Everything structural
is neutral: black header bar, gray non-adaptive boxes, gray subtexts and
present/absent labels, the dark-gray PRIMARY CONTRAST bracket and label, the
very light neutral primary-contrast band, and gray footnotes.

**Role column.** Each role cell is a parallel isolation statement (line 1, dark)
plus a small gray role tag (line 2, italic): Lower-bound reference / Mechanistic
ablation / Primary comparator (primary falsifying risk) / Test condition. The
prior "canonical falsifier" and "control-only" labels are removed.

**Perception subtext binding.** "(Aim 1 runtime adequacy signal)" renders
directly beneath the "Perception input" header, centered within and entirely
inside the Perception column (the column is widened so the subtext does not span
or head adjacent columns), in a smaller italic lighter weight.

---

## Footnotes (baked into the PNG, verbatim per spec Section 8)

**A. Matched across arms:** platform and controller, phantom fixture,
target-view subset, bounded start-pose blocks, operator role, search-window cap,
hold-interval duration, trial counts, safety-abort criteria, a single hardware
safety floor with identical force cap and dwell limits across all four arms,
logging and time alignment, and blinded rating; run order randomized and blocks
counterbalanced. (The threshold-crossing stop is not a matched factor; it
applies to the perception-driven arms only. See Footnote D.)

**B. View scope:** nominal PLAX, mid-papillary PSAX, and A4C; under
pre-specified narrowing, all arms are evaluated on the matched PLAX + A4C subset.

**C. Perception gate:** perception-driven arms consume the Aim 1 runtime
adequacy signal at the selected latency-stability operating point after
static-phantom re-confirmation.

**D. Evaluation:** trials end identically across arms on the shared
search-window cap or a safety abort; the perception-driven arms additionally end
when the runtime adequacy signal crosses and holds threshold. That signal is a
controller stopping criterion only. Diagnostic quality is scored separately by a
blinded multi-rater panel against BSE-anchored per-view criteria, applied
identically across arms, so the control proxy never grades its own target.

---

## Caption (document layer; place in the proposal body, NOT in the PNG)

The descriptive legend is a document-layer artifact and is not baked into the
image. Place the following verbatim text (spec Section 7.3) in the proposal body
where Figure 1 is referenced:

> **Figure 1. Aim 2 four-arm comparator design for closed-loop TTE view attainment.** Four controller configurations are implemented as internal variants of a single force- and impedance-controlled robotic platform and evaluated on a static chest-and-heart phantom across the target views (PLAX, mid-papillary PSAX, A4C). The arms differ only in whether the pose channel and the force channel adapt, and in what signal drives each. Open-loop scripted scanning fixes both channels and serves as the lower-bound reference. Force-only stabilization adds force- and impedance-sensed force adaptation without perception, isolating force adaptation as a mechanistic ablation. Pose-only with image adds image-driven pose adaptation while force remains non-adapting, and is the primary comparator. Integrated closed-loop drives both pose and force from the Aim 1 runtime adequacy signal and is the test condition. The primary contrast is integrated closed-loop versus pose-only with image, which isolates the incremental value of adding image-driven force adaptation on top of image-driven pose adaptation. Pose-only with image is also the primary falsifying risk, because the closest prior cardiac systems reach target views using image-driven pose with image-independent force. All arms share the platform and controller, phantom fixture, bounded start poses, operator role, a shared search-window cap, hold interval, trial counts, and safety-abort criteria, a single hardware safety floor with identical force cap and dwell limits, time-aligned logging, and a blinded multi-rater diagnostic-quality rating, with run order randomized and blocks counterbalanced, so differences in attainment trace to the control law rather than to the platform or the safety architecture. The runtime adequacy signal serves only as the controller stopping criterion; diagnostic quality is scored separately against BSE-anchored per-view criteria, so the control proxy never grades its own endpoint.

---

## Rendering

- **Environment:** pyenv local env `qual-echo-figures` (Python 3.11.13,
  matplotlib 3.10.9), auto-resolved from the `figures/` root via
  `.python-version`.
- **Command (run from `figures/` root):**
  `python figure_1_aim_2_comparator_design/figure_1_aim_2_comparator_design.py`
- **Outputs:** `figure_1_aim_2_comparator_design.svg` (vector master, text kept
  selectable via `svg.fonttype: none`) and
  `figure_1_aim_2_comparator_design.png` (300 DPI, content-tight bbox).
- **Style:** imports the shared `_figstyle.py` palette and helpers. The
  adaptive-box styling (white fill + accent border on an opaque white chip) is
  implemented locally in the build script via `draw_box`, not in `_figstyle`,
  because the shared `pill()` "active" style uses a tinted face this figure
  forbids.
- **No-em-dash discipline:** no em-dashes anywhere in the figure text or
  footnotes; the perception "absent" glyph is an en-dash per spec.
- **Caption / legend:** not embedded in the PNG. Only the table and Footnotes
  A-D are baked in; the legend lives in the proposal body.

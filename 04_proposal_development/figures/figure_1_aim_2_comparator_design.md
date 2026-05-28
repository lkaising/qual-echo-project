# Figure 1 — Aim 2 Four-Condition Comparator Design

**Source spec for rendering.** This file is the rendering-ready content, layout, footnotes, and caption for Aim 2's experimental-design figure. Rendered assets use the same basename (`figure_1_aim_2_comparator_design.*`) in this directory.

**Provenance.** Structure locked in `04_proposal_development/research_strategy/approach/aim_2/phase_1/decisions.md` §4.4; cell content from §3.1 (conditions) and §3.3 (matched factors); primary-contrast roles from §3.2. Revised per the Figure 1 plan audit (nine required revisions applied).

---

## Layout: condition × attribute matrix

Four rows (the Aim 2 conditions). Columns toggle perception input and the two adaptive control channels so the ablation logic reads down the columns.

| Condition | Perception input *(Aim 1 runtime adequacy signal)* | Pose control | Force control | Role / what it isolates |
|---|:---:|:---:|:---:|---|
| **Open-loop scripted scanning** | — absent | scripted | no adaptive force control; safety floor only | Lower bound *(open-loop)* |
| **Force-only stabilization** | — absent | scripted | **adaptive** | Force-alone isolation *(control-only)* |
| **Pose-only with image** | present | **adaptive** *(image-driven)* | no adaptive force regulation; scripted contact / safety floor only | Primary comparator / canonical falsifier: image-driven pose without adaptive force |
| **Integrated closed-loop** | present | **adaptive** | **adaptive** | Full integration — both channels perception-driven *(test condition)* |

**Primary contrast (rendering instruction).** Visually group the bottom two rows — *Pose-only with image* and *Integrated closed-loop* — with a bracket or shared row shading labeled **"Primary contrast."** The pre-specified primary contrast is integrated closed-loop vs. pose-only-with-image on attainment success rate; open-loop and force-only are secondary mechanistic ablations.

---

## Footnotes

**Footnote A — matched discipline (compressed).** Matched across arms: platform/controller, phantom fixture, target-view subset, bounded start-pose blocks, operator role, search-window cap, trial-ending rules, hardware safety floor, logging/time alignment, blinded rating protocol; run order randomized and block sequence counterbalanced.

**Footnote B — view scope.** Nominal evaluation covers PLAX, mid-papillary PSAX, and A4C; under pre-specified narrowing, all arms are evaluated on the matched PLAX + A4C subset.

**Footnote C — perception gate.** Perception-driven arms use the Aim 1 runtime adequacy signal at the selected latency-stability operating point after static-phantom re-confirmation.

---

## Caption

**Figure 1. Four-condition comparator design for Aim 2.** All four conditions are internal variants of a single multi-axis, software-configurable force/impedance controller on one platform, run on a static TTE-relevant phantom from matched randomized start poses. Each condition toggles the perception input (Aim 1's runtime adequacy signal) and the pose and force control channels — adaptive versus scripted — so that the contribution of each channel is isolated from the integrated whole. The pre-specified primary contrast is integrated closed-loop versus pose-only-with-image on attainment success rate; force-only and open-loop are secondary mechanistic ablations. Diagnostic-quality rate at attainment is tested for non-inferiority against the pose-only-with-image comparator. Scope: the design covers all three views (Footnote B); under a pre-specified narrowing, attainment is evaluated on the PLAX + A4C two-view subset.

---

## Rendering notes

- **Citations:** caption kept citation-free; the body prose carries the citations. Add `[Mxx]` handles sparingly only if final proposal style requires self-citing captions.
- **Quality-criteria wording:** use BSE (not BSE/ASE), matching Aim 2 Phase 5 prose, unless the unresolved ASE citation is restored elsewhere.
- **Caption vs. PP&A separation (§4.4 lock):** the caption names the PLAX + A4C narrowing as a scope statement only. The reasoning that PSAX-specific control complexity could trigger that narrowing (FM-B3) stays in Potential Problems and Alternatives, not the caption.

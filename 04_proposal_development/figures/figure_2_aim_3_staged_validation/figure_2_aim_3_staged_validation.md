# Figure 2: Aim 3 Staged-Validation Schematic (arm coverage, disturbance taxonomy, predicted primary-endpoint behavior)

**Source spec for rendering.** This file documents the rendering-ready content, layout, and in-panel notes for Aim 3's experimental-design figure. The figure was restructured per the LOCKED revision spec (`99_archive/raw_dumps/5-31/figure_2_revision_spec_LOCKED.md`, tasks T1–T13) from a three-panel layout (A/B/C) to a four-panel layout (A/B/C/D). Rendered assets use the same basename (`figure_2_aim_3_staged_validation.*`) in this directory. The descriptive caption, role-label key, and abbreviation key are document-layer artifacts placed in the proposal body, not rendered into the raster (see "Caption (document layer)" below).

**Provenance.** Original figure scope locked in `04_proposal_development/research_strategy/approach/aim_3/phase_1/decisions.md` §4.3. Revision authority: `figure_2_revision_spec_LOCKED.md` (Section 2 canonical strings, Section 4 target layout, Section 5 definition of done) gated by `figure_1_and_2_revision_preconditions_LOCKED.md` (P1–P4). Design-and-methods prose: `aim_3/phase_5/near_final_draft.md`. Control-channel internals are referenced to Figure 1, not redrawn.

**Hard constraints carried through the revision (do not violate when rendering):**
- **No operational values** anywhere on the figure: no amplitudes, frequencies, severity steps, window/budget lengths, force caps, sample sizes, or cohort sizes. All schematic axes are qualitative only.
- **Reviewer-facing stage names only:** "Programmable motion phantom" and "Exploratory healthy-volunteer feasibility." Internal stage numbers must not appear.
- **Disturbance taxonomy is a separate axis** (Panel B), orthogonal to the arm-by-stage grid (Panel A), not folded into the coverage matrix.
- **Aim-3 role language is maintenance-, recovery-, and force-safety-facing,** not the attainment-framed role language of Aim 2.
- **Canonical strings** (spec Section 2) are used verbatim in every panel.
- **No em dashes** in any rendered label text (project-wide rule); rendered text uses colons / parentheses / semicolons.

**Color and line encoding (invariant; reused in every panel):** solid blue (ACCENT) = Integrated closed-loop; dashed gray (MID) = Pose-only with image; filled circle = runs; open circle = not run.

---

## Composite layout: four panels

A tall composite (figsize 8.4 × 9.0 in). **Panel A** spans the top (arm × stage coverage). The lower block is split: **Panel B** (disturbance taxonomy) upper-left, **Panel D** (severity-degradation inset) lower-left, and **Panel C** (primary-endpoint behavior, the visual centerpiece) occupying the full-height right column. Panel C is the largest plotted element; Panel D is a small secondary inset.

### Panel A: Arm coverage across stages of increasing anatomical realism

Title: `Arm coverage across stages of increasing anatomical realism`. Four arm rows (inherited Aim 2 identities, unchanged). Two stage columns in order of increasing anatomical realism, marked by a top arrow labeled `increasing anatomical realism`.

| Arm | Aim 3 role | Programmable motion phantom | Exploratory healthy-volunteer feasibility |
|---|---|:---:|:---:|
| **Open-loop scripted scanning** | Lower bound | runs | not run (phantom-only) |
| **Force-only stabilization** *(no image feedback)* | Force regulation, no image | runs | not run (phantom-only) |
| **Pose-only with image** *(no force regulation)* | Primary comparator / falsifier | runs | runs |
| **Integrated closed-loop** | Test condition (full integration) | runs | runs |

- **Coverage glyphs:** filled marker = arm runs at that stage; open marker + "phantom-only" = arm does not carry to volunteers.
- **Primary-contrast highlight:** the bottom two rows (*Pose-only with image* and *Integrated closed-loop*) are grouped by the accent shading and the `PRIMARY CONTRAST` bracket, present on **both** stages, matching Figure 1's device.
- **Internals pointer:** `Control-channel internals: see Figure 1.` (Panel A does not redraw the toggles.)
- **Role-label rename (T6):** the Force-only role is `Force regulation, no image` (formerly "Control-only isolation").

### Panel B: Disturbance taxonomy

Title: `Disturbance taxonomy` (the prior "(a separate axis)" subtitle is removed, T10). Text-reduced per T13. Contents:

- **Orthogonality note (T10):** `Orthogonal to the arm x stage grid in (A): every run arm is exposed to the disturbance(s) below.`
- **Committed anchor (solid, accent box):** `Respiratory motion`, the committed anchor and the only swept-severity variable.
- **Target additions (dashed gray box):** `Rib interference`, `Limited acoustic-window access`, `Coupling loss`, labeled "build-feasibility bracketed; reported as not built otherwise."
- **Compact roles line:** `Roles: fixed profile -> maintenance, recovery | swept severity -> degradation slope (phantom only).`

The expanded two-roles explanation and the volunteer natural-breathing detail live in the caption, not in the panel.

### Panel C: Primary endpoints: view maintenance, recovery, and force-safety (schematic)

The visual **centerpiece** (largest plotted element). Two subpanels stacked, sharing the same time x-axis.

- **Top subpanel, runtime adequacy signal s(t) vs time:**
  - Y-axis: `Runtime adequacy signal s(t) (0 to 1, higher = better)`; X-axis: `Time`.
  - Horizontal dashed `Runtime control threshold`.
  - Two arms (solid blue Integrated, dashed gray Pose-only): both hold above threshold pre-perturbation at a **comparable** level; an `Imposed perturbation` (vertical event marker) drives both below threshold; both recover. Integrated holds longer above threshold (crosses down later) and crosses back up sooner than Pose-only.
  - Annotated features: `Maintenance duration` (span above threshold pre-perturbation), `Imposed perturbation` (vertical marker), `Recovery time` (down-cross to up-cross span, shown for Pose-only).
  - Directionality note: `Longer maintenance and shorter recovery are better.`
  - Separation note: `Diagnostic adequacy confirmed separately by blinded expert rating (not shown).`
- **Bottom subpanel, contact force (shared time axis):**
  - Y-axis: `Contact force`. Horizontal dashed `Force cap / safety envelope`.
  - Both arms remain within the envelope, with a small bump at the perturbation that stays under the cap.
  - Annotation: `Force-safety (primary endpoint): peak force, contact-force variance, dwell within envelope. Identical cap across all arms.`
- **Panel-wide notes:** `Primary contrast only (Integrated vs Pose-only); Open-loop and Force-only omitted here.` and `Predicted trend, not data.`

### Panel D: Secondary (phantom only): respiratory-severity degradation

A small secondary inset (demoted from the former co-equal Panel C severity sweep, T4).

- Title: `Secondary (phantom only): respiratory-severity degradation`.
- X-axis: `Respiratory severity (low to high)` (not the generic "Disturbance severity").
- Y-axis: `Maintenance duration (higher = better)` (single, unambiguous endpoint, T5).
- Two predicted curves (solid blue Integrated above dashed gray Pose-only) starting from the **same** point at low severity; the gap widens as severity rises.
- Intentional-equal-start annotation (T12): `Arms predicted comparable at low severity; benefit of integration emerges as severity rises.`
- Notes: `Primary contrast only (Integrated vs Pose-only); Open-loop and Force-only omitted here.` and `Predicted trend, not data.`

---

## Caption (document layer; place in the proposal body, not rendered into the figure raster)

> **Figure 2. Aim 3 staged validation: arms, disturbances, and predicted primary-endpoint behavior.**
> **(A)** The four control arms (inherited from Aim 2; control-channel internals in Figure 1) and their Aim 3 roles, mapped against two validation stages of increasing anatomical realism. Filled markers indicate an arm runs at that stage; open markers indicate it is not run. All four arms run at the programmable-motion-phantom stage; only Pose-only with image and Integrated closed-loop carry forward to the exploratory healthy-volunteer stage, which uses natural breathing only. The phantom stage applies programmed and swept disturbances, so disturbance controllability decreases as anatomical realism increases. Primary contrast: Integrated closed-loop versus Pose-only with image (shaded).
> **(B)** Disturbance taxonomy, orthogonal to the arm-by-stage grid in (A): every run arm is exposed to the disturbance(s) shown. Respiratory motion is the committed anchor and the only swept-severity variable. Rib interference, limited acoustic-window access, and coupling loss are contingent target additions (dashed box), included only if the rig can produce them and reported as not built otherwise. The disturbance serves two roles: as a fixed imposed profile for maintenance and recovery, and as a swept severity for the degradation slope (phantom only). Volunteer scanning uses natural breathing only, never programmed or swept.
> **(C)** Predicted primary-endpoint behavior (schematic). The trace is the runtime adequacy signal s(t) that drives the controller; it shows view-maintenance duration above the runtime control threshold and recovery time after an imposed perturbation. Diagnostic adequacy is confirmed separately by a blinded expert rating, never by the runtime signal. The contact-force trace shows force held within an identical safety envelope across arms (peak force, contact-force variance, and dwell within the envelope are primary force-safety endpoints). Longer maintenance, shorter recovery, and within-envelope force are better. Primary contrast only.
> **(D)** Secondary, phantom-only prediction (schematic): maintenance duration versus respiratory severity for the primary contrast. The arms are predicted to perform comparably at low severity and to diverge as severity rises.
> Schematic panels (C, D) show predicted trends, not data.
> **Role-label key:** Lower bound = no image, no force regulation; Force regulation, no image = force-only stabilization; Primary comparator / falsifier = image-driven pose, no force regulation; Test condition = full integration (image-driven pose and force).
> **Abbreviations:** TTE, transthoracic echocardiography; PLAX, parasternal long-axis; PSAX, mid-papillary parasternal short-axis; A4C, apical four-chamber.

---

## Rendering notes

- **Shared visual system:** reuse the shared `../_figstyle.py` palette (`configure()`, `blank_axes()`, INK/MID/HAIR/SHADE/ZEBRA/ACCENT/ACCENT_FILL/ACCENT_INK) for a print-safe grayscale + single-accent look. Figure-2-specific drawing is implemented locally in the script (the shared `_figstyle.py` is not modified). Match Figure 1's accent, primary-contrast bracket, and marker language so the two figures read as a set.
- **PNG only:** the revised deliverable is `figure_2_aim_3_staged_validation.png` (SVG not required for Figure 2).
- **No operational values** (highest-risk drift): qualitative axis labels only; no numbers anywhere.
- **No internal stage numbers** on the figure; reviewer-facing stage names only.
- **Em-dash discipline:** rendered label text uses colons / parentheses / semicolons, never em dashes.
- **"Schematic" / "Predicted trend, not data." labeling on Panels C and D is load-bearing:** it prevents the predicted traces from reading as results.
- **Precondition ratification (P4):** the Panel C trace is the runtime adequacy signal s(t) against a runtime control threshold; diagnostic adequacy is rated separately by blinded experts (the in-panel separation note states this). This avoids the circularity where the controller signal would grade its own diagnostic success.
- **Citations:** caption kept citation-free; body prose carries the citations.

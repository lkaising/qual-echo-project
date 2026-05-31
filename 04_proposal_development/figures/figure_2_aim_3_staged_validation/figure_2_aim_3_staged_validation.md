# Figure 2 — Aim 3 Staged-Validation Schematic (stage × arm coverage × disturbance/severity)

**Source spec for rendering.** This file is the rendering-ready content, layout, footnotes, and caption for Aim 3's experimental-design figure. Rendered assets use the same basename (`figure_2_aim_3_staged_validation.*`) in this directory. **DRAFT — pending lock.**

**Provenance.** Figure scope locked in `04_proposal_development/research_strategy/approach/aim_3/phase_1/decisions.md` §4.3 (and its origin in `phase_1/working_notes/cluster_4.md` §C4.3). Arm/substrate partition from §3.1–3.2; comparator-table reuse rule from §3.4; disturbance taxonomy and its two roles from §3.5; staged-validation scope and endpoint partition from §1.2 and §2.7. Design-and-methods prose: `aim_3/phase_5/near_final_draft.md`. Control-channel internals are referenced to Figure 1, not redrawn (§4.3, locked).

**Hard constraints carried from the lock (do not violate when rendering):**
- **No operational values** anywhere on the figure: no amplitudes, frequencies, severity steps, window/budget lengths, force caps, sample sizes, or cohort sizes (§4.3). The severity panel is schematic, with qualitatively labeled axes only.
- **Reviewer-facing substrate names only:** "Programmable motion phantom" and "Exploratory healthy-volunteer feasibility." Internal stage numbers (Stage 4 / Stage 5) must not appear.
- **Disturbance taxonomy is a separate axis,** not folded into the arm-coverage matrix (§3.4).
- **Aim-3 role language is maintenance-, recovery-, and disturbance-facing,** not the attainment-framed role language of Aim 2 (§3.4).

---

## Composite layout: three panels

A wide composite. **Panel A** spans the top (arm × substrate coverage). **Panel B** (disturbance taxonomy) sits bottom-left; **Panel C** (severity sweep, schematic) sits bottom-right. A left-to-right "increasing realism" spine runs across the substrate progression.

### Panel A — Stage × arm coverage

Four rows (the inherited Aim 2 arm identities, unchanged). Two substrate columns in order of increasing realism. Each cell marks whether the arm runs on that substrate.

| Arm | Aim-3 role (maintenance/recovery-facing) | Programmable motion phantom | Exploratory healthy-volunteer feasibility |
|---|---|:---:|:---:|
| **Open-loop scripted scanning** | Lower bound | runs | not run (phantom-only) |
| **Force-only stabilization** *(no image feedback)* | Control-only isolation | runs | not run (phantom-only) |
| **Pose-only with image** *(no force regulation)* | Primary comparator / falsifier | runs | runs |
| **Integrated closed-loop** | Test condition (full integration) | runs | runs |

- **Coverage glyphs:** a filled marker = arm runs on that substrate; an open/hollow marker + "phantom-only" = arm does not carry to volunteers.
- **Primary-contrast highlight (accent):** group the bottom two rows (*Pose-only with image* and *Integrated closed-loop*) as the pre-specified primary contrast, present on **both** substrates. Use the same accent + bracket device as Figure 1 so the two figures read as a set.
- **Internals pointer:** a small note under the arm column, "Control-channel internals (perception input, pose, force): see Figure 1." Panel A does not redraw the toggles.
- **Realism spine:** a left-to-right arrow above the two substrate columns labeled "increasing realism," reinforcing phantom → volunteers progression.

### Panel B — Disturbance taxonomy (separate axis)

Two visual tiers plus a roles strip.

- **Committed anchor (solid, accent):** **Respiratory motion** — produced by the programmable rig; defines the severity axis.
- **Target additions (dashed outline, gray):** **Rib interference**, **Limited acoustic-window access**, **Coupling loss** — labeled "target additions: build-feasibility bracketed; reported as not built otherwise."
- **Two disturbance roles (small strip beneath the taxonomy):**
  1. **Fixed imposed profile →** maintenance duration + perturbation recovery time.
  2. **Swept severity →** degradation with severity *(phantom-only)*.
- **Volunteer note:** "In volunteers: natural breathing only — never programmed or swept severity."

### Panel C — Severity sweep (schematic, phantom-only)

A small schematic plot, explicitly illustrative, that visualizes the degradation-with-severity secondary endpoint.

- **X-axis:** "Disturbance severity (low → high)" — **no numeric ticks.**
- **Y-axis:** "Endpoint performance (maintenance / recovery)" — **no numeric ticks.**
- **Two predicted curves:** *Integrated closed-loop* (shallower decline, accent) above *Pose-only with image* (steeper decline, gray). The vertical gap widens with severity.
- **Label:** "Schematic — predicted trend, not data. Phantom-only (severity is not controllable in volunteers)."

---

## Footnotes

**Footnote A — substrate coverage.** All four arms run on the programmable motion phantom; only the integrated closed-loop and pose-only-with-image arms carry to exploratory healthy-volunteer feasibility, where open-loop and force-only do not run. The two-arm volunteer subset carries the primary contrast onto real anatomy under supervision and an exploratory safety ceiling.

**Footnote B — matched safety architecture.** An identical safety floor, force cap, and abort criteria hold across all arms on every substrate, so differences trace to the control law, not the safety architecture. The volunteer force-safety envelope is derived from phantom force data, not borrowed from other anatomies.

**Footnote C — runtime signal vs. quality reference.** Perception-driven arms consume the Aim 1 runtime adequacy signal within its characterized operating range, re-confirmed at each substrate transition. That signal is the online control proxy; it does not score diagnostic quality. An external, blinded multi-rater view-adequacy reference, anchored to echocardiography-society criteria, adjudicates quality identically across substrates.

---

## Caption

**Figure 2. Staged-validation design for Aim 3: arm coverage, disturbance taxonomy, and severity sweep.** Aim 3 inherits the four Aim 2 arm identities unchanged (control-channel internals in Figure 1) and tests them under disturbance across substrates of increasing realism: a programmable motion phantom, then exploratory healthy-volunteer feasibility. All four arms run on the phantom; only the integrated closed-loop and pose-only-with-image arms carry to volunteers (Panel A), keeping the pre-specified primary contrast, integrated closed-loop versus pose-only-with-image, present on both substrates. The disturbance taxonomy is a separate axis (Panel B): respiratory motion is the committed anchor that sets the severity axis, while rib interference, limited acoustic-window access, and coupling loss are target additions that are build-feasibility-bracketed and reported as not built where the rig cannot reach them. Disturbance serves two roles: a fixed imposed profile for maintenance and recovery measurement, and a swept severity axis for the phantom-only degradation-with-severity secondary endpoint (Panel C, schematic), where the integrated closed-loop is predicted to degrade less than pose-only-with-image. In volunteers, disturbance is natural breathing only, never programmed or swept. An identical safety floor, force cap, and abort criteria hold across all arms on every substrate.

---

## Rendering notes

- **Shared visual system:** reuse the shared `../_figstyle.py` in the figures/ root (print-safe grayscale + single accent). Match Figure 1's accent, primary-contrast bracket, and pill/marker language so the two figures are a set.
- **No operational values** (re-stated because it is the highest-risk drift): qualitative axis labels only on Panel C; no numbers anywhere.
- **No internal stage numbers** on the figure; reviewer-facing substrate names only.
- **Em-dash discipline:** rendered label text uses colons / parentheses, not em dashes (project-wide rule).
- **Citations:** caption kept citation-free; body prose carries the citations. The relevant handles are [M30], [M42] (comparator decoupling), [M45] (society-anchored quality reference), [M78], [M97] (phantom/rig), [M80] (volunteer feasibility), [M82] (force envelope).
- **"Schematic" labeling on Panel C is load-bearing:** it prevents the predicted degradation curves from reading as results.

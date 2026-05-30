# Cluster 4 Working Notes — Architecture and Anchor

Scratch material for consolidation. Not a deliverable. Em-dashes allowed here (but the three anchor sentences are proposal prose and stay em-dash-clean).

Status: all four decisions resolved via the Cluster 4 decision-audit pass-back. Synthesizes Clusters 1–3.

---

## C4.1 — Five-move concept + reviewer-orientation paragraph

- **Decided:** All five Approach moves are **mandatory**: Rationale, Design and Methods, Expected Outcomes, Potential Problems and Alternatives, Rigor. The reviewer-orientation paragraph is **optional-but-adopted** (~50–90 words): robustness claim, what is tested, the staged motion-phantom→volunteer design, the primary contrast (integrated vs. pose-only-with-image), and the fallback posture. The orientation is **topic-level** — no cross-aim cascade (cascade belongs at the aim's close), no Innovation-style novelty.
- **Topic-level move content:**
  - **Rationale:** central-hypothesis second prediction (closing the loop yields greater robustness — maintain longer, recover faster, degrade less — within force-safety bounds); one-clause barrier cite (prior cardiac work tests attainment, not sustained maintenance/recovery under a jointly-evaluated disturbance stack, 4F/4G); staged vehicle + Aim 1/Aim 2 inheritance. Runs at the lower edge.
  - **Design and Methods (largest):** trial procedure under disturbance; Stage 4 four arms × disturbance taxonomy × severity sweep on the inherited platform/signal/latency with per-stage gates; Stage 5 two arms under natural breathing; force-safety envelope derived phantom→volunteer.
  - **Expected Outcomes:** the endpoints + success/negative/ambiguous criteria; primary contrast; circularity/survivorship guards.
  - **Potential Problems and Alternatives (second-largest):** FM-3 and FM-4 carry the space; FM-2 a clause-level pointer; FM-1 concise.
  - **Rigor:** n, replicates vs. independent units, pre-specified primary contrast, effect sizes + CIs, what the small volunteer n supports and does not, acquisition discipline.
- **Carry-forward:** Orientation and Move 3 must **not imply four primary endpoint families** — three primary (maintenance, recovery, force-safety); degradation + consistency secondary; volunteer-only feasibility observations supporting. PP&A/Rigor use "**zero unrecoverable Aim-3-owned modes**," not a global no-unrecoverable-risk claim.

## C4.2 — Soft length-distribution bands

- **Decided:** ~2.0 pp / ~1,000 words total. The orientation paragraph (~50–90 words) and the closing through-line/handoff sentence (~20–25 words) are **carved out of the total, not added on top**. **Five-move body ≈ 885–930 words.** Percentage bands apply to the five-move body, not the full target.
- **Bands (share of the ~900-word five-move body):**
  - Rationale: 10–15% (~95–130 words); plan near lower edge (~90–100 words) since the orientation absorbs framing.
  - Design and Methods: 35–45% (~320–410 words); plan lower edge if the figure offloads comparator/stage/disturbance structure.
  - Expected Outcomes: 15–20% (~140–180 words).
  - Potential Problems and Alternatives: 20–25% (~185–225 words); plan ~220 (FM-3 and FM-4 both need visible space).
  - Rigor: 5–10% (~50–90 words); plan upper edge (volunteer supervision, adjudication, abort criteria, diversity, effect-size posture).
- **Carry-forward:** Do **not** record any additive 900–1,150-word framing (it double-counts the orientation). Record bands as shares of the ~900-word five-move body after carve-outs. Design and Methods is the squeeze point; the figure lowers its prose burden; protect PP&A and Rigor from over-compression.

## C4.3 — Figure decision

- **Decided:** **One new Aim 3 figure**, an **experimental-design schematic** = **stage × arm-coverage × disturbance/severity**. Comparator-control-channel internals are **referenced to Aim 2 Figure 1, not redrawn**. The figure carries: (1) stage-partitioned arm coverage (four arms on Stage 4; integrated + pose-only-with-image only in Stage 5); (2) disturbance taxonomy as a separate axis; (3) respiratory committed-anchor + rib/window/coupling build-feasibility-bracketed; (4) the two disturbance roles (fixed imposed profile for maintenance/recovery; swept severity for phantom-only degradation); (5) phantom→volunteer substrate progression.
- **Reasoning:** Aim 3 is the robustness-and-maintenance aim, the natural home for the experimental-design / fixture-disturbance figure family; the comparator identities already live in Aim 2's figure.
- **Carry-forward:** Do not over-lock panel layout, cell content, visual decomposition, caption text, or whether the comparator table is a panel vs. minimal prose — figure-production decisions. No operational values on the figure (amplitudes, frequencies, severity steps, windows, force caps, n, cohort sizes → Phase 2). The figure pushes Aim 3 toward the lower prose band; do not pre-expand to 2.25–2.5 pp because the figure exists.

## C4.4 — Three verbatim anchor sentences (em-dash-clean proposal prose)

1. **Prediction.**
   > Aim 3 tests the prediction that the integrated closed-loop, compared against image-driven pose adaptation without force regulation, maintains diagnostic-quality views above threshold for longer, recovers them faster after imposed disturbance, and degrades less as disturbance severity increases, while remaining within force-safety bounds, first on a programmable motion phantom and then in exploratory healthy-volunteer feasibility.

2. **Falsifier.** (adopts the "leaving a bounded negative finding" tightening)
   > The prediction is falsified if image-driven pose adaptation without force regulation matches the integrated closed-loop on maintenance duration and recovery time under dynamic disturbance, an outcome that would show runtime force coupling adds no demonstrable maintenance-side benefit in the tested regime, leaving a bounded negative finding rather than a maintenance-side integration claim.

3. **Through-line.** (locked with "tested as the driver of view attainment in Aim 2")
   > Aim 3 completes the proposal's arc by testing whether the runtime perception-control integration characterized as a control signal in Aim 1 and tested as the driver of view attainment in Aim 2 also delivers the harder capability the central hypothesis predicts, sustained diagnostic-quality acquisition under realistic disturbance, evaluated from a programmable motion phantom to exploratory healthy-volunteer feasibility without claiming clinical validation.

- **Carry-forward:** Falsifier preserves maintenance/recovery scope and does **not** make force-safety or degradation-slope separate falsifiers. Through-line uses "**tested as the driver**," not "shown to drive" (Aim 2 is proposed future work; "shown" overstates and is vulnerable to FM-A1). All three stay em-dash-clean. The operational definition of "matches" (effect-size threshold / minimum meaningful difference) → Phase 2.

---

## Cross-cutting refinements (honor through consolidation)

1. Five-move architecture mandatory.
2. Reviewer-orientation optional-but-adopted, justified by density.
3. Orientation topic-level: no cascade, no Innovation claims, no operational values.
4. Length bands are shares of the ~885–930-word five-move body, not the full ~1,000-word target.
5. Closing through-line/handoff sentence within the total budget but outside the five-move body allocation.
6. Protect PP&A and Rigor from over-compression.
7. One Aim 3 figure: stage × arm-coverage × disturbance/severity schematic.
8. Comparator-control-channel internals referenced to Aim 2 Figure 1, not redrawn.
9. Disturbance split preserved in the figure: respiratory committed; rib/window/coupling bracketed.
10. Defer figure panel layout / decomposition / cell content to figure production.
11. Defer operational values → Phase 2.
12. Three anchor sentences locked with the "leaving" and "tested as the driver" tightenings.
13. Preserve the exploratory-volunteer boundary; no clinical validation.
14. "Zero unrecoverable Aim-3-owned modes," not a global claim.
15. Move-level guidance guides Phase 3; it does not become draft prose.

## Pending Aim 2 revision compatibility (guardrails)

No architecture/figure/length/anchor conflict from pending Aim 2 edits. Reference Aim 2 Figure 1 for comparator internals; keep the Aim 3 figure on dynamic-disturbance/staged structure; preserve perception-as-control-driver vs. passive-logging distinction; phrase the through-line so Aim 2 is "tested," not "shown"; pending Aim 2 edits do not reopen Aim 3 architecture, figure strategy, or length bands.

# Cluster 3 Working Notes — Comparators and Failure Modes

Per-cluster scratch material. Not part of the locked deliverable.

---

## 3A. Comparator/ablation set composition and canonical mapping

**Locked.** Four conditions from Specific Aims function as both the comparator set and the ablation set — one set, two analytic roles. The comparator role measures the integration claim; the ablation role isolates component contributions. All four conditions are internal variants of the same controller, on the same multi-axis software-configurable force/impedance platform, with the same hardware safety floor, on the same static TTE-relevant phantom substrate.

| Aim 2 condition | Canonical class | Role / isolation | Perception input | Adaptive control |
|---|---|---|---|---|
| Open-loop scripted scanning | Open-loop | Lower bound | Absent | None |
| Force-only stabilization without image feedback | Control-only | Force-alone isolation | Absent | Force adaptive; pose scripted |
| Pose-only adjustment with image feedback but without force regulation | Perception-informed partial control | Perception-driven pose isolation | Aim 1 runtime adequacy signal at the Aim 2-selected operating point | Pose adaptive; force scripted |
| Integrated closed-loop | Full integration | Both channels perception-driven | Aim 1 runtime adequacy signal at the Aim 2-selected operating point | Both pose and force adaptive |

**Anchor.** "Runtime signal" anchors to the Aim 1 deep-learning view-adequacy estimator at the operating point Aim 2 selects on Aim 1's locked latency-stability curve. If Aim 1 lands in the no-usable-operating-range fallback, the perception-driven Aim 2 arms (pose-only-with-image, integrated closed-loop) collapse.

---

## 3B. Pre-data primary-contrast comparator selection

**Locked.** Pose-only-with-image is the pre-data primary-contrast comparator for attainment success rate. Force-only and open-loop are pre-data named **supporting contrasts** — reported transparently alongside the primary contrast, never elevated post hoc into the basis for the primary attainment claim.

**Narrowed-claim language is bound to the static phantom substrate.** If pose-only-with-image matches integrated closed-loop on attainment success rate, Aim 2 does not demonstrate the added force-coupling contribution for **phantom-stage attainment**. The narrowing does not silently absorb Aim 3's maintenance or disturbance-recovery territory.

**Comparator-difficulty risk** is accepted as a feature of pre-data falsification discipline, not a defect to hedge against. The lock is conditional on the per-stage signal re-confirmation gate firing positively on the static phantom substrate.

---

## 3C. Matched-condition discipline and comparator-table structure

**Locked.** Comparator-condition table includes the four conditions from 3A. Comparisons are matched across:

- Same platform, fixture, and three target views: PLAX, mid-papillary PSAX, and A4C.
- Same bounded start poses.
- Same perception input where applicable, at the same Aim 2-selected operating point on Aim 1's latency-stability curve, subject to per-stage re-confirmation on the static phantom substrate.
- Same hardware-bounded safety floor, with identical force cap and abort criteria. Differences in active force regulation operate strictly within that envelope.
- Same operator role.
- Same trial duration cap / time budget.
- Same abort and timeout policy (distinct from the hardware safety floor).
- Same data-logging schema and time alignment to the runtime signal.
- Same blinded multi-rater rating protocol, including matched rater pool, blinding to arm assignment, and agreement statistic.
- Randomized run order within matched start-pose trial blocks, with block sequence counterbalanced across arms.

**Three-view discipline in table.** Either add a Target-view column to the comparator table, or attach an explicit footnote stating that every cell applies across all three views, subject to the PLAX + A4C two-view fallback inherited from Aim 1. Phase 2 fills block sizes, randomization seed strategy, trial counts, and specific table cell values.

Whether this table lives as a figure in Aim 2 is a Cluster 4 figure-decision item.

---

## 3D. Failure-mode set

**Locked.** Three bounded methodological failures, one aim-invalidating failure with fallback, two inherited contingencies, zero unrecoverable failure modes. The one-unrecoverable rule is a ceiling, not a floor.

**Bounded methodological failures:**
- **FM-B1: Phantom realism gap.** No phantom reproduces all three windows + rib shadowing at high fidelity. State the simplification only. No post-hoc "exploratory regime" carve-out for severely shadowed cases (would conflict with pre-data primary-contrast discipline).
- **FM-B2: Inter-trial repeatability variance.** Repeated matched trials may show higher variance than expected at the integration-effect scale. Mitigation: report ICC/CV-style repeatability statistic; under high variance, primary contrast is reported with explicit per-trial heterogeneity modeling.
- **FM-B3: PSAX-specific control complexity.** Within-window rotation and level-selection difficulty for mid-papillary PSAX. **In-aim scope narrowing = PLAX + A4C two-view fallback, conditional on the Aim 1 two-view fallback not already firing.**

**Aim-invalidating failure with fallback:**
- **FM-A1: Pose-only-with-image matches integrated closed-loop on attainment success rate.** Invalidates the Aim 2 force-coupling contribution for phantom-stage attainment. Surviving claim language: "Whether dynamic-disturbance conditions reveal a force-coupling contribution is the open question Aim 3 evaluates within its pre-existing scope."

**Inherited contingencies:**
- **IC-1: Multi-axis platform configurability.** Downgraded from live aim-invalidating failure to inherited contingency. Fork B is locked at the platform-decision layer; Aim 2 references this as a build-time inherited contingency, **not** a freshly named live failure mode.
- **IC-2: Aim 1 per-stage signal re-confirmation fails.** If the runtime signal fails the static-phantom re-confirmation gate, the perception-driven Aim 2 arms (pose-only-with-image, integrated closed-loop) collapse or narrow per the inherited Aim 1 fallback state.

---

## 3E. Fallback flavors

**Locked.**
- **FM-A1: scope narrowing.** If pose-only-with-image matches integrated closed-loop on attainment success rate, the force-coupling regime is excluded from the Aim 2 integration claim for phantom-stage attainment. The result is interpretable as a bounded result: Aim 2 would show that image-driven pose adaptation accounts for the attainment benefit under static phantom conditions, while force-coupling remains unresolved for the dynamic-disturbance setting that Aim 3 already evaluates.
- **IC-1: not a live Aim 2 fallback flavor.** If referenced at all, described as a build-time inherited contingency from the platform lock, not as an Aim 2 alternative experiment or aim-invalidating failure.
- **IC-2: inherited Aim 1 fallback.** Aim 2 follows whichever Aim 1 outcome activates downstream; no Aim-2-specific fallback flavor is introduced.

**Precedent language.** Aim 1 has two surviving outcomes over a unified failure family, not two fallback flavors per failure. Aim 2 locks one fallback flavor per failure.

**Aim 3 language stays conditional.** Use: "If this fallback fires, the Aim 2 to Aim 3 handoff carries the force-coupling open question forward; Aim 3's Phase 1 decides how to absorb it." Aim 2 does not pre-decide Aim 3 design.

---

## 3F. Falsification logic

**Locked.** Primary contrast + supporting contrasts (not primary/secondary/tertiary falsifiers).

- **Primary contrast.** Integrated closed-loop versus pose-only-with-image on attainment success rate. **Decision rule (locked):** the lower confidence bound for the integrated-minus-comparator difference must exceed the pre-specified minimum meaningful difference. Magnitude of the minimum meaningful difference defers to Phase 2.
- **Supporting contrast 1.** Integrated closed-loop versus force-only on attainment success rate. If integrated does not exceed force-only, the perception-input contribution is not demonstrated at the phantom stage. Reported transparently. Not elevated post hoc.
- **Supporting contrast 2.** Integrated closed-loop versus open-loop scripted scanning on attainment success rate. If integrated does not exceed open-loop, the Aim 2 integration claim collapses for the static phantom attainment task, but the result remains interpretable as a **defensible bounded engineering-scientific negative finding**. This is **not** declared as Aim 2's single unrecoverable failure mode.
- **Claim 6A diagnostic-quality test: non-inferiority structure (locked).** Diagnostic-quality rate at attainment is tested as non-inferior to matched baselines within a pre-specified meaningful decrement. Operationally, the lower confidence bound for integrated-minus-comparator diagnostic-quality rate must remain above the negative non-inferiority margin. Margin value defers to Phase 2; the non-inferiority decision-rule **structure** is locked now.

Pre-data discipline forbids post-hoc elevation of supporting contrasts into claim-carrying primary contrasts.

---

## Cross-cutting locks applied throughout Cluster 3

1. "Primary contrast and supporting contrasts" terminology used consistently (not "primary/secondary/tertiary falsifier").
2. Failure labels (FM-B1, FM-B2, FM-B3, FM-A1, IC-1, IC-2) used identically across 3D, 3E, and 3F.
3. Aim 3 language stays conditional. Aim 2 hands forward an unresolved force-coupling question; Aim 3's Phase 1 decides how to absorb it.
4. Per-stage re-confirmation gate is invoked wherever the runtime image-quality signal is referenced in Aim 2 comparator logic.
5. Perception-driven arms use the **Aim 1 runtime adequacy signal**, not generic "image feedback."
6. Phantom-stage qualifier is visible whenever the claim narrows.
7. Fork B (multi-axis platform configurability) is not reopened through failure-mode language; it is a build-time inherited contingency only.

---

## Carry-forward to Cluster 4

- Cluster 4 owns the figure decision; the comparator-condition table from 3C is the most plausible figure candidate.
- Cluster 4 owns the five-move topic-level concept and length distribution; the failure-mode count (3 bounded + 1 aim-invalidating + 2 inherited contingencies) and the matched-condition discipline depth (10 matched factors + 3-view discipline) inform Move 2 and Move 4 weights.
- Anchor sentences must state the prediction (claim 6B + claim 6A non-inferiority), the primary falsifier (integrated vs. pose-only-with-image on attainment success rate, lower CI bound exceeding pre-specified MMD), and the through-line (consumes Aim 1 runtime adequacy signal at selected operating point; hands forward to Aim 3 actuator-leg latency + force-control characterization + four-condition comparator identities).

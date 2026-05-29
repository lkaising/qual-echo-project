# Cluster 4 Working Notes — Architecture and Anchor

Per-cluster scratch material. Not part of the locked deliverable.

---

## 4A. Five-move topic-level concept

**Locked.** Aim 2 carries the five-move structure with topic-level content per move:

**Move 1 — Rationale.** Phantom-stage attainment test of runtime perception-control coupling. Connects claim 6B (attainment reliability superiority vs. less-integrated baselines) and claim 6A (diagnostic-quality non-inferiority) to the four-condition comparator structure. "Comparability" may appear at the prediction/framing level only; the decision-rule label is **non-inferiority** throughout Moves 3 and 5. Names the canonical falsifier-comparator (pose-only-with-image) by reference to the primary contrast.

**Move 2 — Design and Methods.** Uses the four-condition comparator structure from Cluster 3: open-loop scripted scanning, force-only stabilization without image feedback, pose-only adjustment with image feedback but without force regulation, integrated closed-loop. Most of the comparator-structure burden is carried by the figure (Decision 4D); Move 2 prose focuses on:
- Matched trial procedure on the static TTE-relevant phantom substrate.
- Three target views (PLAX, mid-papillary PSAX, A4C); per-view BSE/ASE-anchored, blinded-multi-rater, pre-specified-before-data-collection diagnostic-quality criteria; attainment = threshold crossing sustained over a hold interval.
- Matched bounded start poses; three trial-ending conditions (sustained attainment, search-window cap, pre-specified safety-envelope abort).
- Runtime adequacy signal inheritance from Aim 1 at the Aim 2-selected operating point on Aim 1's locked latency-stability curve, subject to per-stage re-confirmation.
- Cyclic-handling consistency rule (Aim 2 consumes the formed signal under the same cyclic-handling treatment as Aim 1's locked curve; specific method at Phase 2).
- The closed-loop extension of Aim 1's two-layer latency operationalization (actuator/control-execution leg on the multi-axis controller engaged on the same Stage-2-onward platform).
- Hardware-bounded safety floor; identical force cap and abort criteria across arms.

**Move 3 — Expected Outcomes.** Three primary endpoints:
- Attainment success rate — carries the primary superiority contrast.
- Time-to-view — supporting contrast (efficiency without hiding failures).
- Diagnostic-quality rate at attainment — supporting contrast under a **non-inferiority decision-rule structure** (not "non-inferiority / comparability" slash wording).

Three formal secondary endpoints (trial-to-trial repeatability, contact-force peak, contact-force variance) plus required force-profile reporting discipline (mean, dwell/time-in-or-outside-envelope).

The aim's outcome: evidence that runtime perception-control coupling drives reliable attainment of diagnostic-quality views without quality trade-off, on the static TTE phantom.

**Move 4 — Potential Problems and Alternatives.** Uses Cluster 3 labels:
- **FM-B1: phantom realism gap.** State the Stage-3 simplification transparently. **No exploratory-regime carve-out anywhere.**
- **FM-B2: inter-trial repeatability variance.** Report ICC/CV-style repeatability statistic; under high variance, primary contrast is reported with explicit per-trial heterogeneity modeling.
- **FM-B3: PSAX-specific control complexity.** Within-window rotation and level-selection difficulty for mid-papillary PSAX; in-aim scope narrowing = PLAX + A4C two-view fallback, conditional on the Aim 1 two-view fallback not already firing. Reasoning lives here in PP&A, not duplicated in the figure caption.
- **FM-A1: pose-only-with-image matches integrated closed-loop on attainment success rate.** Scope-narrowing fallback; aim narrows to image-driven pose adaptation as the phantom-stage attainment driver. Force-coupling question handed forward conditionally to Aim 3, where dynamic disturbances are present; Aim 3's Phase 1 decides how to absorb it.
- **IC-1: multi-axis platform configurability.** Brief reference to the Fork B build-time inherited contingency. Not a live Aim 2 failure mode.
- **IC-2: Aim 1 per-stage signal re-confirmation fails.** Perception-driven arms collapse or narrow per inherited Aim 1 fallback state. Aim 2 follows whichever Aim 1 outcome activates; no Aim-2-specific fallback flavor introduced.

**Move 5 — Rigor.** Lock posture, not final operationalization:
- Pre-specified primary contrast (integrated vs. pose-only-with-image on attainment success rate); effect-size with 95% CI.
- Pre-specified minimum meaningful difference (magnitude at Phase 2); pre-specified non-inferiority margin on diagnostic-quality (magnitude at Phase 2).
- Repeated matched trials with independent units defined. **Candidate independent unit: matched start-pose block, with nested within-block repeats. Final independent-unit specification and statistical model defer to Phase 2.** Do not pre-commit to "trial-start cell, with within-cell repeats nested" as the final unit structure.
- Randomized run order within matched start-pose blocks, with block sequence counterbalanced across arms.
- Acquisition discipline: blinded multi-rater rating protocol with matched rater pool; data-logging schema and time alignment to the runtime signal.

Trial counts, statistical model specifics, and the minimum meaningful difference / non-inferiority margin values defer to Phase 2.

---

## 4B. Reviewer-orientation paragraph

**Locked.** Aim 2 carries a reviewer-orientation paragraph before the five labeled moves.

- **Length.** 50–100 words. If the experimental-design figure is included and prose target drops to ~700–800 words, orientation aims for the lower end (~50–70 words). Soft band, not hard cap.
- **Content scope:**
  1. The prediction under test: attainment reliability from runtime perception-control coupling + diagnostic-quality non-inferiority at attainment.
  2. What is tested: integrated closed-loop control against the four-condition comparator set on a Stage-3 static TTE-relevant phantom across PLAX, mid-papillary PSAX, and A4C.
  3. The fallback posture: if pose-only-with-image matches integrated closed-loop, Aim 2 narrows to image-driven pose adaptation as the phantom-stage attainment driver; the force-coupling question is handed forward conditionally to the dynamic-disturbance setting Aim 3 already evaluates.
- **Exclusions.** No method minutiae. No novelty claims (Innovation territory). No cross-aim forward handoffs beyond the fallback posture (those live at the close of the aim). No "robot/system" platform-centering language. Use project bounded vocabulary: "research collaborative-arm experimental vehicle," "closed-loop acquisition," "operator and safety oversight," "runtime adequacy signal."

---

## 4C. Soft length-distribution bands

**Locked.** Corrected length-band table plus upper-edge contention rule:

| Move | 1,000-word baseline | 750-word with figure |
|---|---:|---:|
| Reviewer orientation | 5–8%, ~50–80 words | 5–8%, ~40–60 words |
| Move 1 — Rationale | ~10%, ~95–110 words | ~10%, ~70–80 words |
| Move 2 — Design and Methods | 38–42%, ~380–420 words | 38–42%, ~285–315 words |
| Move 3 — Expected Outcomes | 15–17%, ~150–170 words | 15–17%, ~115–125 words |
| Move 4 — PP&A | 22–24%, ~220–240 words | 22–24%, ~165–180 words |
| Move 5 — Rigor | 7–9%, ~70–85 words | 7–9%, ~50–65 words |

**Upper-edge contention rule.** Move 2, Move 4, and the reviewer-orientation paragraph cannot all sit at their upper edges simultaneously. During Phase 3 compression, the drafting agent chooses which of Move 2 or Move 4 needs the upper edge more; the other drops to mid-band. Move 1, Move 3, Move 5, and the orientation paragraph flex to absorb remaining variance.

**Page-budget posture.** No 2.5-page Aim 2 band is locked in Cluster 4. Cluster 1A holds the 2.5-page expansion as a conditional contingency on operationalization burden, not a pre-reserved band. Cluster 4 references the conditional status in a single sentence if needed, without creating a new band.

These are soft bands, not hard caps. The purpose is to prevent structural over-allocation and preserve enough space for PP&A, not to force exact percentages.

---

## 4D. Figure decision

**Locked.** Aim 2 carries one experimental-design figure showing the four-condition comparator structure with matched-condition discipline. The figure replaces — not supplements — a dense comparator-structure prose block in Move 2. With the figure included, Aim 2 prose targets ~700–800 words within the 2.0-page budget.

**Figure structure:**
- **Rows:** the four Aim 2 conditions from Cluster 3 (open-loop scripted, force-only, pose-only-with-image, integrated closed-loop).
- **Columns:** perception input; adaptive control channels (force, pose); role/isolation.
- **Matched-factor footnotes:** the 10 matched factors locked in Cluster 3C.
- **Target-view column or footnote:** all conditions apply across PLAX, mid-papillary PSAX, and A4C.
- **Caption:** names the PLAX + A4C two-view fallback as a **matched-condition scope statement** (not a failure-reasoning duplication).
- **PP&A separation:** FM-B3 reasoning (why PSAX-specific control complexity could trigger the two-view fallback) lives in Move 4 PP&A, not in the figure caption.

**Figure routing.** Control-loop / system-concept figure does not live in Aim 2. Aim 2's figure slot is the experimental-design comparator figure. Aim 3 reserves the fixture-and-disturbance figure family.

---

## 4E. Three verbatim anchor sentences

**Locked verbatim.**

**Anchor 1 — Prediction.**
> Aim 2 tests the prediction that runtime perception-control coupling, defined as Aim 1's runtime adequacy signal driving both pose and force adaptation, yields higher attainment reliability than less-integrated baselines while maintaining diagnostic-quality rates non-inferior to matched baselines on a static TTE-relevant phantom across PLAX, mid-papillary PSAX, and A4C.

**Anchor 2 — Falsifier.**
> The aim's primary contrast is integrated closed-loop versus pose-only-with-image on attainment success rate; if the lower confidence bound for the integrated-minus-pose-only difference fails to exceed a pre-specified minimum meaningful difference, the force-coupling contribution to phantom-stage attainment is not demonstrated, and the aim narrows to image-driven pose adaptation as the attainment driver while handing the force-coupling question forward to the dynamic-disturbance setting Aim 3 evaluates.

**Anchor 3 — Through-line (two sentences).**
> Aim 2 consumes Aim 1's runtime adequacy signal at the operating point Aim 2 selects on Aim 1's locked latency-stability curve, subject to per-stage re-confirmation on the static phantom substrate. The actuator/control-execution latency leg, closed-loop force-control behavior characterization, and four-condition comparator identities carry forward to Aim 3 for the maintenance-and-recovery extension.

All three anchors are em-dash-free and use "runtime" rather than "real time." Anchor 1 uses "non-inferior to matched baselines" (not "matched component-only conditions" — "component-only" would be technically inaccurate because open-loop is a lower-bound condition, not a component-only condition).

---

## Cross-cutting locks applied throughout Cluster 4

1. Removed all FM-B1 "exploratory-regime" language; the carve-out is forbidden anywhere in Cluster 4 and in the unified decisions doc.
2. "Non-inferiority" is the decision-rule label in Expected Outcomes, Rigor, and anchor wording. "Comparability" appears only as prediction-level / claim-6A framing if needed.
3. Four-condition comparator structure stays aligned with Cluster 3.
4. Failure labels (FM-B1, FM-B2, FM-B3, FM-A1, IC-1, IC-2) are identical to Cluster 3.
5. Aim 3 language stays conditional. Aim 2 may hand forward the force-coupling open question; Aim 3's Phase 1 decides how to absorb it.
6. PLAX + A4C two-view fallback lives in the figure caption as a scope statement; FM-B3 reasoning lives in PP&A.
7. No 2.5-page Aim 2 band locked in Cluster 4; 2.5 pp is Cluster 1A's conditional contingency only.
8. Length-band table corrected; upper-edge contention rule prevents over-allocation during Phase 3.
9. Project vocabulary preserved: "runtime," "static TTE-relevant phantom," "matched baselines," "operator and safety oversight," "research collaborative-arm experimental vehicle."
10. Independent-unit final specification deferred to Phase 2; candidate (matched start-pose block, nested repeats) named but not locked.

---

## Carry-forward to unified decisions doc

The unified `decisions.md` consolidates Clusters 1–4 by topic:
- **Scope and Inherited Commitments** (Cluster 1)
- **Endpoints** (Cluster 2)
- **Comparators and Failure Modes** (Cluster 3)
- **Architecture** (Cluster 4 except anchors)
- **Anchor** (Cluster 4E)

The unified doc reads cold to a Phase 2 agent and carries no process metadata.

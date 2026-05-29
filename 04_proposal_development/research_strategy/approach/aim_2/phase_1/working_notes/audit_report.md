# Phase 1 Within-Phase Audit Report — Aim 2

## 1. Contradictions

None found. Failure-mode labels (FM-B1, FM-B2, FM-B3, FM-A1, IC-1, IC-2) are used identically across §3.4, §3.5, and §4.1 Move 4. The FM-B1 exploratory-regime carve-out is explicitly forbidden in both §3.4 and §4.1 Move 4. "Non-inferiority" is the decision-rule label in §2.1, §3.6, §4.1 Move 1 (with the explicit qualifier that "comparability" may appear only at prediction/framing level), §4.1 Move 3, §4.1 Move 5, and Anchor 1. §3.6 uses "primary contrast" and "supporting contrast" terminology, not "primary/secondary/tertiary falsifier." Runtime input references anchor consistently to the Aim 1 runtime adequacy signal / Aim 1 deep-learning view-adequacy estimator throughout §1.4, §3.1, §4.1 Move 2, and Anchors 1 and 3. The phantom-stage qualifier is visible in §3.2, §3.4 FM-A1, §3.5 FM-A1, §4.1 Move 1, §4.1 Move 4 FM-A1, and Anchor 2. The PLAX + A4C two-view fallback is correctly partitioned: scope statement in the figure caption (§4.4) and FM-B3 reasoning in PP&A (§4.1 Move 4), with no duplication. §2.4, §4.1 Move 5, and §4.3 all defer the final independent-unit choice to Phase 2 and name "matched start-pose block, with nested within-block repeats" only as the candidate. Aim 3 language is conditional throughout (§1.7, §3.4 FM-A1, §4.1 Move 4 FM-A1). All three anchors match the prediction logic in §4.1 Move 1, the falsification logic in §3.6, and the inheritance/handoff commitments in §1.

## 2. Cold-readability

Phase 2 can substantially start work from `decisions.md` alone, but two cold-readability gaps appear in §4.2:

1. §4.2's upper-edge contention rule says "During Phase 3 compression, the drafting agent chooses which of Move 2 or Move 4 needs the upper edge more." "Phase 3" and "drafting agent" are pipeline/harness process metadata; a Phase 2 reader has no anchor for what Phase 3 is or which agent acts. Restate as a conditional about compression without naming the phase or the agent.

2. §4.2's closing line reads "The 2.5-page expansion remains a conditional Cluster-1 contingency on operationalization burden, not a pre-reserved Cluster-4 band." "Cluster-1" and "Cluster-4" are working-notes labels that do not appear elsewhere in `decisions.md`; a Phase 2 reader cannot resolve them. The substance (2.5 pp is conditional, not pre-reserved) is already stated in §1.1 and can be referenced as "the §1.1 conditional contingency."

The opening paragraph's mentions of "Phase 1 deliverable" and "Phase 2 reads this document as its primary input" function as cold-reader orientation rather than process metadata and do not create gaps.

## 3. Overall judgment

Not ready to lock — internally consistent and substantively cold-readable, but §4.2 contains two process-metadata leaks (Phase 3 / drafting agent; Cluster-1 / Cluster-4) that violate the no-process-metadata rule and should be rephrased before lock.

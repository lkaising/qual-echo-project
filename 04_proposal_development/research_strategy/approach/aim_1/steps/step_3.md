# Step 3: Aim-Anatomy Map and Comparator/Fallback Skeleton

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Build the 5-move anatomy of Aim 1 (Rationale / Design & Methods / Expected Outcomes / Potential Problems & Alternatives / Rigor), the comparator-condition table that defines fair contrasts, and the named-failure-mode + fallback-sketch list. Attach evidence handles to comparator rows and fallback rows so Step 4 can descend efficiently.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/specific_aims/specific_aims.md`
- `04_proposal_development/claim_bank.md`

Prior-step artifacts:

- Step 1 Aim 1 working brief: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_1_working_brief.md`
- Step 2 canonical anchor lock: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_2_anchor_lock.md`

Protocol:

- Invoke the Aim 1 Evidence Retrieval Protocol (`EVIDENCE_PROTOCOL.md`) for the evidence handles attached to comparator rows and fallback rows.

## Task

Three artifacts in one output:

**1. Aim-anatomy map (5 moves).** Use the standard Aim shape from the Approach craft guide: Rationale → Design & Methods → Expected Outcomes → Potential Problems & Alternatives → Rigor. Each move gets a topic line (one sentence, not a paragraph). Reproduce the locked Step 2 anchor verbatim where it belongs (typically in Rationale or Expected Outcomes).

**2. Comparator-condition table.** Name each comparator condition the Aim 1 experiments contrast against. For each row, identify the comparator's purpose (testing whether the *runtime* qualifier adds anything beyond an offline-classifier output? testing whether temporal aggregation is load-bearing? testing whether a feature-engineered scalar or a binary gate already captures the control-relevant signal structure?), what it would have to show to falsify Aim 1's prediction, and which `[Mxx]` or `claim_bank.md` handle backs the comparator's specifics. Aim 1 lacks an attainment endpoint — the comparator set must not implicitly buy into Aim 2's attainment frame (`standing_docs/understanding_the_approach_section.md` §10 Drift 10).

**3. Named failure modes with fallback sketches.** For each failure mode that would invalidate Aim 1, produce a four-step entry: (name the failure) → (scope of the failure) → (mitigate / fall back / narrow) → (what survives if the fallback fires). Attach an `[Mxx]` or `claim_bank.md` handle to each fallback specifying what evidence backs the alternative path. The discipline from `standing_docs/understanding_the_approach_section.md` §10 Drift 3 (missing fallback) is binding here.

Invoke the Evidence Protocol when attaching evidence handles. Step 3 should not need new descents; existing claim handles are sufficient. If a descent is required, that signals a Step 4 candidate — note it and let Step 4 carry the descent.

## Output Artifact

**Name:** `Aim 1 anatomy map and comparator/fallback skeleton`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_3_anatomy_and_comparators.md`

Recommended structure:

```text
Canonical anchor (verbatim from Step 2):

<reproduce anchor character-for-character>

Aim-anatomy map (5 moves):

| Move | Topic line (one sentence) |
|---|---|
| Rationale |  |
| Design & Methods |  |
| Expected Outcomes |  |
| Potential Problems & Alternatives |  |
| Rigor |  |

Comparator-condition table:

| Comparator | Purpose | Falsifies Aim 1 if... | Evidence handle |
|---|---|---|---|
|  |  |  |  |

Named failure modes and fallback sketches:

| Failure mode | Scope | Mitigate / fall back / narrow | What survives | Evidence handle |
|---|---|---|---|---|
|  |  |  |  |  |

Evidence retrievals (only if Q5+ fired during Step 3):
- Claim:
  Trace end:
  Outcome:
  Cross-aim interface: [populate if relevant]
```

## Done Criteria

- The output reproduces the Step 2 anchor character-for-character.
- The 5-move map covers Rationale, Design & Methods, Expected Outcomes, Potential Problems & Alternatives, and Rigor (Test 1, aim-anatomy completeness).
- The comparator-condition table names at least one signal-level comparator (e.g., binary contact gate, offline-classifier-only output) that, if it proves no less control-relevant than the runtime adequacy signal on the latency-and-stability operating envelope, would falsify Aim 1's prediction (Test 4, comparator-isolation).
- The fallback sketches cover every named failure mode that would invalidate Aim 1, and each has an evidence handle (Test 5, fallback-presence).
- No comparator description strawmans prior-art comparators; comparators are fair (`standing_docs/understanding_the_approach_section.md` §10 Drift 8).
- The output does not implicitly buy into Aim 2's attainment frame (Drift 10).

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 1 (gadget-build framing), Drift 2 (milestone-not-experiment), Drift 3 (missing fallback), Drift 7 (hardware-first framing), Drift 8 (comparator straw-manning), Drift 10 (attainment-maintenance collapse).
Discipline tests: `standing_docs/understanding_the_approach_section.md` §11, Test 1, Test 4, Test 5.

---

*Reconciliation note: on 2026-05-24, two stale-wording points in this step card were reconciled against the revised Step 2 anchor's signal-level / comparator-parity falsifier framing before Step 3 was executed. (1) The Task §2 parenthetical comparator-purpose examples ("isolating the integration claim? testing the perception module alone? testing the controller alone?") were rewritten in signal-level terms; the original wording was Aim-2 attainment-frame and contradicted the same paragraph's Drift 10 warning. (2) The third Done Criterion bullet was rewritten from comparator-dominance ("outperforms the integrated system") to comparator-parity wording aligned with the anchor's falsifier ("no more control-relevant than"); the entity being characterized is the runtime adequacy signal, not an "integrated system" (an Aim-2 noun). This note is preserved as audit trail, in the same spirit as `step_1_working_brief.md` line 43's §7 → §10 reconciliation note.*

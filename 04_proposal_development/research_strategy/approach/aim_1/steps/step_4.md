# Step 4: Evidence and Operationalization (Heavy Step)

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

The heavy step. Run all fresh evidence descents for Aim 1 (methods, validation, comparators, architecture, force-safety, cyclic-handling), commit the six operationalization choices, produce the citation budget, and run a self-revision audit *inside* the step before closing. Step 6 must be able to lift its citations from this step's budget without re-descending.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/claim_bank.md`
- `05_bibliography/master_sources.md`
- Relevant F-files in `03_literature/`, named on demand (perception/view-adequacy, validation, comparators, control architecture, force-safety, cyclic-handling).

Prior-step artifacts:

- Step 2 canonical anchor lock: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_2_anchor_lock.md`
- Step 3 anatomy map and comparator/fallback skeleton: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_3_anatomy_and_comparators.md`

Protocol:

- Invoke the Aim 1 Evidence Retrieval Protocol (`EVIDENCE_PROTOCOL.md`). Step 4 carries the bulk of the descents (Q5–Q7) for Aim 1.

## Task

Step 4 is structured as three sub-blocks, executed in order. Do not skip the self-revision audit — it is required by `standing_docs/pipeline_design.md` §5.2 and produces its own audit trail.

**Sub-block 1: Descents.** Run the Evidence Protocol descents for every claim Aim 1 needs to support — imaging methods and view-adequacy estimation, validation protocols, comparator specifics, control architecture choices, force-safety baselines, cyclic-handling methods. Build the evidence bins by Aim move (Rationale / Design & Methods / Expected Outcomes / Potential Problems & Alternatives / Rigor). Distinguish establishing citations (anchor field state) from positioning citations (locate Aim 1's contrast with prior art). Produce an Evidence retrievals subsection recording every descent that reached Q5 or deeper.

**Sub-block 2: Operationalization commitments.** Commit the following six choices. These propagate to every downstream step. Do not exceed the depth `standing_docs/testing_workstream_design.md` and `claim_bank.md` §9 lock in.

- **Temporal aggregation is the shared axis.** As temporal aggregation grows, dispersion of the runtime view-adequacy signal falls and sensor-to-formed-signal latency rises. Aim 1 reports the (latency, stability) *operating envelope* across aggregation-window choices, not a single sampled point.
- **Cyclic-handling method choice (phase-gating vs. decomposition) propagates to both endpoints.** Graded-confidence decline inherits the cyclic-accounted signal from signal stability; the cyclic-handling choice is not local to either endpoint. **Log this commitment under the `Cross-aim interface` field of the evidence-retrievals log — Aim 2 will inherit it.**
- **Signal stability and graded-confidence decline are dispersion vs. central tendency on the same windowed, cyclic-accounted signal.** Stability measures dispersion at a fixed acquisition condition; graded decline measures central tendency across deliberately varied coupling-degradation conditions.
- **Worst-case contact area in force-bound derivation.** Conservative force-bound derivation assumes a worst-case contact area under the selected coupling-loss induction protocol, since concentrated tilted / edge geometries during coupling degradation are the binding case.
- **Replicate structure and randomization.** Within-session nesting; randomized acquisition-condition order for latency (inference rate × window length) and stability (window length × cyclic-handling acquisition condition); ordered coupling-loss levels within each traversal (because the §9H rank-based monotonic-trend estimator reads ordered levels) with randomized traversal order across replicates; specific replicate count per cell stays `DEFER-HS`. **Log the session-level independent-unit definition for sensor-to-formed-signal latency under the `Cross-aim interface` field of the evidence-retrievals log — Aim 2's latency-leg extension inherits it per `standing_docs/testing_workstream_design.md` §D3 same-Stage-2-onward platform.**
- **Primary contrast — one envelope-level contrast.** The Aim 1 primary contrast is runtime adequacy signal vs. the strongest non-integrated signal-level baseline on each envelope dimension where that baseline contests (binary contact gate on the full envelope; offline-classifier-only on stability + graded-confidence; image-entropy scalar on graded-confidence + stability). This is **one** primary contrast at the envelope level — per-dimension scoping inherited from the Step 3 comparator-condition table, not multiplied into three independent primary contrasts.

**Sub-block 3: Self-revision audit.** Before closing Step 4, run a self-revision pass on (a) the descents and (b) the operationalization commitments. Produce a `Self-revision audit` subsection listing every structural defect surfaced and the action taken (revised, flagged, returned-to-bin). Step 7 is not the safety net for structural defects in the heavy step.

Then produce the **citation budget** by Aim move. Keep Aim 1 within its share of References Cited; the page allocation and reference share come from the Step 1 working brief.

## Output Artifact

**Name:** `Aim 1 evidence and operationalization`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_4_evidence_and_operationalization.md`

Recommended structure:

```text
Canonical anchor (verbatim from Step 2):

<reproduce anchor character-for-character>

Sub-block 1 — Evidence bins:

| Move | Claim | Evidence role | Citation type | Claim-bank handle or source path | Caveat |
|---|---|---|---|---|---|
|  |  |  | Establishing / Positioning |  |  |

Evidence retrievals (every descent that reached Q5+):
- Claim:
  Trace end:
  Outcome:
  Cross-aim interface: [populate if relevant]

Sub-block 2 — Operationalization commitments:

- Temporal aggregation as the shared axis:
  <statement of commitment>
- Cyclic-handling method choice (phase-gating vs. decomposition, propagates to both endpoints):
  <statement of commitment>
  Cross-aim interface log entry: <copied verbatim into the evidence-retrievals log>
- Signal stability vs. graded-confidence decline (dispersion vs. central tendency on same windowed cyclic-accounted signal):
  <statement of commitment>
- Worst-case contact area in force-bound derivation:
  <statement of commitment>

Operationalization fidelity check (vs. standing_docs/testing_workstream_design.md and claim_bank.md §9):
- Depth matches: [yes / flag]
- No commits beyond what the standing docs lock in: [yes / flag]

Sub-block 3 — Self-revision audit:

| Structural defect surfaced | Origin (descent / commit / bin) | Action taken (revised / flagged / returned-to-bin) |
|---|---|---|
|  |  |  |

Citation budget:

| Move | Citation target | Likely repeated references | References reserved for other sections |
|---|---|---|---|
|  |  |  |  |
```

## Done Criteria

- Every claim Aim 1 needs to support maps to one Aim move and is sourced through the Evidence Protocol.
- Every planned citation has a specific argumentative job; establishing and positioning citations are distinguished.
- The six operationalization commitments (temporal aggregation, cyclic-handling propagation, dispersion-vs-central-tendency contrast, worst-case contact area, replicate structure + randomization, primary contrast at the envelope level) are committed to text and fidelity-checked against `standing_docs/testing_workstream_design.md` and `claim_bank.md` §9.
- The cyclic-handling commitment is logged in the `Cross-aim interface` field of the evidence-retrievals log so Step 9's interface spec can pick it up.
- The Self-revision audit subsection is present and shows no unaddressed structural defects (anchor bullet for the §5.2 audit-trail requirement; the subsection's presence does not substitute for actually running the audit).
- The citation budget keeps Aim 1 within its share of References Cited.
- Endpoint definitions match canonical wording from `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md` (Test 3, hypothesis-to-endpoint traceability).

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 4 (validation-jump), Drift 5 (endpoint overclaim), Drift 7 (hardware-first framing), Drift 9 (latency-as-throughput conflation), Drift 10 (attainment-maintenance collapse), Drift 11 (perturbation-as-noise-only).
Discipline tests: `standing_docs/understanding_the_approach_section.md` §11, Test 3 (hypothesis-to-endpoint traceability).

---

*Reconciliation note: on 2026-05-25, commitments #5 (replicate structure + randomization) and #6 (primary contrast at the envelope level) were added via a Step 5 → Step 4 loopback per `aim_1/steps/README.md` Iteration and Loopback (discipline failures → Step 4); the executed loopback's full audit trail lives at `outputs/step_4_evidence_and_operationalization.md:138`. The body of this step card has been updated in the same pass to reflect the operative six-commitment count.*

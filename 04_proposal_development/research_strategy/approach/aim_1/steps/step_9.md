# Step 9: Terminal Handoff Bundle

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Produce the terminal handoff artifacts for Aim 1: a spoken card for oral defense, an objection list with anticipated probes, the mandatory cross-aim interface spec for Aim 2, and a handoff note. The cross-aim interface spec is what Aim 2's pipeline consumes from Aim 1.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/specific_aims/specific_aims.md`

Prior-step artifacts:

- Step 8 compressed draft and final checklist: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_8_compression_and_checklist.md`
- All upstream artifacts (Steps 2–7) for cross-reference, especially the `Cross-aim interface` entries in the draft log carried forward from Step 4.

## Task

Produce four artifacts in one output.

**1. Spoken card.** A one-page card the writer can speak from during the oral defense. State the Aim 1 prediction, the primary endpoints, the falsifying comparator, and the result framing in defendable language. Reproduce the locked Step 2 anchor verbatim.

**2. Objection list.** Anticipate probable committee objections and probes. For each, name the objection, the strongest version of it, and the defensible response. Cover at minimum: latency definition and boundary, cyclic-handling method choice, force-bound conservativeness, stability metric choice, graded-confidence operationalization, and the Aim 1 → Aim 2 interface.

**3. Cross-aim interface spec for Aim 2 (mandatory).** This is what Aim 2 consumes from Aim 1. It is required for Aim 1; do not skip. Items:

- **Latency envelope shape.** The (latency, stability) operating envelope characterized in Aim 1; what range of operating points Aim 2 inherits.
- **Cyclic-handling method choice (phase-gating vs. decomposition).** Locked in Step 4; propagates to Aim 2. Naming the method explicitly here lets Aim 2 inherit rather than redefine.
- **Stability metric definition.** The dispersion measure (MAD / SD / frame-to-frame change) keyed to cardiac/respiratory periods; locked here for Aim 2.
- **Graded-confidence behavior.** The graded-confidence decline curve characterized in Aim 1; what behavior Aim 2's control loop expects to read.
- **Force-safety inheritance.** The conservative force bound derived under worst-case contact area; Aim 2 inherits this bound as a hard constraint.
- **Signal-continuity through-line.** Per `standing_docs/testing_workstream_design.md` §A.1 (`LOCKED INTERFACE`): one deep-learning view-adequacy estimator carried unchanged through Stages 2–5, with adequacy semantics fixed before Stage 1. Aim 2 must inherit, not redefine.
- **Same-platform-from-Stage-2-onward.** Per `standing_docs/testing_workstream_design.md` §D3 (`LOCKED INTERFACE`): arm + F/T topology + dual-host compute fixed from Stage 2 onward so Aim 2 extends rather than swaps platforms.
- **Per-stage re-confirmation gate.** Per `standing_docs/testing_workstream_design.md` §D3: Aim 2 cannot assume the Aim-1 envelope transfers to a rib-shadowed phantom without re-checking signal stability and adequacy-agreement at each new stage.

**4. Handoff note.** A short note to the next agent or writer describing what to read first, what is locked vs. open, where load-bearing material lives in the draft, and any open flags carried over from prior draft logs.

## Output Artifact

**Name:** `Aim 1 terminal handoff bundle`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_9_handoff_bundle.md`

Recommended structure:

```text
Canonical anchor (verbatim from Step 2):

<reproduce anchor character-for-character>

1. Spoken card:

<one-page spoken-narrative card>

2. Objection list:

| Objection | Strongest form | Defensible response |
|---|---|---|
|  |  |  |

3. Cross-aim interface spec for Aim 2:

| Interface item | Specification |
|---|---|
| Latency envelope shape |  |
| Cyclic-handling method choice (phase-gating vs. decomposition) |  |
| Stability metric definition |  |
| Graded-confidence behavior |  |
| Force-safety inheritance |  |
| Signal-continuity through-line (standing_docs/testing_workstream_design.md §A.1) |  |
| Same-platform-from-Stage-2-onward (standing_docs/testing_workstream_design.md §D3) |  |
| Per-stage re-confirmation gate (standing_docs/testing_workstream_design.md §D3) |  |

4. Handoff note:

- What to read first:
- What is locked vs. open:
- Where to find which load-bearing material:
- Open flags carried over from prior draft logs:
```

## Done Criteria

- The spoken card reproduces the Step 2 anchor verbatim and states the prediction, endpoints, falsifying comparator, and result framing.
- The objection list covers at least: latency definition, cyclic-handling method, force-bound conservativeness, stability metric, graded-confidence operationalization, and the Aim 1 → Aim 2 interface.
- The cross-aim interface spec for Aim 2 contains all eight items listed in the Task section.
- The handoff note names what to read first, what is locked vs. open, and where load-bearing material lives in the draft.
- No spoken or written artifact in the bundle uses banned vocabulary (autonomy, replacement, clinical-outcome, deployment).

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 6 (scope creep).
Discipline tests: the Aim 1 → Aim 2 interface check is a consistency check (see `README.md` Consistency Checks), executed against the Step 9 interface spec.

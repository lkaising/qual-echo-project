# Step 2: Canonical Anchor Lock

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Lock the verbatim sentence(s) that anchor Aim 1 across every downstream step. The anchor names the prediction Aim 1 tests, the primary endpoint(s), the falsifying comparator, and the Aim 1 → Aim 2 dependency contract. Once locked, the anchor reproduces character-for-character in Steps 3 through 9.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/specific_aims/specific_aims.md`

Prior-step artifacts:

- Step 1 Aim 1 working brief: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_1_working_brief.md`

## Task

Compose the canonical anchor for Aim 1. The anchor must contain:

- **The prediction Aim 1 tests** (carried from the Step 1 brief).
- **The primary endpoint(s).** Use canonical endpoint wording from `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md`. **Endpoint language: the latency-and-stability *operating envelope*, not a single operating point.** A single point fails to capture the deliverable — the locus of (latency, stability) operating points across temporal-aggregation choices is itself the deliverable.
- **The falsifying comparator** — what comparator condition, if it outperforms the integrated system, would falsify Aim 1's prediction.
- **The Aim 1 → Aim 2 dependency contract** — what Aim 2 inherits from Aim 1 (referenced here; full enumeration belongs in Step 9).

Use `standing_docs/pipeline_design.md` §5 risk lesson 4 as the discipline: verbatim canonical anchors work because they are verbatim. Paraphrased reproduction defeats the purpose.

Once the anchor is composed and verified against the canonical wording, lock it. Every downstream step reproduces it identically.

## Output Artifact

**Name:** `Aim 1 canonical anchor lock`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_2_anchor_lock.md`

Recommended structure:

```text
Canonical anchor (verbatim):

<one to three sentences>

Anchor components:
- Prediction:
- Primary endpoint(s):
- Falsifying comparator:
- Aim 1 → Aim 2 dependency contract (reference to Step 9 interface spec):

Verification:
- Endpoint wording matches standing_docs/understanding_the_approach_section.md §14: [yes / flag]
- Endpoint wording matches standing_docs/testing_workstream_design.md primary endpoints: [yes / flag]
- Language is "operating envelope," not "operating point": [yes / flag]
- No acquisition-side → clinical-outcome drift: [yes / flag]
- Scope-guardrail vocabulary check (Test 6): [yes / flag]
```

## Done Criteria

- The anchor names the prediction, primary endpoint(s), falsifying comparator, and Aim 1 → Aim 2 dependency contract.
- The endpoint language uses "operating envelope," not "operating point."
- The endpoint wording matches the canonical phrasing from `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md` — no synonym drift.
- The anchor passes Test 3 (hypothesis-to-endpoint traceability) and Test 6 (scope-guardrail vocabulary).
- The anchor is short enough to reproduce character-for-character in every downstream step without ambiguity.

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 5 (endpoint overclaim), Drift 6 (scope creep), Drift 9 (latency-as-throughput conflation).
Discipline tests: `standing_docs/understanding_the_approach_section.md` §11, Test 3 (hypothesis-to-endpoint traceability), Test 6 (scope-guardrail vocabulary).

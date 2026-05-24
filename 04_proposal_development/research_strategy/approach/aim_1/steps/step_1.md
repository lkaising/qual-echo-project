# Step 1: Aim 1 Working Brief

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Define the box Aim 1 must fit inside before any argument or prose is drafted — page target, the prediction the aim tests, the sibling-aim dependency contracts, and the scope guardrails the Approach inherits from the project baseline.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/specific_aims/specific_aims.md`
- `01_project_baseline/project_brief.md`
- `01_project_baseline/scope_and_non_goals.md`

Prior-step artifacts:

- None. This is the entry step.

## Task

Produce a one-page working brief that records the formal limits for Aim 1 inside the Approach, the prediction Aim 1 tests, the dependency contracts with Aim 2 and (where relevant) Aim 3, and the project-scope guardrails the Approach must respect.

Use `standing_docs/understanding_the_approach_section.md` §14 for project-tailored notes, §10 for drift modes that frame the brief, and `standing_docs/pipeline_design.md` §4 for the per-aim decision slots that Aim 1 will commit through Steps 2–9.

The brief should answer:

- What is the Aim 1 target length inside the Approach (and the Approach's share of the Research Strategy)?
- What prediction does Aim 1 test? State it as a falsifiable claim about the latency-and-stability operating envelope of the runtime view-adequacy signal.
- What does Aim 1 hand off to Aim 2 (the dependency contract)? Reference the locked interface items from `standing_docs/testing_workstream_design.md` §A.1 (signal-continuity through-line) and §D3 (same-platform-from-Stage-2-onward), to be fully enumerated in Step 9.
- What does Aim 1 hand off to Aim 3 where relevant?
- Which scope guardrails from `01_project_baseline/scope_and_non_goals.md` and `standing_docs/understanding_the_approach_section.md` §14 apply to Aim 1 (acquisition-side endpoints only; no clinical-outcome claims; shared/bounded autonomy only; defined view-subset)?

## Output Artifact

**Name:** `Aim 1 working brief`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_1_working_brief.md`

Recommended structure:

```text
Aim 1 page target inside Approach:
Approach share of Research Strategy:
Prediction Aim 1 tests:
Aim 1 → Aim 2 dependency contract (reference to Step 9 spec):
Aim 1 → Aim 3 dependency contract (if any):
Scope guardrails applied to Approach:
Vocabulary reminders (from §14 and scope_and_non_goals):
Standing-doc references:
```

## Done Criteria

- The brief identifies the Aim 1 page target inside the Approach and the Approach's share of the Research Strategy.
- The brief states Aim 1's prediction as a falsifiable claim about the latency-and-stability operating envelope.
- The brief names the Aim 1 → Aim 2 dependency contract by reference to `standing_docs/testing_workstream_design.md` §A.1 and §D3.
- The brief names the scope guardrails Aim 1 inherits from the baseline (acquisition-side endpoints only; shared/bounded autonomy only; defined view-subset; no clinical-outcome claims).
- The brief fits on one page.

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 6 (scope creep), Drift 12 (disappearing reader).
Discipline tests: none fire at Step 1.

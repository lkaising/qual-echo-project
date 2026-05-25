# Step 8: Compression and Final Checklist

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Compress the Step 7 revised draft to the Aim 1 page target. Apply the Approach-specific cut order, run the Approach-guide sub-checklists line-by-line, and re-check fidelity on any cited sentence the compression pass touches.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md`
- `04_proposal_development/claim_bank.md`
- `04_proposal_development/quality_writing_guide.md`

Prior-step artifacts:

- Step 7 audit-and-revision draft: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_7_audit_and_revision.md`

Protocol:

- Invoke the Aim 1 Evidence Retrieval Protocol (`EVIDENCE_PROTOCOL.md`) for **fidelity re-check (Q7)** on any cited sentence the compression pass touches. If compression weakens a sentence below source bounds or strengthens it past source bounds, the citation is no longer fidelity-checked — revise or re-cite.

## Task

Compress the Step 7 draft to the Aim 1 page target using the Approach-specific cut order. Rank cuts in this order:

1. **Gadget-catalog component prose** — descriptions of hardware components as catalog entries rather than as instruments the experiment requires.
2. **Re-arguing the field gap** — restatements of B&S material in the Approach (cross-check against `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md`).
3. **Aim-title restatement** — sentences that paraphrase the aim title.
4. **Boilerplate problems paragraphs** — generic "what could go wrong" language not tied to specific named failure modes.
5. **Generic stats language** — sentences that describe statistics in generic terms rather than tying them to specific endpoints.

Cut in priority order until the page target is met. For every cited sentence touched by a cut, re-run the Evidence Protocol Q7 fidelity check.

Then run the Approach-guide sub-checklists line-by-line. The scope-guardrail vocabulary check (Test 6) is mandatory — compression must not introduce banned terms (autonomy, replacement, clinical-outcome, deployment). Also, audit the draft against `04_proposal_development/quality_writing_guide.md` for sentence-level style, compression headroom, clarity, claim sharpness, transition mechanics, and reader experience.

## Output Artifact

**Name:** `Aim 1 compressed draft and final checklist`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_8_compression_and_checklist.md`

Recommended structure:

```text
Canonical anchor (verbatim from Step 2):

<reproduce anchor character-for-character>

Compression log:

| Cut category | Sentences cut / compressed | Word delta | Cited-sentence Q7 re-check |
|---|---|---|---|
| 1. Gadget-catalog component prose |  |  |  |
| 2. Re-arguing the field gap |  |  |  |
| 3. Aim-title restatement |  |  |  |
| 4. Boilerplate problems paragraphs |  |  |  |
| 5. Generic stats language |  |  |  |

Sub-checklist run (Approach-guide sub-checklists line-by-line):

| Sub-checklist | Pass / flag | Action |
|---|---|---|
|  |  |  |

Compressed Aim 1 draft:

<full prose, at page target>

Vocabulary check (Test 6 — scope-guardrail vocabulary):
- Banned-term scan (autonomy, replacement, clinical-outcome, deployment): [clean / flagged]

Carry-forward to Step 9 — updated draft log:

| Entry | Type | Details | Cross-aim interface |
|---|---|---|---|
|  |  |  |  |
```

## Done Criteria

- The draft is at the Aim 1 page target from Step 1.
- The compression cut order was applied (gadget-catalog → re-arguing the field gap → aim-title restatement → boilerplate problems → generic stats), in that ranked priority.
- Every cited sentence touched by a cut has had Evidence Protocol Q7 fidelity re-checked.
- The Approach-guide sub-checklists have been run line-by-line.
- The vocabulary check (Test 6) shows no banned terms introduced by compression.
- The Step 2 anchor remains verbatim in the compressed draft.

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10, Drift 5 (endpoint overclaim), Drift 6 (scope creep).
Discipline tests: `standing_docs/understanding_the_approach_section.md` §11, Test 6 (scope-guardrail vocabulary).

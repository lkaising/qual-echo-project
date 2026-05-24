# Step 7: Audit-and-Revision

> **Before starting:** complete the Agent Bootstrap in `AGENT_BOOTSTRAP.md`.

## Purpose

Audit the Step 6 draft against the Approach-guide discipline tests (argument-shape audit), then run the four discipline passes in order (border / comparator / citation / prose-craft). Produce a single output: the post-audit revised draft. The Evidence Protocol's citation pass and the prose-craft pass against `quality_writing_guide.md` are parallel lanes — the prose-craft pass is not routed through the Evidence Protocol.

## Inputs

Canonical files:

- `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
- `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
- `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- `04_proposal_development/specific_aims/specific_aims.md`
- `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md`
- `04_proposal_development/claim_bank.md`
- `04_proposal_development/quality_writing_guide.md`

Prior-step artifacts:

- Step 6 draft v0 and draft log: `04_proposal_development/research_strategy/approach/aim_1/outputs/step_6_draft_v0.md`
- All upstream artifacts (Steps 2–5) for cross-reference.

Protocol:

- Invoke the Aim 1 Evidence Retrieval Protocol (`EVIDENCE_PROTOCOL.md`) for the **citation discipline pass**. The protocol audits citation load against the Step 4 budget; it does not re-descend per claim.
- **Step 7 only:** also run the **prose-craft pass** against `04_proposal_development/quality_writing_guide.md` as a parallel discipline pass. The prose-craft pass is **NOT** routed through the Evidence Protocol — it is a separate lane governing sentence-level style, compression, clarity, claim sharpness, and transition mechanics.

## Task

Run the audit in two named sub-passes, in order.

**Sub-pass 1: Argument-shape audit.** Audit the Step 6 draft against all six Approach-guide discipline tests:

- **Test 1** — Aim-anatomy completeness (all five moves present: Rationale, Design & Methods, Expected Outcomes, Potential Problems & Alternatives, Rigor).
- **Test 2** — Substitution test (Tier-2 project-specific sentences in the load-bearing positions; Tier-1 generic sentences flagged for revision).
- **Test 3** — Hypothesis-to-endpoint traceability (one-sentence trace for every endpoint).
- **Test 4** — Comparator-isolation test (the design includes a comparator that would falsify the integration claim if it outperformed it).
- **Test 5** — Fallback-presence test (every aim-invalidating failure mode has a fallback).
- **Test 6** — Scope-guardrail vocabulary test (no autonomy, replacement, clinical-outcome, or deployment language).

**Sub-pass 2: Discipline passes.** Run the five passes in this order:

- **Border pass.** Confirm Aim 1 does not encroach on sibling sections within the Research Strategy — no re-stating of B&S framing (cross-check against `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md`), no Innovation positioning, no Aim 2 or Aim 3 content.
- **SA-consistency pass.** Verify the Aim 1 prose is consistent with the canonical Aim 1 statement on `04_proposal_development/specific_aims/specific_aims.md` (prediction, primary and secondary endpoints, dependency contract with Aims 2 and 3, "operating envelope" framing). The Specific Aims page is the parent the Approach expands; the two must agree.
- **Comparator pass.** Re-verify comparator fairness and isolation. Prior-art comparator specifics must not be strawmanned (`standing_docs/understanding_the_approach_section.md` §10 Drift 8).
- **Citation pass.** Run the Evidence Protocol against every cited claim in the draft. Audit citation load against the Step 4 budget. Run Q7 fidelity check on any claim flagged by the argument-shape audit.
- **Prose-craft pass.** Audit the draft against `04_proposal_development/quality_writing_guide.md` for sentence-level style, compression headroom, clarity, claim sharpness, transition mechanics, and reader experience. **This is a parallel lane to the citation pass. Do not route prose-craft judgments through the Evidence Protocol, and do not route citation discipline through the prose-craft pass.**

Produce a single output: the post-audit revised draft, with an audit memo recording every defect surfaced and the action taken.

## Output Artifact

**Name:** `Aim 1 audit-and-revision draft`
**File:** `04_proposal_development/research_strategy/approach/aim_1/outputs/step_7_audit_and_revision.md`

Recommended structure:

```text
Canonical anchor (verbatim from Step 2):

<reproduce anchor character-for-character>

Audit memo — Sub-pass 1 (Argument-shape audit):

| Test | Result (pass / flag) | Defect surfaced | Action taken |
|---|---|---|---|
| Test 1 — Aim-anatomy completeness |  |  |  |
| Test 2 — Substitution |  |  |  |
| Test 3 — Hypothesis-to-endpoint traceability |  |  |  |
| Test 4 — Comparator-isolation |  |  |  |
| Test 5 — Fallback-presence |  |  |  |
| Test 6 — Scope-guardrail vocabulary |  |  |  |

Audit memo — Sub-pass 2 (Discipline passes):

| Pass | Result | Defect surfaced | Action taken |
|---|---|---|---|
| Border (vs. sibling sections within Research Strategy) |  |  |  |
| SA consistency (vs. specific_aims.md) |  |  |  |
| Comparator (fairness + isolation) |  |  |  |
| Citation (Evidence Protocol fidelity) |  |  |  |
| Prose-craft (against quality_writing_guide.md) |  |  |  |

Post-audit revised draft:

<full revised prose>

Updated draft log (carried forward from Step 6 with any new entries):

| Entry | Type | Details | Cross-aim interface |
|---|---|---|---|
|  |  |  |  |
```

## Done Criteria

- All six discipline tests have been run; any failures have actions recorded.
- All five discipline passes (border, SA consistency, comparator, citation, prose-craft) have been run; defects have actions recorded.
- The prose-craft pass is recorded as a separate row from the citation pass; the two are not conflated.
- The post-audit revised draft incorporates every action from the audit memo.
- The Step 2 anchor remains verbatim in the revised draft.
- The draft log carries forward to Step 8 with any new entries surfaced during the audit.

Drift warnings: see `standing_docs/understanding_the_approach_section.md` §10 — all twelve drift modes are in scope for the argument-shape audit.
Discipline tests: `standing_docs/understanding_the_approach_section.md` §11, Test 1 through Test 6.

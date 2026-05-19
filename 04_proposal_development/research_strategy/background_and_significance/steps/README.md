# Background and Significance Step Pipeline

This folder contains the procedural pipeline for writing the Background and Significance (B&S) subsection of the Research Strategy. It is the first procedural-pipeline subfolder in the project, and the navigation guide does not yet describe this document category.

These files are task cards, not draft prose. The standing guide remains `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md`; this folder only operationalizes that guide into a sequence a writer or future agent can run.

## Agent Bootstrap

Every fresh agent running a step must complete the Agent Bootstrap before starting. It defines the agent's role on a step, the tiered file-loading discipline (Tier 1 always-load, Tier 2 evidence-step additions, Tier 3 on-demand, Tier 4 do-not-pre-load), the first-run note, output discipline, and the loopback reminder.

See `AGENT_BOOTSTRAP.md` in this folder.

## Cross-Reference Convention

Use stable section references into the standing guide:

- `§N` for a guide section.
- `§N.X` for a guide subsection.
- `Exercise N` for guide warm-up exercises in §9.
- `Test N` for guide discipline tests in §6.
- `Drift N` for guide drift modes in §7.

Do not use line numbers.

## Outputs

Step artifacts are saved as markdown files in the sibling `outputs/` folder (`04_proposal_development/research_strategy/background_and_significance/outputs/`). File-naming convention is `step_N_<slug>.md`. The Step Sequence table below lists the output file for each step.

## B&S Evidence Retrieval Protocol

The protocol governs how claims, citations, numbers, quotations, comparator names, and caveats reach the draft. It defines the lookup order (`claim_bank.md` → `master_sources.md` → F-file synthesis), the fidelity check that prevents drift between draft phrasing and the F-file, the handling of stale claim_bank entries, and the sub-agent delegation rules.

Full decision tree, sub-agent gate, and output discipline: see `EVIDENCE_PROTOCOL.md` in this folder.

Steps 3, 4, 6, 7, and 8 must invoke this protocol. Step 4 carries the bulk of the evidence descents; Step 6 lifts from the Step 4 citation budget. If Step 6 needs fresh descents, that is a Step 4 gap — surface it in the draft log and return to Step 4.

## Step Sequence

| Step | Step card | Output artifact (saved as) |
|---|---|---|
| 1 | `step_1.md` | Constraint and guardrail brief (`outputs/step_1_working_brief.md`) |
| 2 | `step_2.md` | Thesis, barrier, and aims-trace packet (`outputs/step_2_thesis_and_aims_trace.md`) |
| 3 | `step_3.md` | Five-move map plus anchored objection/defense map (`outputs/step_3_move_and_objection_map.md`) |
| 4 | `step_4.md` | Evidence bins and citation budget (`outputs/step_4_evidence_and_citation_budget.md`) |
| 5 | `step_5.md` | Paragraph architecture and load-bearing sentences (`outputs/step_5_paragraph_architecture.md`) |
| 6 | `step_6.md` | Draft v0 plus draft log (`outputs/step_6_draft_v0.md`) |
| 7 | `step_7.md` | Integrated six-test audit memo plus Draft v1 (`outputs/step_7_audit_and_draft_v1.md`) |
| 8 | `step_8.md` | Scope, comparator, and citation discipline memo plus Draft v2 (`outputs/step_8_discipline_and_draft_v2.md`) |
| 9 | `step_9.md` | Near-final B&S draft plus compression log (`outputs/step_9_near_final_draft.md`) |
| 10 | `step_10.md` | Spoken-narrative card, objection-anticipation list, and handoff note (`outputs/step_10_handoff_card.md`) |

## Iteration and Loopback

The pipeline is linear in the steady case, but real drafting iterates. If a Done Criterion fails because of a decision made upstream:

- Argument-shape failures (Steps 7 and 9) usually trace back to Step 2 (barrier) or Step 5 (architecture). Return to that step, fix the upstream output, and re-run forward.
- Scope, comparator, or citation discipline failures (Step 8) usually trace back to Step 3 (move map) or Step 4 (evidence bins). Return to that step, fix it, and re-run forward.
- Surface-level failures (compression, transitions, wording) stay inside the current step.

Do not patch a structural problem in place; the funnel will leak elsewhere.

## Consistency Checks

These are executed inside Step 9 (`step_9.md`) as part of the §12 sub-checklist run. Re-run them as a final pre-submission gate after Step 10.

Before using the pipeline output as proposal material, confirm:

- The paragraph allocation follows guide §3.
- The citation budget follows guide §8.
- The vocabulary check follows guide §11D.
- The final checklist follows guide §12.
- No step writes Innovation or Approach content into B&S.

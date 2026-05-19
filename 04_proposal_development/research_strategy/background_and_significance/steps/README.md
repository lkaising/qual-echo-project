# Background and Significance Step Pipeline

This folder contains the procedural pipeline for writing the Background and Significance (B&S) subsection of the Research Strategy. It is the first procedural-pipeline subfolder in the project, and the navigation guide does not yet describe this document category.

These files are task cards, not draft prose. The standing guide remains `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md`; this folder only operationalizes that guide into a sequence a writer or future agent can run.

## Agent Bootstrap

Read this before starting any step. It defines the baseline context every fresh agent must load, and the protocol for what to pull in on demand.

### Your role on a step

You are running one numbered step in this pipeline. The standing guide at `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` is authoritative; your job is to execute the step, produce its declared output artifact, and stop. Do not redraft the whole B&S subsection. Do not edit the standing guide, `04_proposal_development/claim_bank.md`, `05_bibliography/master_sources.md`, or any `03_literature/` file unless the user explicitly asks.

### Tier 1 — Always load before starting

Load before reading the step's `Task` section:

- The standing guide at `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md`.
- This `README.md` in full (the conventions, Evidence Protocol, loopback, and consistency-check sections below all bind your behavior).
- The current step file (`step_N.md`).
- For each entry under the current step's `Inputs > Prior-step artifacts`:
  - The upstream step file (`step_M.md` for the named prior step) so you understand what produced the artifact.
  - The output file at the path listed in that entry, **if the file exists in `outputs/`**. If the upstream output is missing, stop and flag the gap to the user; do not invent the upstream artifact.

Step 1 has no prior-step artifacts; the guide, this README, and `step_1.md` are sufficient.

### Tier 2 — Load if this step touches evidence

Steps 3, 4, 6, 7, and 8 invoke the B&S Evidence Retrieval Protocol below. For those steps, also load:

- `04_proposal_development/claim_bank.md` (if not already in Tier 1 Canonical files).

For other steps, the claim bank is a Tier 3 resource.

### Tier 3 — Load on demand only

Do not pre-load these. Reach for them when the step's Task or the Evidence Protocol calls for them:

- F-file syntheses in `03_literature/`. Each step's `Inputs > Canonical files` names the specific files relevant to it; load only those, and only when you need surrounding narrative or `[Mxx]` evidence traces.
- `05_bibliography/master_sources.md` for `[Mxx]` lookups per Evidence Protocol step 3.
- `05_bibliography/source_evaluations.md` for source-strength judgments not covered by the claim bank's `Priority` and `Readiness` fields.
- Baseline files not already in the step's Inputs (e.g., `01_project_baseline/project_brief.md`, `01_project_baseline/key_definitions.md`).

### Tier 4 — Do not pre-load

- `02_topic_history/` — only relevant if the user is revisiting topic choice.
- `99_archive/` — superseded material.
- F-files in `03_literature/` not named in the current step's Canonical files.

### First-run note

If `outputs/` contains only `README.md` (no step outputs yet), the writer is starting the pipeline. This is expected for Step 1. For Step 2 and onward, the prior step's output must already exist before you proceed; if it does not, stop and surface the gap.

### Output discipline

Save your work to the exact path declared in the step's `Output Artifact > File:` line. Do not invent a different filename, and do not write multiple output files for one step. The next agent or the writer will load your output by that exact path.

### Loopback reminder

If a Done Criterion fails because of an upstream decision, see `Iteration and Loopback` below. Do not patch a structural problem in place.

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

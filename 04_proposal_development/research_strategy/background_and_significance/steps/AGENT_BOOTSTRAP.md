# Agent Bootstrap

Read this before starting any step. It defines the baseline context every fresh agent must load, and the protocol for what to pull in on demand.

## Your role on a step

You are running one numbered step in this pipeline. The standing guide at `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` is authoritative; your job is to execute the step, produce its declared output artifact, and stop. Do not redraft the whole B&S subsection. Do not edit the standing guide, `04_proposal_development/claim_bank.md`, `05_bibliography/master_sources.md`, or any `03_literature/` file unless the user explicitly asks.

## Tier 1 — Always load before starting

Load before reading the step's `Task` section:

- The standing guide at `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md`.
- This `AGENT_BOOTSTRAP.md` (you are reading it now — finish before proceeding).
- `README.md` in this folder. Its Cross-Reference Convention, Outputs section, Evidence Protocol pointer, Step Sequence, Iteration and Loopback rules, and Consistency Checks all bind your behavior.
- The current step file (`step_N.md`).
- For each entry under the current step's `Inputs > Prior-step artifacts`:
  - The upstream step file (`step_M.md` for the named prior step) so you understand what produced the artifact.
  - The output file at the path listed in that entry, **if the file exists in `outputs/`**. If the upstream output is missing, stop and flag the gap to the user; do not invent the upstream artifact.

Step 1 has no prior-step artifacts; the guide, this bootstrap, the README, and `step_1.md` are sufficient.

## Tier 2 — Load if this step touches evidence

Steps 3, 4, 6, 7, and 8 invoke the B&S Evidence Retrieval Protocol (see `EVIDENCE_PROTOCOL.md` in this folder). For those steps, also load:

- `04_proposal_development/claim_bank.md` (if not already in Tier 1 Canonical files).

For other steps, the claim bank is a Tier 3 resource.

## Tier 3 — Load on demand only

Do not pre-load these. Reach for them when the step's Task or the Evidence Protocol calls for them:

- F-file syntheses in `03_literature/`. Each step's `Inputs > Canonical files` names the specific files relevant to it; load only those, and only when you need surrounding narrative or `[Mxx]` evidence traces.
- `05_bibliography/master_sources.md` for `[Mxx]` lookups per the Evidence Protocol descent (Q5).
- `05_bibliography/source_evaluations.md` for source-strength judgments not covered by the claim bank's `Priority` and `Readiness` fields.
- Baseline files not already in the step's Inputs (e.g., `01_project_baseline/project_brief.md`, `01_project_baseline/key_definitions.md`).

## Tier 4 — Do not pre-load

- `02_topic_history/` — only relevant if the user is revisiting topic choice.
- `99_archive/` — superseded material.
- F-files in `03_literature/` not named in the current step's Canonical files.

## First-run note

If `outputs/` contains only `README.md` (no step outputs yet), the writer is starting the pipeline. This is expected for Step 1. For Step 2 and onward, the prior step's output must already exist before you proceed; if it does not, stop and surface the gap.

## Output discipline

Save your work to the exact path declared in the step's `Output Artifact > File:` line. Do not invent a different filename, and do not write multiple output files for one step. The next agent or the writer will load your output by that exact path.

## Loopback reminder

If a Done Criterion fails because of an upstream decision, see `Iteration and Loopback` in `README.md`. Do not patch a structural problem in place.

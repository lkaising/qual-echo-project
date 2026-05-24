# Agent Bootstrap

Read this before starting any step. It defines the baseline context every fresh agent must load, the protocol for what to pull in on demand, and the explicit lane separation between the Evidence Protocol and the prose-craft pass.

## Your role on a step

You are running one numbered step in this pipeline. The three Approach standing references at `standing_docs/` are authoritative; your job is to execute the step, produce its declared output artifact, and stop. Do not redraft the whole Aim 1 subsection. Do not edit `standing_docs/understanding_the_approach_section.md`, `standing_docs/testing_workstream_design.md`, `standing_docs/pipeline_design.md`, `04_proposal_development/quality_writing_guide.md`, `04_proposal_development/claim_bank.md`, `05_bibliography/master_sources.md`, or any `03_literature/` file unless the user explicitly asks.

## Tier 1 — Always load before starting

Load before reading the step's `Task` section:

- The three Approach standing references:
  - `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`
  - `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md`
  - `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`
- This `AGENT_BOOTSTRAP.md` (you are reading it now — finish before proceeding).
- `README.md` in this folder. Its Cross-Reference Convention, Outputs section, Evidence Protocol pointer, Step Sequence, Iteration and Loopback rules, and Consistency Checks all bind your behavior.
- The current step file (`step_N.md`).
- For each entry under the current step's `Inputs > Prior-step artifacts`:
  - The upstream step file (`step_M.md` for the named prior step) so you understand what produced the artifact.
  - The output file at the path listed in that entry, **if the file exists in `outputs/`**. If the upstream output is missing, stop and flag the gap to the user; do not invent the upstream artifact.

Step 1 has no prior-step artifacts; the three standing references, this bootstrap, the README, and `step_1.md` are sufficient.

## Tier 2 — Load if this step touches evidence

Steps 3, 4, 6, 7, and 8 invoke the Aim 1 Evidence Retrieval Protocol (see `EVIDENCE_PROTOCOL.md` in this folder). For those steps, also load:

- `04_proposal_development/claim_bank.md`.

For **Step 7** specifically, also load:

- `04_proposal_development/quality_writing_guide.md` (for the prose-craft pass).

For steps other than 7, the quality writing guide is a Tier 3 on-demand resource.

## Tier 3 — Load on demand only

Do not pre-load these. Reach for them when the step's Task or the Evidence Protocol calls for them:

- F-file syntheses in `03_literature/`. Each step's `Inputs > Canonical files` names the specific files relevant to it; load only those, and only when you need surrounding narrative or `[Mxx]` evidence traces.
- `05_bibliography/master_sources.md` for `[Mxx]` lookups per Evidence Protocol Q5.
- `05_bibliography/source_evaluations.md` for source-strength judgments not covered by the claim bank's `Priority` and `Readiness` fields.
- Baseline files not already in the step's Inputs: `01_project_baseline/project_brief.md`, `01_project_baseline/scope_and_non_goals.md`, `01_project_baseline/key_definitions.md`.
- `04_proposal_development/specific_aims/specific_aims.md` for the canonical Aim 1 statement and the framing of Aims 2/3 — load when a step needs to verify Aim 1 prose against the parent Specific Aims document.
- `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md` for the near-final B&S prose — load when a step needs to check that Aim 1 prose does not re-state B&S framing or re-argue the field gap (e.g., during the Step 7 Border pass or the Step 8 compression cut for re-arguing the field gap).
- `04_proposal_development/quality_writing_guide.md` for inline prose questions on steps other than Step 7.

## Tier 4 — Do not pre-load

- `02_topic_history/` — only relevant if the user is revisiting topic choice.
- `99_archive/` — superseded material.
- F-files in `03_literature/` not named in the current step's Canonical files.
- `04_proposal_development/research_strategy/background_and_significance/outputs/` — sibling-section pipeline drafts (per-step outputs from the B&S pipeline). Do not consume into Aim 1. The consolidated near-final B&S draft at `04_proposal_development/research_strategy/background_and_significance/bs_working_draft.md` is a separate artifact and is available via Tier 3 or where a step lists it in its Canonical files.
- `aim_2/outputs/`, `aim_3/outputs/` — other aims' drafts. Do not consume into Aim 1.

## First-run note

If `aim_1/outputs/` contains only `.gitkeep` (no step outputs yet), the writer is starting the pipeline. This is expected for Step 1. For Step 2 and onward, the prior step's output must already exist before you proceed; if it does not, stop and surface the gap.

## Output discipline

Save your work to the exact path declared in the step's `Output Artifact > File:` line. Do not invent a different filename, and do not write multiple output files for one step. The next agent or the writer will load your output by that exact path.

## Lane separation: Evidence Protocol vs. prose-craft pass

`EVIDENCE_PROTOCOL.md` governs evidence fidelity, citation discipline, and claim/source traceability. The Aim-1 verification dimensions (operational-level fidelity, endpoint-definition fidelity, comparator fairness, cross-aim interface check, fallback-feasibility support) live inside the Evidence Protocol.

The prose-craft pass against `04_proposal_development/quality_writing_guide.md` runs in Step 7 only, as a separate sub-pass alongside (not inside) the Evidence Protocol. It governs sentence-level style, compression, clarity, claim sharpness, transition mechanics, and other writing-craft concerns. Do not route prose-craft judgments through the Evidence Protocol, and do not route citation discipline through the prose-craft pass. The two are parallel lanes and must not be conflated.

## Loopback reminder

If a Done Criterion fails because of an upstream decision, see `Iteration and Loopback` in `README.md`. Argument-shape failures route back to Step 2 or Step 5; discipline failures route back to Step 3 or Step 4; surface-level failures stay in the current step. Do not patch a structural problem in place.

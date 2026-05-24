# Approach — Aim 1 Step Pipeline

This folder contains the procedural pipeline for drafting the Aim 1 subsection of the Approach. The pipeline is the per-aim instantiation of `standing_docs/pipeline_design.md` §3 for Aim 1 specifically.

These files are task cards, not draft prose. The three standing references at `standing_docs/` remain authoritative (`standing_docs/understanding_the_approach_section.md` for craft, `standing_docs/testing_workstream_design.md` for the experimental substrate, `standing_docs/pipeline_design.md` for the cross-aim drafting operating system); this folder operationalizes them into the nine ordered Aim-1 steps.

## Agent Bootstrap

Every fresh agent running a step must complete the Agent Bootstrap before starting. It defines the agent's role on a step, the tiered file-loading discipline (Tier 1 always-load, Tier 2 evidence-step additions, Tier 3 on-demand, Tier 4 do-not-pre-load), the first-run note, output discipline, the loopback reminder, and the explicit lane separation between the Evidence Protocol and the prose-craft pass.

See `AGENT_BOOTSTRAP.md` in this folder.

## Cross-Reference Convention

Use stable section references into the standing docs:

- `§N` for a section in a standing doc.
- `§N.X` for a subsection.
- `Drift N` for drift modes in `standing_docs/understanding_the_approach_section.md` §10.
- `Test N` for discipline tests in `standing_docs/understanding_the_approach_section.md` §11.

For the file half of a citation, use `standing_docs/<filename>` (path relative to `/approach/`). Do not use bare filenames for the three standing docs. Do not use line numbers.

## Outputs

Step artifacts are saved as markdown files in the sibling `outputs/` folder (`04_proposal_development/research_strategy/approach/aim_1/outputs/`). File-naming convention is `step_N_<slug>.md`. The Step Sequence table below lists the output file for each step.

## Aim 1 Evidence Retrieval Protocol

The protocol governs how claims, citations, numbers, quotations, comparator names, and caveats reach the Aim 1 draft. It defines the lookup order (`claim_bank.md` → `master_sources.md` → F-file synthesis), the fidelity check that prevents drift between draft phrasing and the F-file, the handling of stale claim_bank entries, the sub-agent delegation rules, and the Aim-1-specific verification dimensions (operational-level fidelity, endpoint-definition fidelity, comparator fairness, cross-aim interface check, fallback-feasibility support).

Full decision tree, sub-agent gate, output discipline, and Aim-1 verification dimensions: see `EVIDENCE_PROTOCOL.md` in this folder.

Steps 3, 4, 6, 7, and 8 must invoke this protocol. Step 4 carries the bulk of the evidence descents; Step 6 lifts from the Step 4 citation budget. If Step 6 needs fresh descents, that is a Step 4 gap — surface it in the draft log and return to Step 4.

The Evidence Protocol and the prose-craft pass against `04_proposal_development/quality_writing_guide.md` are **parallel discipline lanes**. Step 7's prose-craft pass is not routed through the Evidence Protocol. The Evidence Protocol governs evidence fidelity, citation discipline, and claim/source traceability; the prose-craft pass governs sentence-level style, compression, and clarity.

## Step Sequence

| Step | Step card | Output artifact (saved as) |
|---|---|---|
| 1 | `step_1.md` | Aim 1 working brief (`outputs/step_1_working_brief.md`) |
| 2 | `step_2.md` | Canonical anchor lock (`outputs/step_2_anchor_lock.md`) |
| 3 | `step_3.md` | Aim-anatomy map + comparator and fallback skeleton (`outputs/step_3_anatomy_and_comparators.md`) |
| 4 | `step_4.md` | Evidence and operationalization, heavy step (`outputs/step_4_evidence_and_operationalization.md`) |
| 5 | `step_5.md` | Paragraph architecture, figure placement, and load-bearing sentences (`outputs/step_5_paragraph_architecture.md`) |
| 6 | `step_6.md` | Aim 1 draft v0 plus draft log (`outputs/step_6_draft_v0.md`) |
| 7 | `step_7.md` | Audit-and-revision draft (`outputs/step_7_audit_and_revision.md`) |
| 8 | `step_8.md` | Compression plus final checklist (`outputs/step_8_compression_and_checklist.md`) |
| 9 | `step_9.md` | Terminal handoff bundle (`outputs/step_9_handoff_bundle.md`) |

The **mid-pipeline autopsy** between Steps 5 and 6 is a meta-layer artifact, not a numbered step card. It is a forensic critique on the architecture and draft-readiness produced before Step 6 begins. Defects surfaced there route back to the originating step per the loopback rules below.

## Iteration and Loopback

The pipeline is linear in the steady case, but real drafting iterates. If a Done Criterion fails because of a decision made upstream:

- **Argument-shape failures** (Steps 5, 7) usually trace back to Step 2 (canonical anchor) or Step 5 (architecture). Return to that step, fix the upstream output, and re-run forward.
- **Discipline failures** (Steps 7, 8) — scope, comparator, citation — usually trace back to Step 3 (anatomy + comparators) or Step 4 (evidence and operationalization). Return to that step, fix it, and re-run forward.
- **Surface-level failures** (compression, transitions, wording) stay inside the current step.

Do not patch a structural problem in place; the funnel will leak elsewhere.

## Consistency Checks

These are executed as a final pre-submission gate after Step 9.

Before using the pipeline output as proposal material, confirm:

- The cross-aim consistency check from `standing_docs/pipeline_design.md` §6 passes — Aim 1 commitments are consistent with the shared reference layer (platform, phantom, view-adequacy model, diagnostic-quality definition, staged-validation logic) in `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md`.
- The Aim 1 → Aim 2 interface check passes — the Step 9 cross-aim interface spec covers latency envelope, cyclic-handling method choice, stability metric definition, graded-confidence behavior, force-safety inheritance, signal-continuity through-line, same-platform-from-Stage-2-onward, and the per-stage re-confirmation gate.
- The Step 2 canonical anchor reproduces character-for-character across every downstream step.
- No step writes Aim 2, Aim 3, Innovation, or B&S content into Aim 1.

# TEMPORARY: Approach Folder Cleanup Todo

This is a temporary working checklist for cleaning up the `/approach` folder before beginning Aim 1 outputs. Delete this file once items A-D are complete. This file is not standing project documentation and should not be referenced by the final README or pipeline documents.

## A. Harden `testing_workstream_design.md` into a standing reference.

Revise this document so it clearly defines the test system across the project: what the system is, what hardware/system setup is assumed, how the setup changes across phases if relevant, and why that setup creates the right experimental design for the aims. The document should not lock in overly specific Aim X / Part Y method choices, but it should give readers a concrete mental model of the testing environment and avoid vague placeholders that could delay downstream decisions.

Done when: the document can stand alone as the authoritative reference for the testing workstream and no longer reads like a draft awaiting major design decisions.

## B. Generalize and streamline `pipeline_design_notes.md`.

Revise this document so the pipeline is not overly tied to early Aim 1 scoping. It should describe a transferable operating loop that can support Aims 1, 2, and 3 as the project evolves. Remove stall content, temporary scaffolding, and Aim-1-only framing. Reassess the current 10-step structure: steps 1-5 likely remain, while steps 6-10 should be consolidated where adjacent steps share inputs, outputs, decisions, or ownership.

Done when: the pipeline reads as the canonical cross-aim process, with a reduced and more durable step structure.

## C. Replace the `/approach` README with a concise standing README.

Rewrite the README so it functions as a proper folder guide rather than a todo list. It should explain what the `/approach` folder contains, how the documents relate to each other, and how future agents/readers should use the folder. The README should be written to remain valid through Aim 3 and should not include temporary cleanup notes.

Done when: the README is concise, stable, and clearly sets up the next move: building the Aim 1 pipeline.

## D. Build the Aim 1 pipeline structure only.

After the cleanup documents are stable, create the Aim 1 pipeline operating structure: infra files plus ordered step cards under `steps/`, including `README.md`, `AGENT_BOOTSTRAP.md`, `EVIDENCE_PROTOCOL.md`, and `step_1.md` through `step_N.md`, where `N` reflects the consolidated pipeline count from item B. Build the Aim 1 pipeline structure end-to-end before repeating the same structure for Aims 2 and 3.

Done when: Aim 1 has a complete pipeline scaffold ready for use, but no Aim 1 outputs have been started.

## E. Hold.

Do not begin Aim 1 outputs yet.

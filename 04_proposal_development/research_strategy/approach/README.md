# Approach — Folder Guide

**File:** `04_proposal_development/research_strategy/approach/README.md`

**Role:** Folder-level guide for the Approach subsection of the Research Strategy. Names what lives in `/approach/`, how the standing references relate, where each kind of question is answered, and how the per-aim drafting pipelines are organized. Read this first when entering the folder.

**This document is:** a navigation aid for the `/approach/` folder. **This document is not:** a standing reference itself (those live in `standing_docs/`), a craft guide (`standing_docs/understanding_the_approach_section.md`), a cross-aim experimental-design spec (`standing_docs/testing_workstream_design.md`), a per-aim drafting-pipeline build-reference (`standing_docs/pipeline_design.md`), or a project-state tracker.

**Date:** 2026-05-24.

---

## 1. What's in this folder

| File / directory | Role |
|---|---|
| `standing_docs/` | The three standing reference documents (craft guide, cross-aim experimental design, drafting-pipeline build reference). See §2 for how they relate. |
| `standing_docs/understanding_the_approach_section.md` | Craft guide for the Approach genre and project-tailored notes — what an Approach subsection must do, the five-move aim anatomy, the drift modes to police, and the discipline tests applied during audit. |
| `standing_docs/testing_workstream_design.md` | Cross-aim experimental design — how the data each aim's endpoints require is physically produced across the staged validation chain, with shared assumptions, hardware/substrate constraints, the signal-continuity through-line, and cross-aim consistency commitments. |
| `standing_docs/pipeline_design.md` | Cross-aim build reference for the per-aim drafting pipelines — the four-layer pipeline object, operating principles, the 9-step skeleton, per-aim decision slots, risk lessons, and the `aim_N/steps/` infrastructure-files spec. |
| `aim_1/`, `aim_2/`, `aim_3/` | Per-aim drafting pipelines. Each contains `steps/` (infrastructure files plus ordered step cards) and `outputs/` (one artifact per step). |

## 2. How the documents relate

The three standing reference documents in `standing_docs/` address different layers of the Approach work. `standing_docs/understanding_the_approach_section.md` defines the *genre* — what an Approach subsection must communicate and the discipline that keeps it from sliding into Background-and-Significance or Innovation work. `standing_docs/testing_workstream_design.md` defines the *experimental substrate* shared across aims — the staged validation chain, hardware and substrate constraints, and the signal-continuity rules that bind Aims 1, 2, and 3 into one argument rather than three disconnected prototypes. `standing_docs/pipeline_design.md` defines the *drafting operating system* — the layered pipeline object and step skeleton that each per-aim pipeline instantiates. Each `aim_N/` is the per-aim instantiation: where the actual drafting work happens, cross-referencing the three standing documents rather than redefining them.

## 3. How to use the folder (read this first)

Entry points by intent:

- **Reading the Approach genre / craft.** Start with `standing_docs/understanding_the_approach_section.md`.
- **Understanding the experimental setup that produces data across aims.** Go to `standing_docs/testing_workstream_design.md`, especially §A (staged spine) and §B (per-aim interface map).
- **Building or running a per-aim drafting pipeline.** Go to `standing_docs/pipeline_design.md`, especially §3 (step skeleton + the `aim_N/steps/` infrastructure-files spec).
- **Sourcing claims, citations, or endpoint operationalization.** Use `claim_bank.md` in `04_proposal_development/` — the canonical home for claims and operationalization answers, outside this folder.

## 4. Per-aim pipeline structure

Per-aim drafting work happens under `aim_N/`, built according to `standing_docs/pipeline_design.md` §3. Each `aim_N/` follows the same shape: `aim_N/steps/` holds three infrastructure files — `README.md`, `AGENT_BOOTSTRAP.md`, and `EVIDENCE_PROTOCOL.md` — plus ordered step cards (`step_1.md` … `step_N.md`); `aim_N/outputs/` holds one artifact per step. The infrastructure files' contracts are defined in `standing_docs/pipeline_design.md` §3. The `README.md` inside each `aim_N/steps/` is that aim's local operating index and is what a fresh agent reads to run a step; this top-level README does not duplicate that content.

# Approach — Folder Guide

**File:** `04_proposal_development/research_strategy/approach/README.md`

**Role:** Folder-level guide for the Approach subsection of the Research Strategy. Names what lives in `/approach/`, how the standing references relate, and where each kind of question is answered. Read this first when entering the folder.

**This document is:** a navigation aid for the `/approach/` folder. **This document is not:** a standing reference itself (those live in `standing_docs/`), a craft guide (`standing_docs/understanding_the_approach_section.md`), a cross-aim experimental-design spec (`standing_docs/testing_workstream_design.md`), the drafting pipeline (`standing_docs/pipeline_philosophy.md` and `standing_docs/phase_briefs/`), or a project-state tracker.

---

## 1. What's in this folder

| File / directory | Role |
|---|---|
| `standing_docs/` | The authoritative reference documents for Approach drafting. See §2. |
| `standing_docs/pipeline_philosophy.md` | The authoritative reference for how each aim's Approach subsection is drafted. Defines the six phases, the locked principles that bind every phase, the two-environment distinction, sub-agent patterns, the within-phase audit, and the doc set. |
| `standing_docs/phase_briefs/` | The six self-contained phase briefs that implement the pipeline. One brief per phase: Decision Lock, Evidence Consolidation, Prose Build, Structural Coherence, Reader Polish, Cross-Aim Handoff. Each brief is enough for an agent to run that phase. |
| `standing_docs/understanding_the_approach_section.md` | Craft guide for the Approach genre and project-tailored notes — what an Approach subsection must do, the five-move aim anatomy, the drift modes to police, the discipline tests applied during the Structural Coherence phase, and the §14 project-tailored reference layer. |
| `standing_docs/testing_workstream_design.md` | Cross-aim experimental design — how the data each aim's endpoints require is physically produced across the staged validation chain, with shared assumptions, hardware and substrate constraints, the signal-continuity through-line, and cross-aim consistency commitments. |
| `aim_1/`, `aim_2/`, `aim_3/` | Per-aim execution folders. See §4. |

## 2. How the documents relate

The four standing references in `standing_docs/` cover four different layers of the Approach work.

`standing_docs/pipeline_philosophy.md` defines the *drafting pipeline* — the six phases an aim's Approach subsection runs through, the principles that bind every phase, and the two-environment distinction (curated env for most phases; full project env for Evidence Consolidation, which needs `03_literature/`). Each phase brief in `phase_briefs/` implements one phase of this pipeline and is self-contained enough for an agent to run that phase without opening the philosophy doc.

`standing_docs/understanding_the_approach_section.md` defines the *genre* — what an Approach subsection must communicate and the discipline that keeps it from sliding into Background-and-Significance or Innovation work. The Structural Coherence phase reads this doc as its audit corpus.

`standing_docs/testing_workstream_design.md` defines the *experimental substrate* shared across aims — the staged validation chain, hardware and substrate constraints, and the signal-continuity rules that bind Aims 1, 2, and 3 into one argument rather than three disconnected prototypes. The Decision Lock, Evidence Consolidation, and Cross-Aim Handoff phases all consult this doc.

Each `aim_N/` folder is where the actual drafting work for that aim lands. It does not redefine any of the standing references; it instantiates the pipeline against them.

## 3. How to use the folder

Entry points by intent:

- **Reading the drafting pipeline.** Start with `standing_docs/pipeline_philosophy.md`. For a specific phase's procedure, open the corresponding brief in `standing_docs/phase_briefs/`.
- **Reading the Approach genre and craft.** Start with `standing_docs/understanding_the_approach_section.md`.
- **Understanding the experimental setup that produces data across aims.** Go to `standing_docs/testing_workstream_design.md`, especially §A (staged spine) and §B (per-aim interface map).
- **Sourcing claims, citations, or endpoint operationalization.** Use `claim_bank.md` in `04_proposal_development/` as a starting-point index, then follow its pointers into `03_literature/`. The literature reviews are ground truth; the claim bank is the index.
- **Running a phase for a specific aim.** Open the phase brief and the relevant aim folder.

## 4. Per-aim folder structure

Each aim folder holds the locked deliverables of each phase plus working notes.

For Aims 2 and 3, the folder structure follows the six-phase pipeline:

```
aim_N/
├── phase_1/
│   ├── decisions.md             (Phase 1's locked unified decisions doc)
│   └── working_notes/           (per-cluster working notes; non-authoritative)
├── phase_2/
│   └── structured_fragments.md  (Phase 2's locked structured fragments)
├── phase_3/
│   └── draft.md                 (Phase 3's locked draft)
├── phase_4/
│   └── revised_draft.md         (Phase 4's locked revised draft)
├── phase_5/
│   └── near_final_draft.md      (Phase 5's locked near-final draft)
└── phase_6/
    ├── interface_spec.md        (Phase 6's interface spec for the next aim)
    ├── objections.md            (Phase 6's reviewer objection list)
    └── spoken_card.md           (Phase 6's spoken summary)
```

`aim_1/` was drafted under an earlier pipeline. Its `aim_1_working_draft.md`, `steps/`, `outputs/`, and `mid_pipeline_autopsy.md` are preserved as authoritative for Aim 1. Aim 1's near-final draft (`aim_1_working_draft.md`) serves as the working draft Aims 2 and 3 inherit from.

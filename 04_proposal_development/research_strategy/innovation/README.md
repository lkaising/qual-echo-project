# Innovation — Folder Guide

**File:** `04_proposal_development/research_strategy/innovation/README.md`

**Role:** Folder-level guide for the Innovation subsection of the Research Strategy. Names what lives in `/innovation/`, how the standing references relate, and where each kind of question is answered. Read this first when entering the folder.

**This document is:** a navigation aid for the `/innovation/` folder. **This document is not:** the genre reference (`standing_docs/understanding_the_innovation_section.md`), the drafting pipeline (`standing_docs/pipeline.md` and `standing_docs/phase_briefs/`), or a project-state tracker.

---

## 1. What's in this folder

| File / directory | Role |
|---|---|
| `standing_docs/understanding_the_innovation_section.md` | The authoritative genre reference — what Innovation must communicate, the three moves, the types of innovation, the credibility-anchor and aim-trace requirements, the failure modes, and the "so what?" test. The audit corpus for Phase 3. |
| `standing_docs/pipeline.md` | The reduced three-phase pipeline definition. States the phases, the principles that bind them, the 6→3 fold from the Approach pipeline, and what is deliberately dropped. |
| `standing_docs/phase_briefs/` | The three self-contained phase briefs that implement the pipeline. One brief per phase: Frame & Evidence Lock, Prose Build, Coherence/Polish/Compress. Each brief is enough for an agent to run that phase. |
| `phase_1/`, `phase_2/`, `phase_3/` | Per-phase execution folders holding each phase's locked deliverable. |

## 2. How the documents relate

The Innovation subsection is short (one page; ~500–650 words), so its pipeline is a reduced fold of the six-phase Approach pipeline rather than a parallel construction.

`standing_docs/understanding_the_innovation_section.md` defines the *genre* — what an Innovation subsection must do and the discipline that keeps it from sliding into Significance (re-arguing the burden) or Approach (previewing protocols). Phase 3 reads this doc as its audit corpus, the way the Approach pipeline's Structural Coherence phase reads its genre guide.

`standing_docs/pipeline.md` defines the *drafting pipeline* — the three phases this subsection runs through and the principles that bind them. Each phase brief in `phase_briefs/` implements one phase and is self-contained enough to run without opening the pipeline doc.

## 3. How to use the folder

Entry points by intent:

- **Reading the Innovation genre and craft.** Start with `standing_docs/understanding_the_innovation_section.md`.
- **Reading the drafting pipeline.** Start with `standing_docs/pipeline.md`. For a specific phase's procedure, open the corresponding brief in `standing_docs/phase_briefs/`.
- **Sourcing claims, comparators, or citations.** Use `claim_bank.md` in `04_proposal_development/` as a starting-point index, then follow its pointers into `03_literature/`. The comparator synthesis at `03_literature/06_competitors_and_prior_systems/` is the primary source for distinctiveness positioning. The literature reviews are ground truth; the claim bank is the index.
- **Running a phase.** Open the phase brief and the relevant `phase_N/` folder.

## 4. Per-phase folder structure

Each phase folder holds the locked deliverable of that phase:

```
innovation/
├── phase_1/
│   └── frame_and_evidence_lock.md   (Phase 1's locked claims, comparators, and evidence)
├── phase_2/
│   └── draft.md                     (Phase 2's locked draft)
└── phase_3/
    └── near_final_draft.md          (Phase 3's locked near-final draft)
```

Locking a phase means committing its deliverable to git with a conventional message (for example, "Lock Innovation Phase 1 deliverable"). The phase agent does not handle the commit; the user does.

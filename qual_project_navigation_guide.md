# Qual Project Navigation Guide

## Purpose of this document

This file is the **navigation guide** for the qualifying exam project.

It explains:
- how the project folder structure is organized,
- what each folder is for,
- what kinds of files belong in each folder,
- and how to decide where a new file should go.

This document is not meant to enforce a rigid structure. The folder layout may change as the project develops. This guide should be treated as a **standing reference** for the project's folder logic, file-placement conventions, and structural principles.

---

## How to use this guide

When placing a file, determine its organizational function:

1. Does it **govern** the project? (rules, constraints, deadlines) → `00_admin/`
2. Does it **define** the project? (framing, scope, hypothesis) → `01_project_baseline/`
3. Does it **document decision history**? (topic selection rationale, prior alternatives) → `02_topic_history/`
4. Does it **support the proposal as evidence**? (literature, paper notes, evidence synthesis) → `03_literature/`
5. Does it **contribute directly to proposal writing**? (drafts, outlines, figures) → `04_proposal_development/`
6. Does it **manage references**? (bibliographies, citation tracking) → `05_bibliography/`
7. Does it belong in **preserved storage**? (superseded, outdated, or inactive material) → `99_archive/`

For detailed placement guidance, see [How to decide where a new file should go](#how-to-decide-where-a-new-file-should-go).

---

## Organizing philosophy

The project is organized by **functional role**. Each folder corresponds to a distinct organizational function:

- **Governing materials** — the rules and constraints the qualifier must satisfy.
- **Project-defining materials** — the authoritative description of the project's framing, scope, and claims.
- **Decision history** — the rationale and comparison work behind the topic choice.
- **Supporting evidence** — the structured literature and evidence base for the proposal.
- **Proposal-writing materials** — drafts, outlines, figures, and section-level writing.
- **Reference management** — citation tracking and bibliography files.
- **Preserved archival materials** — material retained for reference but separated from the working structure.

This separation keeps each folder's purpose distinct and makes file placement straightforward.

---

## Folder structure

```text
qual_echo_project/
├── 00_admin/
├── 01_project_baseline/
├── 02_topic_history/
│   ├── decision_memos/
│   └── archived_alternatives/
├── 03_literature/
│   ├── 01_significance/
│   ├── 02_current_field/
│   ├── 03_core_research_gap/
│   ├── 04_methods_and_control/
│   ├── 05_validation_models/
│   ├── 06_competitors_and_prior_systems/
│   ├── 07_methods_extraction/
│   └── 08_hardware_and_system_architecture/
├── 04_proposal_development/
│   ├── specific_aims/
│   ├── research_strategy/
│   ├── figures/
│   └── outlines/
├── 05_bibliography/
└── 99_archive/
```

This tree is a framework. It may be extended or refined when the logic of the project requires it.

---

## Folder-by-folder guide

## `00_admin/`

### Purpose
Holds **stable administrative and structural reference material** for the Rutgers BME qualifying exam.

### What belongs here
- Program rules.
- Qualifier format notes.
- Page limits.
- Deadlines.
- Committee expectations.
- Exam logistics.
- Official or semi-official reference notes.

### What does not belong here
- Topic brainstorming.
- Literature summaries.
- Draft proposal writing.
- Planning notes.

### Why this folder matters
This folder acts as the **constraint center** for the project. These files define the boundaries the proposal must satisfy.

---

## `01_project_baseline/`

### Purpose
Contains the **core files that define the project's framing, scope, central claims, and governing conceptual statements**.

### What belongs here
- Framing and scope statements.
- Central hypothesis and problem statement.
- Scope boundaries and non-goals.
- Key definitions.
- Validation strategy summaries.
- Any concise document whose purpose is to say what the project is and is not.

### What does not belong here
- Raw paper notes.
- Deep literature extraction.
- Alternative topic analyses.
- Archived brainstorming from prior framings.

### Why this folder matters
This is the **single source of truth** for the project. If you need to recall what the project is, this is where you look first. Files here should be kept small in number and authoritative in content.

---

## `02_topic_history/`

### Purpose
Preserves the **decision rationale, comparative analysis, and alternative directions** considered during project definition.

Topic-comparison work may contain reasoning, language, and literature that helps justify the project's direction. This folder keeps that material accessible without allowing it to interfere with the primary project structure.

### Subfolders

#### `decision_memos/`
For documents that compare candidate topics and explain the rationale behind the project direction.

Examples:
- Topic comparison writeups.
- Decision summaries.
- Files arguing for or against different qual directions.
- Structured notes documenting how the topic was defined.

#### `archived_alternatives/`
For documents focused on topics that were considered but not pursued.

Examples:
- Alternative topic analyses.
- Concept notes for directions not pursued.
- Superseded topic explorations.

### What does not belong here
- Project-defining framing documents (those belong in `01_project_baseline/`).
- Proposal writing.
- Literature review files that support the proposal (those belong in `03_literature/`).

### Why this folder matters
This folder preserves prior reasoning and alternatives **without allowing them to clutter the primary project folders**.

---

## `03_literature/`

### Purpose
Contains the **structured evidence base** supporting the proposal.

The literature here should serve a defined role in the proposal argument, not function as general paper storage.

### Organizing principle
Papers and notes should be grouped by **proposal function** — the role they play in supporting the argument — not by source or date.

### Subfolders

#### `01_significance/`
For literature supporting the importance of the problem.

Examples:
- Workforce constraints.
- Access disparities.
- Operator dependence.
- Ergonomic burden.
- Need for broader access to the relevant imaging modality.

#### `02_current_field/`
For literature describing the state of the field in relevant domains.

#### `03_core_research_gap/`
For literature and notes that clarify what is still missing.

Examples:
- Gaps in closed-loop acquisition robustness.
- Failure to generalize across patient variability.
- Weak diagnostic-quality feedback metrics.
- Difficulty maintaining imaging views under real-world conditions.

#### `04_methods_and_control/`
For papers related to control, sensing, optimization, image feedback, quality assessment, autonomy/shared autonomy, and robotics methods that may support the proposal.

#### `05_validation_models/`
For notes and papers related to validation strategies.

Examples:
- Phantom studies.
- Bench studies.
- Volunteer feasibility studies.
- Simulation or controlled model systems.

#### `06_competitors_and_prior_systems/`
For prior systems that the proposal may need to compare against or position itself relative to.

#### `07_methods_extraction/`
For methods-extraction notes that pull reproducible methodological detail from a curated pool of prior systems. These are engineering reference notes, not field surveys or competitive positioning, and they feed Aim methodology design in the Approach section.

Examples:
- Endpoint definitions and measurement procedures.
- Instrumentation choices and statistical analysis.
- Replication structure, supervision protocols, and safety procedures.

#### `08_hardware_and_system_architecture/`
For hardware-and-architecture notes that pull per-system hardware and system-architecture detail from a curated pool of prior systems. These notes feed the system-design and architecture-matrix sections of Aim 2 and Aim 3.

Examples:
- Robotic platform, force/torque sensing, ultrasound system interface.
- Real-time control stack and inference compute.
- Time synchronization and safety architecture.

### What does not belong here
- Draft proposal writing.
- Administrative notes.
- Topic material unrelated to the proposal direction.

### Why this folder matters
This is where the evidence base becomes structured enough to support proposal writing. Keeping literature organized by proposal function prevents it from becoming a junk drawer.

---

## `04_proposal_development/`

### Purpose
Contains **proposal-writing materials, structured outlines, and figure-development files** for the qualifying exam submission.

### Subfolders

#### `specific_aims/`
For drafts, outlines, versions, and notes related to the Specific Aims page.

#### `research_strategy/`
For the main proposal body.

This may include section-level work such as:
- Significance.
- Innovation.
- Approach.
- Preliminary structure notes.
- Risks and alternatives.

#### `figures/`
For proposal figures, concept diagrams, visual schematics, tables, and figure notes.

#### `outlines/`
For high-level structure documents, writing plans, paragraph maps, and section skeletons.

### What does not belong here
- Unsorted raw literature notes.
- Exam policy files.
- Topic comparison archives.

### Why this folder matters
This folder contains the written and visual materials developed for the qualifying exam submission.

---

## `05_bibliography/`

### Purpose
Reference management for the qualifying-exam project. Holds the project's authoritative bibliography, the active cleanup state for it, and the placeholder for any future source-centric annotations.

### What belongs here
- `master_sources.md` — the deduplicated single source of truth for every cited work. Each entry carries stable handles (`[Mxx]` and citekey), a `type` value, a `tier` per provenance, and full bibliographic detail with a multi-ID block (DOI, arXiv, PMID, URL). Every literature note in `03_literature/` defers to this file for canonical metadata.
- `citation_todo.md` — active citation cleanup tasks and proposal-facing citation decisions only.
- `annotated_bibliography.md` — sidelined for now per `05_bibliography/master_citation_system_comprehensive_plan.md` §2; revisit when a source-centric annotation format is defined (see the Optional section of `citation_todo.md`).
- `master_citation_system_comprehensive_plan.md` — the design document that governs how `master_sources.md` is built, indexed, and maintained.

### Why this folder matters
Separating **citation control** from **knowledge gathering** keeps both activities cleaner. The master list also decouples canonical metadata from per-note display, so future re-ordering, renumbering, or splitting of literature notes does not invalidate citations elsewhere in the project.

---

## `99_archive/`

### Purpose
Stores material that should be preserved but is not part of the working folder structure.

### What belongs here
- Raw dumps.
- Outdated outlines.
- Superseded versions.
- Old notes that may still be worth keeping.
- Documents no longer serving a role in the working structure.

### Why this folder matters
Archiving reduces clutter without forcing you to delete potentially useful work.

---

## How to decide where a new file should go

**If the file governs the project** (rules, deadlines, qualifier structure):
→ `00_admin/`

**If the file defines the project** (framing, scope, hypothesis, problem statement):
→ `01_project_baseline/`

**If the file documents decision history** (topic selection rationale, comparison of alternatives):
→ `02_topic_history/`

**If the file supports the proposal as evidence** (paper summary, evidence extraction, literature synthesis):
→ `03_literature/`, filed under the subfolder matching its proposal function.

**If the file contributes to proposal writing** (drafts, outlines, figures):
→ `04_proposal_development/`

**If the file manages references** (bibliography, citation tracking):
→ `05_bibliography/`

**If the file belongs in preserved storage** (superseded, outdated, or no longer serving a working role):
→ `99_archive/`

---

## Organizational principles

1. **Prefer one clear home for each file.**
   Avoid storing the same kind of content in multiple places.

2. **Separate by function, not by recency.**
   Decision-history documents and evidence documents serve different roles even if they were created around the same time.

3. **Do not let literature become a junk drawer.**
   Literature should be organized by its role in supporting the proposal.

4. **Keep the project baseline small and authoritative.**
   This folder should contain the clearest statements of what the project is.

5. **Archive aggressively, not destructively.**
   If something no longer serves a role in the working structure, move it to `99_archive/` rather than deleting it.

6. **Extend the structure when the logic requires it.**
   New folders and subfolders can be added when a new functional category emerges.

---

## Maintenance

Update this guide whenever folder definitions, placement rules, or major structural conventions change.

A useful standard:

> This document should always explain the project clearly enough that you can return to it after time away and immediately understand how things are organized.

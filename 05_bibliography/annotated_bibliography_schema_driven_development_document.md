# Schema-Driven Development Document: `annotated_bibliography.md`

**Target file:** `05_bibliography/annotated_bibliography.md`
**Related files:**
- `05_bibliography/master_sources.md`
- `05_bibliography/source_evaluations.md`
- `01_project_baseline/scope_and_non_goals.md`
- Literature-review files F1–F8 under `03_literature/`

---

## 1. Purpose

`annotated_bibliography.md` is a project-internal source-use guide for the qualifying-exam project on closed-loop robotic transthoracic echocardiography acquisition.

Its purpose is to briefly explain how each source in `master_sources.md` is being used inside the project argument.

The document should answer one practical drafting question:

> Why is this source here, what does it support, and how does it advance the proposal argument?

It is not intended to summarize every paper in full. It is also not intended to rank sources, audit metadata, or duplicate the master source file.

---

## 2. Project Context

The qualifying-exam project investigates whether integrating real-time image-quality feedback with adaptive robotic force-pose control can enable reliable closed-loop attainment and maintenance of a defined subset of standard TTE views under realistic acquisition constraints.

The annotated bibliography must stay aligned with the project’s scope boundaries: bounded/shared autonomy, defined-view coverage, acquisition-side engineering endpoints, staged validation, no sonographer-replacement claim, no full-autonomy claim, no all-view claim, and no clinical-deployment claim. These boundaries are already defined in `scope_and_non_goals.md` and should govern the wording of all annotations. :contentReference[oaicite:0]{index=0}

---

## 3. Source-of-Truth Hierarchy

The annotated bibliography should not become an independent metadata database. It should pull information from existing project files according to the following hierarchy.

### 3.1 `master_sources.md`

`master_sources.md` is the single source of truth for citation identity and provenance. It defines stable master numbers, citekeys, source types, local citation locations, tiers, and file shortcodes. It also explicitly states that `Cited in` should be used to trace where a source appears in the literature-review corpus. :contentReference[oaicite:1]{index=1}

Use `master_sources.md` for:

- `[Mxx]`
- `citekey`
- `Cited in`
- local citation numbers
- file shortcodes F1–F8

Do not duplicate from `master_sources.md`:

- full citation
- DOI
- source type
- metadata notes
- tier values, unless needed during drafting but not in final annotation

### 3.2 `source_evaluations.md`

`source_evaluations.md` is the source for the assigned `Project role`. It contains each source’s role, relevance score, reuse score, source-strength score, total score, and notes. For `annotated_bibliography.md`, only the `role` field should be carried forward. The scoring fields should not appear in the annotated bibliography. :contentReference[oaicite:2]{index=2}

Use `source_evaluations.md` for:

- `Project role`

Do not include from `source_evaluations.md`:

- relevance score
- reuse score
- source-strength score
- total score
- ranking tables
- scoring notes, unless the content is needed indirectly to understand the source’s role

### 3.3 Literature-review files F1–F8

Use the literature-review files to determine the actual project use of each source.

For each source, inspect the local paragraph, source-map row, or claim cluster in the files where the source is cited.

Use those files to write:

- `Paper-specific support`
- `Project-specific use`

The annotation should be based only on the project text, not external lookup.

---

## 4. Locked Design Decisions

### 4.1 Include `Project role`

`Project role` should be included because the roles have already been assigned in `source_evaluations.md`, and they provide a useful interpretive layer for the annotated bibliography.

The field should be copied exactly from `source_evaluations.md`.

Allowed role values:

- `Direct project anchor`
- `Supporting technical method`
- `Validation / phantom / simulation`
- `Clinical / significance`
- `Field landscape / background`

### 4.2 Include `Cited in`

`Cited in` should be preserved even though it already appears in `master_sources.md`.

Reason: the annotated bibliography should allow fast navigation from source-use explanation back to the literature-review sections where the source is used.

### 4.3 Include `Paper-specific support`

This field should explain what the source itself is being used to show in the project text.

It should be one sentence maximum.

### 4.4 Include `Project-specific use`

This field should explain how the source advances the proposal argument.

It should be one sentence maximum.

Any necessary claim-limiting language should be folded into this sentence rather than placed in a separate boundary field.

### 4.5 Do not include `Boundary note`

Do not include `Boundary note`, either required or optional.

Reason: optional fields tend to become fake-required fields during agent generation. If included, agents are likely to fill the field for every source, making the document longer and less useful.

Boundary discipline should instead be handled through careful wording inside `Project-specific use` when necessary.

### 4.6 Do not include citation metadata or scores

Do not include:

- full citation
- citation pointer
- source type
- DOI
- relevance score
- reuse score
- source-strength score
- total score
- ranking
- metadata-audit notes

Those belong in `master_sources.md` or `source_evaluations.md`, not in `annotated_bibliography.md`.

---

## 5. Final Annotation Schema

Each source entry must follow this exact schema:

```md
## [Mxx] `citekey`

**Project role:** <role copied exactly from source_evaluations.md>
**Cited in:** <file shortcode(s) and local citation number(s) copied from master_sources.md>

**Paper-specific support:**
<One sentence stating what the source is used to show in the project text.>

**Project-specific use:**
<One sentence stating how the source advances the proposal argument, including claim-limiting language only when necessary.>
````

No additional fields should be added.

---

## 6. Field Definitions

### 6.1 Heading

The heading identifies the source by stable master number and citekey.

Format:

```md
## [M84] `shida2025navigation`
```

Rules:

* Use the master number from `master_sources.md`.
* Use the citekey from `master_sources.md`.
* Do not include paper title in the heading.
* Do not reorder master numbers unless the whole document is intentionally reorganized.

### 6.2 `Project role`

Definition:

The assigned argumentative role of the source within the project.

Format:

```md
**Project role:** Direct project anchor
```

Rules:

* Copy exactly from `source_evaluations.md`.
* Do not invent new roles.
* Do not include relevance, reuse, source-strength, or total scores.
* Do not explain the role in this field.

### 6.3 `Cited in`

Definition:

The file shortcode and local citation number where the source appears in the literature-review corpus.

Format:

```md
**Cited in:** F6 [4], F7 [4], F8 [5]
```

Rules:

* Copy from `master_sources.md`.
* Preserve local citation numbers.
* Use file shortcodes, not full file paths.
* If a source is cited in multiple files, list all file-local citation locations.
* If `master_sources.md` changes, update this field.

### 6.4 `Paper-specific support`

Definition:

A one-sentence explanation of what the paper/source is used to show.

This should be source-facing.

Good pattern:

```md
Shows that <method/system/evidence> has been demonstrated in <specific context>, with <important limitation or scope if needed>.
```

Rules:

* Maximum one sentence.
* Use project-text evidence only.
* Do not summarize the whole paper.
* Do not add external facts.
* Do not include proposal implications here.
* Do not overstate beyond how the project text uses the source.

### 6.5 `Project-specific use`

Definition:

A one-sentence explanation of how the source supports the project’s argument.

This should be proposal-facing.

Good pattern:

```md
Supports the proposal’s claim that <project-relevant argument>, while keeping the contribution focused on <bounded niche if needed>.
```

Rules:

* Maximum one sentence.
* Explain the source’s role in the project logic.
* Include claim-limiting language here only when needed.
* Do not create a separate boundary note.
* Do not turn this into a mini literature-review paragraph.

---

## 7. Example Entry

```md
## [M84] `shida2025navigation`

**Project role:** Direct project anchor
**Cited in:** F6 [4], F7 [4], F8 [5]

**Paper-specific support:**
Shows that deep reinforcement learning has been used for robotic TTE navigation and heart-component search under rib-, lung-, and anatomy-related local-solution constraints.

**Project-specific use:**
Positions the proposal against existing TTE navigation work by defining the remaining contribution as closed-loop diagnostic-view attainment and maintenance with image-quality-guided force-pose robustness endpoints.
```

This example is intentionally compact. It avoids source metadata, scores, and a separate boundary note.

---

## 8. Construction Workflow

### Step 1 — Start from `master_sources.md`

Work in master-number order.

For each source, copy:

* `[Mxx]`
* `citekey`
* `Cited in`

Do not copy full citation metadata.

### Step 2 — Add `Project role`

Open `source_evaluations.md`.

For each `[Mxx]`, copy the assigned role exactly.

Do not copy the score columns.

### Step 3 — Inspect citing locations

For each source, inspect the literature-review files listed under `Cited in`.

Look for:

* the paragraph where the citation appears
* the local claim being supported
* source-map rows, if present
* claim-risk or caution language, if present
* whether the source is being used as primary, supporting, or background evidence

The final annotation should reflect the actual project use, not just the paper title.

### Step 4 — Draft `Paper-specific support`

Write one sentence explaining what the source is being used to show.

The sentence should be concrete enough to distinguish the source from adjacent papers.

### Step 5 — Draft `Project-specific use`

Write one sentence explaining how the source advances the proposal argument.

When a source is easy to overclaim, include the limiting logic in this sentence.

### Step 6 — Quality-control the entry

Before finalizing each entry, check:

* Does the heading match `master_sources.md`?
* Does `Project role` match `source_evaluations.md`?
* Does `Cited in` match `master_sources.md`?
* Is `Paper-specific support` one sentence?
* Is `Project-specific use` one sentence?
* Is there any hidden score, ranking, or metadata duplication?
* Does the entry stay within project scope boundaries?
* Does the entry avoid external lookup?
* Does the entry avoid claiming more than the project text supports?

---

## 9. Writing Rules

### 9.1 Style

Annotations should be:

* concise
* functional
* project-facing
* claim-aware
* easy to scan
* written in plain academic prose

### 9.2 Length

Each entry should usually be 4–7 lines total.

The two explanatory fields must each be one sentence maximum.

### 9.3 Voice

Use direct verbs:

* Shows
* Supports
* Establishes
* Positions
* Grounds
* Helps justify
* Provides evidence for
* Distinguishes
* Contextualizes

Avoid vague verbs:

* Discusses
* Talks about
* Mentions
* Relates to
* Is about

### 9.4 Claim discipline

Annotations must preserve the project’s bounded scope.

Do not imply:

* fully autonomous clinical echocardiography
* sonographer replacement
* all-view TTE coverage
* all-patient generalization
* clinical deployment readiness
* clinical-outcome improvement
* that robotic ultrasound is absent from the field
* that cardiac robotic acquisition is absent from the field
* that one source proves the full proposal

The project’s contribution should remain framed as closed-loop perception-control integration for selected TTE view attainment and maintenance under realistic acquisition constraints.

---

## 10. Explicit Non-Goals

`annotated_bibliography.md` must not become:

1. A second `master_sources.md`
2. A full citation list
3. A source metadata audit
4. A reference ranking file
5. A literature review
6. A paper-by-paper summary database
7. A place for external source lookup
8. A place to introduce new claims
9. A place to preserve reference scores
10. A place for optional boundary notes that become bloated required fields

---

## 11. Relationship to Other Bibliography Files

### `master_sources.md`

Role: citation identity, provenance, and metadata.

`annotated_bibliography.md` depends on it but does not duplicate it.

### `source_evaluations.md`

Role: reference scoring, role assignment, and ranking.

`annotated_bibliography.md` uses only the assigned role.

### `citation_todo.md`

Role: active citation-cleanup tasks.

`annotated_bibliography.md` should not contain unresolved metadata tasks.

---

## 12. Agent Instructions for Creating the File

When assigning this task to an agent, use the following rules:

1. Work only from project files.
2. Do not perform external lookup.
3. Use `master_sources.md` for master numbers, citekeys, and `Cited in`.
4. Use `source_evaluations.md` only for `Project role`.
5. Use the cited literature-review files to determine source use.
6. Do not include scores.
7. Do not include full citations.
8. Do not include source type.
9. Do not include a `Boundary note` field.
10. Keep `Paper-specific support` to one sentence.
11. Keep `Project-specific use` to one sentence.
12. Do not add new schema fields.
13. Do not rewrite other bibliography files.
14. Do not update citation metadata.
15. Do not introduce claims that are not already present in the project text.

---

## 13. Validation Checklist for the Completed File

A completed `annotated_bibliography.md` is acceptable only if:

* Every entry has exactly four fields: heading, `Project role`, `Cited in`, `Paper-specific support`, and `Project-specific use`.
* Every source uses the correct `[Mxx]` and citekey.
* Every `Project role` matches `source_evaluations.md`.
* Every `Cited in` entry matches `master_sources.md`.
* No score columns appear.
* No source-strength values appear.
* No total scores appear.
* No full citation metadata appears.
* No DOI or URL appears.
* No `Boundary note` field appears.
* Every paper-specific support sentence is grounded in the project text.
* Every project-specific use sentence advances the proposal argument.
* The document remains concise enough to be useful during proposal drafting.

---

## 14. Final Locked Schema

```md
## [Mxx] `citekey`

**Project role:** <role>
**Cited in:** <F# [local citation], F# [local citation]>

**Paper-specific support:**
<One sentence.>

**Project-specific use:**
<One sentence.>
```

This schema is now locked for `05_bibliography/annotated_bibliography.md`.

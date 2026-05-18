# Claim Bank — Next-Pass Handoff

**File:** `04_proposal_development/claim_bank_handoff.md`

**Status:** Working transfer doc. Hands the claim-bank rebuild to the next pass (schema design + content drafting). Retire to `99_archive/` once the revised `claim_bank.md` stabilizes.

**Role:** Single entry point for the next-pass agent or returning operator. Captures project state, open decisions to resolve, the step-by-step next-pass sequence, the reading list a fresh agent needs to land cold, and the conventions glossary for the citation/file system.

**This document is not:** the revised claim bank, the understanding report, a literature review, or a planning memo for any pass earlier than the next one.

**This document is:** a self-contained handoff so the next-pass agent does not need conversation context from previous passes.

---

## 1. Project state

The qualifying-exam project is closed-loop robotic transthoracic echocardiography (TTE) at Rutgers BME. A revision of `04_proposal_development/claim_bank.md` has been in progress across several passes:

| # | Pass | Status | Primary artifact |
|---|---|---|---|
| 1 | Understanding pass | Done | `claim_bank_understanding_report.md` §1–§8 |
| 2 | Category lock-in | Done | `claim_bank_understanding_report.md` §9 (12 sections; four structural decisions resolved) |
| 3 | Title inventory | Done | `claim_bank_understanding_report.md` §10–§11 (~100 candidate titles + multi-home flags + orphan-citation spot-check) |
| 4 | Independent audit | Done | Findings integrated into the understanding report |
| 5 | Integration + handoff (this pass) | Done | Audit corrections applied; this handoff doc; forward-pass compression plan inlined into the understanding report |
| 6 | Schema design + content drafting | **Next** | This handoff doc is the entry point |

The current `04_proposal_development/claim_bank.md` is **stale** (last meaningful update May 3, before the 99-source corpus, the 8 literature reviews, and the methods/architecture corpora were finalized). It is the replacement target for the next pass, not a source.

The **primary working artifact for the next pass** is `04_proposal_development/claim_bank_understanding_report.md`. Inside it:

- §9 — locked 12-section structure with one-sentence scope per section and source map.
- §10 — title inventory: candidate titles per section with lit-anchor F-file and `[Mxx]` source cluster.
- §11 — inventory summary (per-section title counts), multi-home flags, citation-coverage spot-check.
- Forward-Pass Compression Plan section — deferred compression targets and per-section restructuring instructions for the next pass to execute.
- §12 — next-pass note that points here.

---

## 2. Open decisions to resolve in the next pass

These were deliberately deferred because they are entangled with how each claim entry gets rendered. Resolve in roughly the listed order — earlier decisions constrain later ones.

### 2.1 Per-claim schema fields

The understanding report §6 sketched a provisional per-entry schema. Commit a final set. Candidate fields:

- `Priority` — Core | Secondary | Guardrail
- `Readiness` — Ready now | Needs operationalization | Provisional
- `Use in` — which proposal section(s) the claim is deployed in
- `Lit anchor` — which F-file(s) and/or baseline doc(s) the claim derives from
- `Evidence` — Primary `[Mxx]`, Supporting `[Mxx]`, Background `[Mxx]`
- `Guardrail` — phrasing discipline / what NOT to overclaim
- `Cross-claim` — references to related claims (flow from the §11.2 multi-home flag set)

Two decisions previously deferred from understanding-report §7 are resolved here:

- **Provenance vs. forward-looking field.** Whether to include `Lit anchor` per claim. Recommended: include — gives the multi-pass workflow a stable provenance trail and would have prevented the audit's lit-anchor errors.
- **Status-tracking vocabulary.** The May 3 claim bank used "Support path" to mean "what literature verification is owed." With literature done, repurpose the field. Candidates: drop entirely; rename to "Needs operationalization" (project-defined endpoints, baselines, metrics still owed); or fold into `Readiness`.

### 2.2 `Lit anchor` convention disambiguation

The understanding report's §10 inventory used `Lit anchor` ambiguously — sometimes meaning "F-file the synthesis logic derives from," sometimes "F-files where the cited `[Mxx]` sources appear." The audit caught seven mis-anchored entries because of this ambiguity. Pick one convention and write a one-line rule alongside the schema.

Recommended convention: "F-file(s) the synthesis logic derives from. If multiple `[Mxx]` sources span multiple F-files, list every F-file that contains a citation supporting the claim, not every F-file the sources appear in for unrelated reasons."

### 2.3 Supporting-table structures

Five tables are likely needed. Commit to their column schemas before promoting titles into full entries:

| Table | Section | Columns |
|---|---|---|
| (a) Comparator matrix | §5 | system / source `[Mxx]` / anatomy / autonomy class / what it demonstrated / what it did not close / proposal use |
| (b) Stage table | §8 | stage / example model / what it captures / what it cannot capture / best-supported endpoints / role in this project |
| (c) Hardware-details table | §10 | hardware decision / candidate / rationale / source `[Mxx]` |
| (d) Scope-boundary register | §11 (under) | boundary name / claim text / source (baseline doc) / cross-claim |
| (e) Forbidden-phrasings table | §11 | forbidden phrasing / why dangerous / preferred alternative / cross-ref |

Tables (d) and (e) are mostly structural; (a)–(c) absorb the bulk of the compression. The scope-boundary register (d) has already been moved out of §7 into §11 during the integration pass.

### 2.4 Inline-vs-sub-file placement of tables

For each table in §2.3, decide: keep inline in `claim_bank.md`, or split to a referenced sub-file?

- Inline keeps `claim_bank.md` self-contained and grep-able.
- Sub-files keep the main claim list scannable when tables are large.

Most-likely-split candidates: (a) comparator matrix and (b) stage table. Most-likely-inline: (e) forbidden-phrasings table (small, tightly bound to claims) and (d) scope-boundary register.

### 2.5 §12 framing principles fate

Keep in `claim_bank.md` (per the current locked structure) or split to a separate `04_proposal_development/committee_strategy.md`?

- Argument for split: §12 entries are heuristics, not source-attached claims. Keeping them inside a "claim-indexed, source-attached" catalog dilutes that identity.
- Argument for keep: one-stop drafting lookup; reversible later.

Decided "keep" during category lock-in. The audit raised this as a moderately strong counter during the integration pass. Explicit re-decision needed during schema design.

---

## 3. Next-step sequence

1. **Decide per-claim schema fields** (§2.1) and `Lit anchor` convention (§2.2).
2. **Commit to supporting-table structures** (§2.3) and inline-vs-sub-file placement (§2.4); resolve §12 fate (§2.5).
3. **Apply the forward-pass compression** per the understanding report's "Forward-Pass Compression Plan" section. Targets ~46–54 active titles, with §11 and §12 kept but not counted.
4. **Promote compressed titles into full claim entries** using the schema from Step 1. Attach `[Mxx]` citations, write lift-ready prose, specify guardrails. Lift directly from the understanding report's §10 inventory where titles transfer 1:1; lift from F-file source maps where compression merges multiple titles.
5. **Replace `04_proposal_development/claim_bank.md`** content with the revised structure. Archive `claim_bank_understanding_report.md`, this handoff doc, and the audit working doc to `99_archive/`.

---

## 4. Files to read for the next pass

### Primary working artifact
- `04_proposal_development/claim_bank_understanding_report.md` — revised. Carries locked categories (§9), title inventory (§10), multi-home flags + citation spot-check (§11), forward-pass compression plan, and next-pass pointer (§12).

### Replacement target
- `04_proposal_development/claim_bank.md` — current, stale (May 3). Will be overwritten in Step 5 above.

### Project baseline (claim-bank §1, §6, §7 derive from these)
- `01_project_baseline/project_brief.md`
- `01_project_baseline/central_hypothesis.md`
- `01_project_baseline/scope_and_non_goals.md`

### Bibliography
- `05_bibliography/master_sources.md` — citation handles (`[Mxx]`), type/tier values, "Cited in: F-file" trace for every source. The lookup table the claim bank uses as a foreign key.
- `05_bibliography/annotated_bibliography.md` — per-source "paper-specific support" and "project-specific use" paragraphs. Useful when verifying that a candidate `[Mxx]` actually supports the claim it is being attached to.
- (Optional) `05_bibliography/source_evaluations.md` — per-source relevance/reuse/strength ratings.

### Literature reviews (F-file → claim-bank section relevance)

| F-file | Path | Primary claim-bank section it feeds |
|---|---|---|
| F1 | `03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md` | §2 |
| F2 | `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md` | §4 field-positioning sub-block |
| F3a | `03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md` | §7 view-subset |
| F3b | `03_literature/03_core_research_gap/closed_loop_tte_core_research_gap.md` | §4 integration-gap sub-block |
| F4 | `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md` | §4 (incl. world-model claim added during integration pass) |
| F5 | `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` | §8 |
| F6 | `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` | §5 comparator matrix |
| F7 | `03_literature/07_methods_extraction/methods_corpus.md` | §9 measurement and endpoint claims |
| F8 | `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` | §10 hardware bracket |

Within each F-file, the most useful sections for the next pass are §2 (project-relevant takeaway), §6 (claim guardrails), and §8 (source map). F7 and F8 are per-system extraction corpora with different internal structure — read their tables directly.

### Conventions reference
- `03_literature/literature_note_template_and_source_mapping_guide.md` — literature-note schema defining the F-file structure.
- `qual_project_navigation_guide.md` — folder-logic spine for the whole project.

---

## 5. Conventions glossary

- **`[Mxx]`** — Master number. Stable citation handle defined in `05_bibliography/master_sources.md` §2. Use these in claim-bank evidence clusters. Range: `[M1]` through `[M99]`.
- **Citekey** — `firstauthorYearWord`, all lowercase, e.g., `laurent2025echorobot`. Used for source search and per-note discussion, not for proposal drafting.
- **F-file shortcodes** — F1 through F8 as listed in §4 above. Canonical definition is in `master_sources.md` §1 under "File shortcodes."
- **`type` values** (per source globally): `peer-reviewed-primary`, `peer-reviewed-review`, `preprint`, `conference-abstract`, `standard-or-official`, `vendor-or-web`.
- **`tier` values** (per source per F-file citation): `primary`, `supporting`, `background`. Assigned per provenance entry, not globally.
- **Source role values** (per source globally, in `source_evaluations.md`): `Clinical / significance`, `Direct project anchor`, `Supporting technical method`, `Field landscape / background`, `Validation / phantom / simulation`.

---

## 6. Out-of-scope for the next pass

- Authoring new literature notes or extending the source corpus.
- Re-running the audit. Findings are already integrated.
- Re-opening the locked 12-section structure unless schema design surfaces a structural issue (none expected).
- Drafting proposal sections (Specific Aims, Significance, Approach). The claim bank is a drafting workbench; proposal-section drafting is a downstream activity that uses the bank but does not modify it.
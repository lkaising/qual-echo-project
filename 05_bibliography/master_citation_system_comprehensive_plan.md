# Master Citation System — Comprehensive Plan

## 1. The problem

The qualifying exam project has 9 literature review files in `03_literature/` (the original 7 positioning notes plus 2 newer methods/architecture extraction notes added under `07_methods_extraction/` and `08_hardware_and_system_architecture/`), each maintaining its own locally-numbered IEEE-style reference list (`[1]`, `[2]`, …). Across those 9 files:

- Roughly 140 in-text reference slots exist; the true unique-source count is estimated at **~60–80**.
- Many sources are cited in multiple files. [Echo-Robot (Laurent 2025)](https://doi.org/10.1109/TMRB.2025.3590471) appears in 6 files; [Jiang, Salcudean, Navab (2023)](https://doi.org/10.1016/j.media.2023.102878) appears in 4 files; many others repeat 2–4 times.
- Local numbering means `[10]` in one file and `[10]` in another refer to different works. Naive concatenation produces gibberish.
- Cross-file citations of the same work often differ in formatting: PubMed link vs. DOI, "et al." vs. full author list, volume-number typos, first-author initial differences, preprint DOI vs. published DOI.
- The `05_bibliography/` folder has three empty placeholder files — `master_sources.md`, `annotated_bibliography.md`, `citation_todo.md` — with no defined structure.

We need a deduplicated master bibliography that preserves provenance, plus a defined role for each bibliography file. Cleanup of cross-file discrepancies is folded into the build.

## 2. The proposed solution

Build a **deduplicated master bibliography** keyed on persistent identifiers (DOI → arXiv → PMID → URL → flagged fuzzy match). Each unique work gets two stable handles: a **citekey** for prose/tooling and a **master number `[Mxx]`** for inline use in proposal drafts. Each entry carries its full **provenance** — which literature files cite it, at what local number, and how each file uses it.

Local literature files keep their existing `[1]`–`[N]` numbering. The master list is **additive**, not a replacement.

The three files in `05_bibliography/` get redefined purposes. `annotated_bibliography.md` is sidelined for later.

Cleanup is **integrated into the build**: metadata discrepancies that surface during dedup get fixed in the literature files in place and logged in `citation_todo.md` as an audit trail.

## 3. Key design decisions

### 3.1 Dedup signal — canonical identifier, not a literal hash

Identify each unique work by a canonical identifier, in priority order:

1. **DOI** (preferred)
2. **arXiv ID** (for preprints without a DOI)
3. **PMID** (rare fallback)
4. **Normalized URL** (vendor pages, gov docs, society reports)
5. **Fuzzy match** — lowercased title + first-author lastname + year, **flagged for human review**, never auto-merged

Two reference entries point to the same work iff they share a canonical identifier (or a confirmed fuzzy match).

URL normalization rule (for dedup fallback only): lowercase the host, strip trailing slashes and query parameters, normalize http→https where the target supports it. Used only as the last-resort identifier for sources without DOI/arXiv/PMID.

### 3.2 Two stable handles per work

- **Citekey** — `firstauthorYearWord` format (e.g., `laurent2025echorobot`). Used for prose discussion, search, internal tooling, file naming. Survives any renumbering.
- **Master number** — `[M1]`, `[M2]`, … assigned **append-only**. Used as the inline-citation handle in proposal drafts. Numbers carry no semantic meaning; `[M1] < [M2]` doesn't imply ordering of any kind. Their only job is to be stable.

These are **complementary**, not competing.

**Citekey collision rule:** if two `jiang2023*` works exist, use a content-bearing title word as discriminator (`jiang2023robotic` vs. `jiang2023autonomous`). If still ambiguous, append `a`/`b`.

### 3.3 Categorization — `type` (fixed on entry) + `tier` (per provenance)

**`type`** lives on the master entry. Six values:

- `peer-reviewed-primary` — paper presenting new work
- `peer-reviewed-review` — review or survey
- `preprint` — arXiv etc., including accepted-but-not-published
- `conference-abstract` — limited detail, cautious use
- `standard-or-official` — society guidelines, gov reports (BLS, ASRT, BSE)
- `vendor-or-web` — vendor docs, blogs, GitHub aggregators (always background)

**`tier`** lives on each **provenance entry**. Three values: `primary | supporting | background`. The same paper can have different tiers in different files (e.g., Narang 2021 is `background` in [significance.md](03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md) but `primary` in the AI-guided-acquisition comparator cluster in [prior_systems.md](03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md)).

This captures both my concerns: background-vs-primary distinction, and academic-vs-non-academic distinction (the latter is implicit in `type`).

### 3.4 Identifiers block carries multiple IDs per entry

A single master entry can list DOI + arXiv + PMID + URL. The **canonical citation uses the published version** (DOI). For preprints later published as journal/conference papers, the work is **one entry**, not two. The arXiv ID is recorded as a companion identifier in the same block.

**Retiring "companion to [N]":** the template guide's existing convention of labeling secondary records ("arXiv companion to [N]") is superseded by the multi-ID merge. One work, one master entry, all identifiers in the same block. The literature notes' inline language doesn't need to change, but no entry in `master_sources.md` ever appears as a separate "companion."

### 3.5 Cleanup is integrated, not separate

When a metadata discrepancy surfaces during dedup (e.g., Jiang 2023 with three different volume numbers across files):

1. Verify against the publisher record.
2. Fix the literature files in place.
3. Log the fix in `citation_todo.md` with date and which files were touched.

The log doubles as an audit trail and a pattern-spotter.

### 3.6 Master-list ordering

- **Entries are grouped by `type`** for readability.
- **Within a `type` group, entries are listed in master-number order** (which equals append order, so numbers are not sequential within groups — that's fine).
- **Two indices at the top** of the file provide other access paths:
  - **Index 1** — by citekey, alphabetical, with `[Mxx]` and short title.
  - **Index 2** — by literature file, listing the master numbers cited in each.
- No third index by tier.
- All indices and entries live in one file. No separate index files.

### 3.7 Known discrepancies surfaced during planning

These items were identified during the design conversation and should be carried into Phase 1 as a known-checklist, not rediscovered:

- **Jiang, Salcudean, Navab (2023)** Medical Image Analysis review — volume number disagrees: `vol 89` at [robotic_ultrasound_landscape_and_defensible_tte_gap.md:149](03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md:149), `vol 88` at [staged_validation_models_for_closed_loop_tte_acquisition.md:190](03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md:190), `vol 86` at [prior_systems_and_comparator_positioning_for_closed_loop_tte.md:203](03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md:203). Verify against publisher record.
- **Shida et al. (2023)** Parasternal LAX — DOI disagrees: `10.1109/LRA.2023.3292568` at [cardiac_view_selection_for_closed_loop_acquisition.md:84](03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md:84) vs. `10.1109/LRA.2023.3293319` at [staged_validation_models_for_closed_loop_tte_acquisition.md:218](03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md:218). Verify against IEEE LRA record.
- **Soemantoro et al. (2023)** Scientific Reports — article number disagrees: `15008` at [cardiac_view_selection_for_closed_loop_acquisition.md:86](03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md:86) vs. `16857` at [closed_loop_tte_core_research_gap.md:194](03_literature/03_core_research_gap/closed_loop_tte_core_research_gap.md:194). Author list also differs across the two cites. Verify against Sci Reports record.
- **Robinson et al. (2020)** BSE minimum dataset — author "Bhattacharyya" misspelled "Battacharyya" at [staged_validation_models_for_closed_loop_tte_acquisition.md:232](03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md:232). Last-author formatting also differs vs. [cardiac_view_selection_for_closed_loop_acquisition.md:100](03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md:100).
- **Solano-Cordero (2025)** B-mode ultrasound simulators — same paper cited as two distinct works: [enabling_technologies_for_closed_loop_tte_acquisition.md:216](03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md:216) (correct record) vs. [staged_validation_models_for_closed_loop_tte_acquisition.md:248](03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md:248) (incorrect record, per my call). Merge into one master entry; update the validation-section citation in Phase 2.

## 4. Master entry format

```markdown
### `laurent2025echorobot` — [M14]

**Citation (canonical):**
Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025).
*Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.*
IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316.

**Identifiers:**
- DOI: 10.1109/TMRB.2025.3590471
- arXiv: —
- PMID: —
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**
- `02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md` [9] — tier: primary
- `03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md` [1] — tier: primary
- `03_core_research_gap/closed_loop_tte_core_research_gap.md` [10] — tier: primary
- `04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md` [4] — tier: primary
- `05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` [10] — tier: primary
- `06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` [6] — tier: primary

**Notes:** Direct cardiac comparator. Semi-autonomous, not fully autonomous. Heavily reused across the project.
```

For preprint-plus-published cases the `Identifiers` block carries both:

```
**Identifiers:**
- DOI: 10.48550/arXiv.2603.21134
- arXiv: 2603.21134
- Accepted at: ICRA 2026
```

`Notes` field is free-form and kept concise.

## 5. File-by-file plan for `05_bibliography/`

### 5.1 `master_sources.md` — the deduplicated authoritative bibliography

**Role:** Single source of truth for every unique citation used anywhere in the project.

**Structure (top to bottom):**

1. Header & convention block — citekey convention, master-number convention, `type` definitions, `tier` definitions.
2. Index 1 — by citekey, alphabetical, with `[Mxx]` and short title.
3. Index 2 — by literature file, listing the master numbers cited in each.
4. Entries — grouped by `type`, master-number order within each group.

### 5.2 `citation_todo.md` — citation hygiene tracker

**Role:** Audit trail for cleanup work; standing log for citation discrepancies, fixes, and gaps.

**Structure:**

- **Metadata conflicts to verify** — sources cited differently across files (volume numbers, DOIs, author lists, article numbers). Each entry shows the conflicting cites with file:line locations, the publisher-record resolution, and the action taken.
- **Typos & metadata fixes (in-place)** — log of corrections applied to literature files, with date.
- **URL-stub normalization** — references that still need bibliographic detail fleshed out.
- **Sources flagged for verification before promotion to "primary"** — e.g., conference abstracts a file leans on too hard.

### 5.3 `annotated_bibliography.md` — sidelined

**Status:** Stays empty for now. Revisit after the master list is built.

**Likely future role:** source-centric annotation (for each source, what claims it supports and key project-relevant takeaways). This complements `claim_bank.md`, which is claim-centric. Decision deferred.

## 6. Implementation plan

### Phase 1 — Inventory + dedupe + discrepancy log (no edits to literature files)

1. Extract every reference from all 9 literature files into a working table: source-file, local-number, raw citation text, extracted DOI/arXiv/PMID/URL, first-author lastname, year, short title.
2. Group by canonical identifier. Output:
   - **Proto-master list** (one row per unique work, with proposed citekey).
   - **Discrepancy log** (rows where the same work was cited differently across files).
   - **Ambiguous-match list** (cases where fuzzy match suggests duplicate but auto-merge is unsafe — e.g., the two Solano-Cordero entries, where you've already determined the validation-section version is the incorrect record for the same paper).
3. Stage the working artifacts in `05_bibliography/citation_inventory_working.md` — markdown so it's readable for both agent and human.

**Phase 1 deliverables:** the proto-master list with proposed citekeys, the discrepancy log, the unique-source count, and the ambiguous-cases list.

### Checkpoint — review before any literature file is touched

You confirm:
- The unique-source count looks right.
- The proposed citekeys are reasonable.
- Each discrepancy's publisher-record resolution is correct.
- The ambiguous cases are merged or split correctly.

No literature files have been modified at this point. Phase 1 is fully reversible.

### Phase 2 — Cleanup + master-list write-out

4. Apply fixes to literature files in place (typos, wrong DOIs, wrong volume numbers, wrong article numbers, author-list normalization). Log each fix in `citation_todo.md`.
5. Assign master numbers `[M1]`, `[M2]`, … in append order.
6. Write `master_sources.md`: header + conventions, two indices, entries grouped by `type`.
7. Write `citation_todo.md`: resolved-fixes log plus any residual items needing future work.
8. Final cross-check: every local `[N]` in every literature file maps to exactly one master entry; every master entry's provenance list matches reality; every DOI resolves.
9. Delete or archive `citation_inventory_working.md` once the master list is solid.

## 7. Proposal-side workflow (eventual use)

This isn't built yet but the master-list design enables:

- Writing proposal sections in `04_proposal_development/` with `[Mxx]` inline citations from day one. No churn when paragraphs get rearranged.
- Looking up sources by citekey or grep when discussing or editing.
- A single final-pass mechanical renumbering at submission time (if IEEE first-use order is required) using an `Mxx → final-N` map. The master list itself never has to be reordered.

## 8. In scope vs. sidelined vs. out of scope

**In scope right now**
- Building `master_sources.md` with deduplication, indices, and full entries.
- Building `citation_todo.md` as a structured audit log.
- Phase 1 inventory + Phase 2 cleanup of metadata errors in literature files.
- The two-handle design (citekey + `[Mxx]`).
- The `type` (fixed) + per-provenance `tier` categorization.

**Sidelined for later (revisit after master list is built)**
- Purpose and structure of `annotated_bibliography.md`.
- A third master-list index by tier.
- Renumbering `[BGn]` background markers into the main `[N]` sequence per literature file. Leave them as-is.
- **Updating `literature_note_template_and_source_mapping_guide.md` and `qual_project_navigation_guide.md`** to reflect the existence of `master_sources.md` and the formalized roles of the three bibliography files. The template guide's Section 9 should reference the master list; the navigation guide's `05_bibliography/` paragraph should describe the three files' roles. Defer until after Phase 2 completes — easier to document the actual end state than the planned one.

**Explicitly out of scope**
- Renumbering local citations in literature files.
- Removing references from literature files (you'd rather just not cite a disliked source in the proposal).
- Topical (vs. type) grouping in the master list — topical groupings live in the per-note source maps.
- Tracking retractions or version supersession — you don't expect this case.
- Building the proposal's own reference list — that happens later, derived from `master_sources.md`.
- Any changes to `claim_bank.md` or proposal-development files.

## 9. What's next

Start Phase 1: extract all references into `citation_inventory_working.md`, propose the dedup grouping with citekeys, surface the discrepancies and ambiguous cases, and present everything for my review.

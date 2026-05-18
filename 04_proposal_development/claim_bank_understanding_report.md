# Claim Bank — Comprehensive Understanding Report

**File:** `04_proposal_development/claim_bank_understanding_report.md`

**Status:** Temporary working document. Intended to scaffold the upcoming revision of `claim_bank.md`. Retire to `99_archive/` once the revised claim bank is in place.

**Role:** Captures a single-pass synthesis of the project's current claim-supporting documents (literature reviews, master sources, annotated bibliography, project baseline) and proposes what the claim bank should be, what each related document contributes to it, what each is not, and what structural decisions remain.

**This document is not:** the claim bank itself, a literature review, a planning memo of decision options, or a proposal draft.

**This document is:** a comprehensive understanding report — the orientation note for the next round of claim-bank revision and design work.

---

## 1. What was read for this report

- `qual_project_navigation_guide.md` — the folder-logic spine.
- Project baseline trio — `project_brief.md`, `central_hypothesis.md`, `scope_and_non_goals.md` (`key_definitions.md` is empty).
- Current `claim_bank.md` (last meaningful update May 3, prior to the bibliography corpus being finalized May 12).
- `05_bibliography/master_sources.md` — 99 unique works with stable `[M1]–[M99]` handles, citekey index, and per-literature-file shortcode index (F1–F8).
- `05_bibliography/annotated_bibliography.md` — per-source "paper-specific support" plus "project-specific use" paragraphs across all 99 sources.
- `05_bibliography/source_evaluations.md` — per-source role and relevance/reuse/strength ratings.
- All eight literature-review notes (~440 KB combined). The smallest (F3a, cardiac view selection) was read in full; the remaining notes were surveyed for their project-relevant takeaways, claim-guardrail lists, gap synthesis, and source-map cluster names.
- `03_literature/literature_note_template_and_source_mapping_guide.md` — the schema all literature notes follow.

---

## 2. The four-document ecosystem in one frame

Each artifact has one **organizational axis**. Understanding the axis is what makes the claim bank's role precise.

| Document | Organizational axis | Atom (one row / one entry) | What you can answer with it |
|---|---|---|---|
| Literature reviews (F1–F8) | Topic / proposal function | A claim cluster embedded in prose | "What does the literature say about X, and what gap does the project occupy?" |
| `master_sources.md` | Source identity (alphabetical and per-file indices) | One bibliographic record | "What is the canonical citation for `[M30]`?" |
| `annotated_bibliography.md` | Source → project use | One source, one short use-statement | "How does this paper specifically support the project?" |
| `claim_bank.md` (proposed) | **Proposal claim** | One claim with its source cluster | "What claim do I want to make, and what evidence and guardrails attach to it?" |

The claim bank is the **inverse index** of the annotated bibliography. The bibliography answers *paper → claims it supports*; the claim bank answers *claim → papers that support it*. Neither is redundant; they cross-check each other.

---

## 3. What each related document contributes to the claim bank, and what it is not

### 3.1 Literature reviews (F1–F8)

**Contribute:**

- A pre-vetted inventory of supportable claims — every F-file's "Claims this literature supports" list is already a set of clean, citation-attached claims ready to lift.
- A pre-vetted inventory of overreach claims — every "Claims this literature does NOT support" list is source material for the "Claims to Avoid" section and for per-claim guardrail language.
- The integration-gap synthesis that does not exist anywhere else — especially F3b's six-part gap (latency-aware perception, runtime coupling, contact-aware integration, attainment vs. maintenance, robustness under realistic disturbances, endpoint consistency) and F6's four-part comparator-positioning gap.
- The source-map structure — each F-file's source map already groups sources into claim clusters with primary/supporting/background tiers. That is the schema-shaped raw material for claim-bank entries.

**Are not (and the claim bank should not duplicate):**

- Lit reviews carry narrative interpretation, gap analysis, and field framing. The claim bank should extract claims as standalone reusable units, not re-synthesize the field.
- Lit reviews are organized by proposal function (significance, current field, gap, methods, validation, comparators, methods extraction, hardware). The claim bank should be organized by claim, cutting across F-files.
- F7 and F8 (methods-extraction and hardware-architecture corpora) are per-system measurement and hardware data, not claim notes. They feed methods-level and architecture-bracket claims that the current claim bank does not have yet.

### 3.2 `master_sources.md`

**Contributes:**

- The stable citation handle (`[M1]–[M99]`). Every claim in the claim bank should reference its evidence by `[Mxx]` — no bibliographic detail, no inline citation strings.
- The type and tier classifications (peer-reviewed-primary vs. preprint vs. abstract; primary vs. supporting vs. background per file). Useful to mark claim strength without duplicating metadata.
- The "Cited in: F-file" trace — lets you verify a claim's lit anchor and back-trace from a claim to the lit note that vetted it.

**Is not:**

- An organizing principle for the claim bank. Master sources is a lookup table; the claim bank uses it as a foreign key.
- A place to write claims. Do not fork claim text into master sources.

### 3.3 `annotated_bibliography.md`

**Contributes:**

- Per-source mini-claims (each "project-specific use" paragraph). When you build a claim cluster, the bibliography tells you what role each candidate source plays, which is useful for assigning primary vs. supporting vs. background within a claim's source list.
- A consistency check: every claim's source list in the claim bank should be reproducible by reading the bibliography entries for the cited sources.

**Is not:**

- A claim catalog. It is source-indexed, so it cannot tell you "which papers all support Claim X" without manual cross-reading. The claim bank does that work once, so all downstream proposal writing can reuse it.

### 3.4 Project baseline (`project_brief.md`, `central_hypothesis.md`, `scope_and_non_goals.md`)

**Contributes:**

- Baseline-defined claims that do not need external evidence (hypothesis, barrier, contribution framing, scope boundaries). The claim bank just references the baseline doc.
- The scope-guardrail language — direct source for "Claims to Avoid" and for the claim-bounding wording on every claim.
- The autonomy/coverage/endpoint language discipline in `scope_and_non_goals.md` §"Claim-Bounding Discipline" — a ready-made checklist for the claim bank's guardrails.

**Is not:**

- A drafting workbench. Baseline docs are short, authoritative, and stable. The claim bank is operational: it is where reusable phrasings, with sources, are assembled for drafting passes.
- A place for project-external claims. Everything in baseline is the project's own framing; everything in claim bank that depends on external evidence needs literature backing.

---

## 4. Current claim bank — state assessment

### What works (keep)

- The **Priority × Readiness × Support-path** triple is a strong schema. It lets the file double as a drafting workbench and a verification checklist.
- The eight-section topical layout (project-defining → significance → why robotics → hypothesis-aligned → validation/endpoints → scope → claims-to-avoid → framing principles) maps cleanly onto proposal section needs.
- §7 "Claims to Avoid" table is excellent and already source-independent — just needs to be cross-referenced to F-file "does-not-support" lists for completeness.
- §9 maturity table is the right idea — a single-glance status board.

### What is stale (must update)

- **No citations anywhere.** The May 3 version was written before the 99-source corpus existed. Every claim with "Support path: needs primary literature support" or "Usable, verify later" should now resolve to specific `[Mxx]` references — or be retired.
- **Provisional / verify-later items are no longer provisional.** Concrete reassignments:
  - **2A** workforce mismatch → resolved by `[M2]–[M6]` (F1 cluster).
  - **2D** operator strain → resolved by `[M7]–[M11], [M18]` (F1 cluster).
  - **2E** geographic disparities → resolved by `[M20], [M21]` (F1 cluster).
  - **3B** telerobotic precedent (MELODY / FDA) → still needs primary regulatory verification; current corpus does not include MELODY 510(k). Either soften to "telerobotic probe-control platforms exist" cited via `[M24], [M85], [M86]`, or retire the FDA-specific phrasing.
  - **3C** active frontier → resolved by `[M23], [M48], [M49], [M56]` (reviews).
  - **5C** diagnostic-quality operationalization → partially resolved by `[M44], [M45]` (BSE standards) plus `[M12], [M55]` (DL quality scoring).
- **Missing claims that emerged from lit work.** The literature notes synthesized integration-gap, comparator-positioning, measurement/endpoint, and hardware-bracket claims that do not live in the current claim bank. Major holes:
  - **Integration-gap claims** (F3b, F4, F6): latency-aware perception-for-control; runtime image-quality–driven force-pose coupling; view *attainment vs. maintenance* distinction; robustness under the realistic TTE disturbance stack; endpoint heterogeneity across the field.
  - **Comparator-positioning claims** (F6): named comparators — Echo-Robot `[M30]`, Shida PLAX `[M40]`, Tang posture-plus-image-servo `[M42]`, Shida DRL navigation `[M84]`, An+Ko respiratory `[M97]`, Zakeri DRL visual-servo `[M98]`, Alquwaynim fusion `[M99]` — with what each did and what each did not close. These are the committee-facing positioning claims.
  - **View-subset claims** (F3a): PLAX + mid-papillary PSAX + A4C as the defensible target subset, anchored to `[M44], [M45]` (BSE) and `[M30], [M40]` (prior cardiac robotic acquisition).
  - **Measurement / endpoint claims** (F7): operationalizations for image-quality scoring, latency, view-attainment success, view-maintenance duration, perturbation recovery time, and contact-force variance. Most have precedent vocabulary in the corpus; view-maintenance and perturbation-recovery endpoints need project-defined operationalization.
  - **Hardware-bracket claims** (F8): collaborative six-DOF arm + end-effector F/T sensing + clinical phased-array + frame-grabbed B-mode + workstation GPU + ROS/SDK control — a defensible architecture bracket without product commitment.
- **Cross-reference links to verify**: claim bank references `committee_rubric.md` and `rutgers_qual_rules.md`. Confirm these still exist at the cited paths or update.

---

## 5. What the claim bank should be (proposed definition)

A **claim-indexed, source-attached, project-curated catalog of reusable claim units** intended for proposal drafting and oral-defense preparation, with each claim carrying its evidence, its phrasing guardrails, and its proposal-section deployment notes.

Concretely, it should be:

1. **The inverse index of the bibliography.** One row equals one claim. Sources cluster under the claim, not the other way around.
2. **A drafting workbench, not a review.** Each entry is lift-and-paste-ready phrasing with `[Mxx]` citations attached — so writing a Specific Aim paragraph is a matter of selecting claims, not re-synthesizing literature.
3. **A guardrail register.** Each claim carries its own claim-bounding discipline (allowed phrasing, forbidden phrasing, scope caveats), which is the working-level extension of `scope_and_non_goals.md`.
4. **A field-positioning record.** For claims that depend on prior systems (comparator positioning, integration gap), the entry names the comparators by `[Mxx]` and states what they did versus what they did not close.
5. **A maturity dashboard.** The Priority × Readiness × Support-path schema (kept from the current version, with Support-path repurposed: now tracking what *operationalization* is still owed, not what *literature* is still missing).

It should explicitly **not** be:

- A literature review (that is F1–F8).
- A citation catalog (that is `master_sources.md`).
- A per-source annotation file (that is `annotated_bibliography.md`).
- A scope or hypothesis declaration (that is the baseline trio).
- A narrative argument or a proposal draft (that is `04_proposal_development/specific_aims/` and `research_strategy/`).

---

## 6. Provisional schema sketch for a claim entry

Not committed yet — included to anchor upcoming schema design.

```
### NA. <Claim title>

Claim: <one to two sentences, lift-ready prose>

Priority: Core | Secondary | Guardrail
Readiness: Ready now | Needs operationalization | Provisional
Use in: <aims | significance | innovation | approach | oral defense>
Lit anchor: <F-files this derives from, e.g., F1, F6>

Evidence:
- Primary: [Mxx], [Mxx]
- Supporting: [Mxx]
- Background: [Mxx]
(or "Baseline-defined" with link to the relevant baseline doc)

Guardrail: <what NOT to overclaim; phrasing discipline>
Cross-claim: <related claim numbers>
```

This carries everything the current claim bank has (priority, readiness, use-in, guardrail) plus the source cluster and the lit-file anchor. "Support path" folds into Readiness — "Needs operationalization" replaces "needs literature confirmation."

---

## 7. Structural decisions to make before redrafting

These are the choices that should be settled before the next claim-bank revision begins. Listed here, not resolved.

1. **Granularity.** Do composite claims (e.g., "the perception-control integration gap") get one entry, or do we decompose into the six sub-gaps F3b identifies? Trade-off: one-entry is reusable; six-entry is precise.
2. **Section structure.** Keep the current eight sections, or add new sections for (a) Integration-gap claims, (b) Comparator-positioning claims, (c) Measurement / endpoint claims, (d) Hardware-bracket claims? The current eight sections skew to motivation; the post-lit-work claim landscape is heavier on methods and comparators.
3. **Methods and hardware claims placement.** F7 and F8 are per-system extraction corpora. Should those measurement and hardware-bracket claims live in the claim bank, or in a separate methods-claims file? Worth deciding before extraction begins.
4. **Provenance vs. forward-looking field.** Current file says "this is not provenance tracking — it answers what work remains." Now that literature is done, do we add light provenance (a `Lit anchor: F3b` field) or keep the file strictly forward-looking?
5. **Fate of §8 Framing Principles.** These are committee-strategy heuristics, not claims. Keep them in the claim bank, or split into a separate `committee_strategy.md`?
6. **Status-tracking vocabulary.** The current Readiness vocabulary ("Ready now / Usable, verify later / Provisional") was about literature verification. The new vocabulary should be about operationalization (metric definitions, baseline definitions, endpoint specifications). Choose deliberate words.

---

## 8. One-line summary

The claim bank is the claim-indexed cross-cut that the current four-document ecosystem is missing: it inverts the bibliography, distills the literature reviews into reusable units, hangs `[Mxx]` evidence under each claim, and serves as the drafting workbench for the proposal. The May 3 file has the right schema and the right section spine; what it needs is citations attached, support-paths resolved, and new sections covering the integration-gap, comparator, measurement, and hardware-bracket claims that F3b–F8 generated after the file was last touched.

---

## 9. Locked Category Structure

This section records the category lock-in decided after §7's structural decisions were resolved. It is the authoritative section skeleton for the next-pass title inventory. Numbering used here is the structure the revised `claim_bank.md` will adopt.

### 9.1 The 12-section structure (plus summary)

| # | Category | One-sentence scope | Draws primarily from |
|---|---|---|---|
| 1 | Core project-defining claims | Baseline-anchored claims (hypothesis, barrier, contribution) that need no external evidence. | `central_hypothesis.md`, `project_brief.md`; current §1 |
| 2 | Significance and motivation claims | Clinical, workforce, ergonomic, and access claims grounding the *why*. | F1; current §2 |
| 3 | Why robotics is necessary | Physical-interaction counterfactual, telerobotic precedent, active-frontier claims. | F1, F2; current §3 |
| 4 | Field positioning and the integration gap | Current state of robotic US and the unresolved closed-loop TTE integration claims (F3b's six-part gap held as sub-claims under one section + F2/F4 landscape framing). | F2, F3b, F4 |
| 5 | Comparator positioning claims | Per-named-system claims: what each prior system did and did NOT close. | F6 |
| 6 | Hypothesis-aligned predictions | Testable predictions derived from the central hypothesis (attainment, maintenance, robustness, equivalence). | `central_hypothesis.md`; current §4 |
| 7 | View-subset and scope-boundary claims | PLAX + mid-papillary PSAX + A4C target plus view-pair coverage gap; scope-boundary claims for autonomy, coverage, patient setting, endpoints, translation. | F3a, `scope_and_non_goals.md`; current §6 |
| 8 | Validation-strategy claims | Staged-validation logic and per-stage scope: simulation, benchtop, phantom, motion phantom, healthy-volunteer feasibility. | F5; current §5A |
| 9 | Measurement and endpoint claims | Operationalizations: image-quality scoring, latency, view-attainment success, time-to-view, view-maintenance duration, perturbation recovery, contact-force metrics. | F5, F7; current §5B, §5C |
| 10 | Hardware and architecture-bracket claims | Defensible architecture without product commitment: collaborative arm, F/T sensing, clinical scanner + frame grabber, GPU compute, two-rate control, force-safety stack. | F8 |
| 11 | Claims to avoid | Forbidden phrasings table, cross-referenced against every F-file's "does NOT support" list. | All F-files, `scope_and_non_goals.md`; current §7 |
| 12 | Framing principles and committee strategy | Drafting heuristics, not claims. Kept here for one-stop reference during drafting/defense. | `committee_rubric.md`, `rutgers_qual_rules.md`; current §8 |
| § | Maturity and support-status summary | Single-glance status board across the above sections. | Synthesized; current §9 |

### 9.2 Decisions resolved at category lock-in

The four structural decisions §7 listed as relevant to category structure were resolved as follows:

1. **Section count.** Settled at 12 + summary. Tighter (collapsing §4+§5) loses the distinction between *field-level* integration claims and *system-level* comparator claims, which the proposal needs separately. Looser (six-way split of §4) over-fragments a synthesis that is most useful as a single composite.
2. **§7 packaging.** View-subset and scope-boundary kept together. Both shape scope — positive ("we target X") and negative ("we do not do Y") — and the proposal-section deployment is identical. Splitting creates two thin sections that drafters would have to look at together anyway.
3. **§12 location.** Framing principles kept inside the claim bank. Splitting to a separate `committee_strategy.md` is reversible later; keeping consolidated for now reduces drafting-time lookups.
4. **Integration-gap granularity.** F3b's six-part gap treated as **one section (§4) with six sub-claims**, not as six top-level sections. Sub-claim granularity preserves precision; one-section grouping keeps the structure scannable.

Two decisions from §7 remain deferred to the schema-design pass:

- **Provenance vs. forward-looking field.** Whether to add a `Lit anchor: Fx` field per claim — deferred.
- **Status-tracking vocabulary.** Whether "Support path" becomes "Needs operationalization" or another phrasing — deferred.

### 9.3 Verification result

Every claim cluster across F1–F8, the current claim bank §1–§9, and the baseline trio maps to at least one of the 12 sections. Multi-home claims (e.g., "robotic ultrasound is established across multiple autonomy classes" → §1 core framing *and* §4 field positioning) are expected. The title-inventory pass will resolve each multi-home claim by either repeating it across sections (when each home reflects a distinct proposal use) or picking a canonical home plus cross-reference. No category revision needed.

Cluster-to-section mapping (compressed):

- F1 → §2 (all clusters).
- F2 → §4 (most); §3 (teleop precedent), §8 (staged validation), §9 (perception signals), §10 (force substrate).
- F3a → §7 (most); §4 (cardiac-maintenance gap), §5 (PLAX/A4C robotic precedent).
- F3b → §4 (most); §5 (non-cardiac autonomy raises bar), §8 (staged validation), §9 (perception-as-control-input).
- F4 → §4 (most); §8 (simulation), §9 (perception substrate), §10 (control substrate).
- F5 → §8 (most); §9 (endpoint framing).
- F6 → §5 (most); §4 (field-landscape framing), §10 (force/contact substrate).
- F7 → §9 (most); §10 (safety/force methods).
- F8 → §10 (all).
- Current claim bank §1 → §1; §2 → §2; §3 → §3; §4 → §6; §5 → §8+§9; §6 → §7; §7 → §11; §8 → §12; §9 → summary.
- Baseline: `central_hypothesis.md` → §1+§6; `project_brief.md` → §1+§2+§3; `scope_and_non_goals.md` → §7+§11.

### 9.4 Out of scope this pass / next pass

This pass committed:
- Naming each section.
- Defining each section's one-sentence scope.
- Identifying each section's primary source files (F-files, baseline docs, current claim-bank §s).
- Confirming coverage via the verification pass.

The next pass will:
- Inventory the **claim titles** that belong inside each section.
- For each title, identify the lit-anchor F-file and the candidate `[Mxx]` source cluster.
- Produce a flat title list under each of the 12 sections, ready for schema-and-content drafting in the pass after that.

Schema design (per-claim entry fields), citation attachment, content drafting, and updates to `claim_bank.md` itself are all explicitly deferred to passes after the title inventory.

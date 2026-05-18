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

---

## 10. Claim Title Inventory

This section enumerates candidate claim titles under each of the 12 locked sections, with the lit-anchor F-file and candidate `[Mxx]` source cluster attached per title. Source clusters here are **candidates**, not finalized assignments — the schema-and-content drafting pass will downgrade or promote individual sources after a closer read of each claim's evidence.

**Conventions used in this section:**
- "Baseline" in the lit-anchor column = the claim is project-defined and does not require external evidence. The baseline doc that authorizes it is named.
- A bare `[Mxx]` in the source column means that source is the candidate primary. Supporting sources follow.
- Multi-home claims (claims that have an equally good home in another section) are flagged at the bottom of each section.

### §1 — Core project-defining claims (3 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 1A | Central hypothesis (summary form) | Baseline | `central_hypothesis.md` |
| 1B | Critical barrier / gap statement | Baseline | `project_brief.md` |
| 1C | Contribution framing: closed-loop perception-control integration, not hardware novelty | Baseline | `project_brief.md`, `scope_and_non_goals.md` |

### §2 — Significance and motivation claims (6 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 2A | Echocardiography is a frontline cardiac diagnostic modality | F1 | [M1], [M13] |
| 2B | Sonographer workforce capacity is structurally constrained (vacancy + pipeline lag) | F1 | [M2], [M4], [M5], [M6]; supp [M3] |
| 2C | TTE acquisition is highly operator-dependent | F1 | [M1], [M12], [M13], [M19] |
| 2D | Tele-echocardiography cannot remove the patient-side acquisition bottleneck | F1 | [M14], [M15], [M16] |
| 2E | Sonographer musculoskeletal burden and burnout are high and tied to retention | F1 | [M7], [M8], [M9], [M11]; supp [M10], [M18] |
| 2F | Geographic and institutional access disparities persist for cardiac imaging | F1 | [M20], [M21] |

### §3 — Why robotics is necessary (4 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 3A | Physical interaction counterfactual: robotics is structurally necessary (software alone cannot manipulate a probe under contact) | Baseline | `project_brief.md` |
| 3B | Telerobotic / robot-assisted echo precedent demonstrates feasibility | F5, F6 | [M85], [M80], [M81]; supp [M24], [M86] |
| 3C | Autonomous-acquisition is an active but not clinically mature frontier | F2, F4 | [M23], [M48], [M49], [M56] |
| 3D | Acquisition-side robotic assistance aligns with access-extension framing, not replacement | F1 | [M1], [M17] |

### §4 — Field positioning and the integration gap (11 titles)

Field-positioning sub-block (4 titles):

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 4A | Robotic ultrasound is an established multi-class field (teleoperated, semi-autonomous, research-grade autonomous) | F2 | [M23], [M24]; supp [M48], [M33] |
| 4B | Cardiac robotic and AI-guided acquisition is active adjacent research, not clinically mature | F4, F2 | [M23], [M48], [M49], [M56] |
| 4C | Echocardiographic perception substrate is mature offline; latency/stability under acquisition-time conditions remains unproven | F3b, F4 | [M12], [M17], [M55]; supp [M31] |
| 4D | Non-cardiac anatomies show stronger integrated-autonomy human-subject validation than cardiac | F3b, F6 | [M26], [M54]; supp [M91] |

Integration-gap sub-block (6 sub-claims from F3b's six-part synthesis):

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 4E | Integration gap: latency-aware perception for control | F3b, F4 | [M55], [M17]; supp [M12] |
| 4F | Integration gap: runtime image-quality–driven force-pose coupling in cardiac TTE | F3b, F6 | [M30], [M42]; supp [M51], [M52], [M84], [M87], [M88] |
| 4G | Integration gap: contact-aware joint adaptation of image, pose, and force | F3b, F6 | [M30], [M42], [M53]; supp [M51], [M89] |
| 4H | Integration gap: view *attainment* vs. sustained *maintenance* under disturbance | F3b, F4, F6 | [M30], [M40], [M42] |
| 4I | Integration gap: realistic TTE disturbance stack (rib/lung/respiration/coupling) rarely jointly evaluated | F3b, F7, F8 | [M30], [M40], [M97]; supp [M28] |
| 4J | Integration gap: endpoint heterogeneity prevents standardized cross-system comparison | F3b, F5 | [M49], [M30], [M40] |

Method-space adjacency sub-block (1 title):

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 4K | Learned probe guidance / world models as adjacent method space (not project commitments) | F4 | [M58]; supp [M59], [M60], [M61] |

### §5 — Comparator positioning claims (16 titles)

Direct cardiac/TTE comparators (13 titles, one per named system):

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 5A | Echo-Robot positioning (anchor comparator: what it did + what it did not close) | F6 | [M30] |
| 5B | Shida 2023 PLAX positioning | F6 | [M40] |
| 5C | Tang 2024 cardiac scanning robot positioning (force-pose-image, ROI-emphasis) | F6 | [M42] |
| 5D | Shida 2025 DRL TTE navigation positioning (heart-component search) | F6 | [M84] |
| 5E | Soemantoro 2023 AI navigation positioning (simulation-stage) | F6 | [M41] |
| 5F | Hao 2025 physician+ML positioning (attainment-oriented) | F3a | [M43] |
| 5G | Hao 2024 visual navigation positioning (preliminary, operator-driven) | F3a | [M46] |
| 5H | Shida 2023 posture positioning (seated-style access management) | F6 | [M94] |
| 5I | Cao 2026 anatomical-prior positioning (sim+phantom, preprint) | F2, F3b | [M29] |
| 5J | Windram 2025 PoC + Windram 2026 pilot positioning (abstract-level cardiac robotic) | F3a/F3b (M47), F5 (both) | [M47], [M81] |
| 5K | An+Ko 2026 respiratory-compensation positioning | F7, F8 | [M97] |
| 5L | Zakeri 2026 DRL visual-servo positioning (sim+phantom) | F7, F8 | [M98] |
| 5M | Alquwaynim 2026 fusion-echo positioning (operator-controlled probe) | F7, F8 | [M99] |

Comparator clusters (3 titles, one per class):

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 5N | Teleoperation cluster positioning: robot-mediated cardiac acquisition under continuous human control | F6 | [M85], [M80], [M86] |
| 5O | Non-cardiac autonomous cluster positioning: anatomy-specific autonomy raises the bar without solving TTE | F3b, F6 | [M26], [M54]; supp [M50], [M90], [M92], [M93] |
| 5P | AI-guided human-operator cluster positioning: real-time feedback improves human scanning but does not constitute embodied robotic acquisition | F6 | [M17], [M22], [M95], [M96] |

### §6 — Hypothesis-aligned predictions (5 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 6A | Primary performance prediction: diagnostic-quality views at rates comparable to matched baselines | Baseline | `central_hypothesis.md` |
| 6B | Higher view-attainment reliability vs. less-integrated baselines | Baseline | `central_hypothesis.md` |
| 6C | Better view maintenance under perturbation | Baseline | `central_hypothesis.md` |
| 6D | Less performance degradation across variable acquisition conditions | Baseline | `central_hypothesis.md` |
| 6E | Perception-control integration is the scientific core (not perception alone, not control alone) | Baseline | `central_hypothesis.md`, `project_brief.md` |

### §7 — View-subset claims (4 titles)

View-subset positive claims:

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 7A | Target view subset: PLAX + mid-papillary PSAX + A4C (with PLAX+A4C two-view fallback) | F3a, baseline | [M44], [M45]; baseline `scope_and_non_goals.md` |
| 7B | PLAX and A4C precedent: well-supported as cardiac robotic acquisition targets | F3a | [M30], [M40] |
| 7C | Mid-papillary PSAX adds within-window rotation/level-selection control problem | F3a | [M44], [M45]; supp [M46] |
| 7D | Rib/intercostal acoustic access motivates contact-aware control for parasternal acquisition | F3a | [M28], [M40] |

Scope-boundary claims (formerly 7E–7K) have moved to the §11 Scope-boundary register and are non-counted.

### §8 — Validation-strategy claims (8 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 8A | Staged validation logic: simulation → benchtop → cardiac phantom → motion phantom → healthy-volunteer feasibility | F5, baseline | `project_brief.md`; [M49], [M23] |
| 8B | Simulation stage: algorithm logic, ablations, latency characterization; not clinical validity | F5, F4 | [M70], [M71], [M72], [M75] |
| 8C | Benchtop / contact-force stage: force regulation and quality-signal characterization | F5 | [M76], [M82] |
| 8D | Cardiac phantom stage: repeatable view-attainment testing | F5 | [M77]; supp [M79], [M83] |
| 8E | Motion / disturbance phantom stage: maintenance + perturbation recovery under controlled severity | F5 | [M78] |
| 8F | Healthy-volunteer feasibility stage: real-anatomy contact, safety, comfort under supervision | F5 | [M47], [M80], [M81]; supp [M26], [M54] |
| 8G | No single model captures all relevant TTE constraints simultaneously | F5 | [M77], [M78], [M83] |
| 8H | Validation-stage realism dimensions distribute across the chain (no shortcut to clinical validity) | F5 | [M70], [M77], [M80] |

### §9 — Measurement and endpoint claims (11 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 9A | Engineering-scientific endpoint frame: view quality, time-to-view, success rate, maintenance duration, force metrics | F5, F7, baseline | `scope_and_non_goals.md`; [M49] |
| 9B | Diagnostic quality operationalization via BSE/ASE clinical guidelines | F3a, F5 | [M44], [M45] |
| 9C | Image-quality scoring operationalization (DL view-classifier confidence, expert-rated rubrics, feature-engineered scalar) | F7 | [M12], [M55]; supp [M17], [M30] |
| 9D | Latency operationalization (per-frame inference, end-to-end sensor-to-actuator) | F7, F4, F8 | [M55], [M97] |
| 9E | View-attainment success rate operationalization | F7 | [M30], [M40], [M42] |
| 9F | Time-to-view operationalization | F7 | [M30], [M40] |
| 9G | View-maintenance duration operationalization (project-defined; no consensus precedent) | F7 | (project-defined; precedent thin) |
| 9H | Perturbation recovery time operationalization (project-defined; no consensus precedent) | F7 | (project-defined; precedent thin) |
| 9I | Contact-force metrics operationalization (peak, mean, variance, safety bounds) | F7, F8 | [M82], [M51]; supp [M91] |
| 9J | Repeatability and reproducibility methods (ICC, Bland-Altman, paired analyses) | F7 | [M27], [M40], [M80] |
| 9K | Acquisition-side endpoints, not clinical outcomes (mirror of 7G) | Baseline | `scope_and_non_goals.md` |

### §10 — Hardware and architecture-bracket claims (10 titles)

| ID | Claim title | Lit anchor | Candidate sources |
|---|---|---|---|
| 10A | Platform bracket: six- or seven-DOF collaborative arm (UR family or Franka), end-effector mass < 1 kg | F8 | [M30], [M42], [M40]; supp [M84] |
| 10B | Force/torque sensing topology: end-effector six-axis F/T or joint-torque, with hardware-bounded force caps | F5, F8 | [M30], [M51], [M91]; supp [M39], [M76] |
| 10C | Ultrasound interface: clinical phased-array cardiac scanner via frame-grabbed B-mode (no RF/IQ access required) | F8 | [M30], [M40], [M42], [M80] |
| 10D | Compute substrate: workstation-class GPU for real-time perception | F8 | [M30], [M55], [M97] |
| 10E | Control architecture: two-rate hierarchy (fast force/impedance loop + slower image-driven adjustment loop) | F8 | [M30], [M42], [M97]; supp [M91] |
| 10F | Safety architecture: hardware E-stops + force caps + continuous supervisory operator | F8 | [M80]; supp [M97] |
| 10G | External sensing: optional, used for initialization only in cardiac systems (RGB-D more common non-cardiac) | F8 | [M42], [M97]; supp [M54], [M27] |
| 10H | Respiratory motion handling: prediction or compensation strategy required; precedent on simulator only | F5, F7, F8 | [M97]; supp [M78] |
| 10I | Gel/coupling management: manual at this stage; no automated coupling precedent in cardiac corpus | F8 | (no precedent — gap call-out) |
| 10J | Platform-neutrality: no commitment to specific products, vendors, or named algorithms | Baseline, F8 | `scope_and_non_goals.md`; F8 corpus synthesis |

### §11 — Guardrail registers (non-counted)

Two sub-sections. Both are kept in the claim bank as reference registers but are not counted in active title totals because they are reference structures, not source-attached proposal claims with distinct evidence clusters.

#### §11.A Scope-boundary register (7 entries; moved from §7)

| ID | Boundary claim | Lit anchor | Candidate sources |
|---|---|---|---|
| 7E | Autonomy boundary: shared/bounded autonomy under human oversight, not full autonomy | Baseline | `scope_and_non_goals.md` |
| 7F | Workforce boundary: extending access and reducing operator dependence, not sonographer replacement | Baseline | `scope_and_non_goals.md` |
| 7G | Endpoint boundary: engineering-scientific acquisition metrics, not downstream clinical outcomes | Baseline | `scope_and_non_goals.md` |
| 7H | Patient and setting boundary: claims apply only to populations/conditions tested at each stage | Baseline | `scope_and_non_goals.md` |
| 7I | Robotics boundary: contribution is closed-loop integration, not hardware novelty | Baseline | `scope_and_non_goals.md` (cross-ref 1C) |
| 7J | Translational boundary: no clinical deployment, regulatory submission, or productization claims | Baseline | `scope_and_non_goals.md` |
| 7K | Architecture-commitment boundary: no commitment to specific algorithms, model architectures, or simulation platforms | Baseline | `scope_and_non_goals.md` |

#### §11.B Claims to avoid: forbidden-phrasings table (11 rows)

Single table (kept in the current claim-bank §7 format). Each row pairs a forbidden phrasing with its preferred alternative.

| ID | Forbidden phrasing | Why dangerous | Preferred alternative | Cross-ref |
|---|---|---|---|---|
| 11A | "Fully autonomous echocardiography" | Triggers scope, feasibility, and ethical objections | "Closed-loop acquisition under shared autonomy" | 7E |
| 11B | "Replace sonographers" / "eliminate operator dependence" | Workforce-politics pushback | "Extend access," "reduce variability" | 7F, 3D |
| 11C | "Build a robot" / hardware-first framing | "Gadget-building" failure mode | Center the perception-control integration | 1C, 7I |
| 11D | "Improve patient outcomes" (as measured endpoint) | No outcomes data; not the project's scope | "Improve acquisition reliability and diagnostic quality" | 7G, 9K |
| 11E | "All views / all patients / all settings" | Overclaims scope | "A defined subset of standard TTE views" | 7A, 7H |
| 11F | "Solve the echocardiography access problem" | Not credible at qualifier scope | "Address a specific technical barrier in the acquisition bottleneck" | 1B |
| 11G | "Novel robot" / "our robotic platform" (as innovation) | Implies hardware is the contribution | Describe matter-of-factly; center integration | 1C, 10J |
| 11H | "Clinically ready" / "deployment-ready" | Staged validation, not translational | "Validated under progressively realistic conditions" | 7J, 8A |
| 11I | "First robotic ultrasound" / "first robotic echo" | Strawman novelty; the field is established | "Bounded integration within an established field" | 4A, 4B |
| 11J | "Solved by [X system]" | Misreads comparator coverage | "Addresses subproblem X; does not close integration Y" | §5 |
| 11K | Regulatory / FDA-specific claims without primary records | Unverified high-risk regulatory phrasing | Soften to "telerobotic platforms have established clinical precedent" or remove | 3B |

### §12 — Framing principles and committee strategy (5 entries, non-counted)

| ID | Principle title | Lit anchor | Candidate sources |
|---|---|---|---|
| 12A | Defensible motivation over impressive technology | Baseline | `committee_rubric.md` |
| 12B | One crisp barrier, not diffuse ambition | Baseline | `committee_rubric.md`, 1B |
| 12C | Science (hypothesis testing), not product development | Baseline | `committee_rubric.md`, 6A–6E |
| 12D | Distinctness from dissertation work | Baseline | `rutgers_qual_rules.md` |
| 12E | Graceful degradation as a generalizability defense (oral-defense tactic) | Baseline | `committee_rubric.md` |

### Maturity and support-status summary

Single status table — synthesized from §1–§12 at draft time, not enumerated here.

---

## 11. Inventory Summary and Multi-Home Flags

### 11.1 Per-section title count

| Section | Title count |
|---|---|
| §1 Core project-defining | 3 |
| §2 Significance and motivation | 6 |
| §3 Why robotics is necessary | 4 |
| §4 Field positioning and integration gap | 11 (4 field + 6 gap + 1 method-space adjacency) |
| §5 Comparator positioning | 16 (13 named + 3 clusters) |
| §6 Hypothesis-aligned predictions | 5 |
| §7 View-subset claims | 4 |
| §8 Validation-strategy | 8 |
| §9 Measurement and endpoint | 11 |
| §10 Hardware and architecture-bracket | 10 |
| §11.A Scope-boundary register | 7 (non-counted) |
| §11.B Claims to avoid (forbidden-phrasings) | 11 rows (non-counted) |
| §12 Framing principles | 5 (non-counted) |
| **Active total** | **78** |

### 11.2 Multi-home flags (to resolve at schema-and-content drafting)

Claims that have an equally defensible home in another section. Resolved by: pick a canonical home and add a cross-reference, or repeat with section-specific framing if the proposal use genuinely differs.

- **1C (contribution framing) ↔ 7I (robotics boundary).** Same underlying claim — keep canonical at 1C, cross-ref from 7I.
- **3D (access-extension framing) ↔ 7F (workforce boundary).** Positive framing vs. negative guardrail. Keep both; they serve different proposal sections.
- **4H (attainment vs. maintenance gap) ↔ 8H (validation-stage realism distributes).** Same observation, different uses. Keep both.
- **4J (endpoint heterogeneity gap) ↔ 9A (engineering endpoint frame).** Field-level gap vs. project-level commitment. Keep both.
- **7G (endpoint boundary) ↔ 9K (acquisition-side endpoints).** Mirror claims; keep both because §7 is guardrail and §9 is positive operationalization.
- **5K, 5L, 5M (An+Ko, Zakeri, Alquwaynim) ↔ §10 hardware claims.** These systems also contribute hardware-bracket evidence (10A, 10E, 10H). Keep comparator entries in §5; reference [Mxx] from §10 hardware claims where they cite the same systems for different purposes.
- **9G, 9H (view-maintenance duration; perturbation recovery time).** Both project-defined; no consensus precedent. Flag explicitly at content-drafting time that these are operationalizations the project introduces.
- **10I (gel/coupling management).** No precedent in cardiac corpus. May read as a gap call-out rather than a positive claim — content drafting decides whether to keep as a claim or move to a section commentary.

### 11.3 Citation-coverage spot-check

Master corpus is `[M1]–[M99]`. After the integration pass, the following sources remain **not referenced anywhere in the title list** and warrant a content-pass review to confirm intentional background-only disposition:

- [M32] `ouyang2020videobased` — disembodied AI; cited in F2 as background. Likely retained as inventory background.
- [M34]–[M38] (Muratore, Chen, Chi, Brohan, Isaac Sim) — F2/F4 background only; method-space context, not load-bearing.
- [M57], [M62], [M63], [M64], [M65], [M66], [M67], [M68] (foundation models, VLA cluster excluding M58–M61) — F4 background. Verify all stay background-only.
- [M69] `li-j2023style` — Sim2Real for robotic TEE; F4 background but potentially attachable to 8B (simulation stage role).
- [M73] `urrea2026sparse` — sparse probe optimization; F4/F5 background only.
- [M74] `nvidia-isaachealthcare` — vendor doc; F4 background only.

**Sources attached during the integration pass** that previously appeared on this list: M33 (already in 4A as supp; previously listed in error), M39 (now in 10B supp), M52 (now in 4F supp), M58–M61 (now primary/supporting in new claim 4K), M87 and M88 (now in 4F supp), M89 (now in 4G supp), M90 (now in 5O supp). M86, M92, M93 were already attached prior to this pass (in 3B, 5O, 5O respectively).

This list is a checklist for the content-drafting pass: each unattached `[Mxx]` should be either deliberately background-only (treated as inventory context in `annotated_bibliography.md` only) or attached to a specific claim. None should be silently orphaned.

---

## 12. Forward-Pass Compression Plan

The 100-title inventory in §10 (now 78 active titles after the §7 → §11 restructure) is the *raw* inventory. The next pass (schema design + content drafting) should compress it to approximately **46–54 active titles** by absorbing per-system, per-stage, and per-component detail into structured supporting tables rather than separate claim entries. §11 and §12 entries are kept but remain non-counted.

The rule for earning a standalone claim entry in the next pass: a title earns its own entry only if it (a) directly supports a proposal paragraph or oral-defense answer, (b) has a distinct evidence cluster, and (c) needs its own guardrail. Titles that fail any of the three either get merged with a sibling claim, move into a supporting table, or move into another claim's guardrail field.

### 12.1 Per-section compression targets

**§1 Core project-defining (3 → 3).** No change. Each title supports a distinct proposal paragraph.

**§2 Significance and motivation (6 → 5–6).** Possibly merge 2A (echo is frontline) and 2C (operator-dependent) if drafting reveals they always co-occur. Otherwise no change.

**§3 Why robotics is necessary (4 → 3–4).** Consider consolidating 3D (access-extension framing) into 3B's guardrail field, since 3D is the positive framing of the access-not-replace boundary already captured by 7F (workforce boundary in §11.A register).

**§4 Field positioning and the integration gap (11 → 8–10).** Preserve the six gap sub-claims (4E–4J) under one organizing parent claim ("Integration gap: closed-loop runtime integration under realistic TTE constraints") so the section reads organized rather than inflated. Retain 4K (world models / probe guidance) as a method-space adjacency claim. §4 is the project's intellectual spine; do not over-cut.

**§5 Comparator positioning (16 → 5–6 + per-system matrix).** Largest compression. Convert the 13 per-system claims (5A–5M) into a **comparator matrix** with columns: *system / source / anatomy / autonomy class / what it demonstrated / what it did not close / proposal use*. Keep these synthesis-level claims as standalone entries:

- Cardiac robotic precedent exists but is fragmented (with Echo-Robot [M30] retained as a standalone anchor claim because the committee will probe it explicitly).
- Teleoperation cluster: robot-mediated remote acquisition ≠ closed-loop acquisition (5N).
- AI-guided human-operator cluster: real-time feedback improves human scanning but ≠ embodied robotic acquisition (5P).
- Non-cardiac autonomous cluster: anatomy-specific autonomy raises the bar without solving TTE (5O).
- Remaining TTE integration gap (synthesis across the matrix; cross-references §4).

**§6 Hypothesis-aligned predictions (5 → 4–5).** Possibly merge 6C (view maintenance) and 6D (less performance degradation) since both are robustness predictions; defer the merge until drafting shows whether they appear in separate sentences.

**§7 View-subset claims (4 → 4).** Already trimmed during integration pass. View-subset positive claims retained; scope-boundary entries live in §11.A register.

**§8 Validation-strategy (8 → 2–3 + stage table).** Keep "Staged validation logic" as the main claim (replaces 8A). Keep "No single model captures all relevant TTE constraints simultaneously" as a second claim (8G). Convert the five per-stage entries (8B–8F) into a **stage table** with columns: *stage / example model / what it captures / what it cannot capture / best-supported endpoints / role in this project*. The 8H realism-distribution claim absorbs into the main staged-validation claim's guardrail.

**§9 Measurement and endpoints (11 → 5–6). Preserve the attainment-vs-maintenance distinction.** Keep separate entries for diagnostic-quality operationalization (9B), image-quality scoring methods (9C), latency (9D), and contact-force metrics (9I). Merge endpoint microclaims:

- 9E (attainment success rate) + 9F (time-to-view) → one "Attainment endpoints" claim.
- 9G (view-maintenance duration) + 9H (perturbation recovery time) → one "Maintenance & recovery endpoints" claim.
- **Net 4 → 2 (NOT 4 → 1).** The attainment-vs-maintenance gap is the project's core integration claim (4H), so their operationalizations must remain distinguishable.

Drop 9K (acquisition-side endpoints, not clinical outcomes) — mirrors the §11.A 7G guardrail and can be cross-referenced rather than restated. Keep or demote 9J (repeatability/reproducibility) depending on whether the planned methods foreground it.

**§10 Hardware and architecture bracket (10 → 5–6).** Keep platform bracket (10A), F/T sensing + safety (10B + 10F merged), ultrasound interface (10C), control architecture (10E), and respiratory motion handling (10H). Move compute substrate (10D), external sensing (10G), gel/coupling management (10I), and platform-neutrality (10J) into a **hardware-details table** or into other claims' guardrail fields. The hardware section should support feasibility of the scientific plan, not become a parts catalog.

**§11 Guardrail registers and §12 Framing principles.** Kept but non-counted in any active-title total.

### 12.2 Compressed-inventory budget

| Section | Current (active) | Recommended (active) |
|---|---|---|
| §1 Core project-defining | 3 | 3 |
| §2 Significance and motivation | 6 | 5–6 |
| §3 Why robotics is necessary | 4 | 3–4 |
| §4 Field positioning and integration gap | 11 | 8–10 |
| §5 Comparator positioning | 16 | 5–6 + per-system matrix |
| §6 Hypothesis-aligned predictions | 5 | 4–5 |
| §7 View-subset claims | 4 | 4 |
| §8 Validation strategy | 8 | 2–3 + stage table |
| §9 Measurement and endpoints | 11 | 5–6 |
| §10 Hardware and architecture bracket | 10 | 5–6 |
| §11.A Scope-boundary register | 7 (non-counted) | 7 (non-counted) |
| §11.B Claims to avoid | 11 (non-counted) | 11 (non-counted) |
| §12 Framing principles | 5 (non-counted) | 5 (non-counted) |
| **Active total** | **78** | **~46–54** |

### 12.3 Schema implication

The compression assumes that the per-claim schema (sketched in §6) includes a `Guardrail` field per entry, and that the supporting tables (comparator matrix, stage table, hardware-details, scope-boundary register, forbidden-phrasings) live as high-quality structured tables, not loose prose. The schema-design pass should commit to those table column structures alongside the per-claim entry fields. The `claim_bank_handoff.md` document carries the open decisions on schema fields and supporting-table column schemas.

---

## 13. Next pass

With categories locked (§9), titles inventoried (§10–§11), audit findings integrated, and compression targets set (§12), the next pass is **schema design + content drafting** on the revised `claim_bank.md` itself. Entry point: `claim_bank_handoff.md`, which carries the open decisions, the next-step sequence, and the reading list a fresh agent needs to land cold.

The next pass will:

1. Decide the per-claim schema fields and `Lit anchor` convention (handoff §2.1, §2.2). Resolves the deferred decisions on provenance and status-tracking vocabulary from §7.
2. Commit to supporting-table structures and inline-vs-sub-file placement (handoff §2.3, §2.4); resolve §12 framing-principles fate (handoff §2.5).
3. Apply the forward-pass compression per §12 above. Target ~46–54 active titles.
4. Promote compressed titles into full claim entries with `[Mxx]` citations attached and phrasing guardrails specified.
5. Replace `04_proposal_development/claim_bank.md` content. Retire this understanding report, `claim_bank_handoff.md`, and any intermediate working documents to `99_archive/`.

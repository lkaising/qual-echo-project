# Prompt — Build `understanding_the_approach_section.md`

**File:** `04_proposal_development/research_strategy/approach/prompt.md`

**Role:** Entry-point briefing for an agent tasked with drafting `understanding_the_approach_section.md`. This file does not contain the draft; it tells the drafting agent what the document is, what it must contain, where the canonical inputs live, and what discipline rules govern the output.

---

## 1. The task in one sentence

Write the file `04_proposal_development/research_strategy/approach/understanding_the_approach_section.md` — a **standing methodological reference** that explains how the Approach subsection of an NIH-style Research Strategy is structured, what it must do, what it must not do, and how the drafter keeps it bounded against the neighboring subsections (B&S, Innovation, Specific Aims). A clearly-marked, project-specific notes section sits at the **bottom** of the same file. Nothing else.

This is a **craft guide**, not a draft of the Approach prose, not a step pipeline, and not a per-aim outline. The drafts and pipelines come later and live elsewhere (see §6).

---

## 2. Read these before drafting (in order)

Read fully. Do not skim. The first two files are the load-bearing spec; everything else is supporting context.

### Load-bearing spec — read first

1. **`04_proposal_development/research_strategy/approach/approach_buildout_plan.md`** — the planning record. The drafting brief is §10, the section skeleton is §4, the Tier-2 content model is §3, the open items are §9, and the aim anatomy is §5. The Tier-2 candidate list is in §4. Treat **[Decided]** items as binding, **[Proposed]** items as the working draft to ratify or revise during drafting, and **[Open]** items as explicitly out of scope for this file.
2. **`04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md`** — the **precedent and structural sibling**. The Approach craft guide should read as the sibling of this file in voice, depth, density, and section discipline. Mirror its conventions:
   - Top-of-file `**File:**` / `**Role:**` / `**This document is:** / **This document is not:**` block.
   - Numbered top-level sections; tables for taxonomies; named drift modes; discipline tests; a final checklist; a "core rule" one-liner closer.
   - Project-specific material quarantined to the final numbered section (the B&S analog is §11), with a horizontal rule and unmistakable heading separating it from the general craft above.
   - Cross-references to sibling guides rather than re-explaining shared concepts (substitution test, scope guardrails, the eight-guardrail vocabulary filter, etc.).

### Sibling guides — cross-reference, do not duplicate

3. **`04_proposal_development/specific_aims/specific_aims_guide.md`** — sibling craft guide for the Aims page. The Approach guide should cite/cross-reference this where the Aims page constrains what Approach inherits (objective, central hypothesis, aim titles, endpoint families), rather than restating it.
4. **`04_proposal_development/specific_aims/specific_aims.md`** — the current Aims page. This is the spec the Approach must execute against. The guide should treat it as the canonical source for: the three-view subset (PLAX, mid-papillary PSAX, A4C), aim titles and predictions, and the primary/secondary endpoint families.

### Project-defining anchors — the scope and claim envelope

5. **`01_project_baseline/scope_and_non_goals.md`** — the eight scope guardrails. Approach is where scope drift most often appears as methodological overreach (autonomy posture, view-coverage, validation-vs-deployment language). The guide must operationalize the guardrails as an Approach-side vocabulary filter (parallel to B&S §11D), not redefine them.
6. **`01_project_baseline/central_hypothesis.md`** — the two-prediction central hypothesis. The Approach guide's "hypothesis-to-endpoint logic" section (skeleton §4 row 4) is built on this file.
7. **`01_project_baseline/project_brief.md`** — the authoritative framing of the project.
8. **`01_project_baseline/key_definitions.md`** — terminology anchors. Reuse these terms; do not re-coin.

### Literature that feeds Approach — pointer, not lift

The Approach craft guide should explain *which folders feed Approach and how*, parallel to B&S §11B. Read these so you can describe them correctly; do not transcribe their contents.

9. **`03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md`** — methods substrate for Aims 1–3.
10. **`03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md`** — staged-validation logic; phantom and volunteer regimes.
11. **`03_literature/07_methods_extraction/methods_corpus.md`** — methods corpus.
12. **`03_literature/08_hardware_and_system_architecture/architecture_corpus.md`** — hardware and system architecture corpus (platform-as-vehicle framing).
13. **`03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md`** — comparator positioning (primarily Innovation, selectively informs Approach comparator discipline).
14. **`04_proposal_development/claim_bank.md`** — literature-integrated claim catalog. Useful for Tier-2 anchoring; not a primary input for general-craft content.

---

## 3. Structural requirements for the output

The output is **one file** at `04_proposal_development/research_strategy/approach/understanding_the_approach_section.md`. Its shape is fixed; its contents are yours to author.

### 3.1 Top-of-file block

Open with the same metadata block pattern used in the B&S guide:

- `# Understanding the Approach Section`
- `**File:**` line with the absolute-project path.
- `**Role:**` paragraph stating it is a standing methodological reference for the Approach subsection.
- `**This document is:** … **This document is not:** …` paragraph that makes clear it is a craft guide, not a draft, not a literature review, not a step pipeline, not a per-aim outline.

### 3.2 Body: general craft (Tier 1)

Author the general-craft body using the **section skeleton in `approach_buildout_plan.md` §4** as the starting structure. That skeleton is **[Proposed]** — you may refine section names, merge, or split, but every line in the proposed skeleton's purpose column must be addressed somewhere in the final document. Do not silently drop a row.

The body must include, at minimum:

- What the Approach section is for, and how it relates to B&S (B&S earns the right to propose; Approach executes) and to the Aims page.
- The **aim anatomy** (proposed in the buildout plan §5 as Rationale → Design/Methods → Expected Outcomes → Potential Problems & Alternatives → Rigor). Treat this as the Approach analog of the B&S "five moves." Ratify, refine, or replace — but commit to a named anatomy and use it consistently.
- The Approach **architecture** at the page-budget level (≈6 pages; shared setup posture + 3 aims; figure budget).
- **Hypothesis-to-endpoint logic** — every aim tests a named prediction from the central hypothesis; every endpoint maps to a prediction. Tie back to `central_hypothesis.md` and `specific_aims.md`.
- **Comparator and baseline discipline** — how to isolate the integration effect from each component; what counts as a fair comparator.
- **Potential Problems & Alternatives** — the move that most separates strong vs. weak feasibility scoring at qualifier level. Give it real weight, not a paragraph.
- **Border discipline** — Approach vs. B&S, Approach vs. Innovation, Approach vs. Specific Aims. Mirror the table+substitution-test style used in B&S §5.
- **Rigor, trials, and statistics posture** — calibrated to qualifier level, not clinical-trial level.
- **Figures discipline** — Approach is where the control-loop, experimental-design, and phantom/disturbance diagrams live (the B&S guide explicitly routes system/control-loop figures *out* of B&S and *into* Approach).
- **Drift and failure modes** — at minimum: gadget-build framing, milestone-not-experiment, missing fallbacks, validation-jump (skipping stages), endpoint overclaim, scope creep into clinical-outcome or full-autonomy language, hardware-first framing. Use the B&S §7 "Drift N — Name | Problem | Fix" pattern.
- **Discipline tests + final checklist** — analog of B&S §6 and §12, kept general.
- **The core rule** — a B&S-style one-line closing formulation.

### 3.3 Tier-2 tail: Project-Tailored Notes for the Closed-Loop TTE Proposal

The final numbered section is a **clearly marked, horizontal-rule-separated** Tier-2 block titled along the lines of "Project-Tailored Notes for the Closed-Loop TTE Proposal." This is the **only** place in the document where project-specific content lives. Strip this section and the rest must remain a genre-general guide.

Buildout-plan §4's "Proposed Tier-2 content set" lists the candidate contents: the robot platform, the phantom, the view-adequacy model, the definition of "diagnostic quality," the staged-validation logic, the eight scope guardrails as they apply to Approach, the three-view discipline, the platform-as-vehicle framing, and a literature-folder→Approach map. The final list is not ratified — ratify it during drafting and document any deviation from the candidate set.

The Tier-2 block must include, at minimum:

- **Barrier protection** — restate the project barrier (runtime integration; not workforce, not classification, not robot novelty) and how Approach prose must protect it, parallel to B&S §11A.
- **Literature-folder map for Approach** — analog of B&S §11B; for each `03_literature/` subfolder, name which aim it feeds and what posture Approach takes toward it. Folders that feed B&S (`01_significance/`, `02_current_field/`, `03_core_research_gap/`) appear here only to mark that they route *out* of Approach.
- **Scope-guardrail filter applied to Approach** — analog of B&S §11D. The eight guardrails of `01_project_baseline/scope_and_non_goals.md` reappear as a sentence-level vocabulary filter, with violating language and rewrite moves tuned for Approach (e.g., "validated for clinical deployment" → "exploratory healthy-volunteer feasibility under operator and safety oversight"; "novel robot" → "platform as experimental vehicle").
- **Three-view discipline at the Approach level** — unlike B&S, Approach *does* name the three views (PLAX, mid-papillary PSAX, A4C). State the implications: view-specific attainment criteria, view-specific endpoints where applicable, and the boundary against broader-view claims.
- **Platform-as-vehicle framing** — the robot is the experimental vehicle, not the contribution. This is the single most load-bearing scope posture in Approach.
- **Aim-1-first dependency note** — Aim 1 produces the control-relevant feedback signal that Aims 2 and 3 consume; this dependency is why Aim 1 is drafted first and why the qualifier of the feedback signal (latency, stability, graded-confidence decline) matters before any closed-loop claim is made.

### 3.4 What the document must not contain

Do not write:

- Any draft of the Approach prose itself.
- Per-aim outlines or content (those go in `aim_1/`, `aim_2/`, `aim_3/` later — see `approach_buildout_plan.md` §§5–7).
- A step pipeline (count, names, bootstrap/evidence/README analogs are explicitly **[Open]** in buildout-plan §6 and out of scope for this file).
- A literature review or claim bank rerun.
- A redefinition of the eight scope guardrails (operationalize them; do not redefine).

---

## 4. Voice, density, and craft expectations

- **Match the B&S guide.** Same register: dense, declarative, table-heavy where taxonomies help, no hedging. Read 5–10 pages of `understanding_background_and_significance.md` aloud before drafting to internalize the cadence.
- **Author the guide as a peer of the B&S guide, not a child of it.** Cross-reference shared concepts (substitution test, eight scope guardrails) without repeating their full derivation. A reader holding both files should see two distinct genres of section with overlapping discipline tools.
- **Argument-first, taxonomy-second.** Tables, drift lists, and checklists earn their place when they compress an argument; do not table-ize for decoration.
- **No emojis. No marketing voice. No first-person plural.** This is a standing reference, not a coach.
- **Comment discipline.** Inside the file itself, do not annotate with `[TODO]` or `[note]` placeholders. If a question is genuinely open, state it as a question inside the prose and move on.

---

## 5. Discipline checks before declaring done

Before reporting the file complete, the drafting agent runs each of these self-checks and revises until each passes:

1. **Tier separation.** Cover the Tier-2 tail with a hand and read the rest top to bottom. Does it read as a genre-general guide that could be handed to a writer on a different BME proposal? If any Tier-1 section names the robot, the phantom, the view-adequacy model, or the three views, it has leaked Tier-2 content upward.
2. **Sibling parity.** Place the new file beside `understanding_background_and_significance.md`. Do the two read as siblings — same metadata block shape, same section-numbering depth, same density, same closer style? Differences should be due to genre (Approach vs. B&S), not voice drift.
3. **Buildout-plan coverage.** For each row in `approach_buildout_plan.md` §4's proposed skeleton, name the section in the new file where that row's purpose is addressed. Every row must map.
4. **Tier-2 candidate coverage.** For each item in the buildout-plan §4 Tier-2 candidate list, either include it in the project-notes tail or document why it was dropped.
5. **Border-discipline test.** For every sentence in the Border-discipline section (Approach vs. B&S / Innovation / Aims), apply the substitution test: would the sentence still hold if the project were swapped for another closed-loop BME proposal? Tier-1 sentences must pass; Tier-2 sentences must explicitly fail in the project-tailored direction.
6. **Scope-guardrail clean run.** Read the file with the eight guardrails open beside it. Flag any sentence that admits autonomy, replacement, all-views/all-patients, clinical-outcome, deployment-readiness, custom-hardware, or end-to-end clinical workflow language. Rewrite all flagged sentences.
7. **Cross-reference integrity.** Every file path mentioned in the new guide must resolve to an existing file in the project. If a referenced file does not exist (e.g., `aim_1/` contents that have not been written yet), name it as a forward reference and mark it as forthcoming rather than presenting it as authoritative.

---

## 6. What lives in this file versus what comes later

For the avoidance of doubt:

| Lives in `understanding_the_approach_section.md` | Lives elsewhere |
|---|---|
| General craft of an Approach section / aim | Approach prose drafts → forthcoming per-aim folders |
| Aim anatomy as a reusable shape | Per-aim outlines and notes → `aim_N/` notes files (forthcoming) |
| Border discipline, drift modes, discipline tests, checklist | Step pipeline for drafting each aim → `aim_N/steps/` (forthcoming) |
| Tier-2 project-tailored notes | Per-aim outputs (handoff cards, audits, etc.) → `aim_N/outputs/` (forthcoming) |
| Literature-folder-to-Approach map | The literature itself → `03_literature/` (already authored) |
| Scope-guardrail filter applied to Approach | The guardrails themselves → `01_project_baseline/scope_and_non_goals.md` |

If during drafting a piece of content does not clearly belong in the left column, it does not belong in this file. Park it in a note for the next planning pass.

---

## 7. Deliverable

A single file at `04_proposal_development/research_strategy/approach/understanding_the_approach_section.md`, structured as specified in §3, drafted to the voice and density of §4, and passing the seven self-checks in §5.

The file is the only deliverable. Do not modify other files. Do not create sidecars. If during drafting you discover that `approach_buildout_plan.md` is wrong about a decision, surface that as a question to the user rather than silently diverging.

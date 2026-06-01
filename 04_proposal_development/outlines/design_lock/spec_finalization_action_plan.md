# Proposal Finalization — Action Plan and Sequencing Report

**Scope.** This report operationalizes the 45-item *Proposal Finalization Specification* against the proposal working draft (`04_proposal_development/outlines/proposal_working_draft.md`). It classifies every requirement by the effort needed to close it, maps the dependencies between items, and prescribes an execution order that avoids rework. The specification's 45 requirements span three tiers (executable study design, cross-aim coherence and rigor, and final document production), but this report cuts across those tiers: every item, the new document-production items included, is sorted by the effort needed to close it and placed in the sequence by what it depends on.

**How to use this document.** Work top to bottom through the waves in the *Execution Sequence* section. Each wave lists its items, the decision or edit each requires, and what it depends on. The *Effort Classification* section is the reference for "what does closing this item actually involve." The *Dependency Map* explains why the order is what it is. An item is considered **done** when, after the prescribed action, the draft would satisfy the corresponding specification entry with no further work.

---

## 1. Summary

- **45 requirements total**, sorted into four effort classes. The new document-production items (41 to 45) distribute across the same classes rather than forming a separate group.
- **~28 can be closed quickly:** 9 are already satisfied by the current draft (need only confirmation or a one-line nudge), and 19 are clean drop-ins of a specified default value or a single well-specified edit into an existing slot.
- **10 are quick once a single decision is made** — the specification narrows each to a short menu; after the choice, the edit is a sentence or two.
- **7 are substantive** and must be scheduled deliberately: they require synthesis, cross-document reconciliation, or aggregate the other items. Two of these (the design-lock table and the deferred-language sweep) are by nature the *last* steps.

The execution sequence is designed so that the foundational decisions land first, the link-by-link endpoint definitions run in strict order, and the document-wide aggregators, narrative consolidations, and sweeps run only after their inputs are committed. The document-production items are slotted the same way: each lands in the wave where the content it depends on has just been locked.

---

## 2. Effort Classification

### Class A — Already satisfied (confirm or one-line micro-edit)

The draft already does the substantive work. Action is confirmation or a small placement nudge.

| # | Item | Current state | Action to close |
|---|------|---------------|-----------------|
| 6 | Per-aim statistical decision rules | The three Rigor paragraphs state the primary contrast per aim (Aim 1: runtime vs strongest non-integrated baseline, effect size + CI; Aim 2: integrated vs pose-only superiority on attainment + separate non-inferiority on quality; Aim 3: integrated vs pose-only on maintenance/recovery). | Verify wording matches the specification's intent; no substantive addition. |
| 9 | Runtime signal vs diagnostic endpoint separation | Stated explicitly in Aim 3 ("the control proxy never grades its own target"); implied in Aim 2 via the blinded multi-rater panel. | Add the matching separation clause to Aim 1 Expected Outcomes and an explicit separation clause to Aim 2 Design and Methods; Aim 3 already sufficient. Prose/status lock, no design-lock-table row. |
| 10 | Operational definition of the four arms | Four arms named in Aim 2/3 prose with identical safety floor/cap/abort so differences trace to the control law. A Figure 1 design-spec file exists. | Confirm Figure 1 columns match the specification's six-column table; no new design work. |
| 17 | Definition of recovery time | Aim 3 gives start→end ("crossing-down to crossing-up within a fixed budget") and non-recovered handling ("recovery as a success fraction retaining non-recovered trials"). | Add one explicit line: recovery start = imposed-loss onset. |
| 18 | Respiratory motion as the Aim 3 core | Aim 3 Design opens with respiratory = committed anchor; rib/window/coupling = target additions; volunteers = exploratory. | Optionally tighten into the literal first sentence as an explicit hierarchy. |
| 30 | Explicit denominator logic | Present nearly verbatim: maintenance conditioned on attainment, recovery as a success fraction, "so no arm wins by attaining or recovering rarely." | None. |
| 32 | Separation of phantom and volunteer claims | Aim 3 Expected Outcomes distinguishes phantom (primary hypothesis) from volunteer (feasibility/direction/safety). | Move the sentence to *open* Expected Outcomes; trivial reorder. |
| 33 | Boundaries of volunteer feasibility | Stated in Rigor: the small sample can make an effect plausible and bound its size, not establish generalizable performance. | None. |
| 41 | Figure assets (comparator and disturbance figures) | Both figures are already built (`04_proposal_development/figures/`); the content they depict is locked upstream in items 10 and 18 to 20. | Confirm Figure 1 and Figure 2 match those locked values and that Aim 3's "(Figure 1)" back-reference resolves; no new rendering. |

### Class B — Drop-in of a specified default (low judgment)

The specification supplies a complete, defensible default and the draft has a clear slot, often currently occupied by deferred language. The class also holds the few well-specified editorial edits — a trim, a single added sentence, a consolidation of an already-locked value — where one clear action closes the item with no judgment call beyond placement.

| # | Item | What to drop in |
|---|------|-----------------|
| 4 | Quantitative "control-relevant" | Replace qualitative "low-latency, stable, graded" with numeric defaults: latency median ≤100 ms / p95 ≤150 ms / ≥10 Hz; stability MAD ≤0.05 on a 0–1 score over 2 s; Spearman ≥0.7 across ≥4 ordered levels; κ ≥0.60. |
| 5 | Controller logic (3–5 sentences) | Insert the bounded gradient-seeking + impedance/admittance + quality-modulated-force-within-envelope description into Aim 2 Design. |
| 8 | Per-view diagnostic-quality criteria | Add the PLAX / mid-papillary PSAX / A4C landmark criteria (table or three-line enumeration). The BSE source is already cited. |
| 11 | Robot platform | Name the default: 6-DOF collaborative arm (e.g., UR5e/UR3e) + wrist force/torque sensor, ROS 2 / MoveIt 2, ~500 Hz real-time interface. Replaces "research collaborative-arm experimental vehicle." |
| 12 | Phantom | Name a default commercial TTE phantom (e.g., Blue Phantom / Kyoto Kagaku / CIRS) used as-is for the static stage; mounted on a single-axis motion stage for the dynamic stage. |
| 19 | Respiratory severity levels | State 5 / 10 / 15 mm peak-to-peak at ~0.25 Hz plus an irregular-breathing condition. |
| 20 | Operational definition of each disturbance | Add the four-row production-method / severity-variable / endpoint table; most content is already in Aim 3 prose. |
| 21 | Cross-aim dependency table | Add the four-row inheritance / failure-consequence table (best as an appendix or coherence box given page budget). |
| 24 | Train/val/test split | One sentence: patient-level split, view-balanced, no leakage, held-out test set for final characterization. |
| 27 | Minimum meaningful difference (attainment) | State the anchor: ≥10-point absolute gain over the ~0.78 field baseline (to ~0.88). |
| 35 | Temporal aggregation sweep | List the windows: 33 / 100 / 167 / 333 ms plus 0.5 s and 1 s; the controller selects the knee. Replaces "swept aggregation-window axis." |
| 36 | Precise latency measurement | Add the sixth timestamp point and the cross-host sync method (IEEE 1588 PTP or shared hardware trigger). |
| 37 | Stability metric units | Add scale (0–1 normalized), window (2 s), held-constant condition, multiple windows per session. |
| 38 | Graded coupling-loss levels | Name the five ordered levels: full gel → reduced film → ~half lift-off → fixed air gap → full decoupling. |
| 39 | Sharpened central hypothesis | Rewrite the two predictions to map directly onto Aim 2 (reliable/efficient attainment without quality loss) and Aim 3 (longer maintenance, faster recovery, less degradation). |
| 40 | Clarify "comparable to less-integrated baselines" | Replace that phrase in the central hypothesis with "improves attainment efficiency and reliability while preserving diagnostic-quality rate relative to the strongest image-feedback comparator." |
| 42 | De-duplicate the Approach aim restatements | Trim each Approach aim's opening from a near-verbatim restatement of its Specific Aim to a one-line pointer back to it. |
| 44 | Consolidate the field-baseline anchor | State the ~0.78 A4C baseline once with full context (source and meaning), then back-reference it at its other recurrences. Inherits the value locked in items 7 and 27, so it follows them. |
| 45 | Approach lead-in bridge | Insert one bridging sentence before Aim 1 establishing the staged computational, then phantom, then volunteer arc. |

**Editing-pass clusters (do together):**
- **Hypothesis sentence:** 39 + 40 edit the same sentence.
- **Aim 1 metrology:** 4 + 35 + 36 + 37 + 38 are one editing pass.
- **Disturbance set:** 19 + 20 + 38 are one editing pass (38 is shared with the metrology pass).
- **Approach-section trims:** 42 + 45 both reshape the Approach openings (drop the aim restatements, add the lead-in bridge); do them in one read once the aims framing is final.
- **Gated on upstream locks:** 44 cannot drop in until the 0.78 anchor is fixed in 7 + 27; fold it into the statistics editorial pass.

### Class C — Quick, but each needs one decision first

The specification narrows each to a short menu. After the choice, the edit is one to two sentences.

| # | Item | The decision to make |
|---|------|----------------------|
| 3 | Default image-quality model | Pretrained vs fine-tuned vs de novo; view-specific vs shared. (Pairs with 23.) |
| 7 | Sample-size / trial-count posture | Pick one: ~100+ trials/arm; or widen non-inferiority margin to ~15 points; or downgrade quality-preservation to an estimation endpoint. |
| 14 | Aim 2 stopping criteria | Set concrete values: adequacy threshold, hold-interval duration, search-window / motion budget, safety-abort conditions. |
| 15 | Definition of attainment success | Choose: success requires both runtime crossing+hold and blinded confirmation, or report the two endpoints separately. (Draft leans "separate.") |
| 23 | Dataset & labeling plan | Commit to the public-dataset anchor (e.g., CAMUS / TMED-2 / EchoNet-Dynamic / Unity) and inherit each dataset's label protocol. Replaces bare "archival cardiac clips." |
| 25 | Rater workflow | Pick number of raters, expertise level, frames vs clips, de-identification/randomization, adjudication rule. |
| 26 | Non-inferiority margin | 10 points vs 15 points (ties to item 7 — decide together). |
| 29 | Definition of imposed loss | Choose the loss event (e.g., forced displacement, coupling disruption, or drop below threshold for a fixed interval). |
| 31 | Volunteer cohort | Accept N≈6–12, sex/body-habitus diversity goal; remaining inclusion/exclusion is standard. |
| 34 | Randomized start-pose generation | Set translation and angular bounds, view-specificity, the matched-across-arms rule, and unsafe-start exclusion. |

### Class D — Substantive (schedule deliberately)

These require synthesis, cross-document reconciliation, or aggregate the other items.

- **1 — Design-lock table:** the capstone artifact; finishable only after the Class A–C decisions are locked.
- **2 — Replace all deferred language:** a full-document sweep inheriting every committed value (the draft still carries "pre-specified," "a threshold," "trial counts fixed before data collection," "defined later," etc.). Must be last.
- **13 — Force-safety bounds:** real numbers carrying IRB/clinical-sign-off caveats; sensitive, not a casual drop-in.
- **16 — Maintenance duration:** several rules still missing — timing start, brief-drop tolerance, censoring, runtime-vs-expert keying.
- **22 — Harmonized fallback map:** requires verifying that the Aim 1 two-view, Aim 2 PSAX, Aim 3 respiratory-only, and force-coupling-handoff fallbacks do not conflict — analytical, not mechanical.
- **28 — Failed-trial accounting:** enumerating every disposition without introducing bias needs care.
- **43 — Reconcile Innovation against Background:** a cross-section reconciliation, not a local edit. Reframe Background as the unmet gap and Innovation as the specific contribution, and break the shared citation chain (M17, M56, M98, M30). Belongs with the coherence aggregators (21, 22), finishable only once both sections' content is otherwise stable.

---

## 3. Dependency Map

### Item 1 has two roles

The design-lock table is both a working ledger and a final deliverable:

- **The design-lock *decisions*** (model, platform, phantom, thresholds, margins) are genuinely foundational; everything downstream inherits them.
- **The design-lock *table* (the artifact)** records those decisions and can only be completed once they exist.

Practical consequence: **start Item 1 as an empty skeleton table** (rows = the locks the specification lists), **fill a row each time a decision is locked**, and **finalize it last**. This keeps the table as both scratchpad and deliverable and ensures no decision is held un-recorded.

Item 2 (replace deferred language) is the true final step — a document-wide sweep that mechanically inherits every committed value and must read the final prose, including the narrative edits (42 to 45). Doing it early guarantees rework.

### Four dependency "spines"

Almost every item hangs off one of these chains:

1. **Perception spine:** Model (3) → control-relevant criteria (4) → dataset/labels (23) → split (24). The Aim 1 metrology items (35, 36, 37, 38) attach here.
2. **Hardware spine:** Platform (11) + Phantom (12) → controller logic (5) → four arms (10) → force bounds (13) → disturbances (19, 20, 29) → start-pose (34) → volunteers (31). The two figures (41) render this spine's outputs — Figure 1 the four arms (10), Figure 2 the disturbance set (18 to 20) — so the figure-confirmation step hangs off its tail.
3. **Statistics spine:** Posture (7) → non-inferiority margin (26) + minimum meaningful difference (27) → per-aim decision rules (6). The field-baseline consolidation (44) inherits the 0.78 anchor fixed at 7 and 27, so it cannot land until they lock.
4. **Endpoint-operationalization chain (the most sequential):** threshold from (4) → Aim 2 stopping (14) → attainment success (15) → maintenance (16) → recovery (17) → imposed loss (29) → denominator (30) → failed-trial accounting (28). Each definition reuses the previous one's terms, so this chain must run in order.

### Cross-cutting prerequisites

- The signal-vs-endpoint separation principle (9) and the per-view diagnostic criteria (8) must be set **before** the endpoint chain, because attainment success (15) and the rater workflow (25) score against them.
- The three coherence aggregators — cross-aim dependency table (21), fallback map (22), and the Innovation-versus-Background reconciliation (43) — together with the two bookends (1, 2), each summarize or harmonize decisions made elsewhere, so they can only be finished once their inputs are locked.
- The Approach-section trims — de-duplicating the aim restatements (42) and adding the lead-in bridge (45) — depend on no design lock, only on the aims framing being final; they ride along once the hypothesis sharpening (39, 40) settles the aim wording.

---

## 4. Execution Sequence (8 waves)

### Wave 0 — Set up the ledger
- **1 (skeleton only):** create the lock table with empty rows for model, dataset, controller, robot platform, phantom, target views, thresholds, trial counts, statistical margins, safety limits, and volunteer scope.

### Wave 1 — Foundational decision locks
*The spine roots; nothing real can be written until these exist.*
- **3** Model identity → then **23** dataset/labels → then **24** train/val/test split *(strict order: the split depends on the datasets).* **Lock:** Fill the Model (item 3) and Dataset (item 23) rows of `design_lock_table.md`.
- **11** Platform and **12** Phantom *(independent of each other; do together).* **Lock:** Fill the Robot platform (item 11) and Phantom (item 12) rows of `design_lock_table.md`.
- **7** Statistical posture *(blocks 26, 27, 6).* **Lock:** Fill the Trial counts (item 7) row of `design_lock_table.md`.
- **9** Signal-vs-endpoint separation *(a principle the endpoint chain depends on).*

### Wave 2 — First-order build on the spine
- **5** Controller logic *(needs 11)* → **10** Four-arm definition *(needs 5; verify against Figure 1).* **Lock:** Fill the Controller (item 5) row of `design_lock_table.md`.
- **4** Control-relevant quantitative criteria *(needs 3; defines the threshold the endpoint chain reuses).* **Lock:** Partially fill the Thresholds (items 4, 14) row of `design_lock_table.md` with the item-4 control-relevant criteria; the item-14 stopping values complete it in Wave 3.
- **8** Per-view diagnostic criteria *(near-standalone; needed before 15 and 25).* **Lock:** Fill the Target views (item 8) row of `design_lock_table.md`.
- **26** Non-inferiority margin + **27** Minimum meaningful difference *(both need 7 — decide together).* **Lock:** Fill the Statistical margins (items 26, 27) row of `design_lock_table.md`.
- **13** Force-safety bounds *(needs 11 + 12; the slow one — start early so IRB caveats can settle).* **Lock:** Fill the Safety limits (item 13) row of `design_lock_table.md`.

### Wave 3 — The endpoint chain (strict order)
- **14** Aim 2 stopping *(needs 4)* → **15** Attainment success *(needs 14, 8, 9)* → **16** Maintenance *(needs 15)* → **17** Recovery *(needs 16)* → **29** Imposed loss *(needs 16/17)* → **30** Denominator logic *(needs 15–17)* → **28** Failed-trial accounting *(needs 14–17, 29 — last in the chain).* **Lock:** Complete the Thresholds (items 4, 14) row of `design_lock_table.md` with the item-14 stopping values, closing the row begun in Wave 2.

### Wave 4 — Cluster editing passes (parallelizable)
- **Aim 1 metrology pass:** 35, 36, 37, 38 *(38 also feeds the disturbance set).*
- **Disturbance pass:** 18, 19, 20 *(need 12; reuse 29 and 38).*
- **41** Confirm the two figures match the now-locked four-arm (10) and disturbance (18, 19, 20) content and that Aim 3's "(Figure 1)" back-reference resolves *(figures already built; this is the first wave where everything they depict is committed).*

### Wave 5 — Fairness & cohort
- **34** Randomized start-pose *(needs 11/12).*
- **31** Volunteer cohort *(needs 13).* **Lock:** Fill the Volunteer scope (item 31) row of `design_lock_table.md`.
- **32, 33** Volunteer-claim boundaries *(near-done; quick confirm).*

### Wave 6 — Statistics, hypothesis, and Approach editorial
- **6** Per-aim decision rules *(needs 7; mostly present — confirm).*
- **39 + 40** Hypothesis sharpening *(same sentence — do together; cleanest once aims framing is locked).*
- **44** Consolidate the field-baseline anchor *(needs 7, 27; state the 0.78 baseline once with full context, then back-reference it).*
- **42 + 45** Approach-section trims: drop the aim restatements, add the lead-in bridge *(do once 39/40 settle the aim wording).*

### Wave 7 — Coherence aggregators
- **22** Harmonized fallback map *(needs all four fallback states reconciled).*
- **21** Cross-aim dependency table.
- **43** Reconcile Innovation against Background *(both sections stable; reframe gap vs contribution and break the shared M17/M56/M98/M30 citation chain).*

### Wave 8 — Bookends (close out)
- **1 (finalize)** Complete the lock table from the filled rows.
- **2** Deferred-language sweep — **absolutely last**, so it inherits every committed value and reads the final prose.

---

## 5. Rationale for the Order

- **The bottom of the document depends on the top.** Aim 2 and Aim 3 reuse Aim 1's threshold and the platform/phantom choices, so the perception and hardware spines go first.
- **The endpoint chain is link-by-link.** "Maintenance" is defined in terms of "attainment," which is defined in terms of the "stopping threshold." Working out of order forces definitions to be rewritten.
- **Aggregators and bookends are downstream by nature.** The dependency table, fallback map, lock table, and deferred-language sweep are summaries of decisions made elsewhere; finishing them early only means redoing them.
- **The document-production items follow their inputs, not a single editorial bucket.** Figure confirmation (41) waits for the four-arm and disturbance locks; the baseline consolidation (44) waits for the statistical anchor (7, 27); the Innovation-versus-Background reconciliation (43) joins the coherence aggregators; the Approach-section trims (42, 45) follow the final aims framing. Each sits in the wave where the content it refines has just settled, so none of them invites re-editing.

A useful property of this plan: Waves 1–2 concentrate the decisions that require judgment (Class C plus the foundational Class B locks). Once those land, Waves 3–6 become largely fast, low-judgment editing passes drawing on Class A confirmations and Class B drop-ins.

---

## 6. Item Index by Class

- **Class A (already satisfied):** 6, 9, 10, 17, 18, 30, 32, 33, 41
- **Class B (drop-in default or specified edit):** 4, 5, 8, 11, 12, 19, 20, 21, 24, 27, 35, 36, 37, 38, 39, 40, 42, 44, 45
- **Class C (one decision first):** 3, 7, 14, 15, 23, 25, 26, 29, 31, 34
- **Class D (substantive):** 1, 2, 13, 16, 22, 28, 43

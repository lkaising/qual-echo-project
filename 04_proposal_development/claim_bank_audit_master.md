# Claim Bank — Master Audit

**File:** `04_proposal_development/claim_bank_audit_master.md`

**Status:** Working audit document. Integrates two independent reviews of `claim_bank_understanding_report.md` performed before the schema-and-content drafting pass on `claim_bank.md` begins.

**Role:** Single reference for the next pass. Combines (a) an internal factual-fidelity audit covering source assignments, lit-anchor correctness, coverage completeness, decision robustness, and orphan handling, with (b) an external structural-compression review covering the active-title count and inventory object-type discipline.

**This document is not:** the revised claim bank itself, a literature review, or a planning memo.

**This document is:** a pre-drafting audit and recommendation set, structured so each finding is independently actionable.

---

## 1. Executive Summary

The work-to-date documented in `claim_bank_understanding_report.md` is **sound enough to proceed to schema-and-content drafting**, with correctable findings in two orthogonal categories.

**Correctness findings (internal audit).** The document-role characterizations, the §9.3 verification pass, and the four resolved structural decisions hold up under adversarial review. The concrete issues are a handful of incorrect `Lit anchor:` cell values in §10 (claims citing `[Mxx]` sources whose F-file pointers are wrong), one genuinely missing claim home for the F4 §6 "learned probe guidance / world models as adjacent method space" cluster, a primary/supporting weighting issue in claim 4F, and several orphan `[Mxx]` sources (notably M39, M52, M58–M61, M87–M90) that need explicit attachment rather than implicit "verify background-only" disposition.

**Structural findings (compression review).** The 100-title inventory mixes several object types — proposal claims, comparator rows, endpoint sub-definitions, scope guardrails, hardware operational notes, and committee-strategy heuristics — which inflates the active count. After applying the rule that a title earns its own claim entry only if it (a) directly supports a proposal paragraph or oral-defense answer, (b) has a distinct evidence cluster, and (c) needs its own guardrail, the active inventory compresses to roughly 46–54 titles, with §11 (guardrails) and §12 (framing principles) kept but not counted, §5 collapsed to a few synthesis claims plus a per-system matrix, §8 collapsed to one staged-validation claim plus a stage table, and §7 scope boundaries moved to a scope-boundary register.

Neither category of finding blocks the next pass. The recommended sequence is to apply the correctness fixes first (they affect the inventory's source-trace integrity), then the compression restructuring (which is mostly schema-design work that happens during the next pass anyway).

---

## 2. Findings by Check — Internal Audit

### Check 1 — Document-Role Characterizations (Report §3)

The report's characterizations match the actual document contents. Each F-file does carry an explicit "Claims this literature supports / does not support" list, a source map clustering sources into primary/supporting/background tiers, and a project-relevant takeaway. The `master_sources.md` file is structurally a stable-handle lookup (citekey, `[Mxx]`, type, tier per file, "Cited in: F-file" trace) without claim content. `annotated_bibliography.md` is genuinely source-indexed with "Paper-specific support" + "Project-specific use" paragraphs per source. The baseline trio supplies hypothesis, barrier, contribution-framing, and scope-guardrail language that the current `claim_bank.md` §1, §6, §7 already inherits.

**No findings on this check.**

### Check 2 — Verification-Pass Soundness (Report §9.3)

Spot-checked each F-file's source-map clusters against the 12-section structure:

- **F1 clusters** (demand/centrality, workforce, operator dependence, tele-echo, geographic, ergonomic, access-extension bridge) → §2 (six clusters) and §3D. ✓
- **F2 clusters** (field landscape, teleop, semi-autonomous, force/contact, learning-based nav, cardiac-adjacent, perception adjacency, rib/intercostal, validation, method-space) → §4, §3, §8, §9, §10. ✓
- **F3a** (view standardness, cardiac robotic attainment, AI-guided cardiac, maintenance gap, rib/intercostal, robot-assisted vs autonomous) → §7, §5, §4. ✓
- **F3b** (six gap sub-clusters + non-cardiac autonomy + perception-as-control-input + endpoint heterogeneity) → §4, §5, §8, §9. ✓
- **F5** (staged chain, simulation, benchtop, phantom, thorax, motion, volunteer, endpoints, force safety, comparators, view subset) → §8, §9, §7, §5. ✓
- **F6** (teleop, image-guided, force-guided, non-cardiac autonomous, cardiac-adjacent, AI-guided) → §5, §4, §10. ✓
- **F7/F8** → §9, §10. ✓

The §9.3 claim that "every claim cluster across F1–F8 + current claim bank + baseline has at least one natural home" is **sound**.

### Check 3 — Source Assignments in Title Inventory (Report §10)

Most assignments are clean. The findings below are concentrated in the `Lit anchor:` column.

**Lit-anchor errors in §5 (per-system comparators):**

- **5F (Hao 2025 [M43]) — Lit anchor: F6. Wrong.** Per `master_sources.md`, M43 is cited only in F3a [5], not F6. F3a §3 introduces Hao 2025 as the "2025 framework for autonomous cardiac ultrasound scanning of standard views." Lit anchor should be F3a.
- **5I (Cao 2026 [M29]) — Lit anchor: F6. Wrong.** Per `master_sources.md`, M29 is cited only in F2 [8] and F3b [18], not F6. F6 does not mention Cao at all. Lit anchor should be F2, F3b.
- **5J (Windram PoC + pilot) — Lit anchor: F3a, F5.** Partially wrong. M47 is cited in F3a, F3b, F5; M81 is cited only in F5. The "F3a" portion only covers M47, not M81.

**Lit-anchor errors elsewhere:**

- **3B (telerobotic precedent) — Lit anchor: F1, F6. Wrong on F1.** Cited sources [M85, M80, M81; supp M24, M86]. None are in F1; F1's tele references (M14, M15, M16) are medical tele-echocardiography, not robotic. M85/M86 are F6-only; M80 is F5/F6/F7/F8; M81 is F5-only; M24 is F2/F4. Lit anchor should be F5, F6.
- **4I (TTE disturbance stack rarely jointly evaluated) — Lit anchor: F3b.** Cites M97, which is not in F3b (M97 only in F7, F8). The synthesis comes from F3b §4.5 but the M97 source is F7/F8. Lit anchor should add F7 or F8.
- **10B (F/T sensing topology) — supp M76, Lit anchor: F8.** M76 (Fang) is cited only in F5 [6]. Lit anchor should add F5.
- **10H (Respiratory motion handling) — supp M78, Lit anchor: F8, F7.** M78 (Bolwin thorax) is cited only in F5 [12]. Lit anchor should add F5.

**Source-assignment imbalance in 4F (runtime image-quality–driven force-pose coupling in cardiac TTE):**
4F lists [M30], [M42], [M51] as primary. M51 (Akbari) is **not cardiac** — F3b §4.2 explicitly treats Akbari as a non-cardiac counterexample ("Akbari's loop adjusts compression force but not full probe pose, and is not cardiac"). For a claim scoped to cardiac TTE, M51 fits better as supporting; M30 and M42 are the cardiac primaries.

**Spot-checks that pass:** 5A, 5B, 5C, 5D, 5E, 5G, 5H, 5K, 5L, 5M ✓. §10 hardware claims 10A, 10C, 10D, 10E, 10F, 10G all anchor correctly against F8.

### Check 4 — Coverage Completeness

For each F-file's §6 "Claims this literature supports" list, traced every supported claim to inventory entries. Coverage is good in F1 (all 9 supported claims covered), F3a (all 6 covered), F3b (all 6 covered), F5 (all 7 covered), F6 (all 8 covered).

**One real coverage gap, in F4:**

F4 §6 explicitly supports: *"Learned probe guidance and world models constitute an active and diverse method space for acquisition control [9-12]"* where F4 [9-12] = M58 (EchoWorld), M59 (UltraStar), M60 (SonoSelect), M61 (DAISS). The inventory has **no claim** for this. The closest, 4C ("Echocardiographic perception substrate is mature offline"), is narrower — it's about static perception models, not motion-aware probe-guidance policies. Per `annotated_bibliography.md`, M58–M61 are all tagged `Project role: Supporting technical method` — i.e., not pure background.

§11.3 catches them under "[M57]–[M68] (foundation models, VLA cluster) — F4 background. Verify all stay background-only." But that resolution undercuts F4 §6's positive support for the world-model method-space claim. **Should-fix:** add a §4 claim "Learned probe guidance / world models are an active adjacent method space (not project commitments)" with M58 primary, M59–M61 supporting.

F4 §6's other adjacency claims (multimodal echo models, VLA models) are correctly kept as background-only.

**F1 background source M22 (Narang) handled correctly:** M22 is F1 [BG1] (background) but F6 [22] (primary). The inventory puts M22 in 5P following F6's primary classification. ✓

### Check 5 — Decision Counter-Arguments (Report §9.2)

**Decision 1: Section count = 12.** Counter (10 sections — merge §1+§6, merge §11 back into §7): plausible but not stronger. §1 is identity/hypothesis (used in opening framing); §6 is testable predictions (Aims success criteria). Different proposal-section deployment.

**Decision 2: View-subset folded into §7 with scope-boundary.** Counter (separate sections — view-subset is positive, boundaries are guardrails): has merit but not decisively stronger. The compression review (§8 below) ultimately recommends splitting these anyway by moving boundaries to a scope register, which addresses the underlying concern.

**Decision 3: Framing principles kept in claim bank (§12).** Counter (split to `committee_strategy.md`): moderately strong. §12 entries are heuristics, not claims with `[Mxx]` evidence clusters. Keeping them inside a "claim-indexed, source-attached" catalog dilutes that identity. The compression review (§8 below) aligns with this concern by excluding §12 from the active-title count. **Worth revisiting during schema design.**

**Decision 4: Integration-gap as one §4 with sub-claims (4E–4J).** Counter (six top-level sections) clearly weaker — would over-fragment a tightly coupled synthesis. Decision holds.

### Check 6 — Orphan [Mxx] Spot-Check (Report §11.3)

**Correctly handled as background-only (verify and retain):** M34–M38, M62, M63, M64, M65–M68, M74, M57 (mostly), and the VLA cluster. These are method-space context and correctly excluded.

**§11.3 inaccuracy:** Report says M33 is "Likely supporting in 4A." But M33 **is already** in 4A as `supp [M33]`. Minor self-inconsistency.

**Real orphans that should attach somewhere:**

- **M39 (Finocchi co-robotic):** F2 [18] **primary** in F2's "Semi-autonomous robotic ultrasound assistance" cluster. Annotated bib: "Supporting technical method." Natural attachment: supp in 10B or 4G.
- **M52 (Ning 2021 autonomic RL, RGB-based):** F3b [6] supporting, F4 [7] supporting. F3b §3.2 names it as adjacent runtime-coupling example. Natural attachment: supp in 4F or 5O.
- **M58–M61 (EchoWorld, UltraStar, SonoSelect, DAISS):** Coverage gap, not just orphan — see Check 4.
- **M69 (Li-J style-transfer Sim2Real):** F4 [21] supporting. Natural attachment: supp in 8B.
- **M87 (Chatelain 2015), M88 (Chatelain 2017), M89 (Jiang-Z 2020 normal positioning), M90 (Welleweerd breast):** F6 image-guided/visual-servo cluster; annotated bib "Supporting technical method." §11.3 acknowledges "partial coverage." Natural attachments: 4F supp, 4G supp, 10B supp, or 5O supp.
- **M73 (Urrea sparse probe):** Marginal — could remain background or attach to 8B. Low-stakes.

---

## 3. Inventory Compression Recommendations — Structural Review

The 100-title inventory mixes object types. After applying the rule that a title earns its own claim entry only if it (a) directly supports a proposal paragraph or oral-defense answer, (b) has a distinct evidence cluster, and (c) needs its own guardrail, the active inventory compresses substantially. The target is approximately 46–54 active titles, with §11 and §12 kept but not counted, and per-system / per-stage detail preserved via tables.

### Per-section recommendations

**§1 Core project-defining claims: 3 → 3.** No change. Each title (1A hypothesis, 1B barrier, 1C contribution framing) supports a distinct proposal paragraph.

**§2 Significance and motivation: 6 → 5–6.** Basically no change. Possibly merge 2A (echo is frontline) and 2C (operator-dependent) if drafting reveals they always appear together; otherwise keep separate.

**§3 Why robotics is necessary: 4 → 3–4.** Consider merging 3D (access-extension framing) into 3B's guardrail field, since 3D is functionally the positive framing of the access-not-replace boundary already captured by 7F (workforce boundary). This is a small compression.

**§4 Field positioning and integration gap: 10 → 8–10.** Preserve the six gap sub-claims (4E–4J) but present them under one parent claim ("Integration gap: closed-loop runtime integration under realistic TTE constraints") so the section reads as organized rather than inflated. **Add a new claim** for "Learned probe guidance / world models as adjacent method space (M58 primary, M59–M61 supporting)" — this addresses the Check 4 coverage gap. §4 is the project's intellectual spine; do not over-cut.

**§5 Comparator positioning: 16 → 5–6 + per-system matrix.** This is the largest compression. Convert the 13 per-system claims (5A–5M) into one comparator matrix with columns: *system / source / anatomy / autonomy class / what it demonstrated / what it did not close / proposal use*. Keep these synthesis-level claim titles:
- Cardiac robotic precedent exists but is fragmented (Echo-Robot anchor, with M30 promoted to its own claim because the committee will ask about it explicitly).
- Teleoperation cluster: robot-mediated remote acquisition ≠ closed-loop acquisition (5N retained).
- AI-guided human-operator cluster: real-time feedback improves human scanning but ≠ embodied robotic acquisition (5P retained).
- Non-cardiac autonomous cluster: anatomy-specific autonomy raises the bar without solving TTE (5O retained).
- Remaining TTE integration gap (synthesis across the matrix; cross-references §4).

Keeping Echo-Robot [M30] as a standalone anchor claim alongside the matrix preserves the committee's most-likely line of questioning without inflating §5.

**§6 Hypothesis-aligned predictions: 5 → 4–5.** Basically no change. Possibly merge 6C (view maintenance) and 6D (less performance degradation) since both are robustness predictions; consider deferring this merge until drafting shows whether they appear in separate sentences.

**§7 View-subset and scope-boundary: 11 → 4–5.** Keep the four view-subset positive claims (7A target subset, 7B PLAX/A4C precedent, 7C mid-papillary PSAX, 7D rib/intercostal). Move the seven scope-boundary claims (7E autonomy, 7F workforce, 7G endpoint, 7H patient/setting, 7I robotics, 7J translational, 7K architecture-commitment) to a **new "Scope boundary register" sub-section under §11**, keeping them centralized for one-stop lookup rather than scattering them across per-claim guardrail fields. This preserves the boundary content's referenceability while removing them from the active claim count.

**§8 Validation strategy: 8 → 2–3 + stage table.** Keep "Staged validation logic: simulation → benchtop → cardiac phantom → motion phantom → healthy-volunteer feasibility" as the main claim (replaces 8A). Keep "No single model captures all relevant TTE constraints simultaneously" as a second claim (8G). Convert the five per-stage entries (8B–8F) into a stage table with columns: *stage / example model / what it captures / what it cannot capture / best-supported endpoints / role in this project*. The 8H realism-distribution claim absorbs into the main staged-validation claim's guardrail.

**§9 Measurement and endpoints: 11 → 5–6.** Keep separate entries for diagnostic-quality operationalization (9B), image-quality scoring methods (9C), latency (9D), and contact-force metrics (9I). **Preserve the attainment-vs-maintenance distinction** by merging 9E+9F into one "Attainment endpoints (success rate, time-to-view)" claim, and 9G+9H into one "Maintenance & recovery endpoints (duration, recovery time)" claim. This is a refinement on the external review's recommendation to merge all four into one — the attainment-vs-maintenance gap is the project's core integration claim (4H), so their operationalizations need to remain distinguishable. Net 4 → 2 (not 4 → 1). Drop 9K (acquisition-side endpoints, not clinical outcomes) — this mirrors the §7G/§11 guardrail and can be cross-referenced rather than restated. Keep or demote 9J (repeatability/reproducibility) depending on whether the planned methods foreground it.

**§10 Hardware and architecture bracket: 10 → 5–6.** Keep platform bracket (10A), F/T sensing + safety (10B + 10F merged), ultrasound interface (10C), control architecture (10E), and respiratory motion handling (10H). Move compute substrate (10D), external sensing (10G), gel/coupling management (10I), and platform-neutrality (10J) into notes, guardrail fields, or a hardware-details sub-section. The hardware section should support feasibility of the scientific plan, not become a parts catalog.

**§11 Claims to avoid: kept, not counted.** Forbidden-phrasings table retained. **Add the scope-boundary register sub-section** as recommended above for §7.

**§12 Framing principles and committee strategy: kept, not counted.** Heuristics retained. Decision 3 counter-argument from Check 5 remains valid — consider splitting to a separate `committee_strategy.md` during schema design if the file's "claim-indexed" identity matters more than one-stop drafting lookup. Defer or commit during the schema pass.

### Compressed-inventory budget

| Section | Current | Recommended |
|---|---|---|
| §1 Core project-defining | 3 | 3 |
| §2 Significance and motivation | 6 | 5–6 |
| §3 Why robotics is necessary | 4 | 3–4 |
| §4 Field positioning and integration gap | 10 | 8–10 (incl. new world-model claim) |
| §5 Comparator positioning | 16 | 5–6 + per-system matrix |
| §6 Hypothesis-aligned predictions | 5 | 4–5 |
| §7 View-subset claims (boundaries to §11 register) | 11 | 4–5 |
| §8 Validation strategy | 8 | 2–3 + stage table |
| §9 Measurement and endpoints | 11 | 5–6 (attainment ≠ maintenance preserved) |
| §10 Hardware and architecture bracket | 10 | 5–6 |
| §11 Claims to avoid + scope boundary register | 11 (rows) | kept, not counted |
| §12 Framing principles | 5 | kept, not counted |
| **Active total** | **100** | **~46–54** |

### Schema implication

The compression assumes the per-claim schema (report §6) includes a `Guardrail:` field per entry and that supporting tables (comparator matrix, stage table, hardware-details, scope-boundary register, forbidden-phrasings) live as high-quality structured tables, not loose prose. The schema pass should commit to those table structures alongside the per-claim entry fields.

---

## 4. Priority Issues to Fix Before Schema-and-Content Drafting

### Must-fix (correctness)

- **Lit-anchor errors in §10 inventory** — 3B (drop F1, add F5), 4I (add F7/F8), 5F (F6 → F3a), 5I (F6 → F2/F3b), 5J (F3a applies to M47 only; M81 is F5), 10B (add F5 for M76), 10H (add F5 for M78). These will mislead the content-drafting pass if uncorrected.
- **Add new §4 claim for "learned probe guidance / world models as adjacent method space"** with M58 (EchoWorld) primary, M59–M61 supporting. Required to honor F4 §6 explicit support and to give "supporting technical method"–tagged sources a home.

### Must-fix (structure)

- **Recategorize §11 and §12 as non-counted** in any future inventory summary. §11 stays as guardrail register; §12 stays as strategy notes. Active title count starts after these.
- **Collapse §5 to synthesis claims + per-system comparator matrix** (Echo-Robot retained as standalone anchor).
- **Collapse §8 to one staged-validation claim + stage table.**

### Should-fix

- **4F primary/supporting weighting**: demote M51 (Akbari) from primary to supporting in a cardiac-TTE-scoped claim, since F3b §4.2 explicitly treats Akbari as a non-cardiac counterexample.
- **Attach M39, M52, M87, M88, M89, M90 explicitly** to 4F / 4G / 10B / 5O as supporting, rather than leaving §11.3's "partial coverage" or "verify background-only" disposition unresolved.
- **Move §7 scope boundaries (7E–7K) to a scope-boundary register under §11** rather than scattering them as per-claim guardrail fields. Preserves centralized lookup.
- **Preserve attainment-vs-maintenance distinction in §9 merging.** Merge 9E+9F → 1 attainment-endpoints claim, 9G+9H → 1 maintenance-and-recovery-endpoints claim. Net 4 → 2, not 4 → 1.

### Nice-to-have

- **Revisit Decision 3** (§12 framing principles) during schema design. Splitting to `committee_strategy.md` is a moderately strong counter; the file's "claim-indexed, source-attached" identity is cleaner without §12.
- **Reconsider 3D consolidation** into 3B's guardrail field as the smallest compression in §3.
- **Reconsider 6C/6D merge** if drafting shows they always co-occur.

---

## 5. Optional Improvements

- Make explicit in the schema whether `Lit anchor:` means "F-file the synthesis logic derives from" or "F-files where the cited `[Mxx]` sources appear." The current §10 has both interpretations operating implicitly. One convention with a one-line rule prevents recurrence of the lit-anchor errors.
- Add a `Cross-claim:` field that flows from the §11.2 multi-home flags into each entry, so 7G ↔ 9K, 4H ↔ 8H, 1C ↔ 7I, 3D ↔ 7F pairs are explicit at the entry level rather than only in §11.2.
- Consider adding M91 (Ning 2021 force-control) to 4F supporting. M91 is F2-primary in semi-autonomous, F6-primary in force-guided, F7-primary, F8-primary — heavily used elsewhere but currently only in 10B and 10E.
- Decide whether the comparator matrix, stage table, hardware-details, and scope-boundary register live inside `claim_bank.md` as inline tables or as referenced sub-files. Inline keeps the file self-contained; sub-files keep the main claim bank scannable.

---

## 6. Confidence Assessment

**High confidence:**
- Lit-anchor errors in 3B, 5F, 5I, 5J, 10B, 10H, 4I. Verified each against `master_sources.md` "Cited in" fields directly.
- F1, F3a, F3b §6 coverage completeness. F1 and F3a read in full; F3b read in full.
- §11.3 inaccuracy on M33 (already in 4A).
- 4F primary/supporting weighting issue for Akbari (M51), since F3b §4.2 is explicit.
- Structural soundness of the §9.3 verification pass and Decisions 1, 2, 4.
- The **principle** behind the compression review: object-type confusion in the inventory is real, and the three-criterion rule for earning a claim entry is sound.

**Medium confidence:**
- F4 §6 coverage gap on learned probe guidance / world models. F4 read in full; judgment that this warrants a *new* §4 claim rather than absorption into 4C depends on how the report uses the perception-vs-policy distinction. A reviewer might reasonably collapse it into 4C with broader scope.
- Orphan attachments for M87, M88, M89, M90. F6 read in full; the choice of 4F vs 4G vs 10B vs 5O is a content-pass call rather than a structural one.
- The exact target count for the compressed inventory. The 46–54 range falls below the external review's stated 55–65 target because the per-section budget arithmetic in the external review sums to ~44–54 at the midpoint. The principle is sound; the exact number is approximate.

**Lower confidence:**
- Decision 3 (§12 framing principles) counter-argument strength. This is a judgment call about how strictly a "claim bank" should police its claim/heuristic boundary; reasonable people could rate it weaker.
- F8 and F7 §6 supported-claims coverage. Sampled rather than read the full per-system extraction tables; §9 and §10 inventory blocks could have minor coverage gaps a deeper per-system read would catch.
- Whether collapsing §5 to a matrix loses committee-defense detail in practice. The matrix should preserve it, but only the actual drafted matrix can confirm.

Did **not** verify the multi-home flag set in §11.2 against full pairwise traversal of the inventory — confirmed the seven listed flags are real but did not search for additional multi-home claims the report missed.

---

## 7. Recommended Sequence for the Next Pass

1. Apply the must-fix correctness items (lit-anchor corrections, new world-model claim, M51 demotion in 4F). These are localized edits to the title inventory in `claim_bank_understanding_report.md` §10.
2. Decide the per-claim schema fields (priority, readiness, use-in, lit-anchor, evidence cluster, guardrail, cross-claim). Resolve the deferred decisions from `claim_bank_understanding_report.md` §7 (provenance field, status-tracking vocabulary).
3. Commit to the supporting-table structures (comparator matrix, stage table, hardware-details, scope-boundary register, forbidden-phrasings table) before lifting titles into entries.
4. Apply the structural compression to the inventory: collapse §5, §8; move §7 boundaries to scope register; merge §9 endpoint microclaims; trim §10 to essentials; add the world-model §4 claim.
5. Promote compressed titles into full claim entries with `[Mxx]` citations attached and phrasing guardrails specified.
6. Replace `claim_bank.md` content with the revised structure; retire `claim_bank_understanding_report.md` and this audit to `99_archive/` once the revised claim bank stabilizes.

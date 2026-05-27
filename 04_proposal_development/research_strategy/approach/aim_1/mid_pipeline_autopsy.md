# Aim 1 — Mid-Pipeline Autopsy

**File:** `04_proposal_development/research_strategy/approach/aim_1/mid_pipeline_autopsy.md`

**Layer:** Pipeline Layer 4 meta artifact, co-located with `aim_1/steps/` and `aim_1/outputs/` per `standing_docs/pipeline_design.md` §1 table (Layer 4 row).

**Position in the pipeline:** Run **between Steps 5 and 6** per `standing_docs/pipeline_design.md` §3 Step-5/6 row. The autopsy is **not** a numbered step card; it is the forensic critique that protects Step 7's audit-and-revision from catching structural defects too late.

**This document is:** a one-shot, dated forensic critique of Aim 1's Steps 1–5 artifacts and supporting step cards. It records what passed, what failed, where each defect originated, and which step the loopback rule routes it back to.

**This document is not:** a patch (no fixes applied inline); a compression (defects surfaced in full, not summarized away); a re-litigation of design decisions already justified inside an artifact's own audit-trail note; a cross-aim audit (Aim 2 / Aim 3 surfaces touched only where load-bearing for an Aim 1 claim).

**Routing convention (§2.2 of `standing_docs/pipeline_design.md`):** argument-shape failures → argument steps (Step 2 / Step 5); discipline failures → evidence / architecture steps (Step 3 / Step 4); surface-level failures stay in the artifact where they appear. Per the same rule, *the autopsy surfaces and routes; the upstream step card or output receives a dated addendum capturing the fix when the loopback is executed.* The addenda are not part of this artifact.

**Authoring date:** 2026-05-24.

---

## 1. Verification methodology

Five forensic dimensions executed in order, against the artifacts produced by Steps 1–5 (in `aim_1/outputs/`) and the step cards that govern them (`aim_1/steps/step_1.md` through `step_5.md`, plus `README.md`, `AGENT_BOOTSTRAP.md`, `EVIDENCE_PROTOCOL.md`):

1. **Anchor fidelity.** The Step 2 canonical anchor block must be reproduced character-for-character downstream (`standing_docs/pipeline_design.md` §5 risk lesson 4). Verification: programmatic `diff` of the relevant anchor line(s) in Steps 3, 4, 5 against `outputs/step_2_anchor_lock.md` line 9; sentence-level reproductions of the three anchor sentences in Step 5's load-bearing sentence list also verified by character-exact comparison.
2. **Heavy-step integrity (Step 4).** Evidence descents (Q5+) complete with traces and outcomes; operationalization commitments respect `DEFER-HS` / `DEFER-CB` boundaries in `standing_docs/testing_workstream_design.md` §D5 and `claim_bank.md` §9; citation budget honors the Aim-1 share of References Cited per Step 1's working brief and `standing_docs/understanding_the_approach_section.md` §3; cross-aim interface contracts (latency envelope, cyclic-handling, signal-continuity, per-stage re-confirmation, same-Stage-2-onward platform, session-level units, force-safety inheritance) intact and consistent with `standing_docs/testing_workstream_design.md` §A.1 / §B / §D1 / §D3.
3. **Comparator/fallback skeleton coherence.** The Step 3 anatomy (5-move map; comparator-condition table; envelope-characterization ablations sub-section; failure-mode + fallback table) maps cleanly onto the evidence Step 4 actually descended into, with no orphan rows in either direction. Step 5's per-move topic sentences and load-bearing sentences carry the same comparators / ablations / failure modes forward.
4. **Drift-mode coverage per step.** Each step card names a set of drift modes to police. Verification: the drift modes actually addressed in the step's output must include (at minimum) the set named in the step card; the output's own "Drift modes policed" section, where present, must enumerate them. Discipline tests (`standing_docs/understanding_the_approach_section.md` §11) checked the same way.
5. **Cross-aim consistency.** Aim 1's instantiation must not diverge from the shared reference layer in `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md`. Verification: spot-check of §14.D scope-guardrail vocabulary filter, §14.G aim-1-first dependency note, §14.F platform-as-vehicle framing, §3 length-distribution band, §9 figure-family routing; full check of the §A.1 / §B Aim 1 / §D1 / §D3 anchors for endpoint definitions and interface commitments.

---

## 2. Pass results

### 2.1 Anchor fidelity — **PASS**

Block-level reproduction of the Step 2 canonical anchor:

- `outputs/step_2_anchor_lock.md` line 9 (canonical) ↔ `outputs/step_3_anatomy_and_comparators.md` line 9: **identical** (`diff` empty).
- `outputs/step_2_anchor_lock.md` line 9 ↔ `outputs/step_4_evidence_and_operationalization.md` line 11: **identical**.
- `outputs/step_2_anchor_lock.md` line 9 ↔ `outputs/step_5_paragraph_architecture.md` line 11: **identical**.

Sentence-level reproductions in Step 5's load-bearing sentence list (each verified by character-exact comparison against the Step 2 anchor sentences):

- Step 5 sentence 8 (line 120) = Step 2 sentence 1 (339 characters).
- Step 5 sentence 9 (line 126) = Step 2 sentence 2 (190 characters).
- Step 5 sentence 15 (line 138) = Step 2 sentence 3 (205 characters).

The risk lesson 4 discipline — *verbatim canonical anchors work because they are verbatim* — is held across the four steps that reproduce the anchor (Steps 2, 3, 4, 5), and across the three load-bearing sentence reproductions in Step 5.

### 2.2 Heavy-step integrity (Step 4) — **PASS structurally; one documentation lag (see §3.2, D1)**

- **Evidence descents.** Five Q5+ descents fired (D1–D5) plus two cross-aim interface log entries copied verbatim from commitments (D-COMMIT2, D-COMMIT5). Each carries a Trace end, Outcome, and Cross-aim interface field (`EVIDENCE_PROTOCOL.md` output discipline satisfied). D1 (latency-instrumentation precedent), D2 (graded coupling-loss extension), D3 (temporal-aggregation field precedent), D4 (force-bound derivation references), D5 (κ/ICC SECONDARY-endpoint precedent) all resolve to **CITE** outcomes with single-primary discipline.
- **Note 1–4 scope guards.** All four guards from the Step 3 closeout are sustained in the output. Note 1 (Aim 1 latency = sensor-to-formed-signal leg only) honored in D1 + Sub-block 2 #2 (`§C` accounting rule) + Rigor envelope-reporting row. Note 2 (`§9F` Aim-1 force-cap value stays `DEFER-CB`) honored — no number backfilled in D4 or Sub-block 2 #4. Note 3 (binary-cliff fallback handle stays `[M51]`/§9H+§A.1) honored. Note 4 (adequacy-row primary handle stays at `standing_docs/...` §B Aim 1 SECONDARY) honored in D5 and the citation budget.
- **Operationalization depth.** Six commitments (the original four named in the step card, plus #5 replicate structure + randomization and #6 primary contrast at the envelope level, added via Step 5 → Step 4 loopback recorded in the self-revision audit final row). The fidelity check confirms `DEFER-HS` markers — window-length values, cyclic-handling method, coupling-loss induction-level specifics, clock-sync instrumentation, envelope-characterization-design specifics, specific n per endpoint, replicate count per cell, CI estimator, S1 sampling design — and the `DEFER-CB` marker on the §9F force-cap value, all carry forward unchanged.
- **Citation budget.** 8 unique `[Mxx]` in Aim 1 prose (`[M55]`, `[M17]`, `[M97]`, `[M30]`, `[M54]`, `[M82]`, `[M51]`, `[M99]`), inside the 5–9 envelope named by Step 1 and `standing_docs/understanding_the_approach_section.md` §3 bibliography-budget guidance. Anti-decorative-stack discipline (one source per claim in prose; the broader set in `claim_bank.md` Evidence rows) verified across all 12 load-bearing sentences in Step 5 (each sentence carries at most one `[Mxx]`).
- **Cross-aim interface contracts.** Latency envelope (D1 fires; consistent with `standing_docs/testing_workstream_design.md` §D1 item 2 `LOCKED INTERFACE`); cyclic-handling propagation (D-COMMIT2; §A.1 + §C accounting rule); signal-continuity through-line (D3; §A.1); per-stage re-confirmation gate (Step 3 continuity-risk row + sentence 15 cascade pointer; §D3 second bullet); same-Stage-2-onward platform/topology (D-COMMIT5; §D3 first bullet); session-level independent-unit definition for latency (D-COMMIT5; §D3 same-Stage-2-onward) — all intact.
- **Force-safety inheritance correctly NOT fired.** Step 4 D4's `Cross-aim interface: does not fire` decision is consistent with Step 1 working brief lines 23–24 ("phantom-to-volunteer force sequencing is an Aim-2 ↔ Aim-3 commitment, *not* an Aim 1 handoff") and `standing_docs/testing_workstream_design.md` §B Aim 1 ("End-effector force traces are logged throughout Stage 2 as a validity condition on the Aim-1 endpoints … not as a measured Aim-1 endpoint"). Step 9's cross-aim interface spec must **not** pick this up as a fired interface — the autopsy underlines this so the discipline survives downstream.

### 2.3 Comparator/fallback skeleton coherence — **PASS structurally; presentation concerns raised at §3.1 A3 and A4**

Step 3 anatomy → Step 4 evidence-bin mapping is complete:

| Step 3 row | Step 4 evidence-bin row | Status |
|---|---|---|
| Comparator 1: binary contact gate (`[M51]`) | PP&A row "Comparator: binary contact gate" (line 39) | covered |
| Comparator 2: offline-classifier-only | PP&A row "Comparator: offline-classifier-only" (line 40) | covered |
| Comparator 3: image-entropy scalar (`[M54]`) | PP&A row "Comparator: image-entropy scalar" (line 41) | covered |
| Ablation 1: frame-level DL (no aggregation) | D&M row (line 30) | covered |
| Ablation 2: aggregation-variant sweep | D&M row (line 31) | covered |
| Failure mode 1: anchor falsifier | PP&A row "Anchor falsifier triggered" (line 33) | covered |
| Failure mode 2: secondary κ/ICC | PP&A row "Secondary-endpoint failure" (line 34) | covered |
| Failure mode 3: latency unbounded | PP&A row "Sensor-to-formed-signal latency unbounded" (line 35) | covered |
| Failure mode 4: stability noise | PP&A row "Signal stability indistinguishable from noise" (line 36) | covered |
| Failure mode 5: coupling-loss binary | PP&A row "Coupling-loss response binary" (line 37) | covered |
| Failure mode 6: continuity risk | PP&A row "Continuity risk" (line 38) | covered in Step 4; **relocated** in Step 5 (see §3.1 A4) |

No orphan rows in either direction; no fresh evidence descents required beyond what Step 4 actually performed.

### 2.4 Drift-mode coverage per step — **MIXED (gaps at Steps 3 and 5; PASS at Steps 1, 2, 4)**

| Step | Step card names | Output enumerates | Status |
|---|---|---|---|
| 1 | Drift 6, 12 | Drift 6, 12 (output line 43) | match |
| 2 | Drift 5, 6, 9 + Tests 3, 6 | Drift 5, 6, 9 + Tests 3, 6 (output lines 41–42) | match |
| 3 | Drift 1, 2, 3, 7, 8, 10 + Tests 1, 4, 5 | Only Drift 10 inline (line 27); no formal "Drift modes policed" section | gap → §3.3 S1 |
| 4 | Drift 4, 5, 7, 9, 10, 11 + Test 3 | Drift 4, 5, 7, 9, 10, 11 (output line 173) | match |
| 5 | Drift 1, 12 + Test 2 | Drift 5, 9, 10 (output lines 175–179) | substitution → §3.3 S2 |

### 2.5 Cross-aim consistency — **PASS**

Spot-checks against `standing_docs/understanding_the_approach_section.md` §14 and `standing_docs/testing_workstream_design.md`:

- **§14.D scope-guardrail vocabulary filter.** Step 5 load-bearing sentences use "runtime" not "real-time"; "qualifying it as the … control input" not "validated for control"; "sensor-to-formed-signal latency" not "frame rate"; no autonomy / sonographer-replacement / all-views / clinical-outcome / deployment / custom-hardware / end-to-end-clinical-workflow language. Step 5 discipline check 12 records the same. **PASS.**
- **§14.G aim-1-first dependency note.** Aim 1's fallback shapes the proposal's fallback structure (flavor-1 / flavor-2 framing in Step 3 and Step 5 PP4); the control-loop / system-concept figure is locked above Aim 1, not inside Aim 1 (Step 5 figure decision). **PASS** on substance; one cross-aim coordination gap at §3.3 S4 on the figure-placement enforcement.
- **§14.F platform-as-vehicle framing.** Aim 1 prose treats the dual-host benchtop and the platform class as instrumentation, not as contribution; D1 cites `[M97]` as a dual-host pattern not as a design defense. **PASS.**
- **§3 length-distribution band.** D&M 365/1000 = 36.5% (inside 35–45%); PP&A 220/1000 = 22% (inside 20–25%); EO 150/1000 = 15% (at lower edge of 15–20%); Rigor 95/1000 = 9.5% (inside 5–10%). **Rationale 90/1000 = 9% — below the 10–15% band**, with the gap explained by Step 5's orientation paragraph carrying "rationale-adjacent framing" (Step 5 line 64). This is the substantive driver of §3.1 A1.
- **§9 figure-family routing.** Step 5 routes the control-loop / system-concept figure to shared setup (consistent with the first §9 row); experimental-design figure to Aim 2 and fixture/disturbance figure to Aim 3 (consistent with the remaining §9 rows). **PASS** on routing logic; cross-aim coordination concern recorded at §3.3 S4.
- **§A.1 / §B Aim 1 / §D1 / §D3.** Endpoint definitions (sensor-to-formed-signal latency, signal stability, graded confidence decline during controlled loss of acoustic coupling) are reproduced verbatim from the §B Aim 1 PRIMARY rows; the OUTCOME row's "envelope qualifying the signal as the image-quality control input" is the same as in §B Aim 1 OUTCOME row; the §A.1 signal-continuity language is referenced via §D3 in the cascade pointer. **PASS.**

---

## 3. Defects surfaced (classified by §2.2 routing)

### 3.1 Argument-shape (route back to Step 2 or Step 5)

#### A1 — Orientation paragraph as 6th architectural element

**Evidence:**
- `outputs/step_5_paragraph_architecture.md:19` introduces tactic (a): "Reviewer-orientation paragraph (~80 words) before the five-move structure."
- `outputs/step_5_paragraph_architecture.md:59` records "orientation paragraph is structural prose inside the Aim 1 word budget but outside the five-move architecture per tactic (a)."
- `outputs/step_5_paragraph_architecture.md:156` reinterprets the Step-5 Done Criterion: "Done Criterion is read as orientation + 5 moves summing to 1000."
- `outputs/step_5_paragraph_architecture.md:64` Rationale topic-sentence row records "10–15% (slightly below; orientation paragraph carries some rationale-adjacent framing)" — Rationale at 90/1000 = 9% (**below** the §3 band).
- `standing_docs/understanding_the_approach_section.md` §2 anatomy: five-move structure, not six.
- `steps/step_5.md:80` Done Criterion: "Word budgets across the 5 moves sum to the Aim 1 page budget from Step 1." Natural reading: five moves alone sum to the budget.

**Diagnosis.** Step 5 introduces an 80-word reviewer-orientation paragraph **inside the Aim 1 word budget but outside the five-move architecture**, then reinterprets the Step-5 Done Criterion to fit. The five-move anatomy is the standing-doc framework (§2); Step 5 effectively expands it to a six-element architecture for Aim 1 without explicit standing-doc justification, and absorbs the cost into the Rationale move (which drops below the §3 band).

**Routing.** Argument-shape → **Step 5** (architecture step). Fix sketch (direction only, for the loopback executor): (a) fold the orientation paragraph into the Rationale move and re-balance to land Rationale inside the 10–15% band; (b) explicitly justify the six-element architecture against §2 / §3 / §10 Drift 12 with a documented Done Criterion amendment in the Step 5 output; or (c) move the orientation content out of Aim 1's word budget into shared setup above Aim 1 (then it is not in the per-aim allocation). The autopsy does not pick between (a)/(b)/(c); the loopback chooses.

---

#### A2 — Tactic (e) header / body inconsistency on "envelope" first-mention definition

**Evidence:**
- `outputs/step_5_paragraph_architecture.md:37` tactic (e) header: "Define 'envelope' and 'runtime adequacy signal' at first mention."
- `outputs/step_5_paragraph_architecture.md:40` tactic (e) body: "Envelope — defined at first appearance **inside the Expected Outcomes move** …"
- `outputs/step_5_paragraph_architecture.md:21` orientation paragraph: "… Aim 1 narrows the usable **envelope** or preserves …"
- `outputs/step_5_paragraph_architecture.md:64` Rationale topic sentence: "… has a definable operating **envelope** across offline (S1) and benchtop (S2) substrates."
- `outputs/step_5_paragraph_architecture.md:113` D&M sentence D2: "… the (latency, stability) **envelope** is reported as a curve rather than sampled at one operating point."
- `outputs/step_5_paragraph_architecture.md:119` EO1 (sentence 7): the **first formal definition** of "envelope."

**Diagnosis.** Tactic (e)'s header promises "first-mention" definition — natural reading: the term's first occurrence in the draft. Tactic (e)'s body delivers only "first appearance inside the Expected Outcomes move." The prose follows the body: "envelope" appears in the orientation paragraph and Rationale topic sentence (and again in D2) **before** the formal definition at EO1. A reviewer reading top-to-bottom encounters the term three times before it is defined.

**Routing.** Argument-shape → **Step 5** (architecture step). Fix sketch: either (a) reconcile tactic (e)'s header to match the body (defining "envelope" only in EO), and accept that the term appears informally in earlier sentences with reviewer-inferred meaning; or (b) hold the header's promise by adding an inline gloss at the first appearance (e.g., in the orientation paragraph or Rationale topic sentence). Option (b) is structurally cheaper if the orientation paragraph is retained from A1; option (a) is structurally cheaper if A1 dissolves the orientation paragraph.

---

#### A3 — Three-category grouping locates envelope-characterization ablations inside PP&A

**Evidence:**
- `outputs/step_3_anatomy_and_comparators.md:25–37` "Comparator-condition table (falsifying signal-level baselines)" — three rows, all falsifiers, located inside the failure-mode envelope of PP&A.
- `outputs/step_3_anatomy_and_comparators.md:41–48` "Envelope-characterization ablations (not falsifiers; serve §D5 envelope-as-curve discipline)" — explicitly separated sub-section, with the explanatory note: "Pulled out of the falsifier table because conflating envelope-shape ablations with non-integrated-baseline falsifiers would blur both Step 3's Done Criterion (Test 4 comparator-isolation) and Step 4's downstream comparator inheritance."
- `outputs/step_4_evidence_and_operationalization.md:30–31` the two ablations are carried as **Design & Methods** Establishing rows, not as PP&A rows.
- `outputs/step_5_paragraph_architecture.md:25–31` tactic (b): "Group the five 'comparators' into three required categories in Potential Problems & Alternatives" — Categories 1, 2, 3, with Category 3 ("Ablation / sweep within the runtime class") flagged as "NOT falsifiers."
- `outputs/step_5_paragraph_architecture.md:128` load-bearing PP2 (sentence 11): "… Category 3 — frame-level DL output without temporal aggregation and the aggregation-variant window-length sweep — is an envelope-characterization contrast within the runtime class, not a falsifier."

**Diagnosis.** Step 3 separated falsifying comparators (PP&A territory) from envelope-characterization ablations (D&M territory) **by design**, citing Test 4 (comparator-isolation) discipline. Step 4 preserved that separation by carrying the ablations as D&M Establishing rows. Step 5's tactic (b) collapses both sets into a single three-category presentation **inside PP&A**, with Category 3 explicitly labeled NOT-falsifier as a disclaimer. The disclaimer keeps the falsifier set categorically clean, but the location of the ablations migrates from Move 2 (D&M, where their methods role lives) to Move 4 (PP&A, structurally reserved for failure modes). A reviewer reading PP&A under tactic (b)'s grouping must hold "Category 3 is in PP&A but is not a failure mode and is not a falsifier" as a parenthetical — a load-bearing exception that Step 3's two-table layout did not require.

**Routing.** Argument-shape → **Step 5** (architecture step). Fix sketch: either (a) restore the Step 3/4 separation — Categories 1+2 in PP&A as falsifying comparators; the two ablations as a separate D&M sub-section or a Methods-anchored note that PP2 references back to; or (b) defend the three-category grouping explicitly with a standing-doc-anchored justification in Step 5's tactic (b) preamble (the current preamble cites "Test 4 comparator-isolation … would blur" only as a *risk mitigated by the NOT-falsifier label*, not as a *grouping rule the standing doc supports*).

---

#### A4 — Continuity risk relocated from PP&A (Steps 3 and 4) to the cascade pointer (Step 5) without explicit justification

**Evidence:**
- `outputs/step_3_anatomy_and_comparators.md:63` "Continuity risk: the signal characterized on benchtop tissue-mimicking surfaces (S2) may not survive the rib/intercostal-shadowing transition (S3) or the respiratory/window-motion transition (S4) …" — carried as the **6th** PP&A failure-mode row.
- `outputs/step_4_evidence_and_operationalization.md:38` "Continuity risk: signal characterized on benchtop tissue-mimicking surfaces (S2) may not survive …" — carried as the **6th** PP&A evidence-bin row.
- `outputs/step_5_paragraph_architecture.md` — **zero** occurrences of "continuity risk" anywhere in the artifact (verified by grep).
- `outputs/step_5_paragraph_architecture.md:67` PP topic sentence: "Three further aim-invalidating failure modes are tracked at the envelope dimensions … alongside a secondary κ/ICC adequacy-agreement narrowing. (The anchor falsifier is the fourth aim-invalidating mode …)" — counts **five** PP&A modes total (4 aim-invalidating + 1 secondary), not six.
- `outputs/step_5_paragraph_architecture.md:138` sentence 15 (cascade pointer, anchor s3): "… the envelope inherited as a precondition **subject to per-stage re-confirmation** …" — this is where the continuity-risk content has gone, but the term is not named and PP&A is not told it is missing a row.

**Diagnosis.** Steps 3 and 4 frame continuity risk as the 6th PP&A row, classified "Cross-aim — simultaneously an Aim 1 result and an Aim 2/3 precondition." Step 5 silently relocates the concern: the per-stage re-confirmation language survives in the cascade pointer (sentence 15) but the explicit naming of continuity risk as an Aim 1 failure mode is dropped, and the PP&A move now carries five modes instead of six. The relocation is defensible (continuity risk *is* most naturally a cross-aim precondition) but is performed without an audit-trail note inside Step 5, and the count change (6 → 5) is not flagged anywhere.

**Routing.** Argument-shape → **Step 5** (architecture step). Fix sketch: either (a) restore continuity risk as a PP&A failure mode in Step 5's PP topic sentence and load-bearing sentence set, mirroring Steps 3 / 4; or (b) keep the relocation but add an audit-trail note inside Step 5 explaining the choice and the 6 → 5 count change, with a forward note that the §D3 per-stage re-confirmation gate is the surviving operational expression of the concern.

---

### 3.2 Discipline (route back to Step 3 or Step 4)

#### D1 — Step 4 step card lags the executed Step 5 → Step 4 loopback

**Evidence:**
- `steps/step_4.md:7` Purpose: "… commit **the four operationalization choices** …"
- `steps/step_4.md:35` Sub-block 2 task: "Commit **the following four choices**. These propagate to every downstream step."
- `steps/step_4.md:103` Done Criteria: "**The four operationalization commitments** (temporal aggregation, cyclic-handling propagation, dispersion-vs-central-tendency contrast, worst-case contact area) are committed to text …"
- `outputs/step_4_evidence_and_operationalization.md:108` Sub-block 2 commitment #5: "Replicate structure and randomization." (added)
- `outputs/step_4_evidence_and_operationalization.md:113` Sub-block 2 commitment #6: "Primary contrast — one envelope-level contrast …" (added)
- `outputs/step_4_evidence_and_operationalization.md:138` self-revision audit final row: "Sub-block 1 and Sub-block 2 lacked rigor architecture beyond statistics + reporting posture … Surfaced during Step 5 and routed back per `aim_1/steps/README.md` Iteration and Loopback (discipline failures → Step 4). … **Resolved.** Added three Sub-block 1 Rigor rows … and two Sub-block 2 commitments (#5 replicate structure + randomization … #6 primary contrast at the envelope level)."
- Discipline pattern already established for this kind of upstream reconciliation: `outputs/step_1_working_brief.md:43` (§7 → §10 reconciliation note, mirrored across the step cards) and `steps/step_3.md:95` (anchor-falsifier framing reconciliation note).

**Diagnosis.** The Step 5 → Step 4 loopback fired and was incorporated into the Step 4 output (commitments #5 and #6 plus three new Sub-block 1 Rigor rows). The Step 4 step card was **not** updated to reflect the new count, and the three places that name "the four operationalization choices" are now stale. The discipline pattern in the pipeline (`pipeline_design.md` §3 step-card-receives-dated-addendum convention; `aim_1/steps/README.md` Iteration and Loopback) is well-established elsewhere in this pipeline (`step_1.md` / `step_3.md` carry such notes); Step 4 does not.

**Routing.** Discipline → **Step 4 step card** (`aim_1/steps/step_4.md`). Fix sketch: append a dated reconciliation note at the bottom of `steps/step_4.md` (matching the format used at `steps/step_3.md:95` and `outputs/step_1_working_brief.md:43`), recording (i) that commitments #5 and #6 were added via a Step 5 → Step 4 loopback under `aim_1/steps/README.md` Iteration and Loopback (discipline failures → Step 4), (ii) that the four "four operationalization choices" mentions at lines 7, 35, 103 of the step card are now stale and the operative count is six, and (iii) that the executed loopback's full audit trail lives at `outputs/step_4_evidence_and_operationalization.md:138`. The step card body itself may be rewritten in the same pass for line 7 (Purpose), line 35 (Sub-block 2 task header), and line 103 (Done Criteria) — but the reconciliation note is the load-bearing addendum.

---

### 3.3 Surface-level (stay put)

#### S1 — Step 3 output lacks a formal "Drift modes policed" section

**Evidence:**
- `steps/step_3.md:90` Drift warnings: "Drift 1 (gadget-build framing), Drift 2 (milestone-not-experiment), Drift 3 (missing fallback), Drift 7 (hardware-first framing), Drift 8 (comparator straw-manning), Drift 10 (attainment-maintenance collapse)."
- `outputs/step_3_anatomy_and_comparators.md:27` only inline drift reference: "All rows are signal-level baselines; no Aim-2 attainment-comparator structure (Drift 10)."
- `outputs/step_4_evidence_and_operationalization.md:173` formal "Drift modes policed in this step" section with all six drifts enumerated.
- `outputs/step_5_paragraph_architecture.md:175–179` formal "Drift modes policed" section.
- `outputs/step_3_anatomy_and_comparators.md` closing sections (verified by `tail`): "Cross-aim cascade note" → "Evidence retrievals" → end. No "Drift modes policed" section anywhere.

**Diagnosis.** Step 3's content choices implicitly police Drifts 1 (D&M topic line leads with experimental design, not gadget catalog), 2 (Expected Outcomes is a measurement, not a milestone), 3 (six-row fallback table with four-step entries), 7 (no hardware-first framing in topic lines), 8 (real, non-strawmanned comparators), and 10 (explicitly addressed inline at line 27). The defect is that Step 3 does not enumerate the policing in a closing section, which breaks the audit-trail symmetry with Steps 4 and 5.

**Routing.** Surface-level → **stays in Step 3's output** (`outputs/step_3_anatomy_and_comparators.md`). Fix sketch: add a closing "Drift modes policed in this step" section enumerating Drifts 1, 2, 3, 7, 8, 10 with the one-line evidence pointer each (D&M topic line for 1, Expected Outcomes for 2, fallback table for 3, topic-line framing for 7, comparator-table rows for 8, comparator-table preamble for 10), plus the Test 1 / Test 4 / Test 5 disposition (parallel to the Test 3 line in Step 4's section). No structural changes to the body of Step 3's output.

---

#### S2 — Step 5 "Drift modes policed" list substitutes for, rather than supplements, the step card's named drifts

**Evidence:**
- `steps/step_5.md:85` Drift warnings: "Drift 1 (gadget-build framing), Drift 12 (disappearing reader)."
- `steps/step_5.md:86` Discipline tests: "Test 2 (substitution)."
- `outputs/step_5_paragraph_architecture.md:175–179` "Drift modes policed in this step" enumerates Drift 5, Drift 9, Drift 10 — **not** Drift 1 or Drift 12.
- Drift 1 *is* policed by Step 5's content: topic sentences lead with experimental procedure not gadget catalog (Step 5 substitution-test row at line 71 enforces this).
- Drift 12 *is* policed by Step 5's content: tactic (a)'s reviewer-orientation paragraph + 30-second-skim framing throughout (Step 5 lines 4, 19, 35) directly address the disappearing-reader risk.
- Drifts 5, 9, 10 are carry-forward inheritances from Step 4's policed-drift list (`outputs/step_4_evidence_and_operationalization.md:173`); they are not what the Step 5 card specifically asked to police.

**Diagnosis.** Step 5's output enumerates the wrong drift set: it lists Drifts 5, 9, 10 (which are carry-forward from Step 4 and which Step 5 does maintain) but omits Drifts 1 and 12 (which the Step 5 card specifically named and which Step 5's design choices actually address). The policing is happening; the enumeration is wrong.

**Routing.** Surface-level → **stays in Step 5's output** (`outputs/step_5_paragraph_architecture.md`). Fix sketch: rewrite lines 175–179 to enumerate the step-card-named drifts first (Drift 1 — addressed via topic-sentence experimental-procedure leads; Drift 12 — addressed via tactic (a) orientation paragraph and 30-second-skim framing) and the carry-forward drifts second (Drift 5, Drift 9, Drift 10), keeping the additive logic explicit. Add the Test 2 disposition (substitution test — Step 5 already verifies this at line 71). No body-text changes elsewhere in the output.

---

#### S3 — Step 5 line 162 self-contradicts Step 4's self-revision audit's final row

**Evidence:**
- `outputs/step_5_paragraph_architecture.md:162` audit-trail addenda check: "No defect surfaced in Step 3 or Step 4 during Step 5 execution …"
- `outputs/step_4_evidence_and_operationalization.md:138` self-revision audit final row: "Sub-block 1 and Sub-block 2 lacked rigor architecture beyond statistics + reporting posture — no trial count, no independent unit definition, no replicate / randomization rule, no primary contrast. Surfaced during Step 5 and routed back per `aim_1/steps/README.md` Iteration and Loopback (discipline failures → Step 4)."

**Diagnosis.** A defect *did* surface in Step 4 during Step 5 execution (the rigor-architecture gap that became commitments #5 and #6 plus three Sub-block 1 Rigor rows). The defect was routed back, Step 4 was updated, and the self-revision audit's final row documents it. Step 5's line 162 is the pre-loopback wording and was not updated when the loopback fired and resolved. The two statements are mutually inconsistent, and the inconsistency is visible to any reviewer reading both files top-to-bottom.

**Routing.** Surface-level → **stays in Step 5's output**. Fix sketch: rewrite line 162 to read accurately — e.g., "One discipline defect (rigor architecture gap) surfaced in Step 4 during Step 5 execution and was routed back per `aim_1/steps/README.md` Iteration and Loopback; the loopback fired and is documented in the Step 4 self-revision audit's final row (`outputs/step_4_evidence_and_operationalization.md:138`). No Step 3 defect surfaced; the three-category comparator presentation is a Step 5 presentation choice over Step 3's two-table layout …" The remainder of line 162's content (the Step 3 non-defect explanation) is correct and stays.

---

#### S4 — Figure-placement assertion not flagged as cross-aim coordination item

**Evidence:**
- `outputs/step_5_paragraph_architecture.md:77` figure decision: "No figure inside Aim 1. The proposal-level control-loop / system-concept figure … is **locked to the shared setup directly above Aim 1** …"
- `outputs/step_5_paragraph_architecture.md:79` "The figure routes above Aim 1, **not inside Aim 1 and not in Aim 2**. Hosting the figure in Aim 2 is specifically not allowed: doing so would deprive the Aim 1 reader of the integration frame at the moment the runtime adequacy signal is introduced …"
- `outputs/step_5_paragraph_architecture.md:148` Step 9 carry-forward subsection: enumerates *one* new cross-aim interface entry (D-COMMIT5 session-level independent-unit definition). Does **not** include figure-placement.
- Existing cross-aim interface enumeration recorded in `outputs/step_3_anatomy_and_comparators.md:69`: "latency envelope, cyclic-handling method choice, stability metric definition, graded-confidence behavior, force-safety inheritance, signal-continuity through-line, same-platform-from-Stage-2-onward, per-stage re-confirmation gate." Figure-placement is not in this list.

**Diagnosis.** Step 5 makes a strong Aim-1-side declaration about where the control-loop / system-concept figure must live — *above Aim 1, not inside Aim 1, not in Aim 2* — but does not log this expectation as a cross-aim coordination item for Step 9's interface spec to enforce. If the shared-setup or Aim-2 pipeline diverges from the expectation, Aim 1 has no formal enforcement mechanism. The figure-placement constraint is a real cross-aim commitment in substance; it is not recorded as one in form.

**Routing.** Surface-level → **stays in Step 5's output**. Fix sketch: add a one-line entry to Step 5's "Rigor architecture — Step 9 carry-forward" subsection (`outputs/step_5_paragraph_architecture.md:148`), recording the control-loop / system-concept figure-placement expectation (above Aim 1; Aim-2 placement explicitly disallowed; justification per Step 5 figure-decision §) as an Aim-1-side cross-aim coordination item Step 9's interface spec should pick up alongside the existing latency-envelope, cyclic-handling, signal-continuity-through-line, per-stage re-confirmation, same-Stage-2-onward-platform, and session-level-independent-unit inheritances.

---

## 4. What is NOT a defect

Items that look suspicious but are explicitly resolved by an audit-trail note inside the artifact, or that sit outside Aim 1's scope. Recorded here so downstream re-litigation is unnecessary.

- **The `[M82]` obstetric-anatomy caveat in load-bearing sentence D4 (Step 5 sentence 6).** The 30-word parenthetical "(obstetric anatomy; retained as a `claim_bank.md` §9F derivation reference for the conservative-bound inheritance only, anatomy ≠ TTE, not a TTE-specific envelope)" is a deliberate Step 4 self-revision-audit-row-7 outcome (`outputs/step_4_evidence_and_operationalization.md:135`) carried forward and pinned by Step 5 discipline check 13 (`outputs/step_5_paragraph_architecture.md:166`). Word-cost vs. citation-fidelity tradeoff was made knowingly. **Not a defect; flagged here so Step 6 / Step 7 does not silently compress the caveat away during drafting.**
- **The "one primary contrast that contests on each envelope dimension" framing in Step 4 commitment #6.** Step 4 explicitly handles the apparent multiplicity ("This is **one** primary contrast at the envelope level — the per-dimension scoping is inherited from the Step 3 comparator-condition table row-by-row framing … not multiplied into three independent primary contrasts" — `outputs/step_4_evidence_and_operationalization.md:114`). Step 5 Rg1 reproduces this framing (sentence 14). Reviewer-readability is non-obvious; the framing is internally consistent. **Not a defect; flagged for Step 7's prose-craft pass as a candidate for additional reader-friendliness if word budget allows.**
- **Step 5 Rg1 / sentence 14 cites `§A.1` (in addition to the cascade pointer's `§D3` cite at sentence 15).** Tactic (g) scoped exception (i) (`outputs/step_5_paragraph_architecture.md:52`) explicitly permits this: "Rigor topic sentence §A.1 mention. Scoped to the multi-rater rubric source (rubric anchor, not cross-aim through-line); permitted under that scoped use." `§A.1` in `standing_docs/testing_workstream_design.md` contains both the multi-rater rubric/threshold anchor and the signal-continuity through-line; the cite scope is the rubric portion. **Not a defect.**
- **Step 5 PP4 (sentence 13) names "Aims 2/3."** Tactic (g) scoped exception (ii) (`outputs/step_5_paragraph_architecture.md:53`) explicitly permits this for the surviving-argument statement under flavor (1). **Not a defect.**
- **Step 1 working brief does not enumerate all eight `§14.D` scope guardrails.** The brief lists the six Aim-1-relevant guardrails (acquisition-side endpoints; shared/bounded autonomy; defined three-view subset; no clinical-deployment; platform-as-vehicle; staged-validation discipline). The workforce-boundary and patient-and-setting-boundary guardrails are project-wide but less Aim-1-specific (the former is non-replacement framing; the latter is volunteer-cohort scope, principally an Aim 3 concern). The selection is defensible. **Not a defect.**
- **Aim 2 and Aim 3 instantiation choices.** Out of Aim 1 scope. The autopsy intersects Aim 2 / Aim 3 only where Aim 1 makes a forward commitment (figure placement; cross-aim interface items routed to Step 9). Other Aim 2 / Aim 3 pipeline behavior is for Aim 2 / Aim 3 autopsies.

---

## 5. Routing summary

| Defect | Class | Loopback target | Primary touchpoint(s) |
|---|---|---|---|
| A1 — orientation paragraph as 6th architectural element | argument-shape | Step 5 (architecture step) | `outputs/step_5_paragraph_architecture.md:19, 59, 64, 156` |
| A2 — tactic (e) header / body inconsistency on "envelope" first-mention | argument-shape | Step 5 | `outputs/step_5_paragraph_architecture.md:37, 40` (with line 21, 64, 113 evidence of the issue) |
| A3 — three-category grouping locates ablations inside PP&A | argument-shape | Step 5 | `outputs/step_5_paragraph_architecture.md:25–31, 128` (compared against `outputs/step_3_anatomy_and_comparators.md:41–48` and `outputs/step_4_evidence_and_operationalization.md:30–31`) |
| A4 — continuity risk silently relocated from PP&A to cascade pointer | argument-shape | Step 5 | `outputs/step_5_paragraph_architecture.md:67, 138` (absence verified by grep — zero "continuity risk" mentions in Step 5; compared against `outputs/step_3_anatomy_and_comparators.md:63` and `outputs/step_4_evidence_and_operationalization.md:38`) |
| D1 — Step 4 step card lags the executed Step 5 → Step 4 loopback | discipline | Step 4 step card | `steps/step_4.md:7, 35, 103` (output evidence at `outputs/step_4_evidence_and_operationalization.md:108, 113, 138`) |
| S1 — Step 3 output lacks formal "Drift modes policed" section | surface | Step 3 output | `outputs/step_3_anatomy_and_comparators.md` closing (no such section); compared against `outputs/step_4_evidence_and_operationalization.md:173` and `outputs/step_5_paragraph_architecture.md:175–179` |
| S2 — Step 5 drift-policed list substitutes (5/9/10) for the step card's named drifts (1/12) | surface | Step 5 output | `outputs/step_5_paragraph_architecture.md:175–179` (compared against `steps/step_5.md:85–86`) |
| S3 — Step 5 line 162 self-contradicts Step 4 self-revision audit's final row | surface | Step 5 output | `outputs/step_5_paragraph_architecture.md:162` (compared against `outputs/step_4_evidence_and_operationalization.md:138`) |
| S4 — figure-placement assertion not flagged as cross-aim coordination item | surface | Step 5 output | `outputs/step_5_paragraph_architecture.md:77–85, 148` |

**Routing rule reminder (`standing_docs/pipeline_design.md` §2.2):**
- Argument-shape failures route back to argument steps (Step 2 or Step 5). All four argument-shape defects above route to Step 5.
- Discipline failures route back to evidence / architecture steps (Step 3 or Step 4). The one discipline defect above routes to Step 4 (specifically the step card, not the output).
- Surface-level failures stay where they appear. All four surface defects above stay in their respective Step 3 / Step 5 outputs.

---

## 6. Reproduction discipline (downstream)

- **Step 6 must not begin until at least the argument-shape defects (A1–A4) are resolved.** Argument-shape defects routed to Step 5 change the architecture Step 6 is supposed to drape prose over; drafting against an architecture with surfaced-but-unaddressed argument-shape defects re-introduces the same defects into Step 6's prose, and Step 7 will then be asked to catch them — which is exactly the failure mode this autopsy exists to prevent.
- **Discipline defect D1 should be resolved before Step 6 begins.** The Step 4 step card is the contract a future agent re-runs Step 4 from; a stale contract risks a future re-run reverting the loopback-installed rigor architecture.
- **Surface-level defects (S1–S4) can be resolved in parallel with Step 6 or deferred to a later cleanup pass.** None of them changes the load-bearing content Step 6 will draft against; they affect audit-trail completeness and inter-artifact consistency.
- **When each loopback is executed, the upstream step / artifact receives a dated addendum capturing the fix** (`standing_docs/pipeline_design.md` §3 + `aim_1/steps/README.md` Iteration and Loopback). The pattern is established at `outputs/step_1_working_brief.md:43` and `steps/step_3.md:95`. The autopsy does **not** write these addenda; it only routes.
- **No new claim-bank fields, schema changes, or warning blocks** are introduced by this autopsy. The existing claim-bank assimilation discipline (rewrite into the existing schema, no new fields, no warning blocks) is preserved.
- **No fixes were applied inline.** Every defect surfaced above is paired with a fix sketch in *direction only*; choosing between options and writing the actual addendum is the loopback executor's job, not this artifact's.

---

*End of Aim 1 mid-pipeline autopsy. Authored 2026-05-24, between Steps 5 and 6.*

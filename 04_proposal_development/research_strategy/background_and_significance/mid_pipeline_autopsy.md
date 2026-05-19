# B&S Pipeline — Mid-Pipeline Autopsy Report

**Audit date:** 2026-05-19
**Pipeline state:** 5 of 10 steps complete (Steps 1–5).
**Most recent commit at audit time:** `b94ce23` — Revise Step 5 output to address identified defects in load-bearing sentences.
**Posture:** Forensic critique. Problems are named even where the artifact is strong. No celebration framing; no rewrite of upstream outputs; no edits to the standing guide, the claim bank, or any step output.

---

## 0. Audit scope and non-scope

**In scope.** The five output artifacts in `outputs/step_1_…_5_…md`, plus the planning-layer files (`steps/README.md`, `steps/AGENT_BOOTSTRAP.md`, `steps/EVIDENCE_PROTOCOL.md`, `steps/step_1.md`–`step_10.md`) and the standing guide they reference. The report assesses what each step actually produced against what its step card asked for, looks for cross-step consistency, and lands on a prioritized fix list before Step 6.

**Out of scope.** Re-litigating the standing guide; re-running any step; modifying the claim bank's `Readiness` or `Use-in` fields (these are flagged but deferred); evaluating downstream pipelines (Innovation, Approach).

**What this autopsy does not promise.** It does not certify that the eventual B&S prose will pass committee review — that is Step 9's job. It certifies that the planning layer (Steps 1–5) is internally coherent and ready to feed drafting (Step 6) without structural loopback.

---

## 1. Pipeline architecture — the one-page diagnostic frame

The B&S pipeline is **evidence-first, architecture-second**. Step 4 is intentionally load-balanced as the descent layer: it carries Q2 lifts from the claim bank, Q3 paraphrase checks, Q5 fresh F-file descents, and Q7 fidelity rechecks against corpus line numbers. Steps 5–8 lift from Step 4's evidence budget without re-descending. Step 6 surfaces any fresh evidence need as a Step 4 gap; it does not patch in place.

The **Evidence Retrieval Protocol** is the spine that binds Steps 3, 4, 6, 7, and 8 to a single lookup order (`claim_bank.md` → `master_sources.md` → F-file synthesis) and a fidelity discipline. Steps 1, 2, 5, 9, 10 do not invoke the protocol; their job is governance, argument-locking, architecture, compression, and handoff respectively.

**Loopback rule (from `steps/README.md`).** Argument-shape failures route to Step 2 (barrier) or Step 5 (architecture). Scope or citation discipline failures route to Step 3 (move map) or Step 4 (evidence bins). Surface-level failures stay in place. **Patches in place are forbidden for structural problems** — "the funnel will leak elsewhere."

**Where the writer is now.** Step 5 architecture is locked; Step 6 (Draft v0 within paragraph word budgets, plus a draft log) is the next move. The pipeline is between planning and drafting.

**Single point of failure.** Step 4 is ~25× the size of Step 2 by design (carries all descents). This is the right shape for the pipeline, but it means **a structural error in Step 4 contaminates every downstream step.** This shows up in the findings below — the only relocated content in the entire pipeline (§4F barrier → persistence) was caught inside Step 4's own revision, not by Step 3.

---

## 2. Step-by-step findings

Each entry follows the same five-field shape: what the artifact contains, what is strong, what is weak or risky, quotable corpus evidence, and the carry-forward risk for Steps 6–10.

### Step 1 — Working brief (~2.2K words)

**Contains.** Formal limits (B&S target ~2 pages; Research Strategy hard cap 9 pages; References Cited hard cap 2 pages); section job stated as a seven-item funnel; neighbor-section boundaries vs. Specific Aims / Innovation / Approach with the substitution test as self-check; eight scope guardrails operationalized as a sentence-level vocabulary filter; citation budget pegged at 50–70% of the References Cited allotment.

**Strong.** The eight guardrails are not abstract — each is named with a forbidden register and an allowed substitute (e.g., autonomy → "closed-loop acquisition"; workforce → "extend access"; view coverage → "a defined subset of standard TTE views"). The neighbor-section boundaries explicitly name what B&S **cannot** do — "does not introduce the proposed sensors, controllers, models, platforms, comparators, endpoints, controls, fallbacks, or validation logic." The substitution test ("specific to the *barrier*, generic to the *solution*") is set as the sentence-level pass/fail before any prose exists.

**Weak / risky.** Step 1 is governance only. Every guardrail is easy to define and easy to erode under prose-drafting pressure in Step 6. The Step 1 brief lists which drift modes to recall (§7 Drifts 2, 4, 5, 6, 7, 8, 10, 11) but does not itself enforce them — enforcement is delegated to Steps 6–9. The pipeline therefore inherits a **gap between policy and practice** that materializes in Step 6.

**Carry-forward risk.** R2 (scope-guardrail erosion in Step 6 prose). Drift 7 is the natural failure mode here. Mitigation belongs in Step 6's draft log, not in Step 1.

### Step 2 — Thesis, barrier, and aims-trace packet (~1.3K words)

**Contains.** Four planning sentences (funnel, barrier, persistence, opportunity) and a four-row aims trace from barrier → central hypothesis → Aim 1/2/3 logical dependency. Plus an explicit drift-and-discipline-checks block (Drifts 3, 4, 5, 6, 7, 11 named).

**Strong.** The barrier sentence is singular, integration-centered, and verbatim portable — *"real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop."* That string survives unchanged into Step 3's Move 3 and Step 5's Slot 4 (lifted verbatim per §11A barrier protection). **Zero drift across three downstream uses** is the strongest fidelity signal in the pipeline.

The aims trace makes the logical dependency from barrier to each Aim explicit and asymmetric — Aim 1 as *precondition*, Aim 2 as *primary prediction*, Aim 3 as *secondary prediction*. This is the structural prerequisite for Step 3's objection-row-8 anchor and Step 9's §12 readability sub-checklist.

**Weak / risky.** The drift checks are listed as an artifact of the final write — there is no evidence they were used as a *generative* discipline (the planning sentences were drafted, then the drift block was added). For Step 2 this is acceptable because the drift block is checked retroactively against four short sentences and any defect would be visible; for Step 3, the same pattern is **not** acceptable (see §2 below).

The artifact does not check itself against the **§11E three-view discipline** — there is no PLAX / PSAX / A4C enumeration in Step 2, but the artifact also does not note the absence as a discipline pass. This is purely cosmetic; the discipline is honored.

**Carry-forward risk.** Aims-trace language can bleed into B&S prose if Step 6 reads Step 2 for context and forgets the §11A rule that the barrier sentence is the only Step-2-output portable into B&S. The aims-trace rows are *planning scaffold*, not draft material.

### Step 3 — Five-move map plus anchored objection map (~3K words)

**Contains.** The five moves (Stake, Field state, Barrier, Persistence, Opportunity) in funnel order, each with topic-sentence skeletons and evidence-class assignments; a nine-row anticipatory defense map where every row is anchored to a scope guardrail, a rubric criterion, or a named drift mode.

**Strong.** Every objection row carries an anchor. Seven of nine rows anchor to scope guardrails from Step 1 (§11D); the remaining two anchor to drift modes (Drift 3 absence-as-gap; Drift 11 two-barrier smear). The artifact is readable aloud in under two minutes — the step card's spoken-defense criterion. The five moves are in funnel order; substitution test passes for each move heading.

**Weak / risky — the most consequential defect surfaced by this audit.** Step 3's Move 2 substantiation was framed as "no current system covers …" — a **global-dismissal phrasing that violates the Step 4 §5A Caveat** ("do not let the category claim stand alone as global dismissal"). The defect was not caught in Step 3 (where it originated) or Step 4 (where the caveat was written). It was caught in Step 5's revision audit and softened to "distributed across systems rather than integrated in any one." This is documented in the Step 5 revision note, defect (2).

The signal: **Step 3's funnel-discipline check is incomplete.** The objection map asks "what would a hostile reviewer say to this move?" but does not ask "what is the move's own internal drift exposure?" Drift 3 (no-one-has-done-this gap) is exactly the failure that an objection map cannot catch by itself, because the objection comes *from the move's framing*, not from a reader.

Additionally, the §4F entry (attainment-vs-maintenance) was originally assigned to Move 3 (barrier) and was relocated to Move 4 (persistence) inside Step 4's revision pass. This was the correct fix (preventing Drift 11 two-barrier smear), but it was a *Step 3 move-assignment* that Step 4 had to repair. **Step 3 made the move assignment without testing it against the single-barrier discipline.**

**Carry-forward risk.** R4 (Move 2 framing regression). Step 6 must use Step 5's softened "distributed across systems" phrasing, not Step 3's original "no current system covers" phrasing. A regression here would re-introduce Drift 3 into the actual prose. The Step 3 output as written still contains the original framing in some sentence templates — Step 6's draft log must flag this as a carry-forward correction.

### Step 4 — Evidence bins and citation budget (~54K words; the heavy artifact)

**Contains.** A claim-evidence-citation table organized by B&S move, distinguishing establishing from positioning citations; a citation budget bounded by the §8 per-move ceiling; ~38K words of evidence retrievals (Q2 lifts, Q3 paraphrase-within-Guardrail, Q5 fresh descents, Q7 fidelity rechecks); ~7K words of revision audit trail; explicit drift checks against Drifts 1, 3, 4, 5, 6, 7, 8, 9, 11, 12 plus tests for substitution, single-barrier, citation-load, vocabulary, funnel, and three-view discipline.

**Strong.** The evidence discipline is rigorously documented. Four load-bearing anchors ([M30] Echo-Robot, [M42] Tang, [M55], [M97]) have Q7 fidelity verifications with **corpus line numbers** — [M30] verified against F6 lines 65/81/85/191 and F3b lines 39/65/94–95; [M42] against F6 lines 43/63/81/190; [M97] against F8 lines 59/71/89/107. The pipeline is not relying on memory; the evidence trace is forensic-grade.

The final citation budget — **15 prose cite-positions across ~11 unique references** — is well inside the Step 1 brief's 50–70% × 2-page allotment. The per-move counts (4 / 4 / 1 / 4 / 1 across Moves 1–5) honor the §8 per-move ceiling after the revision pruned a Move 4 violation.

The relocation of §4F from Move 3 to Move 4 (prevention of Drift 11 two-barrier smear) is documented with explicit reasoning, and the §4F Caveat now states "Move 4 must hold maintenance as a *persistence reason*, not a second barrier on a different axis."

**Weak / risky.**

1. **Move 4 ceiling violation in the initial draft.** Step 4 was first produced with five prose cites in Move 4; the revision pruned to four after applying the §8 ceiling check. The defect is now fixed, but its presence in the first pass signals that **the initial Step 4 design had headroom slack** that the §8 ceiling caught only on revision. Step 6's draft log must run the per-move count again on draft prose — citation counts in the budget table can drift if the prose splits a cite across multiple sentences.

2. **Readiness-field mismatches at §4C, §4E, §4F.** These three sections cite claim-bank entries whose entry-level header says `Readiness: Needs operationalization` but whose body text reads `Ready now (gap framing)`. Step 4 escalated all three to explicit Q5/Q7 source-path descent rather than treating them as Q2 lifts — the correct routing under the Evidence Retrieval Protocol. The claim-bank metadata itself remains inconsistent. This is not pipeline-blocking; it is **metadata debt that compounds when downstream pipelines (Innovation, Approach) lift from the same entries**.

3. **Use-in field omissions at §4C, §4D, §4E, §4F, §4G.** These five entries are genuinely B&S-grade gap framing but their `Use-in` tags omit `significance`. Step 4 routed them appropriately for B&S use, but the entries' own tagging would not have routed them there. Same disposition as the Readiness mismatch.

4. **Length as single-point-of-failure exposure.** Step 4's ~54K-word footprint is intentional and load-balancing-correct, but any Step 7 or Step 8 auditor must traverse the full artifact to catch a regression. The revision audit trail at the bottom (~7K words) is a high-value sub-artifact buried inside a long file. See process recommendation P2 below.

**Carry-forward risk.** R5 (Echo-Robot / Tang reuse collapse). [M30] is reused across §5B (barrier substantiation) and §4F (attainment-vs-maintenance persistence reason). [M42] is reused across §4D (Tang gap-framing barrier anchor) and §4E (TTE-specific contact-aware persistence reason). Each occurrence carries a distinct argumentative job; Step 5's paragraph skeleton allocates **6 cite-positions across 4 unique sources in P4** — meaning [M30] and [M42] each surface multiple times within the barrier-and-persistence paragraph. **If Step 6 prose generalizes them into "prior art," the distinction collapses and Step 7's Test 4 citation audit catches it late, forcing a Step 4 loopback.**

### Step 5 — Paragraph architecture and load-bearing sentences (~4.5K words)

**Contains.** A five-paragraph architecture (the §3 variant chosen over the default four when Move 2 spans three or more methodological classes); per-paragraph topic sentence, evidence role, closing transition, and word budget; twelve load-bearing draft sentences intended to survive into the final prose; a transparent revision note cataloging three within-step defects fixed in this version.

**Strong.** The architecture narrows monotonically — Stake (~20%) → Field-state landscape (~16%) → Field-state cardiac fragmentation (~16%) → Barrier + Persistence (~32%) → Opportunity (~16%) — putting the barrier paragraph (P4) at the structurally central position §3 requires. The total target of ~940 words is inside the §3 2-page suggestion.

The five-paragraph choice is **justified explicitly**: Move 2 spans four methodological classes (telerobotic remote, AI-guidance, non-cardiac autonomous, cardiac fragmented), exceeding the §3 three-class trigger for the five-paragraph variant. Step 4's evidence bins already split Move 2 into two sentences along the same seam, so the variant is "the structure the upstream pipeline has been pointing toward" — no loopback required.

The revision note (defect catalog) is the single most valuable forensic artifact in the entire pipeline-to-date. It names three within-step defects:

- (1) Slot 1 labor-market framing — replaced the "exam volume rising faster than the credentialed sonographer workforce" phrasing (which F1 §3.1 line 33 explicitly disclaims) with "persistent sonography labor-market tightness and a training pipeline that has not fully kept pace with employer demand" (which F1 §3.2 line 39 endorses).
- (2) Slot 3 non-closure framing — softened "no current system covers …" (global dismissal violating Step 4 §5A Caveat) to "distributed across systems rather than integrated in any one."
- (3) Slot 12 [M97] attachment — moved from a synthesis claim to a parenthetical example, with the synthesis claim now relying on existing F3b §4.5 line 77 anchors via [M30] and [M42].

Every defect is named with a specific corpus reference and a specific reattachment.

**Weak / risky.**

1. **P4 word-density pressure.** P4 is ~32% of ~940 words ≈ ~300 words, holding 4 prose cites across 6 cite-positions (with [M30] and [M42] reused). The §3 funnel design *requires* P4 to be the structurally heaviest paragraph, but the load-bearing sentence count is high relative to the word budget. **Step 6 has very little margin for elaboration.** Mitigation: use Step 5's twelve load-bearing sentences as the prose skeleton; resist new claims in Step 6.

2. **Self-correction lands at Step 5, not at the originating step.** Defect (1) traces to Step 1 / Step 4 vocabulary discipline (the disclaimed framing was inherited from upstream loose phrasing). Defect (2) traces to Step 3's Move 2 framing. Defect (3) is internal to Step 5. **Two of three defects originated upstream and were caught only in Step 5's audit.** This is the pipeline's most diagnostic pattern — see §3 below.

3. **The 5-paragraph variant compresses Move 2 substantiation across two paragraphs (P2 broad landscape, P3 cardiac fragmentation) but leaves [M30] reserved for P4's barrier paragraph rather than P3.** This is the right call (the load-bearing cardiac anchor must not be "spent" in field-state), but it puts Step 4's strongest cardiac anchor in service of Move 3, leaving P3 anchored on [M40] (Shida PLAX). [M40] is a category representative, not a load-bearing anchor. Step 6 must hold P3's positioning *light* — over-substantiation here will pull weight away from P4.

**Carry-forward risk.** R1 (P4 density pressure). R4 (Move 2 framing must use Step 5 softened language). R5 (Echo-Robot / Tang reuse must preserve distinct argumentative jobs).

---

## 3. Cross-cutting patterns

Five patterns span the pipeline rather than living in any single step. They are the most useful diagnostic output of the audit.

**P1. Self-correction discipline is real but late-running.** Drift-mode awareness is baked into every step (Step 3 objection map, Step 4 caveats and revision pass, Step 5 revision audit). But most corrections landed in Step 5, not at the step where the defect originated. Concretely:

- Step 5 defect (1) traces upstream to vocabulary discipline that Steps 1 and 4 did not enforce verbatim against F1 §3.1.
- Step 5 defect (2) traces to Step 3's Move 2 framing.
- Step 4 §4F move relocation traces to Step 3's original move assignment.

The pipeline detects its own vulnerabilities, but the **detection latency is one or two steps**. For Steps 1–5 this is acceptable — the planning layer absorbs internal correction. **For Steps 7–9, late detection is more expensive** because it means reverting drafts. Step 6 should aim to compress this latency.

**P2. Hypothesis centering is rock-solid.** The barrier sentence is verbatim identical across Steps 2, 3, 5. Aims-trace logical dependency is explicit. No Aim spoiler, no Innovation creep across any output. This is the strongest signal in the pipeline and the most reassuring. The §11A barrier-protection rule is being honored as designed.

**P3. Source fidelity is rigorously documented.** Step 4's Q7 verifications include corpus line numbers ([M30] against F6 lines 65/81/85/191; F3b lines 39/65/94–95; [M42], [M55], [M97] similarly traced). The pipeline does not invent evidence. Step 4's audit trail is itself a high-value forensic record and would be sufficient to defend any cite in the eventual draft.

**P4. Claim-bank metadata debt is accumulating.** Readiness and Use-in field inconsistencies at §4C, §4D, §4E, §4F, §4G are not pipeline-blocking for B&S — Step 4 routed them appropriately via Q5/Q7 escalation. They become pipeline-blocking for **downstream pipelines (Innovation, Approach) that will lift from the same entries**. The debt compounds. See L1, L2, P3 in §6 below.

**P5. Load-balancing is asymmetric but intentional.** Step 4 is ~25× the size of Step 2 by design. The asymmetry is correct under the Evidence Retrieval Protocol — Step 4 carries descents so Step 6 lifts. But asymmetry concentrates risk: **a Step 4 structural error contaminates Steps 5–8.** The relocation of §4F (Drift 11 prevention) is the only such structural correction so far, and it was caught inside Step 4's own revision. That is the test the asymmetric load-balancing has to pass repeatedly.

---

## 4. Consistency audit across Steps 1–5

A targeted check on whether claims, numbers, citation counts, and prior-art characterization hold up across steps.

| Audit dimension | Source | Triangulation | Verdict |
|---|---|---|---|
| Thesis / barrier sentence | Step 2 (Barrier row) | Identical verbatim in Step 3 Move 3 and Step 5 Slot 4 | **Pass.** Zero drift. |
| Aims trace | Step 2 (four-row trace) | Step 3 objection row 8 ("Where is the hypothesis?") anchors back to the trace; no contradiction | **Pass.** |
| Citation budget | Step 1 (50–70% × 2-page References Cited) | Step 4 final: 15 prose cite-positions / ~11 unique refs; Step 5 paragraph skeleton confirms "15 cite-positions across ~11 unique references"; **Step 4's revision pruned a Move 4 ceiling violation (5 → 4)** | **Pass after revision.** |
| Per-move citation counts | Step 4 final budget | Move 1: 4 / Move 2: 4 (split 3 + 1 across P2 + P3) / Move 3: 2 / Move 4: 4 / Move 5: 1 | **Pass.** All within §8 per-move ceilings. |
| Prior-art characterization | Step 4 §5A–§5E (one rep per class) | Step 5 Slots 2–3 inherit assignments; supporting cites stay in claim bank | **Pass with warning.** Step 6 must preserve the rep-per-class discipline. |
| Echo-Robot [M30] reuse | Step 4 §5B (barrier) + §4F (persistence) | Step 5 Slots 10 and 12 deploy with distinct argumentative jobs | **Pass with warning.** R5 (reuse collapse risk in Step 6). |
| Tang [M42] reuse | Step 4 §4D (Tang gap-framing) + §4E (TTE contact-aware) | Step 5 Slots 11 reuses; distinct jobs preserved | **Pass with warning.** R5. |
| Scope guardrails coverage | Step 1 (8 guardrails) | Step 3 objection map anchors 7 of 9 rows to guardrails | **Pass with warning.** R2 (Drift 7 erosion in Step 6 prose). |
| Three-view discipline (§11E) | Step 1 — no PLAX/PSAX/A4C in B&S | Step 2, 3, 4, 5 all honor; no enumeration appears | **Pass.** |
| Drift-mode coverage | Step 1 (8 named); Step 4 (10 named explicitly) | Step 5 honors §7 Drifts 1/3/4/5/6/8/9/12 by name | **Pass.** Coverage is uneven but additive; no drift mode is unaddressed across the five outputs. |

**Single triangulation failure deserving callout.** None. The Move 4 ceiling violation was caught and fixed before this audit; the residual Readiness / Use-in field mismatches are claim-bank metadata, not pipeline output.

---

## 5. Risk register for Steps 6–10

Risks prioritized by likelihood × impact in Step 6 (which is next) and beyond.

| ID | Severity | Risk | Where it triggers | Mitigation |
|---|---|---|---|---|
| **R1** | **High** | P4 density pressure. ~300 words must hold 4 prose cites + the barrier-to-persistence pivot. Almost no margin for elaboration. | Step 6 drafting. | Use Step 5's twelve load-bearing sentences as the skeleton. Resist new claims in Step 6; surface evidence needs as Step 4 gaps in the draft log. |
| **R2** | **High** | Scope-guardrail erosion (Drift 7). Step 1 defines eight guardrails, Step 3 anchors seven of nine objection rows to them, but **enforcement under prose pressure is downstream.** | Step 6 drafting; Step 7 Test 2 (substitution). | Run each paragraph through the §11D vocabulary filter before exiting Step 6. Log any soft borderline in the draft log. |
| **R3** | Medium | Claim-bank metadata debt compounds. Readiness mismatches (§4C, §4E, §4F) and Use-in omissions (§4C, §4D, §4E, §4F, §4G) are tolerated in B&S via Q5/Q7 routing; they become problems when downstream pipelines start lifting. | Innovation pipeline / Approach pipeline (after B&S). | Log as known limitation now; queue a claim-bank cleanup pass before §I/A pipelines begin. **Not before Step 6.** |
| **R4** | Medium | Move 2 framing regression. Step 3's "no current system covers" is global dismissal (Drift 3); Step 5 softened it. Step 6 must use Step 5 language. | Step 6 P3 drafting. | Carry-forward correction flagged in Step 6 draft log: **the Step 3 output's Move 2 framing is superseded; use Step 5 Slot 3 phrasing.** |
| **R5** | Medium | Echo-Robot / Tang reuse collapse. [M30] reused across §5B (barrier) and §4F (persistence); [M42] reused across §4D (Tang gap-framing) and §4E (TTE-specific contact-aware) — each occurrence with a distinct argumentative job. Generalizing to "prior art" in prose collapses the distinction. | Step 6 P4 drafting; Step 7 Test 4 catch. | Preserve cite-specific framing in Step 6; cross-check each [M30] / [M42] occurrence against Step 4's §4D / §4E / §4F / §5B job assignment. |
| **R6** | Low | Three-view discipline cross-contamination. Step 5 cleanly avoids PLAX/PSAX/A4C. If Aims or Innovation are being drafted concurrently in another agent's context, view-name smuggling becomes possible. | Step 6 if multi-section drafting overlaps. | Hold B&S drafting as an isolated context; if cross-section work happens, run a final §11E filter at Step 9. |
| **R7** | Low | Step 4's revision audit trail is buried (~7K words at the bottom of a ~54K-word file). Step 7 and Step 8 auditors must traverse the full artifact. | Step 7 audit; Step 8 discipline pass. | Optional process change in P2 below. Not blocking for Step 6. |

---

## 6. Recommendations

A three-tier fix list ordered by what to do, not by severity.

### Tier 1 — Fix before running Step 6 (operational blockers)

**None.** The pipeline is in a state where Step 6 can proceed without structural repair. The Move 4 ceiling violation is fixed; §4F is relocated; Step 5 revisions are landed.

### Tier 2 — Log as known limitations and proceed

**L1.** Claim-bank Readiness-field mismatches at §4C, §4E, §4F (entry header says `Needs operationalization`; body says `Ready now (gap framing)`). Disposition: defer to a dedicated claim-bank pass **before the Innovation pipeline begins**, not before Step 6. Trigger: Innovation pipeline kickoff. Add a one-line note in Step 6's draft log so the limitation does not get rediscovered.

**L2.** Use-in field omissions at §4C, §4D, §4E, §4F, §4G (missing `significance` tag). Same disposition as L1. Group with L1 in the claim-bank cleanup task.

**L3.** Step 3's Move 2 framing is superseded by Step 5 Slot 3. Step 6 must use Step 5 phrasing, not Step 3's "no current system covers" framing. **This is a hard carry-forward correction.** Flag explicitly in Step 6's draft log under "carry-forward corrections from prior-step audits."

**L4.** [M30] and [M42] reuse must preserve distinct argumentative jobs. Step 6's draft log must include a per-occurrence cite-job table mirroring Step 4 §4D / §4E / §4F / §5B assignments. Without this, R5 materializes silently and is only caught in Step 7 Test 4.

### Tier 3 — Process improvements for future pipelines

**P1.** Add a generative Drift 3 check to the Step 3 Done Criteria. Currently Step 3's objection map asks "what would a hostile reviewer say?" — a *defensive* check. The Move 2 framing defect shows that Step 3 also needs an *offensive* check: "what is this move's own internal drift exposure?" Concretely, every move sentence should be substituted against the §7 drift-mode catalog before exit. This would catch absence-as-gap framings inside Step 3 rather than passing them to Step 5.

**P2.** Promote Step 4's revision audit trail to a sibling artifact (`step_4_revision_log.md`) so Step 7 / Step 8 auditors can scan revision history without re-reading 54K words. The audit trail itself is ~7K words and would stand alone. This is a documentation-architecture change, not a pipeline change.

**P3.** The claim-bank metadata debt suggests the claim-bank schema needs a pre-pipeline validation pass — a small script or audit checklist that verifies `Readiness` and `Use-in` fields are internally consistent within each entry. Not blocking; a candidate for a separate utility task. Should land before Innovation pipeline begins.

**P4.** The §3 five-paragraph variant decision (Step 5) was made on substantive grounds and documented. Future pipelines should treat this kind of architectural choice as a Step-5 Done Criterion ("if Move 2 spans ≥3 classes, document the variant choice"). Step 5 did this organically; making it a criterion ensures consistency.

---

## 7. Verdict

The pipeline is in a strong position to enter Step 6. The foundation is well-documented, hypothesis-centered, and corpus-literate. The barrier sentence is verbatim portable across three downstream steps. The citation budget triangulates cleanly. Source fidelity is rigorously verified with corpus line numbers. No structural repair is required before Step 6.

The risks are **operational, not structural** — prose discipline under word-budget pressure (R1), scope-guardrail enforcement under drafting pressure (R2), and reuse-pattern preservation across multiply-cited anchors (R5). Each has a named mitigation routed through Step 6's draft log.

**The most concerning signal** is that self-correction lands late — Step 5's revision pass caught defects that originated in Steps 1, 3, and 4. The pipeline detects its vulnerabilities, but with a one-or-two-step latency. For Steps 7–9 this latency is more expensive. Step 6 should aim to compress it by running drift checks at draft time rather than at audit time.

**The most reassuring signal** is that hypothesis centering is rock-solid. The integration barrier — runtime coupling of real-time image-quality feedback with adaptive force-pose control — is held verbatim across Steps 2, 3, and 5. The pipeline is doing the load-bearing thing right.

Proceed to Step 6 with the L1–L4 carry-forward log and the R1–R5 mitigations in hand.

---

## Appendix — Quick-reference tables

### Table A. Per-step length, primary output, key risk

| Step | Length | Primary output | Highest carry-forward risk |
|---|---|---|---|
| 1 | ~2.2K | 8 guardrails + section job + citation budget | R2 (guardrail erosion in Step 6) |
| 2 | ~1.3K | Barrier sentence + aims trace | Aims-trace bleed if §11A forgotten |
| 3 | ~3K | Five moves + 9-row objection map | R4 (Move 2 framing regression) |
| 4 | ~54K | Evidence bins + 15-cite budget + audit trail | R5 (reuse collapse), R7 (audit-trail burial) |
| 5 | ~4.5K | 5-paragraph architecture + 12 load-bearing sentences + revision note | R1 (P4 density) |

### Table B. Drift modes addressed (✓) or watch-listed (•) by step

| Drift | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 |
|---|---|---|---|---|---|
| 1 (citation parade) | • | | | ✓ | • |
| 2 (pity statistic) | • | | | | |
| 3 (no-one-has-done-this) | • | ✓ | • (escape) | ✓ | ✓ (catch) |
| 4 (methods smuggle) | • | ✓ | | ✓ | ✓ |
| 5 (aim spoiler) | • | ✓ | | ✓ | ✓ |
| 6 (innovation spoiler) | • | ✓ | | ✓ | ✓ |
| 7 (scope drift) | ✓ | ✓ | • | ✓ | ✓ |
| 8 (hardware-first) | • | | | ✓ | ✓ |
| 9 (chronological) | | | | ✓ | ✓ |
| 10 (generic robotics) | • | | | | |
| 11 (two-barrier smear) | • | ✓ | • (escape) | ✓ (catch) | |
| 12 (disappearing reader) | | | | ✓ | ✓ |

Legend: ✓ explicitly addressed in the artifact; • mentioned as watch-list only; blank = not surfaced.

### Table C. Citation budget triangulation

| Source | Citation budget claim |
|---|---|
| Step 1 | 50–70% of 2-page References Cited; density highest in Moves 2 + 3 (~1 cite per 1–3 sentences) |
| Step 4 (final) | 15 prose cite-positions / ~11 unique refs; per-move 4 / 4 / 2 / 4 / 1; one rep per class in Move 2 |
| Step 5 | "15 prose cite-positions across ~11 unique references; comfortably inside the Step 1 brief's 50–70% × 2-page References Cited budget" |

Triangulates cleanly. The Move 4 4-cite ceiling required a revision pass; per-move counts are stable post-revision.

### Table D. Open claim-bank metadata items

| Section | Defect | Step 4 disposition | Cleanup trigger |
|---|---|---|---|
| §4C | Readiness mismatch (`Needs operationalization` vs. `Ready now (gap framing)`) | Q5/Q7 escalation; F3b line 61 source-path anchor | Before Innovation pipeline |
| §4C | Use-in omission (missing `significance`) | Routed manually | Before Innovation pipeline |
| §4D | Use-in omission | Routed manually | Before Innovation pipeline |
| §4E | Readiness mismatch | Q5/Q7 escalation | Before Innovation pipeline |
| §4E | Use-in omission | Routed manually | Before Innovation pipeline |
| §4F | Readiness mismatch | Q5/Q7 escalation; F6 line 85 source-path anchor | Before Innovation pipeline |
| §4F | Use-in omission | Routed manually | Before Innovation pipeline |
| §4G | Use-in omission | Routed manually | Before Innovation pipeline |

Six entries, eight defects. Group as a single claim-bank cleanup task.

---

*End of mid-pipeline autopsy. Next planned audit: post-Step 10 final autopsy.*

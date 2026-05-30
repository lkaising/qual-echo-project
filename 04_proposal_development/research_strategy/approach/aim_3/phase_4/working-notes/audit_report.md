# Phase 4 (Structural Coherence) — Within-Phase Audit Report

**Aim 3 Approach subsection · audit of `phase_4_output/revised_draft.md` against `053_phase_3_draft.md` and `051_phase_1_decisions.md`**

Verdict: **ALL CHECKS PASS.** The revised draft is consistent with the Phase 4 findings, introduced no out-of-scope edits, and is clear to lock.

---

## Check 1 — Do the applied fixes address the findings? **PASS**

The one substantive finding (Design and Methods failed the substitution test and showed the "disappearing reader" drift as a single ~293-word, 10-sentence block) is resolved by splitting the block into four sub-paragraphs at the topic seams. Each sub-paragraph now leads with a topic sentence its body delivers:

- **A1** (topic: "Each phantom trial imposes a repeatable disturbance while an arm holds a diagnostic-quality view and reacquires it after an imposed loss") → body delivers the phantom-trial procedure and the disturbance hierarchy (respiratory anchor + build-feasibility-bracketed additions). Match.
- **A2** ("All four inherited conditions run under disturbance…") → body delivers the four arms, the primary contrast (integrated vs pose-only), the matched safety floor, and Figure 2. Match.
- **A3** ("The loop consumes the Aim 1 runtime adequacy signal… and the inherited control-execution latency leg…") → body delivers the inherited signal/latency and the external blinded multi-rater adjudication. Match.
- **A4** ("In volunteers, the integrated closed-loop and pose-only adjustment run under natural breathing as exploratory feasibility…") → body delivers the volunteer feasibility stage and the derived force-safety envelope. Match.

The substitution failure is resolved: no single sentence is now asked to summarize a block spanning all of these topics. The finding maps cleanly to the fix.

## Check 2 — Did any sentence-grain (Phase 5) edits creep in? **PASS**

Decisive test: a whitespace-normalized diff of the full Phase 3 draft against the revised draft (`tr -s ' \t\n' ' '` on each, then `diff`) returns **identical**. The only differences between the files are inserted paragraph breaks. Confirmed corollaries:

- Block count rose from 24 to 27 (+3), exactly consistent with one D&M block becoming four sub-paragraphs and nothing else changing.
- The D&M block in isolation (Phase 3 line 7 vs revised lines 7–13) is content-identical after whitespace normalization — no sentence added, removed, reworded, or reordered.
- No word-choice, rhythm, or jargon edits anywhere else in the draft.

This is paragraph-grain only, as Phase 4 discipline requires.

## Check 3 — Are the three anchor sentences still verbatim? **PASS**

Each was extracted from the revised draft and `diff`-compared against `051_phase_1_decisions.md` §4.4:

- **Prediction** (Rationale) — verbatim match (decisions line 199).
- **Falsifier** (PP&A, leads the move) — verbatim match (decisions line 202).
- **Through-line** (closing sentence) — verbatim match (decisions line 205).

All three diffs are empty.

## Check 4 — Is PP&A allocation sufficient? **PASS**

PP&A is unchanged from Phase 3: 253 words including the bold header (≈248 body words), still a single block (revised line 17, no split). It sits at the top of / slightly over its §4.2 band (185–225 words) and carries all four failure modes plus falsification logic and the narrowing conditions with fallbacks and surviving arguments. Not under-allocated; no rebuild was warranted and none was performed. The declined two-paragraph split is consistent with leaving the block intact.

## Check 5 — Does the revised draft pass the discipline tests it was meant to fix, with no regression? **PASS**

- The D&M substitution / disappearing-reader issue is resolved (Check 1): four signposted sub-paragraphs, each with a delivering topic sentence.
- No regression in anything reported as passing: because the text is content-identical apart from paragraph breaks (Check 2), aim-anatomy completeness, hypothesis-to-endpoint traceability, comparator isolation, fallback presence, scope-guardrail vocabulary, and the Aim-3 drift avoidances are all preserved unchanged.
- Terminology traceability re-verified independently on the revised prose (lines 1–21): a scan for private pipeline labels ("FM-1/2/3/4", "FM-A1", "Stage 4/5", "circularity/survivorship guard", "claim-bank", "6D", "co-primary") found **none**. No private labels leaked in the act of splitting.

---

**Conclusion.** The single substantive fix correctly addresses the only substantive finding; the change is strictly paragraph-grain; the three locked anchors are verbatim; PP&A retains adequate weight; and no passing test regressed. No issues found. The revised draft is clear to lock and hand to Phase 5.

# Phase 4 Within-Phase Audit — Aim 2

## Verdict

Pass with minor notes. Revised draft addresses every clustered finding, preserves the three anchor sentences verbatim, introduces no new commitments, and stays within Aim-2-hard scope. Two notes are flagged for Phase 5; nothing blocks lock.

## Item-by-item findings

### 1. Fixes addressed

- **Cluster A (reviewer orientation, line 3).** Superiority is now the headline ("improves attainment reliability and efficiency") with non-inferiority as guardrail ("while maintaining diagnostic-quality rates non-inferior"). The Phase 3 sequencing of non-inferiority first is reversed. Pass.
- **Cluster B (Rationale, line 5).** Anchor 1 leads verbatim; B&S-style field-gap sentence is removed; comparator-structure rationale ("comparator set that holds either channel fixed isolates the integration effect from each component" [M56]) and cardiac-phantom substrate rationale ("cardiac phantoms supply the repeatable trial-based attainment substrate against matched conditions" [M30]) are both explicit. Pass.
- **Cluster C (Design and methods, line 7).** Two threshold criteria are now distinguished explicitly: "First, a runtime adequacy threshold on the Aim 1 view-adequacy signal serves as the controller's stopping criterion..." and "Second, per-view BSE/ASE-anchored diagnostic-quality criteria are rated post-hoc by a blinded multi-rater panel..." Stage-3 is glossed in-place as "representing the Stage-3 substrate of the staged validation chain that feeds dynamic disturbance testing in Aim 3." Apparent circularity is dissolved. Pass.
- **Cluster D (Expected outcomes, line 9).** Each endpoint is now named with its measurement source: attainment success rate is "the fraction of trials where the runtime adequacy signal crosses and holds the controller's stopping threshold within the search window"; diagnostic-quality rate at attainment is "the fraction of attained trials whose reached view meets the per-view blinded multi-rater BSE/ASE criteria." Pass.
- **Cluster E (PP&A, line 11).** Each FM-B is given recognizable scope+fallback structure (FM-B1 names the substrate limitation and the no-carve-out commitment; FM-B2 names the variance regime and the heterogeneity-modeling response; FM-B3 names the PSAX control problem and the two-view fallback). FM-A1 retains Anchor 2 verbatim and is preceded by an explicit "aim-invalidating risk" framing. IC-1 and IC-2 are flagged distinctly as inherited contingencies. Pass.
- **Cluster F (Rigor, line 13).** Expanded to ~101 words (vs ~75 in Phase 3); now consolidates pre-specified primary contrast, the separate non-inferiority margin for diagnostic-quality rate, matched start-pose blocking with nested repeats, randomization-within-blocks and counterbalanced block sequence, blinded multi-rater panel matched and blinded to arm, and identical force caps + identical abort criteria + time-aligned logging. Addresses the external evaluator's rigor-consolidation request without becoming a full protocol. Pass.

### 2. Sentence-grain drift

Phase 4 work is paragraph-shape and argument-grain throughout. The Rationale and Design-and-methods rewrites are structural reorderings and added sub-arguments, not wordsmithing. One Phase-5-adjacent move: the orientation paragraph and Rationale share substantial vocabulary ("on a static TTE-relevant phantom across PLAX, mid-papillary PSAX, and A4C") because Anchor 1 must be verbatim in Rationale and the orientation paragraph also names the views — this is a structural constraint, not drift. No filler-pass, no sentence rhythm edits, no jargon swaps observed.

### 3. Anchor sentences verbatim

- Anchor 1 (Prediction): exact match in Rationale (line 5).
- Anchor 2 (Falsifier): exact match in PP&A (line 11).
- Anchor 3 (Through-line, two sentences): exact match as closing paragraph (line 15).

All three pass byte-for-byte against Phase 1 §5.

### 4. PP&A allocation

PP&A is 243 words / 1,057 total = 23.0%. Phase 1 §4.2 band is 22–24% (~220–240 words at the 1,000-word baseline). Word count is at the upper edge of the band; structural weight matches — three FM-Bs with scope+fallback structure, FM-A1 with explicit aim-invalidating framing and full fallback, IC-1 and IC-2 distinctly flagged. Pass.

Move-share check against bands (1,000-word baseline; draft is 1,057 words):
- Orientation 67 w (6.3%, band 5–8%) — pass
- Rationale 101 w (9.6%, band ~10%) — pass
- Design and methods 322 w (30.5%, band 38–42%) — below band; the figure (per Phase 1 §4.4) absorbs the four-condition comparator structure, justifying lighter prose
- Expected outcomes 155 w (14.7%, band 15–17%) — at lower edge, acceptable
- PP&A 243 w (23.0%, band 22–24%) — pass
- Rigor 101 w (9.6%, band 7–9%) — slightly above, fine given external evaluator's call to expand
- Closing through-line 51 w — anchor

### 5. Discipline tests + drift-mode scan

- Aim-anatomy completeness: all five moves present and labeled. Pass.
- Substitution: each topic sentence summarizes its paragraph (Rationale opens with the prediction; D&M opens with trial procedure; Expected outcomes opens with attainment success rate as primary contrast; PP&A opens with the phantom-realism limit; Rigor opens with the pre-specified primary contrast). Pass.
- Hypothesis-to-endpoint traceability: attainment success rate → runtime adequacy threshold + search window; diagnostic-quality rate at attainment → blinded multi-rater BSE/ASE; both traceable to the dual prediction stated in Anchor 1. Pass.
- Comparator isolation: four-condition ablation contests one dimension per arm; pose-only-with-image as canonical falsifier is preserved; no strawmanning. Pass.
- Fallback presence: FM-B3 has PLAX+A4C two-view fallback; FM-A1 has scope-narrowing fallback with explicit surviving claim; IC-2 routes to inherited Aim 1 fallback state. Pass.
- Scope-guardrail vocabulary: see §7 below. Pass.
- Drift-mode scan (gadget-build, milestone-not-experiment, missing-fallback, validation-jump, endpoint-overclaim, closed-loop-to-autonomy, hardware-first, comparator straw-manning, latency-as-throughput, attainment-maintenance collapse, perturbation-as-noise-only, disappearing-reader): no drift found. The attainment-maintenance separation is held cleanly (maintenance is forwarded to Aim 3); the actuator/control-execution latency leg is treated as an end-to-end envelope extension, not a throughput claim.

### 6. Substitution / new commitments

No new endpoints, comparators, fallbacks, evidence, citations, or scope claims. Citation set in revised draft is identical to Phase 3 (14 cites: M26, M27, M30, M40, M44, M45, M55, M56, M78, M80, M84, M97, M98, M99). The operational anchors the external evaluator requested (trial counts, search-window cap, hold-interval duration) are correctly framed as "pre-specified at methods specification" rather than introduced as unsupported numerics — consistent with Phase 1 §2.3 and §2.4 deferral and the user-surfacing call already noted in the primary agent's report. Pass.

### 7. Scope guardrails

- Autonomy boundary: "shared autonomy" preserved in orientation; no autonomy creep.
- Robotics/platform boundary: "research collaborative-arm experimental vehicle" with "multi-axis software-configurable force and impedance control" — vehicle framing held, no novelty claim.
- View-coverage boundary: PLAX, mid-papillary PSAX, A4C named explicitly each time the attainment task is introduced.
- Endpoint boundary: "diagnostic-quality rate at attainment" is acquisition-side, per-view, BSE/ASE-anchored, pre-specified. No diagnostic-accuracy or clinical-outcome language.
- Stage-bounded validation: claims confined to "static TTE-relevant phantom"; dynamic disturbance correctly forwarded to Aim 3.

All five Aim-2-hard guardrails clean. Pass.

### 8. Em-dash check

Zero em-dashes (U+2014) in revised draft. One en-dash (U+2013) appears in reference [M80] title field (publisher-supplied), outside the prose body. Pass.

## Notes for Phase 5 (if any)

- The Design-and-methods paragraph (line 7) is structurally sound but is now ~322 words in one block; Phase 5 may consider whether internal sentence-shape work (signposting at sub-move transitions) improves readability without breaking the paragraph.
- The Rationale (line 5) compresses two distinct sub-arguments (comparator-structure logic + cardiac-phantom substrate logic) into one second sentence joined by "and." Phase 5 may evaluate whether splitting this into two short sentences improves rhythm without altering argument grain.
- Neither item blocks Phase 4 lock; both are sentence-rhythm calls properly belonging to Phase 5.

# Phase 3 Within-Phase Audit Report — Aim 2

## Summary verdict

The draft satisfies the structural requirements of Phase 3 and is substantively ready to lock. All five moves plus reviewer orientation are present. All three Phase 1 anchor sentences appear verbatim in their locked locations. No em-dashes are present in the prose. All citations trace to Phase 2 fragments; no new citations have been introduced. No scope-guardrail violations are present at the sentence level. The total word count modestly exceeds the 700-800 with-figure target (844 words), and two moves sit slightly outside their soft bands; these are reported as observations, not failures.

## Check 1 — Move completeness

Pass.

- Reviewer-orientation paragraph: line 3 (57 words).
- Move 1 Rationale: line 5.
- Move 2 Design and Methods: line 7.
- Move 3 Expected Outcomes: line 9.
- Move 4 Potential Problems and Alternatives: line 11.
- Move 5 Rigor: line 13.
- Closing post-Rigor cascade pointer: line 15.

All required moves are present in the locked order, and the closing post-Rigor cascade pointer paragraph is present.

## Check 2 — Anchor sentences verbatim

Pass.

- Anchor 1 (Prediction) appears verbatim in the Rationale (line 5), character-for-character match against Phase 1 §5.
- Anchor 2 (Falsifier) appears verbatim in PP&A under FM-A1 (line 11), character-for-character match.
- Anchor 3 (Through-line, two sentences) appears verbatim in the closing post-Rigor cascade pointer (line 15), both sentences match character-for-character.

## Check 3 — Word target and per-move bands

Total draft word count: 844 words (lines 1-15). With-figure target is 700-800 words; the draft sits ~44 words above the upper edge.

Per-move counts and band fit (with-figure column from §4.2):

| Move | Draft | Band | Status |
|---|---:|---:|---|
| Orientation | 57 | 40-60 | within |
| Move 1 Rationale | 87 | 70-80 | 7 above upper |
| Move 2 Methods | 267 | 285-315 | 18 below lower |
| Move 3 Expected Outcomes | 115 | 115-125 | within |
| Move 4 PP&A | 184 | 165-180 | 4 above upper |
| Move 5 Rigor | 66 | 50-65 | 1 above upper |
| Closing pointer | 51 | (not banded) | n/a |

Observation: Move 2 is under-band by 18 words while Moves 1, 4, and 5 are above their upper edges by 7, 4, and 1 word respectively. The PP&A over-edge is consistent with the §4.2 upper-edge contention rule (PP&A reviewer-critical, allowed to sit above Methods). Move 1 over-edge by 7 words is the most notable deviation. Total over-target by ~44 words is mild and within "soft band" interpretation per §4.2. No deviation is severe.

## Check 4 — Cross-move references work

Pass.

- PP&A references the same four comparators that Methods establishes through Figure 1 and the orientation paragraph (open-loop scripted, force-only, pose-only-with-image, integrated closed-loop). PP&A FM-A1 specifically contests integrated vs. pose-only-with-image, matching the orientation paragraph and Anchor 2.
- Rigor cites the primary contrast Methods establishes: "integrated closed-loop versus pose-only-with-image on attainment success rate" appears in Rigor (line 13) and matches the falsifier framing in PP&A.
- The Rationale prediction (Anchor 1) names attainment reliability and diagnostic-quality non-inferiority; PP&A's falsifier (Anchor 2) contests the attainment-reliability half of that prediction. The match is exact.
- Expected Outcomes uses the endpoints Phase 1 §2 defines: attainment success rate (primary superiority contrast), time-to-view (supporting), diagnostic-quality rate at attainment (non-inferiority structure), trial-to-trial repeatability, contact-force variance, contact-force peak. All six are present and labeled correctly.

## Check 5 — Cold-readability and voice

Pass.

The orientation paragraph leads with the prediction under test, names the comparator structure compactly, and states the fallback posture in one sentence. Each move opens with a topic-bearing sentence. Methods is dense but each clause carries one operational decision; the structure is followable without project context. PP&A leads each failure mode with its label and follows with the fallback consequence.

Voice continuity with Aim 1's locked draft: the prose registers in the same direct, methodologically precise register. Sentence rhythm matches Aim 1's voice — long sentences that earn their length through embedded conditions rather than ornament. The draft does not slip into bureaucratic or list-like prose at any point. No anti-voice indicators (e.g., "It is hereby established that...") are present.

## Check 6 — Em-dash check

Pass.

`head -n 15 draft.md | grep -c "—"` returns 0. The draft prose (lines 1-15) contains zero em-dashes.

## Check 7 — Citation consistency with Phase 2

Pass.

Unique citations in the draft: [M26], [M27], [M30], [M40], [M44], [M45], [M55], [M56], [M78], [M80], [M84], [M97], [M98], [M99].

Per-move check:

- Rationale citations ([M30], [M56]) — both supported by Phase 2 Move 1 fragments.
- Methods citations ([M26], [M27], [M30], [M40], [M44], [M45], [M55], [M80], [M97], [M98], [M99]) — all supported by Phase 2 Move 2 fragments. (M51 is in Phase 2 Move 2 but is optional under the platform-comparator fragment; the draft does not use it, which is fine.)
- Expected Outcomes citations ([M27], [M30], [M44], [M45], [M84], [M97]) — all supported by Phase 2 Move 3 fragments.
- PP&A citations ([M27], [M30], [M44], [M45], [M55], [M78]) — all supported by Phase 2 Move 4 fragments.
- Rigor citations ([M27], [M30], [M80], [M99]) — all supported by Phase 2 Move 5 fragments.

No new citations have been introduced in the draft that are not in Phase 2. Every citation traces to a Phase 2 fragment for its appearing move.

## Check 8 — Scope guardrails (Aim-2-hard)

Pass.

- Autonomy boundary: No prohibited phrasing ("autonomous probe placement," "the system selects the view independently," "automated scanning") is present. The draft does not explicitly invoke the recommended alternative phrasings ("closed-loop acquisition under operator and safety oversight," "shared autonomy," "supervised closed-loop acquisition") at the sentence level. The guardrail is stated as a negative-only constraint in §1.6 ("Never use..."), and the draft satisfies the negative. Observation only: the autonomy/oversight framing is not affirmatively reinforced.
- Robotics/platform boundary: "research collaborative-arm experimental vehicle" appears once in Methods, exactly as Phase 1 §1.6 specifies. No "novel platform," "custom robotic system," or "distinctive mechanical design" wording is present.
- View-coverage boundary: PLAX, mid-papillary PSAX, and A4C are named explicitly in the orientation, Rationale, and Methods. No "all standard views" or "comprehensive TTE exam" wording is present.
- Endpoint boundary: "Diagnostic-quality rate at attainment" appears as the per-view, expert-anchored, pre-specified endpoint with non-inferiority decision-rule structure. No "diagnostic accuracy," "clinical confidence," or "improves diagnosis" wording is present.
- Stage-bounded validation: All claims are bounded to a static TTE-relevant phantom; the draft uses "phantom-stage attainment" repeatedly. No volunteer-stage or clinical claims are foreshadowed within Aim 2.

## Check 9 — New evidence, endpoint, comparator, or claim

Pass.

- Endpoints match Phase 1 §2 exactly: three primary (attainment success rate, time-to-view, diagnostic-quality rate at attainment) and three formal secondary (trial-to-trial repeatability, contact-force variance, contact-force peak), plus reporting discipline for mean force and dwell. All six are present and labeled correctly; reporting-discipline items are explicitly distinguished from formal endpoints in Move 3 ("mean force and dwell are reported as discipline rather than endpoints").
- Comparators match Phase 1 §3.1 exactly: open-loop scripted, force-only, pose-only-with-image, integrated closed-loop. All four are named in the orientation paragraph; the figure carries the structure in Methods; PP&A references them under FM-A1.
- No new claim, comparator, evidence, or endpoint has been introduced that is not supported by Phase 1 and Phase 2.

## Issues to flag for primary agent decision

None require revision before lock. Items below are observations only.

1. **Total word count 844 vs. 700-800 target.** Bands are soft per §4.2; the 44-word over-edge is mild but the primary agent may want to consider compression. The most natural compression sites are Move 1 (over-edge by 7 words) and the closing pointer (51 words; not banded but could be tightened without losing the anchor sentences).
2. **Move 2 Methods at 267 words is 18 words under the lower band.** The figure may be absorbing more of the load than Phase 1 anticipated. Not a defect; reportable.
3. **Autonomy boundary uses only the negative constraint.** The draft avoids prohibited phrases but does not affirmatively use "closed-loop acquisition under operator and safety oversight" or any of the recommended alternatives. Phase 1 §1.6 frames the guardrail as a "never" constraint, which the draft satisfies. The primary agent may wish to add one sentence-level affirmative invocation, but it is not a Phase 3 failure.

## Lock readiness

The draft is ready to lock. All hard requirements (moves, anchors, citations, em-dash check, scope guardrails, endpoint/comparator fidelity) are satisfied. The soft observations above are within Phase 1's soft-band tolerance and the primary agent's discretion.

## Post-audit revision

The primary agent addressed observation 3 by adding "Under shared autonomy," to the opening of the reviewer-orientation paragraph. The autonomy boundary is now affirmatively invoked at the sentence level via Phase 1 §1.6's "shared autonomy" alternative phrasing, rather than satisfied by negative compliance alone. This change adds 3 words (orientation moves from 57 to 60, within band 40-60; total prose 830, total including title 847). Observations 1 and 2 stand as previously reported and remain within soft-band tolerance.

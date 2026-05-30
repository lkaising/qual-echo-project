# Phase 6 Within-Phase Audit — Aim 3 (Final Aim)

**Verdict: PASS**

Audited deliverables: `phase_6_output/objection_list.md`, `phase_6_output/spoken_card.md`
Grounding source: `055_phase_5_near_final_draft.md` (locked Aim 3 near-final draft).
Interface-spec check skipped per instructions (final aim produces no interface spec).

---

## Objection list — grounding

**Result: grounded.** All 24 objection responses are supported by the locked draft, and every "Source in the draft" anchor phrase was quote-checked verbatim against `055_phase_5_near_final_draft.md`. All anchor phrases are present in the named sections:

- Feasibility (#1–4), Fairness (#5–8), Measurement (#9–12), Generalizability (#13–17), Scope (#18–20), Falsifiability (#21–24): every quoted anchor returned an exact match in the cited section (Design and methods, Expected outcomes, Potential problems and alternatives, Rigor, reviewer-orientation, closing through-line, Rationale).

**Ungrounded / overstated responses: none rise to a defect.** No response invents a commitment the draft does not make. Two minor observations (not must-fix):

- **#18 (degradation phantom-only).** The two cited anchors ("As a secondary, phantom-only measure, the loop should show a shallower decline... as respiratory severity rises"; "a degradation slope matching the baselines reduces robustness to a binary disturbed-versus-undisturbed result") are both present. The response adds the rationale "because severity is not controllable in volunteers" and the positive framing "more defensible than a binary... contrast." The draft states the phantom-only fact without giving that reason and frames the binary as a *narrowing* (negative) rather than positively. Both additions are faithful inferences and trace to the Phase 2 fragments, but the specific justification is not literally in the locked draft. Consistent, not a misstatement.
- **#11 (force non-inferiority).** Cited anchor ("a constraint the gains must meet, with force no worse than the less-integrated arms, characterized descriptively, not as a non-inferiority test") is present. The response's causal link — margin avoided "because no validated TTE force envelope exists, which would make such a margin premature" — combines two true draft facts ("characterized descriptively, not as a non-inferiority test" and "since no validated transthoracic force envelope exists"); "premature" is from the Phase 2 fragment, not the draft. Sound synthesis, not an invented commitment.

**Bad source references: none.** Every "Source in the draft" reference names the correct section and quotes a phrase that genuinely appears there.

**Objection #17 (surfaced gap) — confirmed correct.** The draft-grounded portion cites "in the tested regime" (Potential problems and alternatives) and "without claiming clinical validation" (closing through-line); both are present. The "Note — surfaced to the user" is accurate: a search of the draft for any view subset returns zero hits — no PLAX, A4C, PSAX, mid-papillary, "view subset," or "view-subset narrowing" appears anywhere. The draft genuinely does not name the view subset or a view-subset narrowing fallback. The gap is labeled honestly as inherited proposal-level content, not draft content. Expected and correct handling, not a defect.

---

## Spoken card — claim match and budget

**Result: claims match; no new content or commitment introduced.** Every claim traces to the locked draft (prediction wording, endpoint definitions, falsifier, staged substrate with respiratory anchor, Aim 1/Aim 2/Aim 3 arc, "without claiming clinical validation").

Five required elements — all present:
- **(a) Opens with the prediction** — yes (line 7): closing the perception-control loop holds the view better than an image-driven loop without force regulation.
- **(b) Three primary endpoints** — yes (line 9): maintenance duration above a diagnostic-quality threshold, recovery time after a loss, contact force inside a safe envelope.
- **(c) Falsifier** — yes (line 11): the image-driven loop without force regulation "holds and recovers the view just as well." Correctly scoped to maintenance + recovery only (does not over-extend to force-safety/degradation), matching the draft's falsifier.
- **(d) Staged substrate** — yes (line 13): programmable motion phantom first (breathing motion as anchor), then small supervised healthy-volunteer feasibility on real anatomy.
- **(e) Closes on Aim 3's contribution** — yes (line 15): completes the proposal's arc, the harder capability the central hypothesis predicts, without claiming clinical validation.

**Word count: 209 words** (card body, lines 7–15). Within the ~150–250 budget (~30–60 s spoken). The card's self-reported "~204" is consistent (difference is em-dash/hyphen tokenization).

---

## Terminology

**Result: consistent; no new private labels.** Neither deliverable introduces "circularity guard" or "survivorship guard" as named terms (zero occurrences in both files). The mechanisms are expressed descriptively, matching the draft ("so the control proxy never grades its own target"; "Each endpoint keeps its precondition in the denominator"). Objection #12 uses "guards" once as a plain-language noun ("the direction and guards of the falsifier are fixed"), not as a coined defined term — acceptable descriptive usage. Objection #8 uses "four inherited control arms," combining the draft's "four inherited conditions" and its "arms" terminology (the draft uses "across all arms" and "the less-integrated arms"); this is consistent paraphrase, not a new label. The spoken card stays in plain language throughout.

---

## Must-fix issues before lock

None. (The two #18 / #11 observations above are minor, draft-consistent, and traceable to Phase 2 fragments; no correction required.)

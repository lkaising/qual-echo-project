# Phase 5 Within-Phase Audit — Aim 3 Near-Final Draft

Auditor: independent within-phase audit agent. Inputs verified directly against files; primary-agent claims not assumed.

- OUTPUT audited: `phase_5_output/near_final_draft.md`
- INPUT polished from: `054_phase_4_revised_draft.md`
- Locked decisions: `051_phase_1_decisions.md` (4.2 bands, 4.4 anchors, 2-3 structure)
- Standard: `03_quality_writing_guide.md`

---

## Check 1 — Sentence-grain improvements real and nameable: **PASS**

Phase 5 made targeted, defensible sentence-level edits. The structure is otherwise byte-identical (two paragraphs and the through-line are unchanged verbatim). Concrete, nameable improvements:

- **Rigor ¶ (line 19) — fixes a genuine grammar error.** P4: "the small volunteer sample can **show an effect plausible** and bound its size, **not generalizable performance**." That is ungrammatical ("show ... plausible") and non-parallel. NF: "can **make** an effect plausible and bound its size, **not establish** generalizable performance." Now grammatical and parallel (make / bound / establish). Real fix, not cosmetic.
- **Expected Outcomes (line 15) — disambiguates a misreadable apposition.** P4: "Each keeps its precondition ... maintenance against attainment **and** recovery as a success fraction" (reads momentarily as "attainment and recovery" = one unit). NF: "Each **endpoint** keeps ... maintenance against attainment**,** recovery as a success fraction" — the comma + added noun makes the two-item list unambiguous.
- **Expected Outcomes opening — tighter, more active.** "is expected to hold ... and to reacquire" → "should hold ... and reacquire" (cuts a nominal hedge, removes a redundant "to").
- **D&M ¶3 (line 11) — removes a clunky passive and a colon-splice.** P4: "Diagnostic quality is **not scored by that signal: it is adjudicated against** an external ... reference." NF: "That signal **does not score diagnostic quality**; an external ... reference **does** ..." Active subject, cleaner contrast, the circularity point lands harder.
- **D&M ¶1 (line 7) — sentence-break for readability.** P4 packed anchor + bracketed additions into one semicolon-joined sentence; NF splits into two sentences ("... severity axis [M97]. Rib interference, ... are target additions ...").
- **Several semicolon→period splits** at lines 5, 7, 11, 15 (e.g. "[M49]. Volunteer feasibility also yields ...") reduce sentence length and improve read-aloud cadence, consistent with guide §G.

Verdict: Phase 5 did real work. Improvements are concrete and locatable.

---

## Check 2 — Argument structure unchanged: **PASS**

All five moves plus the two carve-outs are present in the same order and do the same work. No paragraph restructured (line-for-line correspondence with P4 holds), no comparator substituted, no failure mode dropped, no endpoint altered. Verified by presence-check:

- **Reviewer-orientation ¶** — intact; bounded-negative framing verbatim ("a comparator that keeps pace yields a bounded negative, not a failed aim").
- **Rationale** — same barrier-citation + prediction + staged vehicle.
- **Design & Methods** — four arms intact and named identically (open-loop scripted / force-only / pose-only / integrated closed-loop); primary contrast = integrated vs pose-only; matched safety floor/cap/abort; Figure 2 offload + Aim 2 Figure 1 reference; runtime-signal re-confirmation; volunteer 2-arm subset; volunteer envelope derived from phantom.
- **Expected Outcomes** — maintenance duration, perturbation recovery time, force-safety bounds (peak/variance/dwell), constraint-satisfaction "not a non-inferiority test," phantom-only degradation, cross-stage descriptive consistency, volunteer feasibility observations. Circularity + survivorship guards present.
- **Potential Problems & Alternatives** — FM-4 falsifier (verbatim anchor), FM-1 (project-introduced endpoints + BSE anchor + pre-registration), FM-3 (rig scope-down to respiratory, rest reported not built, core claims hold), FM-2 (runtime gate → inherited Aim 1 fallback, "not a new one here"), plus both narrowing conditions (force-safety breach; degradation-slope match → binary). All present.
- **Rigor** — phantom trials in the dozens, small supervised cohort, sex/body-habitus diversity as protocol commitment, effect sizes with CIs, what small n supports/does not, acquisition discipline.
- **Through-line** — verbatim, unchanged.

One item to register (not drift): both Phase-1 guards on the falsifier "match" definition survive the compression in the Problems ¶. P4's "a match must be **neither** self-graded by the runtime proxy **nor** conditioned on attained or recovered trials alone" became NF's "**cannot** be self-graded by the runtime proxy **or won by rare attainment or recovery**." Both the circularity guard and the survivorship guard are preserved; meaning is identical. The Aim-2-attainment clause is likewise preserved in compressed form ("this contrast decides the force-coupling question under disturbance, not Aim 2's attainment").

---

## Check 3 — Length bands: **PASS-WITH-NOTE**

Counts are token counts (whitespace-split, bold markers stripped); bold move-labels counted as part of their move. Band verdicts are robust whether or not labels are counted (tested both ways).

| Segment | Words | Band | Verdict |
|---|---|---|---|
| Reviewer-orientation | 68 | 50–90 | IN |
| Rationale | 112 | 95–130 | IN |
| Design & Methods | 306 | 320–410 | **UNDER by ~14** |
| Expected Outcomes | 152 | 140–180 | IN |
| Potential Problems & Alt. | 240 | 185–225 | **OVER by ~15** |
| Rigor | 93 | 50–90 | **OVER by ~3** |
| Through-line (locked anchor) | 61 | 20–25 (carve-out) | OVER (LOCKED) |
| **Five-move body** | **903** | **885–930** | **IN BAND** |
| **Total** | **1032** | **~1000** | over by 32 |

Assessment:

- **The five-move body (903) is squarely in the 885–930 band.** This is the figure that matters most, and it passes.
- **The +32 total overage is fully explained by the locked through-line anchor.** The anchor is 61 words against a 25-word carve-out budget (+36). Were the through-line at budget, the total would be ~996 — on target. This is the known locked-input inconsistency flagged in the charge; it is not under-compression the primary agent could have fixed without editing a locked anchor. The total (1032) also sits inside the Phase-1 implied total range of 955–1045 (sum of all three band/carve-out maxima).
- **D&M under-band (306 vs 320) is justified by the figure-offload plan.** Phase 1 §4.2 says "plan near the lower edge **if the figure offloads** comparator, stage, and disturbance structure," and §4.3 says "the figure **pushes Aim 3 toward the lower prose band**." Both offload references are present and load-bearing in the prose: "Figure 2 shows the stage-by-arm coverage, disturbance taxonomy, and severity sweep" and "control-channel internals are those defined for Aim 2 (Figure 1)." So D&M sitting 14 words below the floor is anticipated, not over-compression. NOTE only: it is technically below the stated 320 floor; if the primary agent wants strict in-band, ~15 words of restored specificity (see Check 1 note on the Rationale list) would do it — but this is optional, not required.
- **Problems over-band (240 vs 225) is the protected move and is justified.** Phase 1 §4.2 plans Problems "toward ~220 because FM-3 and FM-4 both need visible space" and §4.2/§4.3 explicitly protect it from over-compression. 240 is 15 over the nominal ceiling but consistent with the protect-from-compression intent; it carries FM-1 through FM-4 plus two narrowing conditions plus the verbatim falsifier anchor (52 words of that 240 are the locked anchor). Defensible.
- **Rigor over-band (93 vs 90) is trivial (3 words) and is the protected upper-edge move.** Phase 1 §4.2: "plan near the upper edge because Aim 3 must carry volunteer supervision, adjudication, abort criteria, diversity, and effect-size posture." A 3-word overrun on a move told to sit at the ceiling is immaterial.

Net: every deviation is either inside the band that matters (body), driven by a locked anchor, or anticipated/protected by Phase 1. No real over- or under-compression problem.

---

## Check 4 — Anchors verbatim: **PASS**

All three Phase-1 §4.4 anchors appear character-for-character (string-match against the draft):

- **PREDICTION** — verbatim, present in Rationale (line 5). 54 words.
- **FALSIFIER** — verbatim, present as the opening of Potential Problems (line 17). 52 words.
- **THROUGH-LINE** — verbatim, present as the closing paragraph (line 21). 61 words.

---

## Check 5 — No em-dashes in body: **PASS**

Em-dash (—) count in the prose body (everything before `# References`): **0**. En-dash (–) count in body: 0. The single en-dash (–) in the file is inside the M80 reference title (Solvin et al., "teleoperated robotic echocardiography – A pilot study"), which the charge explicitly permits. Compliant with guide §G convention.

---

## Check 6 — Read-aloud quality: **PASS-WITH-NOTE**

Voiced the orientation opening, each move opening, and the densest sentences. The prose reads as a person who understands the work, not assembled phrases. Move openings are clean and lead with the point (orientation: "Aim 3 asks whether closing the perception-control loop delivers where acquisition is hardest"; Rigor: "Phantom trials run in the dozens from randomized starts"). The D&M ¶3 active rewrite and the Rigor grammar fix both read noticeably better aloud than P4.

Two sentences to flag (NOTE, not FAIL — both are inherited from P4, not introduced by Phase 5):

1. **Expected Outcomes, line 15:** "Each endpoint keeps its precondition in the denominator, maintenance against attainment, recovery as a success fraction retaining non-recovered trials, so no arm wins by attaining or recovering rarely." Phase 5 improved this over P4 (added "endpoint," replaced an ambiguous "and" with a comma), but the result is a four-comma run where the two appositive items ("maintenance against attainment" / "recovery as a success fraction ...") sit unmarked. It parses correctly on a second pass but is dense on the first. A semicolon or "and" between the two items would help; optional.
2. **Potential Problems, line 17:** "A match is defined later, with no equivalence or non-inferiority reading, and cannot be self-graded by the runtime proxy or won by rare attainment or recovery, so a negative reads as negative on its own terms." Three coordinated clauses chained with commas + "and" + "so." Crisper than P4, meaning intact, but long-breathed when read aloud. Acceptable for a dense methods passage (guide §M permits long sentences carrying complex relationships); optional to split.

Neither sentence is wrong, ambiguous-after-reading, or flat-sounding. They are simply the densest points and were already dense in P4.

---

## Overall verdict: **READY TO LOCK (with one optional note)**

The draft passes all six checks. Phase 5 did genuine sentence-grain work — it fixed a real grammar error in Rigor, disambiguated an apposition in Expected Outcomes, and de-passivized the circularity sentence in D&M — without restructuring a single move, substituting a comparator, dropping a failure mode, or altering an endpoint. All three anchors are verbatim; the body is in band; the only band deviations are explained by the locked through-line anchor (the +32 total overage), the figure-offload plan (D&M under-band), or Phase 1's explicit protect-from-compression intent (Problems, Rigor). Zero em-dashes in the body. The single optional improvement worth surfacing to the primary agent: the Expected-Outcomes "Each endpoint ... denominator, maintenance against attainment, recovery ..." sentence remains the densest unmarked apposition in the draft and could take a semicolon or "and" — but it is correct as written and is not a blocker. Lock recommended.

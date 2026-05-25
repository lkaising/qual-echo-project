# Step 5 — Aim 1 Paragraph Architecture, Figure Placement, and Load-Bearing Sentences

**Purpose:** Build the paragraph-level architecture for the Aim 1 draft — per-move topic sentences, word budgets, figure decision, and the load-bearing sentences that will survive into Step 6's draft v0. Aim 1 carries unusually high argumentative density for its page budget (8 citations + 4 named failure modes + envelope-as-curve framing + per-stage re-confirmation discipline + SECONDARY-endpoint adequacy-agreement fallback in ~1000 words). Step 5 hardwires the prose scaffolding needed for a 30-second reviewer skim by promoting seven density-reduction tactics from implicit intentions to named commitments with concrete drafting hooks Step 6 must honor.

---

## Canonical anchor (verbatim from Step 2)

Reproduced character-for-character from `outputs/step_2_anchor_lock.md` line 9 per `standing_docs/pipeline_design.md` §5 risk lesson 4.

> Aim 1 tests the prediction that the deep-learning view-adequacy model's runtime output has a definable latency-and-stability operating envelope — sensor-to-formed-signal latency, signal stability, and graded confidence decline during controlled loss of acoustic coupling — qualifying it as the image-quality control input for Aims 2 and 3. The prediction fails if the runtime adequacy signal is no more control-relevant than simpler non-integrated signal baselines, such as a binary contact gate or offline-classifier-only output. The runtime signal is carried unchanged into Aims 2 and 3, with the envelope inherited as a precondition subject to per-stage re-confirmation, per the Aim 1 → Aim 2 dependency contract specified in Step 9.

---

## Density-reduction tactics (a)–(g) — named Step 5 commitments

These are the prose scaffolding hooks Step 6 must honor; they are not Step 6's option to drop. Each tactic carries a concrete drafting hook.

**(a) Reviewer-orientation paragraph (~80 words) before the five-move structure.** Two sentences delivering the 30-second read — central claim, test, and fallback — with no cross-aim language (cross-aim cascade pointer sits at the close of Aim 1, not the open). Drafted now; final wording subject to Step 6 minor tightening, but the central-claim / test / fallback triplet and the tactic (e) first-mention definitions are the architectural commitment:

> *Aim 1 tests whether the runtime adequacy signal — the deep-learning view-adequacy model's per-frame or temporally aggregated adequacy score — can serve as a control input by characterizing its sensor-to-formed-signal latency, stability, and graded response to controlled acoustic-coupling loss across offline (S1) and benchtop (S2) substrates. If simpler non-integrated signal baselines or feature-engineered alternatives capture the same control-relevant structure, Aim 1 narrows the usable envelope or preserves the result as offline characterization rather than qualifying the signal as the control input.*

This paragraph: (i) defines "runtime adequacy signal" at first mention (tactic e); (ii) frames central claim, test, and fallback for the 30-second skim (tactic d's skim-argument support, at the aim's open rather than via topic-sentence concatenation alone); (iii) sits OUTSIDE the five moves but inside the Aim 1 word budget at ~80 words; (iv) contains no cross-aim language (tactic g).

**(b) Group the five "comparators" into three required categories** in Potential Problems & Alternatives, presented as three labeled clusters rather than the Step 3 two-table layout (3-row falsifying comparators + 2-row envelope ablations). Step 6 ordering uses the exact pass-off grouping:

- **Category 1 — Simpler non-integrated signal baselines (two comparators):** binary contact gate (`[M51]`), the baseline named directly in the anchor's falsifier; offline-classifier-only output (the same DL class run offline against archived clips rather than as a live runtime signal). Both are simpler non-integrated alternatives the runtime signal must out-resolve. (The earlier "non-runtime baselines" label was corrected on 2026-05-24 — the Akbari binary contact gate is correlation-on-streaming-frames at runtime, so "non-runtime" overstated the distinction; the anchor's verbatim falsifier wording "simpler non-integrated signal baselines" is the source-aligned label and is restored here.)
- **Category 2 — Feature-engineered baseline (one comparator):** image-entropy scalar (`[M54]`), a feature-engineered scalar retained as comparator / method-space context per `claim_bank.md` §9B Guardrail.
- **Category 3 — Ablation / sweep within the runtime class (two comparators), NOT falsifiers:** frame-level DL output without temporal aggregation (zero-aggregation boundary point); aggregation-variant sweep (window-length traversal across the temporal-aggregation axis per `standing_docs/testing_workstream_design.md` §D5 envelope-characterization-design `DEFER-HS`).

The Category 3 label preserves the Step 3 distinction explicitly — conflating envelope-shape ablations with non-integrated-baseline falsifiers would blur Test 4 comparator-isolation, which Step 3 already called out ("Envelope-characterization ablations (not falsifiers; serve §D5 envelope-as-curve discipline)").

**(c) Cluster citations by claim — one `[Mxx]` per claim per load-bearing sentence.** Anti-decorative-stack discipline per `EVIDENCE_PROTOCOL.md` Q5 / Anti-drift 3, already enforced in Step 4 D3 (collapse of `[M30]` / `[M40]` / `[M55]` stack to single `[M30]` primary). Step 5 carries this forward: each load-bearing sentence carries at most one `[Mxx]` attached to one explicit claim, not parenthetical stacks; the broader supporting set lives in `claim_bank.md` Evidence rows, not in the Aim 1 draft.

**(d) The five topic sentences function as a standalone skim argument.** Read in sequence — Rationale topic → D&M topic → EO topic → PP&A topic → Rigor topic — they yield a coherent argument legible in 30 seconds without consuming the body prose. The topic-sentence concatenation traces *test whether DL view-adequacy signal can serve as control input → how (S1+S2; three endpoint definitions; force as validity condition) → outcome (envelope as curve across temporal-aggregation axis + graded-confidence response curve) → failure modes (anchor falsifier + three envelope-dimension modes + secondary κ/ICC narrowing) → rigor (project-defined statistics; envelope reporting posture)*.

**(e) Define "envelope" and "runtime adequacy signal" at first mention.**

- **Runtime adequacy signal** — defined in the orientation paragraph (tactic a) as "the deep-learning view-adequacy model's per-frame or temporally aggregated adequacy score."
- **Envelope** — defined at first appearance inside the Expected Outcomes move as the joint (latency, stability) operating range across the temporal-aggregation axis (reported as a curve, not a point) together with the graded-confidence response curve under controlled acoustic-coupling loss. Drafting hook recorded as load-bearing sentence EO1, inserted immediately before anchor sentence 1 in the EO move.

**(f) Plain-language gloss before the formal falsifier wording.** A 1-sentence gloss placed immediately before the verbatim anchor sentence 2 (the falsifier) in the PP&A move. Drafting hook:

> *If simpler non-integrated signals already capture the useful structure, Aim 1's prediction fails.*

followed by the verbatim anchor sentence 2 (the formal falsifier wording).

**(g) Confine cross-aim language to the scoped cascade pointer at the end of Aim 1.** No cross-aim *handoff content* (signal-continuity through-line, per-stage re-confirmation gate, same-Stage-2-onward platform) appears in the Rationale, Design & Methods, Expected Outcomes, or Potential Problems & Alternatives topic sentences or failure-mode descriptions. The cross-aim handoff content appears only in the closing cascade-pointer sentence — verbatim anchor sentence 3 — with **one citation to `standing_docs/testing_workstream_design.md` §D3**. The §A.1 signal-continuity content is referenced via §D3 (which contains the re-confirmation gate explicitly tied to the §A.1 through-line), avoiding a second cross-aim cite at the same pointer.

**Two scoped exceptions (2026-05-24 audit revision):**

- *(i) Rigor topic sentence §A.1 mention.* Scoped to the multi-rater rubric source (rubric anchor, not cross-aim through-line); permitted under that scoped use.
- *(ii) PP4 fallback-structure sentence (sentence 13) "Aims 2/3" mention.* Permitted once as part of the surviving-argument statement under flavor (1): Aim 1 reports the narrowed envelope, downstream Aims 2/3 proceed only inside that constrained inherited regime. The surviving argument cannot be stated accurately without naming who proceeds; an earlier draft said "Aim 1 proceeds inside a constrained regime," which was factually wrong because Aim 1 characterizes and reports the envelope while downstream aims are what proceed under it. The exception does not extend to other PP&A sentences or to other moves.

---

## Per-move architecture

**Total budget: 1000 words (Step 1 target; no figure inside Aim 1).** Bookkeeping is explicit (2026-05-24 audit revision): **orientation paragraph (80) + five moves (920) = 1000**. The orientation paragraph is structural prose inside the Aim 1 word budget but outside the five-move architecture per tactic (a). Allocation across the five moves reflects (i) the original §3-band targets for D&M and PP&A and (ii) the 2026-05-24 Step 4 rigor mini-pass that expanded Rigor from 50 → 95 words; the 45-word Rigor increase was funded by trimming D&M (400 → 365) and PP&A (230 → 220), leaving both inside their §3 length bands.

`step_5.md` Done Criterion reads "Word budgets across the 5 moves sum to the Aim 1 page budget from Step 1." This artifact interprets that criterion as orientation-paragraph-plus-five-moves summing to 1000, with the orientation paragraph held separately because its skim-orientation role (tactic a) is structurally distinct from the five Move-1-to-Move-5 functions. If a strict literal reading is required (five moves alone sum to 1000), the orientation paragraph folds into the Rationale move, raising Rationale to 170 words (~17%, slightly above the §3 10–15% band). Both readings are valid; this artifact records the former.

| Block | Topic sentence (Tier-2 specific; fails Test 2 substitution if Aim-1 specifics are stripped) | Word budget | §3 band |
|---|---|---|---|
| Reviewer-orientation paragraph (tactic a) | (drafted in §Density-reduction tactics §a; two sentences, no cross-aim language) | 80 | — (preamble) |
| Rationale | *Aim 1 tests whether the runtime adequacy signal — offline-mature as a deep-learning view-adequacy class but uncharacterized at runtime as a control-design variable for closed-loop TTE acquisition — has a definable operating envelope across offline (S1) and benchtop (S2) substrates.* | 90 | 10–15% (slightly below; orientation paragraph carries some rationale-adjacent framing) |
| Design & Methods | *Aim 1 carries one class-locked deep-learning view-adequacy estimator unchanged from S1 to S2, defining sensor-to-formed-signal latency on a dual-host benchtop, MAD-within-window stability under held-constant acquisition across cardiac and respiratory cycles, graded confidence decline under controlled probe lift-off and gel-film reduction and interposed air-gap induction without humans, and end-effector contact force as a validity condition rather than a measured endpoint.* | 365 | 35–45% (within band; trimmed from 400 on 2026-05-24 to fund Rigor expansion) |
| Expected Outcomes | *The Aim 1 outcome is a defined latency-and-stability operating envelope — reported as a curve across the temporal-aggregation axis rather than at a single point — together with a graded-confidence response curve under controlled acoustic-coupling loss.* | 150 | 15–20% (at lower edge) |
| Potential Problems & Alternatives | *Three further aim-invalidating failure modes are tracked at the envelope dimensions — sensor-to-formed-signal latency unbounded relative to control-rate need, stability indistinguishable from noise across the swept aggregation surface, and coupling-loss response binary rather than graded — alongside a secondary κ/ICC adequacy-agreement narrowing. (The anchor falsifier is the fourth aim-invalidating mode, named directly by the anchor and opened in this move by the plain-language gloss + verbatim anchor sentence 2 per tactic f.)* | 220 | 20–25% (within band; trimmed from 230 on 2026-05-24 to fund Rigor expansion) |
| Rigor | *Statistical posture is project-defined per `claim_bank.md` §9G / §9H — MAD-within-window for stability, rank-based monotonic-trend for graded confidence (Spearman / ordinal / mixed-effects-slope held `DEFER-HS`), latency reported as central tendency plus worst-case/jitter bound; trials run in the dozens per endpoint at the benchtop stage, independent units are session (latency), windowed segment (stability), and level × traversal cell (graded confidence), with within-session repeats nested; one envelope-level primary contrast — runtime signal vs. strongest non-integrated baseline on each contested envelope dimension — carries the aim's claim, reported as effect size with confidence intervals (not p-values alone), under the pre-specified blinded multi-rater rubric inherited across stages (`standing_docs/testing_workstream_design.md` §A.1).* (Updated 2026-05-24 per Step 5 → Step 4 rigor mini-pass; see Step 4 Sub-block 1 new Rigor rows + Sub-block 2 Commitments #5 and #6.) | 95 | 5–10% (within band) |
| **Total** | | **1000** | — |

Substitution-test verification: each topic sentence names ≥1 Tier-2 project specific (DL view-adequacy model; S1/S2; sensor-to-formed-signal latency; MAD-within-window; controlled probe lift-off / gel-film / air-gap; envelope-as-curve across temporal-aggregation axis; sensor-to-formed-signal latency unbounded; coupling-loss binary not graded; κ/ICC adequacy-agreement; rank-based monotonic-trend estimator) such that stripping the specifics produces a sentence nonsensical under any other closed-loop BME proposal targeting the same kind of integration barrier. ✓

---

## Figure decision

**Decision: no figure inside Aim 1.** The proposal-level control-loop / system-concept figure (the canonical "perception → control → actuation → image → perception, with integration named at the loop closure" figure per `standing_docs/understanding_the_approach_section.md` §9) is **locked to the shared setup directly above Aim 1**, per `standing_docs/understanding_the_approach_section.md` §14.G ("The control-loop / system-concept figure plausibly lives in Aim 1 *or in the shared setup directly above Aim 1*. … A figure in Aim 1 pushes Aim 1 toward the lower word band of the per-aim target.").

The figure routes **above Aim 1, not inside Aim 1 and not in Aim 2**. Hosting the figure in Aim 2 is specifically not allowed: doing so would deprive the Aim 1 reader of the integration frame at the moment the runtime adequacy signal is introduced, and would code the integration claim as Aim 2-owned content rather than as the cross-aim integration the proposal stands on. Shared-setup placement protects Aim 1's full 1000-word budget while keeping the figure visible to the Aim 1 reader.

Justification — three reasons:

1. **§3 word-budget pressure.** A figure inside Aim 1 pushes Aim 1 toward the lower word band; at ~800 words, Aim 1 cannot land 8 citations + envelope-as-curve framing + 4 named failure modes + per-stage re-confirmation discipline + SECONDARY-endpoint adequacy-agreement fallback without compressing the argument structure beyond what Step 4 already operationalizes. Holding the figure in shared setup preserves 1000 words for Aim 1's argument while keeping the figure adjacent.
2. **§9 figure-family routing.** Of the three figure families, the experimental-design figure (comparator structure) routes to Aim 2 and the fixture/disturbance figure routes to Aim 3 per §9. The control-loop / system-concept family is the proposal's single most load-bearing figure (§9 row 1) and lives in shared setup per §14.G's first option — *not* in Aim 2 (the comparator-structure figure already lives there).
3. **Argument-shape fit.** Aim 1's load-bearing content is signal characterization, whose natural figure (the swept envelope curve) is a results-time deliverable produced by the experiment, not a methods-time schematic. A methods-time Aim 1 figure would either restate the DL signal pipeline schematically (decorative under §9's "figures replace prose; they do not supplement it" rule) or pre-commit to envelope-shape values that Step 4 explicitly defers (`DEFER-HS` aggregation-window values, `DEFER-HS` cyclic-handling).

---

## Step 6 reserve insertion

Recorded as a Step 6 decision point made with prose in front of us, not pre-emptively. **Exact wording for the reserve trigger:**

> *envelope-as-curve concept does not land in prose alone after density tactics (a)–(g) are applied.*

If this trigger fires during Step 6's draft v0 — i.e., the envelope-as-curve framing reads opaquely to a 30-second reviewer skim even with the density tactics in place — Step 6 inserts a minimal Aim 1 figure (a schematic of the envelope-as-curve concept across the temporal-aggregation axis), which trims the word budget to ~800 words and forces a Step 6 ↔ Step 5 loopback to redistribute the per-move word allocation. The reserve insertion is **not** pre-emptive in Step 5; it is a documented Step 6 decision rule. If invoked, the loopback routes back to Step 5 per `aim_1/steps/README.md` Iteration and Loopback (argument-shape failures route back to Step 2 or Step 5; the figure-decision change is a Step 5 architecture-shape change, not a Step 6 surface change).

---

## Load-bearing sentences (15)

The 15 sentences that survive into Step 6's draft v0 (within the 10–15 range named in `step_5.md`). The 3 anchor sentences appear verbatim (reproduced character-for-character from `outputs/step_2_anchor_lock.md` line 9); the remaining 12 carry the move-by-move argument honoring tactics (a)–(g). Citation totals per move match user note 3 exactly: Rationale = 2 (`[M55]`, `[M17]`); Design & Methods = 3 (`[M97]`, `[M30]`, `[M82]`); Expected Outcomes = 0; Potential Problems & Alternatives = 3 (`[M51]`, `[M54]`, `[M99]`); Rigor = 0; total = 8 unique `[Mxx]`. Strict tactic (c): one `[Mxx]` per load-bearing sentence.

In the prose ordering Step 6 will use:

**Rationale**

1. *(R1, [M55])* Deep-learning view-adequacy classification on archival cardiac clips for the project's three views is offline-mature at the substrate level, with continuous quality scoring established on real-anatomy recordings [M55].
2. *(R2, [M17])* What remains uncharacterized at the runtime level is whether perception latency, update rate, and uncertainty fall inside a usable envelope, since the corpus does not yet treat them as explicit control-design variables for robotic TTE acquisition [M17].

**Design & Methods**

3. *(D1, [M97])* Sensor-to-formed-signal latency is timestamped on a dual-host benchtop following the corpus's perception/control split pattern [M97]; where the corpus reports only per-loop rates without composite-pipeline timing or inter-process clock sync, Aim 1 stamps the path from the frame-grabber output boundary through preprocessing, inference, temporal aggregation, any cyclic-handling wait, and output stamping — the actuator leg is not Aim 1's, by design.
4. *(D2, [M30])* Signal stability is characterized as MAD-within-window dispersion of the runtime signal under held-constant acquisition conditions across cardiac and respiratory cycles, comparing frame-level versus temporally-aggregated outputs at varied inference rates against control rates; temporal aggregation is the field's stability mechanism [M30], and the aggregation-window axis is swept so the (latency, stability) envelope is reported as a curve rather than sampled at one operating point.
5. *(D3, no cite)* Graded confidence decline is probed without humans through controlled probe lift-off, gel-film reduction, and interposed air-gap on benchtop tissue-mimicking surfaces, sampling ordered coupling-degradation levels to test whether the runtime signal shows a graded decline rather than a binary cliff.
6. *(D4, [M82])* End-effector contact force is logged throughout Stage 2 as a validity condition on the Aim 1 endpoints — confirming representative-regime evidence and adherence to a conservative pressure/force bound derived from broader probe-force literature [M82] (obstetric anatomy; retained as a `claim_bank.md` §9F derivation reference for the conservative-bound inheritance only, anatomy ≠ TTE, not a TTE-specific envelope) — not as a measured Aim 1 endpoint.

**Expected Outcomes**

7. *(EO1, no cite — envelope definition at first mention per tactic e)* The envelope is the joint (latency, stability) operating range across the temporal-aggregation axis — reported as a curve rather than a single point — together with the graded-confidence response curve under controlled acoustic-coupling loss.
8. *(Anchor sentence 1, verbatim)* Aim 1 tests the prediction that the deep-learning view-adequacy model's runtime output has a definable latency-and-stability operating envelope — sensor-to-formed-signal latency, signal stability, and graded confidence decline during controlled loss of acoustic coupling — qualifying it as the image-quality control input for Aims 2 and 3.

**Potential Problems & Alternatives**

> *(Plain-language gloss per tactic f, placed immediately before anchor sentence 2:)* If simpler non-integrated signals already capture the useful structure, Aim 1's prediction fails.

9. *(Anchor sentence 2, verbatim)* The prediction fails if the runtime adequacy signal is no more control-relevant than simpler non-integrated signal baselines, such as a binary contact gate or offline-classifier-only output.
10. *(PP1, [M51])* Category 1 — the simpler non-integrated signal baselines the anchor's falsifier names directly — comprises the binary contact gate [M51] and the offline-classifier-only output (the same deep-learning class run offline against archived clips); these fail Aim 1 if they capture the control-relevant ordering the runtime signal claims.
11. *(PP2, [M54])* Category 2 is the feature-engineered image-entropy scalar [M54], which fails Aim 1 if it tracks the graded-confidence and stability axes as well as the runtime signal; Category 3 — frame-level DL output without temporal aggregation and the aggregation-variant window-length sweep — is an envelope-characterization contrast within the runtime class, not a falsifier.
12. *(PP3, [M99])* If agreement with offline expert-rated view adequacy drops below precedent (κ 0.62–0.64 across three quality criteria [M99]), the runtime-control-input claim narrows by view-subset (e.g., the PLAX + A4C two-view fallback per `claim_bank.md` §7A) rather than redefining the formal primary endpoints — stability is a control-readiness property, not a perception-accuracy metric (§9G Guardrail).
13. *(PP4, no cite — fallback flavor structure)* Two fallback flavors apply across the named failure modes: flavor (1), a narrower-but-usable envelope — Aim 1 reports the operating envelope as narrowed, and Aims 2/3 proceed only inside that constrained inherited regime, subject to the per-stage re-confirmation gate; or flavor (2), no usable envelope — the runtime-control claim retreats and offline/benchtop characterization survives as a defensible negative finding rather than as the basis for a redefined endpoint (`standing_docs/testing_workstream_design.md` §A.1 failure-as-finding rule).

**Rigor**

14. *(Rg1, no cite — updated 2026-05-24 per Step 5 → Step 4 rigor mini-pass; replaces the original ~50-word Rg1)* Statistical posture is project-defined per `claim_bank.md` §9G / §9H — MAD-within-window for stability, rank-based monotonic-trend for graded confidence (Spearman / ordinal / mixed-effects-slope held `DEFER-HS`), latency reported as central tendency plus worst-case/jitter bound; trials run in the dozens per endpoint at the benchtop stage, independent units are session (latency), windowed segment (stability), and level × traversal cell (graded confidence), with within-session repeats nested; one envelope-level primary contrast — runtime signal vs. strongest non-integrated baseline on each contested envelope dimension — carries the aim's claim, reported as effect size with confidence intervals (not p-values alone), under the pre-specified blinded multi-rater rubric inherited across stages (`standing_docs/testing_workstream_design.md` §A.1).

**Closing cascade pointer (tactic g; one cross-aim cite to §D3)**

15. *(Anchor sentence 3, verbatim — single cite to `standing_docs/testing_workstream_design.md` §D3)* The runtime signal is carried unchanged into Aims 2 and 3, with the envelope inherited as a precondition subject to per-stage re-confirmation, per the Aim 1 → Aim 2 dependency contract specified in Step 9.

`DEFER-HS` and `DEFER-CB` markers are preserved without backfilling: aggregation-window values stay deferred (Step 4 commitment #1 boundary); phase-gating vs. decomposition stays deferred (Step 4 commitment #2 carries only the propagation rule and the §C latency-accounting rule); the §9F force-cap value stays deferred (user note 2 + Step 4 D4 audit); the graded-confidence estimator choice (Spearman / ordinal / mixed-effects slope) stays deferred (Step 4 self-revision audit row 8).

---

## Loopback flag — Rigor gap routed to Step 4 (2026-05-24) — RESOLVED

**Status:** RESOLVED 2026-05-24 via the Step 5 → Step 4 rigor mini-pass; this section is retained for audit trail.

A Step 5 audit surfaced that the original Rigor architecture in this artifact (Rg-topic + Rg1 load-bearing sentence, 50 words) covered statistics, per-endpoint envelope reporting posture, and the multi-rater rubric, but did NOT commit:

- Trial count / number of runs per endpoint;
- Replicate structure and independent unit definition;
- Session/blocking or nested-trial handling;
- Primary contrast for each endpoint or for the overall envelope claim;
- The `DEFER-HS` vs. must-state-in-prose boundary for the above.

`standing_docs/understanding_the_approach_section.md` §8 (Rigor, Trials, Statistics Posture) requires reviewers see explicit n, replicate structure, independent-vs-nested distinction, and a pre-specified primary contrast. The original Step 4's Sub-block 1 Rigor rows committed the statistics (MAD-within-window; rank-based monotonic-trend with estimator choice held `DEFER-HS`) and reporting posture (central tendency + worst-case/jitter bound for latency) but did not address trial counts, replicates, or independent units. User note 4 ("hold Step 4's operationalization depth") forbade Step 5 from backfilling them — these are Step 4's operationalization slot per `standing_docs/pipeline_design.md` §3.

**Resolution (2026-05-24).** A targeted Step 5 → Step 4 rigor mini-pass was authorized and executed. Sub-agent analysis reviewed §8, §B Aim 1, §D3 / §D5, Assumption 6, and `claim_bank.md` §9C / §9G / §9H, then reported findings + recommended Step 4 edits without backfilling numbers in Step 5. Following user review and direction, the Step 4 artifact was updated with:

- **Three new Sub-block 1 Rigor rows** — (1) qualifier-grade trial-count posture ("dozens per endpoint at the benchtop stage" with specific n per endpoint stayed `DEFER-HS`); (2) independent-unit definition per endpoint (session for latency, windowed segment for stability, level × traversal cell for graded confidence, archived clip for offline) with within-session repeats nested per §8; (3) effect-size + CI reporting posture for primary contrasts per §8 (specific CI estimator stayed `DEFER-HS`).
- **Two new Sub-block 2 commitments** — #5 replicate structure + randomization (randomized acquisition-condition order within session; coupling-loss levels held ordered within a traversal but traversal order randomized across replicates; replicate count per cell stays `DEFER-HS`); #6 primary contrast at the envelope level (one contrast: runtime signal vs. strongest non-integrated baseline on each contested envelope dimension; not multiplied into per-dimension contrasts).
- **New Evidence retrievals entry D-COMMIT5** — cross-aim interface log entry copying Commitment #5's session-level-independent-unit Aim 1 → Aim 2 inheritance per §D3 same-Stage-2-onward platform, for Step 9 to record alongside the existing latency-envelope / cyclic-handling / signal-continuity / re-confirmation / platform inheritances.
- **Operationalization fidelity check updated** to register #5 and #6 and the four new `DEFER-HS` markers (specific n per endpoint; replicate count per cell; specific CI estimator; S1 sampling design).
- **Sub-block 3 audit table** carries a new row capturing the mini-pass with a dated addendum.

Sub-agent's marker recommendation `DEFER-CB` was corrected to `DEFER-HS` because these are heavy-step methods-depth deferrals, not `claim_bank.md` operationalization items. "Pre-registered" was softened to "pre-specified" throughout (qualifier-stage scope; no OSF-registry commitment).

**Step 5 updates landed in this pass (2026-05-24):**

- Rg-topic + Rg1 load-bearing sentence #14 rewritten to 95 words covering the new structural commitments (statistics + independent-unit + primary-contrast + CI posture).
- Word budget reallocated: Rigor 50 → 95; D&M 400 → 365; PP&A 230 → 220; other rows unchanged; total still 1000.
- Discipline check #16 ("Step 4 depth held") extended with four new `DEFER-HS` markers and the "pre-specified" (not "pre-registered") language note.
- Verification check #3 (Word-budget sum) updated to the new allocation.
- This Loopback flag section flipped to RESOLVED status with the audit-trail content above.

**Step 9 carry-forward (Step 4 D-COMMIT5).** A new Aim 1 → Aim 2 cross-aim interface entry — *session-level independent-unit definition for sensor-to-formed-signal latency, consumed unchanged by Aim 2's latency-leg extension per `standing_docs/testing_workstream_design.md` §D3 same-Stage-2-onward platform* — must be recorded in Step 9's cross-aim interface spec alongside the existing latency-envelope, cyclic-handling, signal-continuity-through-line, per-stage re-confirmation, and same-Stage-2-onward-platform inheritances. Logged here so it does not get lost between Step 5 and Step 9.

---

## Standard discipline checks (non-optional)

1. **Verbatim anchor reproduction from `step_2_anchor_lock.md` line 9.** Anchor block reproduces character-for-character; no paraphrase. ✓
2. **Substitution test (Test 2).** Each of the five topic sentences names at least one Tier-2 project specific such that stripping the specifics produces a sentence nonsensical under any other closed-loop BME proposal. ✓
3. **Word-budget sum.** Orientation paragraph 80 (preamble outside the five-move architecture per tactic a) + five moves 920 (Rationale 90 + D&M 365 + EO 150 + PP&A 220 + Rigor 95) = 1000 (Step 1 target). Allocation reflects the 2026-05-24 Step 4 rigor mini-pass that expanded Rigor from 50 → 95 words; the 45-word increase was funded by trimming D&M (400 → 365) and PP&A (230 → 220), leaving both inside their §3 length bands. Done Criterion is read as orientation + 5 moves summing to 1000, with the orientation paragraph held separately because its skim-orientation role is structurally distinct from the five Move-1-to-Move-5 functions; see Per-move architecture bookkeeping prose for the alternative strict-literal reading. ✓
4. **Figure decision committed and locked.** No figure inside Aim 1; control-loop / system-concept figure locked to shared setup directly above Aim 1 with §14.G cite; Aim 2 placement explicitly disallowed. ✓
5. **Load-bearing sentence count.** 10 ≤ 15 ≤ 15; 3 anchor sentences appear verbatim among them (sentences 8, 9, 15). ✓
6. **Density-reduction tactics (a)–(g) all present** as named Step 5 commitments with drafting hooks Step 6 must honor. ✓
7. **Step 6 reserve insertion recorded with exact wording** ("envelope-as-curve concept does not land in prose alone after density tactics (a)–(g) are applied") as a Step 6 decision point, not pre-emptive. ✓
8. **Comparator-handle role-tagging as primary / cross-ref.** Step 3 / Step 4 evidence-handle tagging discipline preserved: `[M51]` is primary on PP1 (Category 1, binary contact gate, `claim_bank.md` §9H Evidence); `[M54]` is primary on PP2 (Category 2, image-entropy scalar, `claim_bank.md` §9H Evidence); `[M99]` is primary on PP3 (κ/ICC SECONDARY-endpoint fallback, `standing_docs/testing_workstream_design.md` §B Aim 1 SECONDARY row per Step 4 Note 4); `[M97]` is primary on D1 (`claim_bank.md` §9C Evidence); `[M30]` is primary on D2 (`claim_bank.md` §9G Evidence); `[M82]` is primary on D4 (`claim_bank.md` §9F Derivation references); `[M55]` is primary on R1 (`claim_bank.md` §4B Evidence); `[M17]` is primary on R2 (`claim_bank.md` §4C Evidence). Cross-ref handles (e.g., `[M40]`, `[M55]` on §9G stability; `[M100]`, `[M101]` on §9F force; `[M80]` on §B Aim 1 SECONDARY) remain in `claim_bank.md` Evidence rows, not in Aim 1 prose. ✓
9. **Audit-trail addenda to Step 3 and Step 5 as non-optional.** No defect surfaced in Step 3 or Step 4 during Step 5 execution — the three-category comparator presentation is a Step 5 presentation choice over Step 3's two-table layout (3-row comparators + 2-row ablations); the Step 3 underlying anatomy is preserved (Category 3 explicitly labeled NOT-falsifier per Step 3's "Envelope-characterization ablations (not falsifiers)" subsection), so no Step 3 structural defect is implied. Step 5's own design choices (figure lock above Aim 1, three-category grouping, density tactics (a)–(g), Step 6 reserve trigger) are recorded inside this artifact, not in a sidecar (per user-memory guidance that pipeline step cards are mutable mid-flight). ✓
10. **Drift 10 clean.** Attainment-maintenance collapse out of Aim 1's scope; falsifying comparators stay signal-level (binary contact gate, offline classifier, image-entropy scalar); attainment-comparator structure stays Aim 2; no maintenance-or-recovery language in Aim 1 prose. ✓
11. **Cross-aim references at the cascade pointer only, one citation to §D3 (with the two scoped tactic-g exceptions).** No cross-aim handoff content in Rationale / Design & Methods / Expected Outcomes / Potential Problems & Alternatives topic sentences or failure-mode descriptions. The anchor sentence 3 closing cascade pointer (sentence 15) carries the single `§D3` cite; §A.1 content is folded under the `§D3` reference (which contains the re-confirmation gate tied to the §A.1 through-line). Two scoped exceptions are noted in tactic (g): (i) the §A.1 mention in the Rigor topic sentence is the multi-rater rubric source (rubric anchor, not cross-aim through-line); (ii) the PP4 fallback-structure sentence (sentence 13) names "Aims 2/3" once as part of the surviving-argument statement under flavor (1) — Aim 1 reports the narrowed envelope, downstream aims proceed inside the constrained inherited regime — because the surviving argument cannot be stated accurately without naming who proceeds (post-2026-05-24-audit revision). ✓
12. **Scope-guardrail vocabulary (Test 6).** No autonomy, sonographer-replacement, all-views, clinical-outcome, deployment, custom-hardware, or end-to-end clinical-workflow language; "runtime" not "real-time"; "characterized as suitable for control" / "qualifying it as the … control input" not "validated for control"; "sensor-to-formed-signal latency" not "frame rate" (Drift 9 latency-as-throughput). ✓
13. **`[M82]` caveat (user note 1).** Every sentence citing `[M82]` (load-bearing sentence D4 = sentence 6) frames it as `claim_bank.md` §9F conservative force-bound derivation reference with the obstetric-anatomy / anatomy ≠ TTE framing visible: "broader probe-force literature [M82] (obstetric anatomy; retained as a `claim_bank.md` §9F derivation reference for the conservative-bound inheritance only, anatomy ≠ TTE, not a TTE-specific envelope)." ✓
14. **No Aim 1 → Aim 3 force-safety handoff (user note 2).** D4 frames force as an Aim 1 internal validity condition only ("logged throughout Stage 2 as a validity condition on the Aim 1 endpoints … not as a measured Aim 1 endpoint"); phantom-to-volunteer force sequencing is not introduced as an Aim 1 commitment. ✓
15. **Asymmetric citation density by move (user note 3).** Rationale = `[M55]` (R1), `[M17]` (R2) only — 2 unique. Design & Methods = `[M97]` (D1), `[M30]` (D2), `[M82]` (D4) only — 3 unique (D3 graded coupling-loss carries no cite). Potential Problems & Alternatives = `[M51]` (PP1), `[M54]` (PP2), `[M99]` (PP3) only — 3 unique. Expected Outcomes = 0 new `[Mxx]` (EO1 + anchor s1). Rigor = 0 new `[Mxx]` (Rg1 lifts `claim_bank.md` §9G / §9H project-defined statistics + §A.1 rubric anchor). Total = 8 unique. ✓
16. **Step 4 depth held (user note 4; extended 2026-05-24 to cover the Step 4 rigor mini-pass commitments).** No aggregation-window numerical values (Rg1 leaves window-length values unspecified; D2 names the swept axis without committing to values); no phase-gating-vs-decomposition pick (no Aim 1 sentence picks between methods; Step 4 commitment #2's propagation rule + §C latency-accounting rule carry forward); no §9F force-cap value (D4 names the conservative bound without a number); no Spearman / ordinal / mixed-effects-slope estimator pick (Rg1 lists all three under `DEFER-HS`). Additional `DEFER-HS` markers landed by the Step 4 rigor mini-pass and carried into Rg1 without backfill: no specific n per endpoint (Rg1 names the qualifier-grade "dozens per endpoint at the benchtop stage" range; specific n stays `DEFER-HS` until pre-specification); no replicate count per (coupling-degradation level × traversal) cell (Rg1 names the nested-within-session structural rule, not the cell counts); no specific CI / uncertainty-interval estimator (Rg1 names the effect-size + CI reporting posture per §8, leaving the per-statistic estimator to heavy-step methods); no S1 stratified-by-view × substrate sampling design (Step 4 trial-count row points to `standing_docs/testing_workstream_design.md` §A Substrate row, with sampling design left `DEFER-HS`). Primary contrast committed at the envelope level (Rg1 names the single contrast; Step 4 Commitment #6 forbids multiplying into per-dimension primary contrasts). "Pre-specified" used throughout (not "pre-registered"), so the language does not imply formal OSF-style preregistration. ✓

---

## Drift and discipline references

Drift modes policed in this step (`standing_docs/understanding_the_approach_section.md` §10):

- **Drift 5 (endpoint overclaim).** Characterization-only framing held throughout EO1 + topic sentences ("characterizing the runtime adequacy signal as a control input"; "qualifying it as the … control input" matches anchor verbatim).
- **Drift 9 (latency-as-throughput conflation).** "Sensor-to-formed-signal latency" used throughout (D1, EO topic, Rg-topic, Rg1); rate language reserved for the inference-rate / control-rate distinction in D1 + D2.
- **Drift 10 (attainment-maintenance collapse).** No attainment or maintenance language in Aim 1 prose; falsifying comparators stay signal-level (binary contact gate, offline classifier, entropy scalar); attainment-comparator structure stays Aim 2.

Discipline tests this artifact satisfies (`standing_docs/understanding_the_approach_section.md` §11):

- **Test 2 (substitution).** Each topic sentence is Tier-2 specific (named in §Per-move architecture).
- **Test 3 (hypothesis-to-endpoint traceability).** Each Aim-1 primary endpoint traces to the central-hypothesis-adjacent rationale prediction (Specific Aims rationale / enabling prediction per Step 2 Verification): R-topic + R1 + R2 carry the prediction-naming work; D-topic + D1 + D2 + D3 + D4 carry the endpoint-defining work; EO-topic + EO1 + anchor s1 close the trace.
- **Test 4 (comparator-isolation).** PP1 + PP2 explicitly identify the falsifying signal-level comparators (Category 1 + Category 2); Category 3 is labeled NOT a falsifier (envelope-characterization contrast) so the falsifier set is not straw-manned by ablation-only conditions.
- **Test 6 (scope-guardrail vocabulary).** Verified at discipline check 12 above.

---

## Reproduction discipline (downstream)

Steps 6–9 lift this artifact's topic sentences, load-bearing sentences, density-reduction tactics, figure decision, and Step 6 reserve trigger without re-deriving them. If Step 6's draft v0 surfaces a need to re-open the architecture (e.g., the Step 6 reserve trigger fires; a Tier-2 topic sentence cannot be drafted without backfilling a Step 4 `DEFER` marker; the word budget cannot accommodate the 15 load-bearing sentences alongside the orientation paragraph and topic sentences), the failure is surfaced to the user per `aim_1/steps/README.md` Iteration and Loopback — argument-shape failures route back to Step 2 or Step 5; discipline failures route back to Step 3 or Step 4; the structural problem is not patched in place. The canonical anchor block reproduced at the top of this artifact reproduces character-for-character from `outputs/step_2_anchor_lock.md` line 9 and must continue to reproduce identically in Steps 6–9.

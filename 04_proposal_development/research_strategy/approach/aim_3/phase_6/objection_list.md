# Aim 3 — Objection List

Anticipated reviewer objections to Aim 3's argument, each paired with the response the locked near-final draft already supports and the location of that response in the draft. Responses are grounded in the draft; where a likely objection runs ahead of what the draft says, that is flagged explicitly (see the Generalizability section and the accompanying surfaced decision). Source references name the draft section (reviewer-orientation paragraph, Rationale, Design and methods, Expected outcomes, Potential problems and alternatives, Rigor, closing through-line) and quote the anchoring phrase.

---

## Feasibility — can this actually be done?

**1. The disturbance rig is too ambitious to build.**
- **Objection.** Can a single phantom reproduce respiratory motion *plus* rib interference, limited acoustic-window access, and coupling loss? There is little precedent for such an apparatus.
- **Response.** Respiratory motion is the committed anchor disturbance, produced by a precedented programmable rig; the other three are target additions included only if the rig can be built to produce them and reported as not built otherwise, and if they cannot be built the aim narrows to the respiratory anchor with its core maintenance, recovery, force-safety, and degradation claims still holding.
- **Source in the draft.** Design and methods ("included only if the rig can be built to produce them and reported as not built otherwise"); Potential problems and alternatives ("The largest feasibility risk is the disturbance rig... the aim narrows to the respiratory anchor and reports the rest as not built, its core maintenance, recovery, force-safety, and degradation claims still holding").

**2. The Aim 1 signal may not survive the new acoustic environments.**
- **Objection.** The runtime adequacy signal was characterized without rib shadowing or respiratory motion. How do you know it still functions once those appear on the phantom and on real chests?
- **Response.** The loop consumes the Aim 1 signal only within its characterized operating range and re-confirms signal stability at each substrate transition — onto the phantom and again onto volunteers; a signal that fails a per-stage re-confirmation gate is an Aim 1 operating-envelope finding routed to the inherited Aim 1 fallback, not a new Aim 3 failure mode.
- **Source in the draft.** Design and methods ("within its characterized operating range... re-confirming signal stability on the move to the phantom and again to volunteers"); Potential problems and alternatives ("A runtime signal failing a per-stage re-confirmation gate is an Aim 1 operating-envelope finding, routed to the inherited Aim 1 fallback, not a new one here").

**3. There is no validated TTE force envelope, so volunteer safety is unfounded.**
- **Objection.** With no established transthoracic force envelope, how do you set a safe contact-force bound for running an autonomous loop on a volunteer's chest?
- **Response.** The volunteer force-safety envelope is derived from the phantom force data and presented as a study-specific engineering bound rather than borrowed from other anatomies, and every volunteer scan runs under continuous supervision with a matched safety floor, force cap, and abort criteria.
- **Source in the draft.** Design and methods ("The volunteer force-safety envelope is derived from phantom force data, not borrowed from other anatomies: a study-specific engineering bound"; "An identical safety floor, force cap, and abort criteria hold across all arms"); Rigor ("supervises every volunteer scan").

**4. Running an autonomous loop on cardiac volunteers may not be realistic.**
- **Objection.** Autonomous robotic acquisition on human cardiac volunteers is barely demonstrated anywhere. Is the volunteer stage achievable as scoped?
- **Response.** The volunteer stage is scoped as exploratory feasibility under supervision, carrying only the two-arm primary contrast under natural breathing, assessed descriptively and not powered; the small supervised cohort is designed to make an effect plausible and bound its size, not to establish generalizable performance.
- **Source in the draft.** Design and methods ("run under natural breathing as exploratory feasibility"); Expected outcomes ("assessed descriptively, not powered for equivalence"); Rigor ("the small volunteer sample can make an effect plausible and bound its size, not establish generalizable performance").

---

## Fairness — are the comparators strawmen?

**5. Pose-only adjustment is a strawman set up to lose.**
- **Objection.** Is the headline comparator a weak baseline chosen to make the integrated loop look good?
- **Response.** Pose-only adjustment is named the strongest comparator, not a strawman, because the best prior cardiac systems already decouple force from the image signal; the primary contrast is set against this strongest ablation, not against the weaker open-loop arm.
- **Source in the draft.** Design and methods ("The primary contrast sets the integrated closed-loop against pose-only adjustment, the strongest comparator because the best prior cardiac systems already decouple force from the image signal").

**6. Differences between arms could come from safety settings, not the control law.**
- **Objection.** Could a measured advantage reflect different safety configurations or abort behavior across arms rather than the control law itself?
- **Response.** An identical safety floor, force cap, and abort criteria hold across all arms by construction, so differences trace to the control law, not the safety architecture.
- **Source in the draft.** Design and methods ("An identical safety floor, force cap, and abort criteria hold across all arms, so differences trace to the control law, not the safety architecture").

**7. An arm could win by succeeding only on easy trials.**
- **Objection.** Couldn't an arm post strong maintenance or recovery numbers simply by attaining or recovering rarely — i.e., only on the trials it happens to handle?
- **Response.** Each endpoint keeps its precondition in the denominator — maintenance reported against attainment, recovery as a success fraction that retains non-recovered trials — so no arm can win by attaining or recovering rarely.
- **Source in the draft.** Expected outcomes ("Each endpoint keeps its precondition in the denominator: maintenance against attainment, recovery as a success fraction retaining non-recovered trials, so no arm wins by attaining or recovering rarely").

**8. There is no comparison to a human sonographer or standard acquisition.**
- **Objection.** Better than what? Without a human or standard-bedside baseline, "better maintenance" lacks a meaningful reference.
- **Response.** The comparison is internal: the four inherited control arms isolate the runtime-integration effect, and diagnostic quality is judged not by the system but against an external, blinded multi-rater reference anchored to echocardiography-society criteria applied identically across stages; the aim isolates the integration effect and makes no sonographer-replacement or clinical claim.
- **Source in the draft.** Design and methods ("an external, blinded multi-rater view-adequacy reference... anchored to echocardiography-society criteria and applied identically across stages, so the control proxy never grades its own target"); closing through-line ("without claiming clinical validation").

---

## Measurement and methodology — are the endpoints sound?

**9. The design is circular: the system's own signal judges its own success.**
- **Objection.** The image signal drives control, so using image quality to score success looks circular.
- **Response.** The runtime adequacy signal does not score diagnostic quality; an external, blinded multi-rater view-adequacy reference anchored to echocardiography-society criteria does, applied identically across stages, so the control proxy never grades its own target.
- **Source in the draft.** Design and methods ("That signal does not score diagnostic quality; an external, blinded multi-rater view-adequacy reference does... so the control proxy never grades its own target").

**10. The endpoints are invented, with no consensus operationalization.**
- **Objection.** Maintenance duration, recovery time, and the force-safety endpoint have no consensus cardiac definitions — aren't you grading yourself on metrics you made up?
- **Response.** The endpoints are stated transparently as project-introduced, without consensus cardiac operationalization, and are mitigated by resting on the external society-anchored quality reference and on pre-registration.
- **Source in the draft.** Potential problems and alternatives ("The endpoints are project-introduced, without consensus cardiac operationalization, resting on the external society-anchored quality reference and pre-registration").

**11. "Within force-safety bounds" is descriptive hand-waving.**
- **Objection.** Why is force-safety only "descriptive" and "not worse than baselines" rather than a formal non-inferiority test?
- **Response.** Force-safety is posed as a constraint the maintenance and recovery gains must meet, with force characterized descriptively and shown no worse than the less-integrated arms; a formal force non-inferiority margin is deliberately avoided because no validated transthoracic force envelope exists.
- **Source in the draft.** Expected outcomes ("Force-safety bounds... are a constraint the gains must meet, with force no worse than the less-integrated arms, characterized descriptively, not as a non-inferiority test").

**12. The falsifier hinges on "matches," which is left undefined.**
- **Objection.** The prediction is falsified if pose-only "matches" the integrated loop, but "matches" is defined later. How can a falsifier be pre-specified if its threshold is undefined?
- **Response.** The direction and guards of the falsifier are fixed now even though the numeric definition of "matches" is owed to later phases: a match carries no equivalence or non-inferiority reading and cannot be self-graded by the runtime proxy or won by rare attainment or recovery, so a negative reads as negative on its own terms.
- **Source in the draft.** Potential problems and alternatives ("A match is defined later, with no equivalence or non-inferiority reading, and cannot be self-graded by the runtime proxy or won by rare attainment or recovery, so a negative reads as negative on its own terms").

---

## Generalizability — does this generalize beyond the tested conditions?

**13. A small volunteer cohort cannot establish general performance.**
- **Objection.** A handful of volunteers cannot show this works generally.
- **Response.** The draft makes exactly this limit explicit: the small volunteer sample can make an effect plausible and bound its size, not establish generalizable performance; volunteer endpoints are assessed descriptively, not powered for equivalence, and the primary contrast is reported as effect sizes with confidence intervals.
- **Source in the draft.** Rigor ("the small volunteer sample can make an effect plausible and bound its size, not establish generalizable performance"; "reported as effect sizes with confidence intervals"); Expected outcomes ("assessed descriptively, not powered for equivalence").

**14. Programmed phantom motion is not real physiology.**
- **Objection.** Respiratory motion imposed by a rig is not real breathing on a compliant chest. Does phantom performance transfer?
- **Response.** No single substrate reproduces every acquisition constraint, which is why the prediction is tested in stages: the phantom supplies controlled, repeatable disturbance, and the volunteer stage carries the same core endpoint definitions onto real anatomy and natural disturbance, expected to agree in direction and rough magnitude as a descriptive consistency check.
- **Source in the draft.** Rationale ("No single substrate reproduces every acquisition constraint, so the prediction is tested in stages of increasing realism"); Expected outcomes ("The same definitions carry to volunteers and should agree in direction and rough magnitude").

**15. Cardiac volunteer studies are typically all-male; results may not represent varied body habitus.**
- **Objection.** Prior cardiac volunteer cohorts skew all-male; the results may not represent different body types.
- **Response.** Required sex and body-habitus diversity is a stated protocol commitment for the supervised cohort, declared as a commitment rather than an inherited result.
- **Source in the draft.** Rigor ("its required sex and body-habitus diversity a protocol commitment, not an inherited result").

**16. Healthy volunteers do not represent the diagnostic patient population.**
- **Objection.** Healthy hearts and chests are easier than diseased ones; volunteer results may not carry to patients.
- **Response.** The volunteer stage is explicitly exploratory feasibility with no clinical-validation claim; it tests acquisition-side feasibility on real anatomy in the tested regime, not diagnostic performance in patients.
- **Source in the draft.** Design and methods ("exploratory feasibility"); closing through-line ("evaluated from a programmable motion phantom to exploratory healthy-volunteer feasibility without claiming clinical validation").

**17. Results may not generalize across the target views, which differ in difficulty.**
- **Objection.** The views Aim 3 maintains differ in acquisition difficulty; what if the integrated loop cannot maintain or recover the hardest view, dragging the aim down?
- **Response (draft-grounded portion).** Aim 3's claims are bounded to the tested regime and make no clinical-validation claim, so a view that proves disproportionately hard narrows the demonstrated scope rather than overturning the aim.
- **Source in the draft.** Potential problems and alternatives ("in the tested regime"); closing through-line ("without claiming clinical validation").
- **Note — surfaced to the user.** The locked draft does not name the view subset or state a view-subset narrowing fallback; the stronger response a reviewer may expect (report maintenance and recovery on the views the loop can hold) is an inherited proposal-level commitment, not draft content. See the surfaced decision in the Phase 6 report; per lock-when-done, any fix lands in this Phase 6 framing, not in the locked draft.

---

## Scope — is this the right slice of the problem?

**18. Robustness-to-severity is measured only on the phantom.**
- **Objection.** Degradation-with-severity is phantom-only. Doesn't that weaken the robustness claim?
- **Response.** Degradation with severity is reported as a secondary, phantom-only measure because severity is not controllable in volunteers; reporting it against a swept severity axis on the phantom is presented as more defensible than a binary disturbed-versus-undisturbed contrast, while the volunteer stage carries the core endpoints under natural variation.
- **Source in the draft.** Expected outcomes ("As a secondary, phantom-only measure, the loop should show a shallower decline... as respiratory severity rises"); Potential problems and alternatives ("a degradation slope matching the baselines reduces robustness to a binary disturbed-versus-undisturbed result").

**19. Only two of the four arms run on volunteers.**
- **Objection.** Running just two arms on the only real-anatomy evidence looks like an incomplete experiment.
- **Response.** The two-arm subset (integrated closed-loop and pose-only adjustment) carries the primary contrast onto real anatomy as exploratory feasibility, while open-loop and force-only stay on the phantom where the full four-arm mechanistic isolation lives; the volunteer arms support the descriptive cross-stage consistency check, not a controlled four-arm experiment.
- **Source in the draft.** Design and methods ("the integrated closed-loop and pose-only adjustment run under natural breathing as exploratory feasibility, carrying the primary contrast onto real anatomy while open-loop and force-only stay on the phantom").

**20. Without clinical testing, what has Aim 3 actually proven?**
- **Objection.** No clinical validation means no clinically meaningful result.
- **Response.** Aim 3 establishes bounded, acquisition-side engineering evidence — sustained diagnostic-quality acquisition under realistic disturbance — as the foundation the central hypothesis predicts, explicitly without claiming clinical validation; it is positioned as a foundation for future work, not a clinical result.
- **Source in the draft.** Closing through-line ("delivers the harder capability the central hypothesis predicts, sustained diagnostic-quality acquisition under realistic disturbance, evaluated from a programmable motion phantom to exploratory healthy-volunteer feasibility without claiming clinical validation").

---

## Falsifiability — what would actually invalidate the prediction?

**21. What concrete outcome would invalidate the prediction?**
- **Objection.** What result would actually count as falsifying Aim 3's prediction?
- **Response.** The prediction is falsified if pose-only adjustment — image-driven pose adaptation without force regulation — matches the integrated closed-loop on maintenance duration and recovery time under dynamic disturbance; this falsifying comparator is built into the design at both stages.
- **Source in the draft.** Potential problems and alternatives ("The prediction is falsified if image-driven pose adaptation without force regulation matches the integrated closed-loop on maintenance duration and recovery time under dynamic disturbance").

**22. Every adverse outcome is reframed as a "narrowing," so the aim can never fail.**
- **Objection.** A force-safety breach "narrows," a flat degradation slope "narrows," a signal failure routes to Aim 1 — can the aim actually fail?
- **Response.** There is a single pre-specified primary falsifier — pose-only matching the integrated loop on maintenance and recovery — and the force-safety and degradation outcomes are explicitly secondary narrowing conditions, not the primary test; the primary contrast can genuinely come out negative and is reported as such.
- **Source in the draft.** Potential problems and alternatives ("Two further outcomes narrow rather than overturn it: a force-safety breach narrows the within-bounds clause, and a degradation slope matching the baselines reduces robustness to a binary disturbed-versus-undisturbed result"; "a negative reads as negative on its own terms").

**23. Calling a null result a "bounded negative, not a failed aim" insulates you from any disconfirming outcome.**
- **Objection.** If a null result is still a win, the test isn't real.
- **Response.** The prediction itself can be disconfirmed — pose-only matching the integrated loop falsifies it — and that the resulting negative is still informative (it decides the force-coupling question under disturbance) does not make the prediction unfalsifiable; the negative is reported as a negative, not converted into an Aim 2 win.
- **Source in the draft.** Reviewer-orientation paragraph ("a comparator that keeps pace yields a bounded negative, not a failed aim"); Potential problems and alternatives ("this contrast decides the force-coupling question under disturbance, not Aim 2's attainment... a negative reads as negative on its own terms").

**24. Aim 3 depends on Aim 2 succeeding.**
- **Objection.** If Aim 2 fails to show an integration benefit on attainment, does Aim 3 collapse?
- **Response.** The integrated-versus-pose-only contrast is present at both stages regardless of Aim 2's outcome and decides the force-coupling question under disturbance, not Aim 2's attainment; Aim 3's structure is invariant to Aim 2's result.
- **Source in the draft.** Potential problems and alternatives ("Present at both stages regardless of Aim 2's outcome, this contrast decides the force-coupling question under disturbance, not Aim 2's attainment").

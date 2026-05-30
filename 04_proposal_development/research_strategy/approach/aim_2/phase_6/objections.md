# Aim 2 — Anticipated Reviewer Objections

**File:** `04_proposal_development/research_strategy/approach/aim_2/phase_6/objections.md`

**Role:** Anticipated reviewer objections to Aim 2's argument, each paired with the response the locked Phase 5 near-final draft already supports. Draft locations cited by move and verbatim phrase.

---

## 1. Phantom realism gap

**Objection.** A static chest-and-heart phantom with only partial rib and intercostal constraint cannot reproduce the full TTE acoustic-window stack — rib shadowing, intercostal access geometry, acoustic coupling under chest compliance — at simultaneous high fidelity. Why is attainment on this substrate informative about cardiac acquisition?

**Response.** The Stage-3 simplification is stated transparently as a substrate limitation, with no post-hoc "exploratory regime" carve-out for severely shadowed cases. The static partial-rib phantom is the literature's repeatable trial-based estimation mechanism for attainment work; it is scope-bounded to attainment and feeds dynamic-disturbance and maintenance testing to Aim 3, which Aim 2 does not claim. The phantom-realism gap is a field-wide limitation, not a project deficiency.

**Source in the draft.** Potential Problems and Alternatives: "No phantom reproduces the full TTE acoustic-window stack at high fidelity [M78]; the static partial-rib phantom substrate is stated transparently, with no carve-out for severely shadowed cases." Design and Methods: "Stage-3 substrate of the staged validation chain that feeds dynamic-disturbance testing in Aim 3 [M30]."

---

## 2. Open-loop as strawman comparator

**Objection.** The four-condition scaffold includes "open-loop scripted scanning" as a comparator, which is trivially easy to beat. Including it inflates the apparent comparator structure without making the integration claim harder to defend.

**Response.** The primary contrast is integrated closed-loop versus pose-only-with-image, not versus open-loop. Open-loop scripted scanning and force-only stabilization are secondary mechanistic ablation comparators reported transparently alongside the primary contrast; they are never elevated post hoc into the basis for the primary attainment claim. The pose-only-with-image comparator is the strongest plausible non-integrated alternative — Echo-Robot's approach pattern — and is the canonical falsifier-comparator.

**Source in the draft.** Reviewer-orientation paragraph: "The primary contrast is integrated closed-loop versus pose-only-with-image; open-loop scripted and force-only conditions complete the four-condition scaffold as secondary mechanistic ablation comparators." Rigor: "Pre-specified primary contrast: integrated closed-loop versus pose-only-with-image on attainment success rate, effect size with 95% confidence intervals against a minimum meaningful difference."

---

## 3. FM-A1 fallback as falsification-evasion

**Objection.** The FM-A1 scope-narrowing fallback — "the aim narrows to image-driven pose adaptation" if pose-only-with-image matches integrated closed-loop — looks like a way to save the aim from being falsified by relabeling a negative result.

**Response.** The narrowing is not a relabeling: the integration claim for phantom-stage attainment is explicitly stated as not demonstrated when FM-A1 fires. The force-coupling question is handed forward conditionally to Aim 3's dynamic-disturbance setting rather than retained, so the narrowing relocates the test rather than absorbing it. The pre-data primary-contrast comparator and decision rule are pre-specified, and post-hoc elevation of supporting contrasts is forbidden under the locked rigor discipline.

**Source in the draft.** Potential Problems and Alternatives: "If the lower confidence bound for the integrated-minus-pose-only difference fails to exceed a pre-specified minimum meaningful difference, the force-coupling contribution to phantom-stage attainment is not demonstrated, and the aim narrows to image-driven pose adaptation as the attainment driver while handing the force-coupling question forward to the dynamic-disturbance setting Aim 3 evaluates." Rigor: "effect size with 95% confidence intervals against a minimum meaningful difference."

---

## 4. Non-inferiority structure on diagnostic quality

**Objection.** Testing diagnostic-quality rate at attainment under a non-inferiority decision rule rather than superiority looks like a way to declare success even when integration degrades quality.

**Response.** The primary prediction is that runtime perception-control coupling drives reliable attainment without trading off diagnostic quality. Non-inferiority is the correct decision-rule structure for that prediction: the lower confidence bound for the integrated-minus-pose-only difference must exceed the negative non-inferiority margin, so efficiency cannot trade against image quality. The non-inferiority margin is pre-specified before data collection, not chosen after the fact.

**Source in the draft.** Expected Outcomes: "Diagnostic-quality rate at attainment ... is tested for non-inferiority against the primary pose-only-with-image comparator: the lower confidence bound for the integrated-minus-pose-only difference must exceed the negative non-inferiority margin, so efficiency cannot trade against image quality [M44], [M45]." Rigor: "diagnostic-quality rate carries a separate non-inferiority margin [M27]."

---

## 5. PSAX-specific control complexity

**Objection.** Mid-papillary PSAX adds within-window rotation and level selection on top of probe positioning; the cardiac robotic literature has no direct PSAX runtime acquisition precedent at the maturity Aim 2 implies.

**Response.** The added PSAX complexity is acknowledged as a bounded failure mode (FM-B3) with a defined in-aim scope-narrowing fallback to PLAX + A4C, conditional on Aim 1's two-view fallback not having already fired. The two-view fallback is defensible because PLAX and A4C carry the strongest robotic acquisition precedent; the fallback does not silently expand Aim 2's claim, and the BSE-anchored per-view criteria treat PLAX, mid-papillary PSAX, and A4C distinctly so PSAX is rated against its own pre-specified landmarks rather than against pooled criteria.

**Source in the draft.** Potential Problems and Alternatives: "Mid-papillary PSAX adds within-window rotation and level selection beyond PLAX and A4C; the fallback narrows to PLAX + A4C if Aim 1's two-view fallback has not fired [M44], [M45]." Design and Methods: "per-view BSE-anchored diagnostic-quality criteria [M44], [M45] are rated by a blinded multi-rater panel against pre-specified landmarks."

---

## 6. Inter-trial variance obscuring the integration effect

**Objection.** Repeated matched trials on a phantom may exhibit variance at or above the scale of the integration effect, washing out the primary contrast and forcing a null-by-noise result.

**Response.** Inter-trial variance is anticipated as a bounded failure mode (FM-B2) with a defined response: under elevated variance, the primary contrast is reported with explicit per-trial heterogeneity modeling rather than collapsed to a single point estimate. The matched start-pose block with within-block repeats nested is the candidate independent unit, with run order randomized within blocks and block sequence counterbalanced across arms to control variance at the comparator-matching level.

**Source in the draft.** Potential Problems and Alternatives: "Under elevated inter-trial variance, the primary contrast is reported with per-trial heterogeneity modeling, not collapsed to a point estimate [M27]." Rigor: "Independent unit: matched start-pose block with within-block repeats nested; run order randomized, block sequence counterbalanced across arms [M30]."

---

## 7. Multi-axis platform feasibility

**Objection.** The four-condition ablation requires a platform whose force and impedance are software-configurable per contact axis. No prior cardiac robotic system in the field expresses this configurability; how is the platform actually buildable on a qualifying-exam timescale?

**Response.** Multi-axis Cartesian impedance and joint-torque-driven impedance control are precedented in adjacent non-cardiac autonomy work — carotid Franka joint-torque Cartesian impedance with safety-bounded stiffness modulation, thyroid PD-plus-impedance comparison across speeds — and supply the configurability the four-condition ablation requires. The multi-axis platform is named once as a research collaborative-arm experimental vehicle, not as a hardware contribution; it is a cross-aim build-time inherited commitment from the project's substrate reference, not an Aim 2 hardware claim.

**Source in the draft.** Design and Methods: "A research collaborative-arm experimental vehicle holds the probe; multi-axis software-configurable force/impedance control implements the four-condition ablation as internal variants of one controller on one platform [M26], [M27]." Potential Problems and Alternatives: "the multi-axis platform requirement remains a build-time cross-aim lock [M30]."

---

## 8. Aim 1 re-confirmation as hidden upstream dependency

**Objection.** Aim 2's perception-driven arms depend on the runtime adequacy signal surviving an Aim 1 → Aim 2 per-stage re-confirmation gate on the phantom substrate. If that gate is a real failure pathway, Aim 1's runtime-control claim is weaker than stated, and Aim 2 is built on conditional ground.

**Response.** The per-stage re-confirmation gate is a project-level cross-aim commitment, not a hidden weakness — it is a feature of staged validation that surfaces signal-stability risk before each substrate transition rather than after. If the gate fails on the static phantom substrate, the perception-driven Aim 2 arms route to the inherited Aim 1 fallback state (narrower-but-usable operating range or no usable operating range); no Aim 2-specific fallback flavor is introduced. The gate's existence is the discipline that prevents silent transfer of a signal characterized on benchtop tissue to a rib-shadowed substrate.

**Source in the draft.** Design and Methods: "Aim 2 consumes the runtime adequacy signal at the selected operating point on Aim 1's latency-stability curve, within Aim 1's characterized operating range. Temporal aggregation and signal-stability handling are matched to Aim 1 and subject to per-stage re-confirmation on the phantom substrate before perception-driven arms run." Potential Problems and Alternatives: "failure of Aim 1 re-confirmation on the phantom substrate routes the perception-driven arms to the inherited Aim 1 fallback state [M55]."

---

## 9. Safety floor uniformity reducing the integration arm's degrees of freedom

**Objection.** If the hardware-bounded safety floor holds an identical force cap and abort criteria across all four arms, the integrated closed-loop arm has no envelope room beyond the lower-integration arms. The matched safety floor may itself prevent integration from showing its benefit.

**Response.** The safety floor is a hardware-bounded envelope inside which active force regulation operates; differences across arms trace to the control law, not the safety architecture. Matching the floor identically across arms is a comparator-fairness commitment so that differences in active force regulation are attributable to the integrated controller rather than to a wider safety envelope. The integrated arm's degrees of freedom for active regulation are not the safety cap.

**Source in the draft.** Design and Methods: "A hardware-bounded safety floor with identical force cap and abort criteria holds across all four arms; active force regulation operates inside that envelope, so differences across arms trace to the control law, not the safety architecture [M80], [M98]."

---

## 10. No force-safety endpoint in Aim 2

**Objection.** Aim 2 names force-coupling as central to its integration claim but does not report a force-safety endpoint — only contact-force variance and peak as formal secondaries with mean and dwell reported descriptively. If force-coupling matters, why is force safety not a primary endpoint?

**Response.** Force-safety as a formal endpoint requires tissue and volunteers; the static phantom does not provide the substrate for that claim, and the project-determined force envelope is the input to volunteer-stage safety derivation, not a transferable safe value. Aim 2's contact-force variance and peak are formal secondaries that characterize closed-loop force-control behavior on the phantom; Aim 3 owns the force-safety endpoint where tissue exists, and the Aim 2 → Aim 3 force-control behavior characterization handoff carries the controller behavior forward under the project's phantom-to-volunteer force sequencing.

**Source in the draft.** Expected Outcomes: "Secondary endpoints are trial-to-trial repeatability [M27], contact-force variance, and contact-force peak [M30], [M97]; contact-force mean and dwell within the safety envelope are reported descriptively, not as endpoints." Closing handoff sentence: "closed-loop force-control behavior characterization ... carry forward to Aim 3 for the maintenance-and-recovery extension."

---

## 11. Generalizability beyond the phantom

**Objection.** Aim 2's claims are bounded to a static phantom. What does the aim contribute to evidence about cardiac acquisition under real anatomy, real chest compliance, and real respiratory and cardiac motion?

**Response.** Aim 2 is stage-bounded by construction: it tests phantom-stage attainment under the static partial-rib substrate as the Stage-3 step in a staged validation chain that feeds Aim 3's motion-phantom and volunteer-stage maintenance and force-safety extensions. Real-anatomy claims are not made within Aim 2 and are not foreshadowed; the contribution Aim 2 makes is the integration-vs-pose-only attainment contrast on a substrate that supports repeatable matched trials, which is the substrate where that contrast is decidable.

**Source in the draft.** Reviewer-orientation paragraph: "Aim 2 tests whether runtime perception-control coupling improves attainment reliability and efficiency on a static TTE-relevant phantom across PLAX, mid-papillary PSAX, and A4C." Design and Methods: "Stage-3 substrate of the staged validation chain that feeds dynamic-disturbance testing in Aim 3 [M30]." Closing handoff sentence: "carry forward to Aim 3 for the maintenance-and-recovery extension."

---

## 12. Pre-specified value placeholders

**Objection.** The primary contrast names a "pre-specified minimum meaningful difference" and the diagnostic-quality test names a "non-inferiority margin," but specific values are not stated in the draft. How is a reviewer to evaluate whether the thresholds are reasonable?

**Response.** The load-bearing rigor commitment is pre-specification before data collection, not the magnitude of the value. The minimum meaningful difference and non-inferiority margin are pre-specified before data collection per the locked rigor discipline; the search-window cap, hold-interval duration, and trial counts are likewise fixed before data collection and applied identically across arms. The structural commitment to pre-data specification is what prevents post-hoc threshold tuning; the magnitudes belong to the methods drafting, not to the Approach-level argument.

**Source in the draft.** Design and Methods: "the search-window cap, hold-interval duration, and trial counts are fixed before data collection and applied identically across arms." Rigor: "Pre-specified primary contrast: integrated closed-loop versus pose-only-with-image on attainment success rate, effect size with 95% confidence intervals against a minimum meaningful difference; diagnostic-quality rate carries a separate non-inferiority margin [M27]."

---

## 13. Zakeri as autonomous-attainment existence proof

**Objection.** Zakeri [M98] is an existence proof that image-feature-driven pose servoing reaches the target cardiac views autonomously, convergence-beating a remote sonographer on a phantom. This raises the stakes of Aim 2's primary falsifying risk — pose-only-with-image matching integrated closed-loop on attainment.

**Response.** Aim 2's claim is not closed-loop attainment per se but (a) isolating, via the four-condition ablation, whether the integration rather than any single component drives attainment, and (b) the diagnostic-quality-at-attainment non-inferiority test against blinded BSE-anchored criteria. Zakeri's success metric is a self-referential feature-convergence endpoint to a sonographer-defined feature target, not an independently rated diagnostic-quality endpoint, and its force is a per-view feature-keyed normal-axis (z) hybrid force/position setpoint, not runtime quality-driven joint force-pose adaptation. Zakeri therefore does not pre-empt Aim 2's contribution; if anything it makes the pose-only-with-image comparator a realistically strong arm, which is exactly why the design tests against it.

**Source in the draft.** Reviewer-orientation paragraph: "The primary contrast is integrated closed-loop versus pose-only-with-image; open-loop scripted and force-only conditions complete the four-condition scaffold as secondary mechanistic ablation comparators." Expected Outcomes: "Diagnostic-quality rate at attainment ... is tested for non-inferiority against the primary pose-only-with-image comparator: the lower confidence bound for the integrated-minus-pose-only difference must exceed the negative non-inferiority margin, so efficiency cannot trade against image quality [M44], [M45]." Design and Methods: "per-view BSE-anchored diagnostic-quality criteria [M44], [M45] are rated by a blinded multi-rater panel against pre-specified landmarks."

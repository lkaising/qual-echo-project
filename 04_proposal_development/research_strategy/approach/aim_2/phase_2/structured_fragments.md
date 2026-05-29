# Aim 2 — Phase 2 Structured Fragments

Locked evidence consolidation for Aim 2. Each fragment carries one load-bearing claim Phase 3 will compose against. Fragments are organized by the five Approach moves.

---

## Move 1 — Rationale

**Move:** Rationale
**Claim:** Aim 2 tests two paired predictions of the central hypothesis on the static TTE phantom: that runtime perception-control coupling yields higher attainment reliability than less-integrated baselines (claim 6B), and that the diagnostic-quality rate at attainment is non-inferior to matched baselines (claim 6A).
**Cite:** [M30]
**Caveat:** Both predictions are project-defined against the central hypothesis; [M30] anchors the field-level baseline (~78% A4Ch external-observer-graded attainment from a 6×6 cm randomized-start zone) against which the integrated-loop attainment claim is positioned.
**Lit anchor:** `04_proposal_development/claim_bank.md` §6A, §6B, §1A; `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot anchor entry.

**Move:** Rationale
**Claim:** The four-condition comparator structure is the design that isolates the integration effect from each component contribution, because closed-loop TTE acquisition is a dual-objective problem (maintain view confidence while regulating contact force in a safe band) and a comparator set that holds either channel fixed exposes which component carries the integration gain.
**Cite:** [M56]
**Lit anchor:** `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md` §3.3 (Han 2026 framing of acquisition control as joint pose-and-force regulation under image feedback); `04_proposal_development/claim_bank.md` §4E (TTE-specific integration gap).

**Move:** Rationale
**Claim:** A static TTE-relevant chest+heart phantom is the right substrate to test attainment of the three named views from randomized starts under repeatable conditions, because cardiac phantoms are the literature's established mechanism for repeatable, trial-based attainment estimation against matched conditions.
**Cite:** [M30]
**Caveat:** Cardiac phantoms support repeatable attainment estimation but cannot reproduce the full TTE constraint stack; the Stage-3 substrate is bounded to attainment work, not maintenance under disturbance.
**Lit anchor:** `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.3 (phantoms as the repeatable trial-based estimation mechanism); `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot HeartWorks precedent.

---

## Move 2 — Design and Methods

**Move:** Design and Methods
**Claim:** The acquisition substrate is a Stage-3 static TTE-relevant chest+heart phantom with at least partial rib/intercostal constraint, matching the cardiac-phantom precedent for repeatable attainment trials in the closest prior cardiac robotic acquisition work.
**Cite:** [M30]
**Caveat:** No single phantom in the field reproduces rib shadowing, intercostal access, and acoustic coupling at high simultaneous fidelity; the Stage-3 simplification is stated transparently as a substrate limitation, not a substrate claim.
**Lit anchor:** `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.3, §3.4; `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot row (HeartWorks cardiac simulator, single average body model).

**Move:** Design and Methods
**Claim:** The three target views — parasternal long-axis (PLAX), mid-papillary parasternal short-axis (PSAX), and apical four-chamber (A4C) — are named adult TTE views drawn from a recognized clinical standard universe, and per-view diagnostic-quality criteria are anchored to British Society of Echocardiography minimum-dataset and practical-guideline standards.
**Cite:** [M44], [M45]
**Caveat:** Phase 1 uses "BSE/ASE-anchored" wording; the ASE 2019 comprehensive-exam guideline cited as `[6]` in the Specific Aims page is not yet resolved to a master-sources `[Mxx]` handle — only the BSE pair is currently citable through master sources. Citation-resolution flag.
**Lit anchor:** `03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md` §3 (standard adult TTE view protocols), §6 (claim guardrail on standard view universe); `04_proposal_development/claim_bank.md` §7A, §9A.

**Move:** Design and Methods
**Claim:** Per-view diagnostic-quality is operationalized through blinded multi-rater consensus with explicit inter-rater agreement reporting, following the established echocardiographic-quality precedent of intraclass correlation and Cohen's-kappa reporting against pre-specified landmarks.
**Cite:** [M55], [M80], [M99]
**Caveat:** `[M55]` anchors continuous quality scoring on real-anatomy TTE (LVEF agreement ICC 0.821), not per-view PLAX/PSAX/A4C maturity; cite for the multi-rater agreement-statistic methodology, not as evidence that per-view diagnostic-quality criteria for PLAX/PSAX/A4C are already validated at runtime maturity.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.1 (expert-reader blinding and agreement), §3.8 (agreement statistics including ICC and Cohen's κ); `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` for instrumentation context.

**Move:** Design and Methods
**Claim:** Attainment is operationalized as the diagnostic-quality threshold crossing sustained over a hold interval, not as a single best frame, using temporal aggregation precedented in the cardiac robotic corpus.
**Cite:** [M30], [M40]
**Caveat:** Echo-Robot averages four frames per waypoint as the position-search reliability mechanism `[M30]`; Shida 2023 requires three mitral-valve detections within a 100-frame window at 50 Hz for step-1 PLAX adequacy `[M40]`; specific hold-interval duration is an Aim-2 engineering choice informed by, not derived from, these precedents.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.1 (temporal aggregation and hold-window operationalizations); `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.7 (acquisition-side endpoint discipline).

**Move:** Design and Methods
**Claim:** The four comparator conditions (open-loop scripted scanning; force-only stabilization without image feedback; pose-only adjustment with image feedback but without force regulation; integrated closed-loop) are internal variants of the same controller on the same multi-axis software-configurable force/impedance platform, with the same hardware safety floor and the same phantom substrate.
**Cite:** [M30], [M51]
**Caveat:** Echo-Robot's UR16e `force_mode` is documented as z-axis-only constant-force compliance decoupled from the image-quality CNN, with the authors proposing admittance control as future work `[M30]`; Akbari 2021's image-quality SVM gating the force-update rule shows image-coupled force adaptation is precedented as a single-axis admittance loop `[M51]`. Neither expresses the four-condition ablation as a single integrated platform; the ablation structure requires a platform whose force/impedance is configurable per contact axis on the same controller.
**Lit anchor:** `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot anchor (z-axis-only decoupled compliance); `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md` §3.3 (hybrid pose-force control as mature substrate); `04_proposal_development/claim_bank.md` §4D, §4E (integration gap framing).
**Cross-aim flag:** The four-condition comparator identities (open-loop scripted; force-only without image feedback; pose-only-with-image without force regulation; integrated closed-loop) carry forward to Aim 3 for the maintenance-and-recovery extension; Aim 3 is not required to run every condition unchanged in every volunteer-stage condition.

**Move:** Design and Methods
**Claim:** The Aim-2 platform requirement — a multi-axis software-configurable force/impedance collaborative arm — is inherited from the cross-aim substrate reference Fork B; multi-axis Cartesian impedance and joint-torque-driven impedance control are precedented in adjacent non-cardiac autonomy work and provide the configurability the four-condition ablation requires.
**Cite:** [M26], [M27]
**Caveat:** Multi-axis impedance precedent is non-cardiac (carotid `[M26]` Franka joint-torque Cartesian impedance with safety-bounded stiffness modulation; thyroid-phantom and thyroid-volunteer `[M27]` PD plus impedance comparison across speeds); the project's multi-axis requirement is anatomy-translated, not directly demonstrated for TTE.
**Lit anchor:** `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` §3.3 (force/torque sensing and contact-safety hardware, including Franka joint-torque + Cartesian impedance + safety-bounded stiffness modulation), §3.7 (two-rate hierarchy); `04_proposal_development/claim_bank.md` §10A, §10B.

**Move:** Design and Methods
**Claim:** Aim 2 measures the actuator/control-execution leg of pipeline latency — from the formed Aim-1 runtime signal to commanded actuation — on the same Stage-2-onward multi-axis platform with the multi-axis controller engaged, extending Aim 1's sensor-to-formed-signal envelope.
**Cite:** [M97]
**Caveat:** No prior cardiac robotic system reports a composite sensor-to-actuator latency measurement or an inter-process clock synchronization scheme; `[M97]` establishes the dual-host perception/control split pattern but characterizes the prediction-side latency only (100 Hz Bi-LSTM C++ implementation interpolated to a 1 kHz robot control loop), not the formed-signal-to-actuator leg as a measured envelope.
**Lit anchor:** `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` §3.4 (no PTP/NTP synchronization reported in the corpus), §3.6 (compute and inference architecture, including dual-host pattern); `03_literature/07_methods_extraction/methods_corpus.md` §3.2 (latency and inference-rate reporting across the corpus); `04_proposal_development/claim_bank.md` §9C.
**Cross-aim flag:** Aim 3 inherits the actuator/control-execution latency characterization on the same Stage-2-onward platform, subject to per-stage re-confirmation under the motion-phantom and volunteer substrates.

**Move:** Design and Methods
**Claim:** Aim 2 consumes the Aim-1 runtime view-adequacy signal at an operating point Aim 2 selects on Aim 1's locked latency-stability curve, subject to per-stage re-confirmation under the static TTE phantom substrate before the perception-driven arms are run.
**Cite:** [M55]
**Caveat:** `[M55]` (Li 2025) anchors the continuous deep-learning view-adequacy signal class on real-anatomy TTE; the operating-point-on-a-locked-curve and per-stage re-confirmation gate are Aim 1 → Aim 2 interface commitments (locked in the Aim 1 interface spec entries 5, 10, 11), not literature commitments. The gate fires positively or activates the inherited Aim 1 fallback states.
**Lit anchor:** `04_proposal_development/research_strategy/approach/aim_1/phase_6/interface_spec.md` entries 1, 3, 5, 10, 11; `04_proposal_development/claim_bank.md` §9B.

**Move:** Design and Methods
**Claim:** A hardware-bounded safety floor with identical force cap and identical abort criteria is held across all four comparator arms; controller force regulation operates within that envelope, not at it, so differences in active force regulation are attributable to the control law and not to the safety architecture.
**Cite:** [M80], [M98]
**Caveat:** Dual emergency stops, continuous force monitoring, and bounded force caps are standard safety infrastructure in human-subject robotic ultrasound `[M80]` `[M98]`; matching the safety floor identically across comparator arms is a comparator-fairness design choice the proposal makes, not a separately precedented protocol. The Aim-2 force cap is project-determined on the project's platform (no TTE force envelope exists in the corpus).
**Lit anchor:** `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` §3.3 (force/torque sensing and contact-safety hardware, including the [M80] dual E-stop and [M98] dual E-stop with held activation button); `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.7 (force-safety reporting discipline); `04_proposal_development/claim_bank.md` §9F, §10B.

---

## Move 3 — Expected Outcomes

**Move:** Expected Outcomes
**Claim:** Attainment success rate — the fraction of trials reaching the per-view diagnostic-quality threshold within an allowed search window — is the primary endpoint and carries the primary superiority contrast; the Echo-Robot ~78% A4Ch external-observer-graded rate from a 6×6 cm randomized-start zone on a HeartWorks cardiac simulator anchors the field-level baseline against which the integrated-loop comparison is positioned.
**Cite:** [M30]
**Caveat:** The ~78% Echo-Robot figure is reported in F6 and the claim bank canonically; `[M30]` is the single most likely committee-anchor comparator and is cited as such on the attainment endpoint. The proposal's attainment claim is not against Echo-Robot externally — it is the within-platform integrated-vs-pose-only-with-image contrast — but Echo-Robot's number anchors what counts as a meaningful difference.
**Lit anchor:** `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot row (~78% A4Ch in 6×6 cm zone, ~56% in 10×10 cm zone, 32 + 24 randomized samples); `03_literature/07_methods_extraction/methods_corpus.md` §3.3 (attainment definitions and field-anchor success rates).

**Move:** Expected Outcomes
**Claim:** Time-to-view — elapsed time from trial start to sustained attainment — is reported as a supporting efficiency contrast, with precedent for time-to-view as a standard reported endpoint in the cardiac robotic corpus.
**Cite:** [M30], [M84]
**Caveat:** Time-to-view precedents are absolute, not pre-registered against comparator baselines (`[M30]` ~25 search steps and 1.5–2.5 min/scan on the HeartWorks simulator; `[M84]` average 48.6 s inspection time, 56.6% of the conventional five-way scan baseline of 85.9 s); the Aim-2 time-to-view contrast is integrated-vs-pose-only-with-image on the same controller, not against an external system.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.3 (time-to-view and search-path metrics); `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.7 (time-to-acquisition as a standard endpoint).

**Move:** Expected Outcomes
**Claim:** Diagnostic-quality rate at attainment is reported as a primary endpoint under a non-inferiority decision-rule structure: the lower confidence bound for the integrated-minus-comparator diagnostic-quality rate must remain above the negative non-inferiority margin, ensuring efficiency cannot trade against image quality.
**Cite:** [M44], [M45]
**Caveat:** The non-inferiority decision-rule structure is project-introduced — no cardiac robotic system in the corpus reports a non-inferiority test with a pre-specified margin against matched baselines. The structure is anchored to the equivalence-rather-than-superiority framing in claim 6A (`primary prediction is equivalence in acquisition quality, not superiority`); the BSE references anchor the quality criteria the rate is measured against, not the decision-rule structure itself. The non-inferiority margin value is set at Phase 2 of Aim 2's methods drafting (currently Phase 3).
**Lit anchor:** `04_proposal_development/claim_bank.md` §6A, §6B (equivalence framing); `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.7 (acquisition-side endpoints, view-specific adequacy operationalization).

**Move:** Expected Outcomes
**Claim:** Trial-to-trial repeatability across repeated matched trials is a formal secondary endpoint, reported using a coefficient-of-variation or intraclass-correlation template precedented for autonomous robotic ultrasound reproducibility.
**Cite:** [M27]
**Caveat:** Lin 2025 `[M27]` defines reproducibility via coefficient of variation across 10 repeated scans per condition, classified as good (≤10%), moderate (10–20%), or poor (>20%), on tumor and thyroid phantoms against expert and non-expert physician operators; the methodology transfers to the TTE phantom but the magnitudes are anatomy-specific and not directly comparable to Aim-2 attainment-rate repeatability.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.6 (Lin 2025 reproducibility methodology, COV thresholds); `04_proposal_development/claim_bank.md` §9 preamble (repeatability and reproducibility methods).

**Move:** Expected Outcomes
**Claim:** Contact-force variance and contact-force peak are formal secondary endpoints under closed-loop adaptation, with accompanying force-profile reporting discipline (contact-force mean; dwell or time-in-or-outside-envelope) but without elevating those reporting items to additional formal endpoints.
**Cite:** [M97], [M30]
**Caveat:** Cardiac robotic precedent reports force RMSE 0.332 N at a 5 N target under respiratory motion (`[M97]` An 2026) and z-axis constant-force compliance only (`[M30]` Echo-Robot, decoupled from the image-quality CNN); neither is a complete force-profile report under closed-loop image-driven force-pose adaptation, which Aim 2 introduces. Aim 2 reports force-control behavior on the phantom; Aim 3 owns the fuller force-safety endpoint where tissue and volunteers exist.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.5 (force methods cluster, peak/mean/variance reporting); `03_literature/08_hardware_and_system_architecture/architecture_corpus.md` §3.3, §3.7; `04_proposal_development/claim_bank.md` §9F.
**Cross-aim flag:** Aim 3 inherits the force-control behavior characterization from Aim 2 and extends to the force-safety endpoint where tissue exists; the Aim-2 → Aim-3 handoff carries the controller force behavior forward, with the volunteer-stage force envelope derived from the phantom force data per the project's phantom-to-volunteer force sequencing commitment.

---

## Move 4 — Potential Problems and Alternatives

**Move:** Potential Problems and Alternatives
**Claim:** **FM-B1: phantom realism gap.** No phantom in the field reproduces all three TTE windows + rib shadowing + intercostal access + acoustic coupling at simultaneous high fidelity; the Stage-3 simplification is stated transparently as a substrate limitation, and no post-hoc "exploratory regime" carve-out is taken for severely shadowed cases.
**Cite:** [M78]
**Caveat:** The phantom-realism gap is a field-wide limitation, not a project deficiency; cite `[M78]` (Bolwin 2018 anthropomorphic thorax phantom with cardio-respiratory motion) as the closest available structured thorax phantom that begins to reproduce ribcage + heart geometry, with the explicit acknowledgment that no broadly adopted phantom yet captures the full TTE constraint stack.
**Lit anchor:** `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.4 (anthropomorphic thorax and TTE phantoms remain simplified), §4.1 (no single model captures all relevant TTE constraints simultaneously); `04_proposal_development/claim_bank.md` §8B.

**Move:** Potential Problems and Alternatives
**Claim:** **FM-B2: inter-trial repeatability variance.** Repeated matched trials may exhibit variance at the integration-effect scale that obscures the primary contrast; under elevated variance, the primary contrast is reported with explicit per-trial heterogeneity modeling rather than collapsed to a single point estimate.
**Cite:** [M27]
**Caveat:** Lin 2025's COV banding (good ≤10%, moderate 10–20%, poor >20%) is the closest field-side anchor for variance interpretation; the moderate-to-poor band is the regime where heterogeneity modeling becomes necessary, and the Aim-2 variance reporting commitment is to surface that band openly rather than discard high-variance trials.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.6 (Lin 2025 reproducibility methodology and COV thresholds); `04_proposal_development/claim_bank.md` §9 preamble.

**Move:** Potential Problems and Alternatives
**Claim:** **FM-B3: PSAX-specific control complexity.** Mid-papillary PSAX adds a within-window rotation around the long axis combined with level selection along the chamber, a control problem absent from PLAX and A4C alone; the in-aim scope-narrowing fallback is the PLAX + A4C two-view subset, conditional on the Aim 1 two-view fallback not already firing.
**Cite:** [M44], [M45]
**Caveat:** The within-window rotation + level-selection complexity is stated as a project analysis grounded in BSE standard-view criteria for PSAX adequacy; the cardiac robotic literature is markedly stronger on PLAX (`[M40]` Shida 2023) and A4C (`[M30]` Echo-Robot) than on PSAX, which has no direct mid-papillary level-selection precedent at runtime maturity in the corpus. The two-view fallback is defensible because PLAX and A4C carry the strongest robotic acquisition precedent.
**Lit anchor:** `03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md` §3, §4.3 (view-pair coverage gap and PSAX rotation/level problem); `04_proposal_development/claim_bank.md` §7A, §7B, §7C.

**Move:** Potential Problems and Alternatives
**Claim:** **FM-A1: pose-only-with-image matches integrated closed-loop on attainment success rate.** This is the aim-invalidating failure mode the primary contrast is designed to expose; Echo-Robot demonstrates ~78% A4Ch attainment in a 6×6 cm randomized-start zone with image-driven pose adaptation and z-axis-only passive force compliance, so the risk that image-driven pose alone carries the phantom-stage attainment benefit is empirically real. Fallback flavor: scope narrowing — Aim 2 narrows to image-driven pose adaptation as the phantom-stage attainment driver, and the force-coupling open question is handed forward conditionally to the dynamic-disturbance setting Aim 3 already evaluates.
**Cite:** [M30]
**Caveat:** Echo-Robot's z-axis-only force compliance is decoupled from the image-quality CNN; if its level of integration is sufficient on the phantom under static conditions, the proposal's added force-coupling claim collapses for phantom-stage attainment without collapsing the maintenance-under-disturbance claim Aim 3 tests separately. The fallback preserves the project's overall argument by relocating, not dropping, the force-coupling test.
**Lit anchor:** `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot anchor (z-axis-only `force_mode`, decoupled from CNN, ~78% A4Ch attainment); `04_proposal_development/claim_bank.md` §4D, §5B, §6B.
**Cross-aim flag:** The Aim 2 → Aim 3 handoff carries the force-coupling open question forward conditionally; if FM-A1 fires, Aim 3's Phase 1 absorbs the force-coupling test into its dynamic-disturbance comparator set.

**Move:** Potential Problems and Alternatives
**Claim:** **IC-1: multi-axis platform configurability.** Inherited build-time contingency from the Fork B platform requirement in the cross-aim experimental substrate reference; the Aim-2 comparator ablations are only separable on a platform whose force/impedance is configurable per contact axis. Not a live Aim-2 failure mode — referenced briefly so the comparator structure's platform dependency is visible.
**Cite:** [M30]
**Caveat:** Echo-Robot's UR16e `force_mode` is z-axis-only by published design and cannot express the four-condition ablation; the authors propose admittance control as future work. This is documented as a platform-class constraint at Fork B, not as an active failure risk Aim 2 mitigates within the aim.
**Lit anchor:** `04_proposal_development/research_strategy/approach/standing_docs/testing_workstream_design.md` §C Fork B (multi-axis platform requirement); `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot row.

**Move:** Potential Problems and Alternatives
**Claim:** **IC-2: Aim 1 per-stage signal re-confirmation fails on the static TTE phantom.** Inherited contingency from Aim 1's two-flavor fallback (narrower-but-usable operating range or no usable operating range); if the runtime signal fails the per-stage re-confirmation gate on the Aim-2 substrate, the perception-driven Aim-2 arms (pose-only-with-image and integrated closed-loop) collapse or narrow per the inherited Aim 1 fallback state. No Aim-2-specific fallback flavor is introduced.
**Cite:** [M55]
**Caveat:** `[M55]` anchors the continuous runtime view-adequacy signal class; the per-stage re-confirmation gate is an Aim 1 → Aim 2 interface commitment, not a literature commitment. The two surviving Aim 1 outcomes (narrower-but-usable / no usable range) sit over a single failure family at Aim 1's level; Aim 2 inherits whichever state activates.
**Lit anchor:** `04_proposal_development/research_strategy/approach/aim_1/phase_6/interface_spec.md` entries 10, 11; `04_proposal_development/claim_bank.md` §9B.
**Cross-aim flag:** Aim 3 also inherits the per-stage signal re-confirmation gate (Aim 1 → Aim 3 via Aim 2's substrate re-confirmation outcome).

---

## Move 5 — Rigor

**Move:** Rigor
**Claim:** The primary contrast is pre-specified: integrated closed-loop versus pose-only-with-image on attainment success rate, with the lower confidence bound for the integrated-minus-pose-only difference required to exceed a pre-specified minimum meaningful difference. Effect sizes with 95% confidence intervals are reported, not p-values alone. The minimum-meaningful-difference value and the diagnostic-quality non-inferiority margin are set at the Phase 2 of Aim 2's methods drafting.
**Cite:** [M27]
**Caveat:** Pre-specified primary-contrast discipline and effect-size-with-CI reporting are general qualifier-level rigor norms supported by the staged-validation note's acquisition-side endpoint discipline; `[M27]` Lin 2025 is the closest field-side anchor for matched-condition, pre-specified-contrast discipline (autonomous-vs-expert-vs-non-expert design on the same phantom, same target force, same trial count). The minimum-meaningful-difference and non-inferiority margin values are project-introduced because no cardiac robotic system reports pre-registered margins against matched baselines.
**Lit anchor:** `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md` §3.7 (pre-specification discipline); `03_literature/07_methods_extraction/methods_corpus.md` §3.8 (statistical and evaluation methods, descriptive + hypothesis tests + 95% CI from bootstrap).

**Move:** Rigor
**Claim:** Repeated matched trials are run across views and across comparator arms, with comparator matching explicit (same starts applied to each arm). The candidate independent unit is the matched start-pose block, with within-block repeats nested; the final independent-unit specification is at the Phase 2 of Aim 2's methods drafting.
**Cite:** [M30], [M27]
**Caveat:** Echo-Robot's 32 randomized starts in a 6×6 cm zone and 24 in a 10×10 cm L-shaped zone on the HeartWorks simulator `[M30]` anchor the bounded-randomized-start design at field scale; Lin 2025's 10 repeated scans per condition `[M27]` anchors the within-condition repetition pattern. Neither prior system uses the matched start-pose block as the explicit independent unit, so the unit-structure choice is an Aim-2 design decision informed by, not derived from, these precedents.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.3 (number of trials, participants, phantoms, or models); `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md` Echo-Robot row.

**Move:** Rigor
**Claim:** Run order is randomized within matched start-pose trial blocks, with block sequence counterbalanced across arms; the blinded multi-rater rating protocol applies the same matched rater pool to all arms, with blinding to arm assignment and the same agreement statistic across the comparator set.
**Cite:** [M80], [M99]
**Caveat:** Cohen's-κ multi-rater agreement protocols are established in the cardiac quality-assessment corpus (`[M80]` Solvin 2023 dual blinded sonographers on the 0–3 scale; `[M99]` Alquwaynim 2026 senior sonographer + cardiologist independently rating randomized image pairs blinded to fusion status, with κ across three quality criteria); the matched-pool + blinded-to-arm + counterbalanced-block design is the Aim-2 comparator-fairness application of those protocols, not a separately precedented protocol.
**Lit anchor:** `03_literature/07_methods_extraction/methods_corpus.md` §3.1 (expert-reader blinding and agreement), §3.6 (inter-operator and intra-operator comparisons).

---

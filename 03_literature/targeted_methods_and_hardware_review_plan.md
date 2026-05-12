# Targeted Methods-Extraction and Hardware/Architecture Literature Review Plan

**File name:** `targeted_methods_and_hardware_review_plan.md`

**Suggested location:** `03_literature/00_review_planning/` (sibling to the existing numbered subfolders), or co-located in `04_proposal_development/` if planning artifacts live there in the current project structure.

**Document role:** Planning and scoping note. Diagnoses two distinct methodology-related gaps in the current literature corpus supporting the qualifying exam Specific Aims on closed-loop robotic transthoracic echocardiography (TTE) acquisition, and defines two parallel sibling literature notes (`07_methods_extraction/` and `08_hardware_and_system_architecture/`) to close them. Supplies per-note rubrics, a shared 20-paper Markdown-note corpus, and a sequenced workflow that ends in deliverables the Approach section can cite directly.

**Project anchor:** Supports the central hypothesis that integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard TTE views (PLAX, mid-papillary PSAX, A4C), evaluated through acquisition-side engineering endpoints under staged validation. The seven existing notes already discharge the *positioning* burden of the proposal (Significance, Innovation, niche, scope and non-goals, comparator framing). This plan closes the *measurement* and *implementation* burden, which the Approach section will need to defend on its own evidentiary terms.

**This note is not:** a literature note itself, a substitute for either sibling note, a rewrite of any existing note, a methods architecture commitment, a competitor analysis, or an argument for any specific robotic platform, perception model, ultrasound system, or control middleware. It does not change the central hypothesis, the view subset, the scope-and-non-goals posture, or any Specific Aim.

**This note is:** a project-specific scoping document that (a) diagnoses the current corpus, (b) names two distinct gaps with reasons each matters for the Aims, (c) defines two parallel review passes with rubrics, (d) supplies the priority paper-note corpus used by both, (e) sequences the workflow, and (f) defines deliverables and risks.

---

## 1. Purpose of This Plan

The seven existing notes in `03_literature/` are textbook positioning-and-niche notes (Type A landscape, Type C core-gap, Type E competitor, Type F significance, plus methods-substrate and validation-models notes). They are strong at three things: bounding novelty fairly against prior art, disciplining claims with explicit guardrails, and routing each Specific Aim to a defensible niche. They are deliberately light on two other things, by structural choice rather than by oversight:

1. *How prior work actually measured* the endpoints the Specific Aims promise to report: latency, signal stability, view-adequacy agreement, attainment success, repeatability, maintenance duration, recovery time, force-safety envelopes.
2. *What hardware and system architecture* prior work used to make those measurements possible: robotic platform, force-torque sensing, ultrasound system interface, real-time control stack, inference compute, time synchronization, safety architecture.

These are not minor omissions and they are not the same omission. Without them, the Approach section will either (a) commit to specific endpoint operationalizations and platform choices that are not defended against the prior-art alternatives, or (b) remain abstract in places the committee will reasonably press as concrete. This plan defines two parallel review passes that together fill exactly that substrate without redoing the positioning work that is already in good shape.

## 2. Diagnosis of the Current Literature Corpus

### 2.1 What the existing notes do well

The existing seven notes (`sonographer_workforce_and_echo_access_significance.md`, `robotic_ultrasound_landscape_and_defensible_tte_gap.md`, `closed_loop_tte_core_research_gap.md`, `cardiac_view_selection_for_closed_loop_acquisition.md`, `prior_systems_and_comparator_positioning_for_closed_loop_tte.md`, `staged_validation_models_for_closed_loop_tte_acquisition.md`, `enabling_technologies_for_closed_loop_tte_acquisition.md`) collectively:

- Establish a defensible Significance argument grounded in workforce, access, operator-dependence, and ergonomic-burden evidence, without overreaching into outcome claims.
- Map the robotic ultrasound landscape honestly enough to disarm the "robotic ultrasound already exists" critique, distinguishing teleoperated, semi-autonomous, research-grade autonomous, image-guided, force-guided, and cardiac-adjacent classes.
- Synthesize a narrow integration-gap claim through the cross-system matrix in `closed_loop_tte_core_research_gap.md`, identifying that prior work has individually demonstrated runtime perception-control coupling, force regulation, image-quality scoring, semi-autonomous cardiac acquisition, and strong human-subject autonomy in easier anatomies, but not their joint integration for TTE.
- Justify the bounded three-view subset (PLAX, mid-papillary PSAX, A4C) against standard adult TTE protocol guidance and against the uneven robotic-validation coverage across views.
- Position prior systems represented in the review corpus (Echo-Robot, Shida 2023/2025, Tang 2024, Su 2024 thyroid, Jiang 2025 carotid, Solvin 2023, and related robotic-US papers) as fair direct comparators or adjacent prior art rather than as solved benchmarks or as missing field-level capabilities.
- Justify a staged validation chain (computational and benchtop → TTE-relevant phantom → exploratory healthy-volunteer feasibility) without conflating any stage with clinical validity.
- Survey the technical method space (perception architectures, force-pose control, learned probe guidance, foundation models, VLA controllers, differentiable simulators) without committing the project to any specific stack.

This is genuinely strong scaffolding. The Approach section can inherit niche, scope, comparator class, and view subset from these notes without further work.

### 2.2 The two related but distinct gaps

The gaps are not in *what prior work has shown* but in *how prior work showed it* and *what prior work used to show it*. Both are visible only when the Specific Aims are read against the existing notes line by line.

**Gap 1: methods-extraction.** Prior systems are described at the level of architecture and outcome, not at the level of experimental method. The notes will tell you that Echo-Robot reports approximately 78% A4C diagnostic-quality acquisition from a 6×6 cm starting zone using a 50% image-quality confidence threshold, spiral position search, and 5° orientation refinement on a HeartWorks phantom. They do not tell you what evaluation rubric the external observer used, how many observers, what their agreement statistic was, how starting positions were randomized inside that 6×6 cm zone, how trials were defined as attained or failed, how end-to-end loop timing was measured if at all, or what statistical comparison (if any) was made against an internal baseline. Every primary endpoint in the current Specific Aims (end-to-end latency, signal stability, view-specific attainment, time-to-view, diagnostic-quality rate, maintenance duration, recovery time, force-safety bounds) is a measurement choice that the prior literature would, in principle, help operationalize, but the existing notes do not yet extract that layer.

**Gap 2: hardware and system architecture.** Prior systems are also described at the level of conceptual class ("hybrid pose-force control," "image-quality scoring," "force-regulated scanning") rather than at the level of physical implementation. The existing notes mention Echo-Robot's UR16e collaborative manipulator and its `force_mode` constant-force z-axis compliance because those facts directly bear on a positioning argument, but they do not extract the comparable hardware facts for Shida 2023/2025, Tang 2024, Han 2026, An 2026, Zakeri 2025/2026, Su 2024, Jiang 2025, Solvin 2023, or the other robotic-US papers in the 20-paper corpus. They also do not name the ultrasound systems and image-pipeline architectures (clinical scanner with frame grab vs. research scanner with software access), the force-torque sensing topology (end-effector mounted vs. joint torque), the inference compute and middleware (ROS 2, vendor SDK, EtherCAT), the time-synchronization scheme, or the safety architecture (software force caps, hardware E-stop, watchdog, supervisor takeover). These are exactly the variables that constrain what endpoints can be defended in the Approach.

### 2.3 Why these gaps are distinct and deserve parallel notes

Folding hardware into the methods-extraction pass would conflate two different evidentiary roles. Methods tell the Approach section *how to measure* a primary endpoint: clock placement for latency, agreement statistics for view adequacy, statistical test for comparator contrasts, perturbation injection protocols for recovery time. Hardware and architecture tell the Approach section *what physically constrains the measurement*: control-loop bandwidth, force-sensor resolution, inference latency floor, safety envelope, and the achievable comparator design. Both notes need to cite the same 20-paper corpus but read it through different rubrics. Keeping them parallel preserves the modularity the existing literature folder already enforces and lets each note be cited independently by the Approach section.

## 3. How These Gaps Map to the Specific Aims

The mapping below is the most important part of this plan, because it converts an abstract diagnosis into specific deliverables the new notes must produce.

### 3.1 Aim 1: Control-relevant image-quality feedback signal

Primary endpoints in the current draft are *end-to-end latency*, *signal stability*, and *graded confidence decline during controlled loss of acoustic coupling*; agreement with offline expert-rated adequacy is secondary.

*Methods-extraction questions the new note must answer:* How is end-to-end perception latency measured in prior real-time echocardiography systems: is it inference-only timing, frame-grab to decision, or full sensor-to-actuator path? What clock synchronization is used between US system, host, and controller? What stability metrics did Li et al. 2025 and Sabo et al. 2023 report (frame-to-frame variance, autocorrelation, temporal smoothing parameters)? What temporal aggregation strategies (rolling window, exponential moving average, Kalman filter, hidden-state RNN) did prior systems deploy and at what time constants? How is agreement between an automated quality score and expert adequacy operationalized: Cohen's κ, weighted κ, Spearman correlation, ICC, Bland-Altman, ROC-AUC against a binary adequacy label? How were controlled coupling-loss experiments designed in any prior paper that ran one, and how were the resulting graded-confidence-decline curves quantified (slope, time to threshold, monotonicity)?

*Hardware/architecture questions the parallel note must answer:* What frame-grab interface and frame rate did prior cardiac real-time perception systems use? What inference hardware (workstation GPU vs. edge accelerator) and inference engine (PyTorch eager, TorchScript, TensorRT, ONNX Runtime)? What measured inference latency at what input resolution? Where does the control-relevant signal physically exit the perception process and how does it reach a controller (shared memory, ROS 2 topic, ZeroMQ, UDP, dedicated bus)?

### 3.2 Aim 2: Closed-loop force-pose control for diagnostic-quality view attainment

Primary endpoints are *attainment success rate*, *time-to-view*, and *diagnostic-quality rate at attainment*, against view-specific criteria. Comparators are open-loop scripted scanning, force-only stabilization without image feedback, and pose-only adjustment with image feedback but without force regulation.

*Methods-extraction questions:* How is view-specific adequacy operationalized in any prior cardiac robotic paper: does any of them publish view-specific landmark or geometry criteria you can adopt or adapt for PLAX, mid-pap PSAX, and A4C? How is "attained" defined as a trial outcome (single-frame quality crossing threshold, sustained quality over a minimum hold interval, expert post-hoc rating, combined automated-plus-expert rule)? How were starting positions randomized in Echo-Robot's 6×6 cm and 10×10 cm zones, and what was the trial structure (one trial per starting position? repeated trials per position?)? How is trial-to-trial repeatability measured in robotic ultrasound: between-trial coefficient of variation, ICC across repeated trials at the same start, success-rate confidence intervals across randomized starts? How are comparator contrasts statistically tested: paired across matched starting positions, unpaired across pooled trials, mixed-effects models with starting position and condition as factors, multiple-comparison correction across the four comparators? What concrete hybrid pose-force partitioning schemes did Tang 2024, Akbari 2021, or Han 2026 use at the equation/parameter level (which Cartesian directions are pose-controlled, which are force-controlled, what compliance parameters)?

*Hardware/architecture questions:* What robotic platform, force-torque sensor topology, and force-control mode did each prior cardiac/TTE system use? What force interface bandwidth and resolution? What probe holder and gel-management approach? Crucially, does the prior platform support the comparator design: for example, can the platform run a force-only stabilization variant with image feedback disabled, and a pose-only image-feedback variant with force regulation disabled, in a way that is methodologically clean? Echo-Robot's z-axis-only `force_mode` is not just a hardware fact; it determines what comparator ablations are physically possible.

### 3.3 Aim 3: View maintenance, perturbation recovery, robustness

Primary endpoints are *maintenance duration above a diagnostic-quality threshold*, *perturbation recovery time*, and *force-safety bounds* (peak force, contact-force variance, dwell within safe envelopes). Validation runs through a programmable TTE-relevant motion phantom followed by exploratory healthy-volunteer feasibility.

*Methods-extraction questions:* How does any prior paper inject a controlled respiratory or motion perturbation on a phantom (passive cyclic motion, programmable linear stage, breathing simulator, manual probe perturbation), and at what amplitudes and frequencies? When does the recovery clock start and stop: perturbation onset, quality crossing below threshold, quality re-crossing above threshold, automated controller flag, operator-observed event? How is maintenance duration measured: percent of time above adequacy threshold during a fixed-length hold phase, time-to-first-failure, survival-style analysis with censoring? What force-safety envelopes do the robotic and volunteer-stage papers in the 20-paper corpus report (peak forces, mean forces, force variance, time outside envelope), and which of those envelopes are prospective caps rather than retrospective measurements? What IRB protocol structure, safety-stop criteria, supervision arrangement, and blinding methods did Solvin 2023, Alquwaynim 2026, Su 2024, and Jiang 2025 use for their human-participant or volunteer-stage arms? How is robustness quantified as a function of disturbance severity (degradation curves, dose-response fitting, breakpoint analysis), rather than as an unqualified adjective?

*Hardware/architecture questions:* What programmable motion phantoms exist for cardio-respiratory ultrasound disturbance and what motion ranges and frequencies do they support? What hardware-level safety mechanisms (E-stop, force/torque caps enforced in firmware vs. in software, watchdog timers, workspace limits, supervisor takeover modality) did prior volunteer studies use? What safety class is each cited platform (medical-graded such as KUKA LBR Med 7, industrial cobot such as UR series, research arm) and how does that class bound the defensible volunteer-stage envelope?

## 4. Sibling Note 1: Methods-Extraction Review

### 4.1 Scope

Extract reusable experimental methodology (measurement procedures, instrumentation, statistical analysis, replication structure, safety and supervision protocols) from a defined 20-paper corpus of prior systems and adjacent papers. Output is a corpus note that the Approach section can cite per-endpoint, with explicit "adopt as-is," "adapt," or "deviate (and why)" tags against each extracted method.

### 4.2 Out of scope

- Re-derivation of niche, gap, or comparator positioning (already in `03_literature/03_core_research_gap/` and `06_competitors_and_prior_systems/`).
- Hardware and system architecture (covered by sibling note 2; cross-reference but do not duplicate).
- Method-space architecture survey (already in `04_methods_and_control/`); this note is method *extraction*, not method *space*.
- New claims about the project's central hypothesis or scope; if a tension surfaces, flag it for `01_project_baseline/` rather than resolving it here.

### 4.3 Per-paper extraction rubric

For each priority source, the new note should produce a structured entry with the following fields:

1. **Bibliographic anchor and project relevance line**: one-sentence statement of which Aim(s) the paper supports and why it is in the corpus.
2. **Endpoint inventory**: every quantitative endpoint the paper reports, listed verbatim.
3. **Measurement procedure for each endpoint**: what was actually measured, with what instrument, at what point in the pipeline, with what definition of trial onset and offset.
4. **Timing and instrumentation methodology**: clock placement and synchronization, percentile vs. mean reporting, sampling rate, signal conditioning.
5. **Trial structure and replication**: number of subjects/trials/repetitions, randomization or blocking scheme, blinding, attrition handling.
6. **Statistical analysis plan**: tests used, model structure (fixed/random effects), multiple-comparison handling, confidence-interval method, power analysis if reported.
7. **Safety and supervision protocol**: force caps, stop criteria, supervision modality, IRB framing, adverse-event reporting (for volunteer-stage sources).
8. **Methodological strengths and weaknesses**: explicit, balanced, fair to the paper.
9. **Adopt / adapt / deviate tag against each Specific Aim endpoint**: the column that makes this note useful for the Approach section. "Adopt" requires no further justification; "adapt" specifies the change and reason; "deviate" specifies the alternative and why.

### 4.4 Aim-mapped extraction targets

A condensed view of what each Aim most needs from this pass:

- **Aim 1:** latency measurement procedures; perception stability metrics; temporal aggregation parameters; expert-agreement statistics; coupling-loss experimental designs.
- **Aim 2:** view-specific adequacy operationalizations; trial-attainment definitions; starting-position randomization schemes; repeatability metrics; comparator statistical tests; hybrid pose-force partitioning parameters.
- **Aim 3:** perturbation injection protocols and recovery-clock conventions; maintenance-duration metrics; force-safety envelope values and reporting structure; IRB/safety/supervision protocols from volunteer studies; robustness-vs-severity quantification approaches.

## 5. Sibling Note 2: Hardware and System-Architecture Review

### 5.1 Scope

Extract hardware and system-architecture choices from the same 20-paper corpus (robotic platform, sensing, ultrasound system interface, compute and inference stack, real-time middleware, inter-process communication, time synchronization, and safety architecture) and produce a comparator-class architecture matrix that the Approach section can cite when committing to a platform.

### 5.2 Out of scope

- Method-space survey of perception architectures or control algorithms (covered in `04_methods_and_control/`).
- Experimental measurement methodology (covered by sibling note 1).
- Vendor purchase recommendations or procurement planning. This note documents *what prior systems used and why it mattered for what they could measure*, not what the project should buy.
- Final platform commitment. The note may surface a preferred class but should leave the binding commitment to the Approach section, defended against alternatives.

### 5.3 Per-paper extraction rubric

For each priority source, produce a structured entry with the following fields:

1. **Bibliographic anchor and platform-relevance line**: one-sentence statement of which Aim(s) the hardware decisions in this paper bear on.
2. **Robotic platform**: make and model, DOF, payload, reach, repeatability, force-control mode (joint torque vs. wrist-mounted F/T), advertised safety class.
3. **Force-torque sensing topology**: sensor type, location in the kinematic chain, bandwidth, resolution, calibration approach.
4. **Probe holder, mounting, and coupling**: rigid vs. compliant mount, end-effector tool design, gel-management or coupling-control strategy.
5. **Ultrasound system interface**: clinical scanner vs. research scanner (Verasonics, Cephasonics, ULA-OP, etc.), data access level (RF, raw IQ, beamformed, B-mode video, frame-grab), frame rate, software access.
6. **Compute and inference stack**: host platform, GPU class, inference engine, measured inference latency at deployment input size.
7. **Real-time control middleware**: ROS 1, ROS 2, vendor SDK (UR RTDE, Franka FCI, KUKA Sunrise/iiwa Stack), control-loop rate, jitter or worst-case latency characterization.
8. **Inter-process communication and time synchronization**: how perception output reaches the controller, clock-sync scheme (PTP, NTP, none), measured end-to-end loop latency if reported.
9. **Safety architecture**: software force/torque caps, hardware E-stop, watchdog, workspace limits, supervisor-takeover mechanism, force-and-power-limiting certification.
10. **What the architecture enabled and what it foreclosed**: explicit, balanced. Echo-Robot's z-axis-only `force_mode` enabled a clean phantom demonstration but foreclosed comparator ablations that require image-coupled force regulation.
11. **Implications for the project's three Aims**: which platform-class commitments the prior system supports or rules out for each Aim's endpoints and comparators.

### 5.4 Architecture dimensions table (target output structure)

The note should produce a cross-system architecture matrix with columns for: paper / system; robotic platform and safety class; F/T sensing topology; probe holder and coupling; ultrasound system and image-pipeline access; compute and inference stack; control middleware and loop rate; IPC and time sync; safety architecture; validation stage reached on this platform (simulation, phantom, volunteer); enabling/foreclosing summary. Rows are the planned Markdown paper notes from Section 6 below. This matrix should be the centerpiece deliverable of sibling note 2 and is parallel in spirit to the cross-system gap matrix that anchors `closed_loop_tte_core_research_gap.md`.

## 6. Shared Markdown Paper Corpus

Both new notes work from the same fixed 20-paper corpus, read through different rubrics. The working source for each paper will be a planned `.md` paper note; those Markdown files do not need to exist before this planning document is finalized. Priority tier reflects how directly each paper bears on the Specific Aims and how high-leverage its methodology or hardware is for the project, not its general quality.

| # | Planned paper note | Source | Methods note priority | Hardware note priority | Primary Aim relevance | Why it is in the corpus |
|---|---|---|---|---|---|---|
| 1 | `akbari2021force.md` | **Akbari et al. 2021** | Tier 2 | Tier 2 | Aim 2 | Real-time image-quality-driven force adjustment. Useful for image-coupled force-control methodology and the simplest force-adjustment comparator class. |
| 2 | `alquwaynim2026echocardiography.md` | **Alquwaynim et al. 2026** | Tier 2 | Tier 2 | Aims 1, 3 | Robotic-arm assisted multi-apical 3-D echocardiography fusion. Useful for reproducible acquisition, multi-view quality metrics, and volunteer-stage imaging protocol details. |
| 3 | `an2026scanning.md` | **An and Ko 2026** | Tier 1 | Tier 1 | Aims 2, 3 | Automatic robotic echocardiography scanning with posture identification, hybrid force-position control, and respiratory compensation. Directly relevant to force stability and motion-robust acquisition. |
| 4 | `bi2026intercostal.md` | **Bi et al. 2026** | Tier 2 | Tier 2 | Aims 2, 3 | Intercostal RL path planning. Useful for rib-shadowing, limited acoustic-window planning, and obstruction-aware robustness framing. |
| 5 | `christensen2024visionlanguage.md` | **Christensen et al. 2024** | Tier 2 | Tier 3 | Aim 1 | Vision-language echocardiography foundation model. Useful as adjacent evidence for image-understanding representations and model-evaluation choices, not as a robotic hardware source. |
| 6 | `han2026recognition.md` | **Han et al. 2026** | Tier 1 | Tier 1 | Aims 1, 2, 3 | Review of deep learning and robotic control integration in TTE. Highest-level synthesis source for connecting perception, control, and autonomous echocardiography. |
| 7 | `jiang-h2025carotid.md` | **Jiang et al. 2025** | Tier 2 | Tier 1 | Aim 3 | Large-scale autonomous carotid ultrasonography. Non-cardiac anatomy, but high-value for robustness, human-participant validation, and autonomous system architecture. |
| 8 | `laurent2025echorobot.md` | **Laurent et al. 2025 (Echo-Robot)** | Tier 1 | Tier 1 | Aims 2, 3 | Closest named TTE robotic comparator with peer-reviewed architecture and phantom evaluation. Central source for view-attainment trial design and hardware constraints. |
| 9 | `li-x2025quality.md` | **Li et al. 2025** | Tier 1 | Tier 2 | Aim 1 | Automatic real-time echocardiography quality scoring. Critical for control-relevant quality signals, expert agreement, reproducibility, and stability metrics. |
| 10 | `lin2025standardization.md` | **Lin et al. 2025** | Tier 2 | Tier 1 | Aims 2, 3 | Autonomous robotic ultrasound scanning for standardization and reproducibility. Useful for contact-force consistency, observer variability, and repeatability metrics. |
| 11 | `munim2026echojepa.md` | **Munim et al. 2026** | Tier 2 | Tier 3 | Aim 1 | EchoJEPA latent predictive foundation model. Useful for representation-learning context and future-facing perception choices, not primarily for robotic hardware. |
| 12 | `ning2021forcecontrol.md` | **Ning et al. 2021** | Tier 2 | Tier 1 | Aim 2 | Force-guided autonomous robotic ultrasound control in soft uncertain environments. Useful for force-control architecture, uncertainty handling, and controller evaluation. |
| 13 | `sabo2023guidance.md` | **Sabo et al. 2023** | Tier 1 | Tier 2 | Aim 1 | Real-time deep-learning guidance for echocardiographic acquisition standardization. Strong methods source for live feedback evaluation and expert-rating protocols. |
| 14 | `shida2023parasternal.md` | **Shida et al. 2023** | Tier 1 | Tier 1 | Aim 2 | Automated PLAX acquisition with robotic echocardiography. Directly relevant to view-specific attainment methodology and TTE robotic platform design. |
| 15 | `shida2025navigation.md` | **Shida et al. 2025** | Tier 1 | Tier 2 | Aim 2 | DRL-based robotic navigation in TTE. Direct source for learned navigation, search strategy, and heart-component guidance in the target anatomy. |
| 16 | `solvin2023teleoperated.md` | **Solvin et al. 2023** | Tier 1 | Tier 2 | Aim 3 | Teleoperated robotic echocardiography pilot in healthy volunteers. Best cardiac-specific volunteer-stage protocol substrate in the corpus, while remaining a comparator class rather than closed-loop autonomy. |
| 17 | `su2024thyroid.md` | **Su et al. 2024** | Tier 2 | Tier 1 | Aims 2, 3 | Fully autonomous thyroid robotic ultrasound with human-participant validation. Non-cardiac anatomy, but strong transfer value for safety, supervision, force, and reproducibility protocols. |
| 18 | `tang2024posture.md` | **Tang et al. 2024** | Tier 1 | Tier 1 | Aims 1, 2 | Cardiac robotic scanning system combining posture recognition, path planning, admittance compensation, and image-servo orientation correction. Important for integrated pose-force-image control. |
| 19 | `yue2025echoworld.md` | **Yue et al. 2025** | Tier 1 | Tier 3 | Aim 1 | Motion-aware world model for echocardiography probe guidance. Useful for sequential visual-motion evaluation and control-relevant perception framing. |
| 20 | `zakeri2025reinforcement.md` | **Zakeri et al. 2025/2026** | Tier 1 | Tier 1 | Aims 2, 3 | DRL-based ultrasound visual servoing for autonomous robotic echocardiography. Directly relevant to simulated-to-physical control, visual servoing endpoints, and autonomous TTE hardware integration. |

These 20 planned Markdown paper notes are the complete review corpus for this targeted pass. The value of this pass is its focus: do not add new papers during extraction unless the project owner explicitly revises the corpus.

## 7. Recommended Workflow

Status as of this revision: the 20-paper corpus is locked (Section 6) and the per-paper Markdown notes named in that table exist in `07_methods_extraction/` and `08_hardware_and_system_architecture/`. The corpus notes (`methods_corpus.md` and `architecture_corpus.md`) and the extraction passes against them are pending. The eight-step structure below describes the full sequence; the early steps are now verification gates rather than creation steps.

1. **Confirm corpus alignment.** Briefly re-check whether the current source mix in `02_current_field/`, `03_core_research_gap/`, `04_methods_and_control/`, `05_validation_models/`, and `06_competitors_and_prior_systems/` already contains any unextracted methodological or hardware detail from the 20-paper corpus that can be lifted forward. The seven existing notes have rich bibliographies; some methodological detail may already be present in passing and can be promoted into the new notes without re-reading the full paper. *This is a recovery pass, not a new search.*
2. **Verify the 20 paper notes are in place.** The Markdown source files named in Section 6 should be present in `07_methods_extraction/` and `08_hardware_and_system_architecture/`. Spot-check each file exists and is non-empty before the extraction passes begin. This step is a verification gate, not a creation step, now that the corpus is fixed.
3. **Build the rubric scaffolds.** Create the two empty sibling corpus notes (`07_methods_extraction/methods_corpus.md` and `08_hardware_and_system_architecture/architecture_corpus.md`) using the rubrics in Sections 4.3 and 5.3 above. The structural skeleton is the deliverable; the content fills it.
4. **First extraction pass: methods.** Work through all 20 planned paper notes against the methods rubric. Output is a structured entry per paper plus a per-Aim cross-reference index at the front of the note showing which extracted methods feed which Specific Aim endpoint.
5. **Second extraction pass: hardware.** Same papers, hardware rubric. Output is structured entries plus the architecture matrix described in Section 5.4.
6. **Adopt / adapt / deviate annotation pass.** Across both notes, tag each extracted method and each architecture dimension as adopt / adapt / deviate for the project, with a one-line reason. This is the column that makes the new notes usable by the Approach section.
7. **Cross-link to existing notes.** Add reciprocal links between the two new notes and `04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md`, `05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md`, and `06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md`, so the literature folder remains a coherent graph rather than a set of parallel silos.
8. **Final discipline pass.** Apply the same claim-guardrail discipline used in the existing notes: every load-bearing claim traceable to a source, no overstated transfer from non-cardiac anatomies, conference abstracts flagged for cautious use, preprints labeled, no implicit clinical-validity inference from phantom or volunteer-stage evidence.

A realistic single-person time budget for this work, given the maturity of the existing notes and the discipline already in place, is on the order of two to three focused weeks. The bottleneck is the per-paper extraction time, not the rubric or planning.

## 8. Deliverables and Success Criteria

The pass is complete when the following hold:

- Two new sibling notes exist (`07_methods_extraction/methods_corpus.md` and `08_hardware_and_system_architecture/architecture_corpus.md`), each with the header block, structured per-paper entries against the relevant rubric, a per-Aim cross-reference index, and a synthesis-and-implications section.
- The architecture matrix described in Section 5.4 is populated across all 20 planned Markdown paper notes.
- Each primary endpoint in the current Specific Aims has at least one cited method (with adopt / adapt / deviate annotation) in `07_methods_extraction/`. If any endpoint has no usable prior-art method, that is itself a documented finding and a candidate for explicit defense in the Approach.
- Each Aim has a defensible platform-class bracket in `08_hardware_and_system_architecture/`. If the final platform commitment is deferred to the Approach, the note still names the alternatives and the criteria the commitment will be made against.
- A short cross-reference appendix at the front of each note explicitly lists which Specific Aim primary endpoints and which existing literature notes are affected, so the Approach section can navigate by Aim rather than by paper.
- The seven existing notes are unchanged in content; cross-links may be added but no positioning claims are revised.

## 9. Risks and Cautions

Several risks are worth naming so the targeted pass does not drift.

*Scope drift back into positioning.* The temptation, once a strong methods or hardware detail is found, is to re-narrate the prior system and partly redo the comparator note. Resist. The two new notes inherit positioning from the existing ones and add only the substrate.

*Over-extraction.* Not every method or hardware decision in a prior paper is reusable. Apply the adopt / adapt / deviate filter early; if a method is irrelevant to the current Aims, log it briefly and move on. The new notes are reference material, not exhaustive transcripts.

*Confusing platform commitment with feasibility argument.* The hardware/architecture note is not where the project commits to a platform. It documents what prior platforms enabled and foreclosed. The binding commitment lives in the Approach, defended against alternatives. The note should make that defense easier, not pre-empt it.

*Asymmetric paper depth.* Some priority papers (Han 2026, Echo-Robot, An 2026, Zakeri 2025/2026, Sabo 2023, Tang 2024) will yield long entries; others (Bi 2026 planning-only; foundation-model or representation-learning papers such as Christensen 2024, Munim 2026, and Yue 2025) will yield shorter entries. That asymmetry is fine and should not be smoothed. Honest extraction beats balanced extraction.

*Publication-status weighting.* Several corpus papers are recent 2025/2026 works, and some planned paper notes may correspond to preprints or recently published versions. Verify the version of record before citing as primary evidence. The two new notes inherit the same source-tier discipline used in the existing ones.

*Non-cardiac transfer.* Su 2024 (thyroid), Jiang 2025 (carotid), Lin 2025, Ning 2021, and Akbari 2021 are in the corpus because their *method*, *control*, *architecture*, or *protocol* layers transfer better than their *anatomy* does. Do not let strong methodology from these papers smuggle in clinical-validity claims for TTE.

*Force-envelope hygiene.* Force caps and contact-force ranges from the corpus are not interchangeable. Each is a context-specific operating-bound choice. The new notes should report them as a *set of prior choices and rationales*, not as a *consensus standard*, and the project should set its own envelope as an engineering and comfort bound for the bounded study population, not as a universal TTE standard. This mirrors the discipline already in `05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md`.

## 10. Boundary Conditions on This Plan

- This plan does not modify the central hypothesis, the Specific Aims, the three-view subset, the staged validation logic, or the scope-and-non-goals posture. If conflicts surface during extraction, log them for `01_project_baseline/` review rather than resolving them inside the new notes.
- This plan does not commit the project to any specific robotic platform, perception architecture, ultrasound system, control middleware, simulator, or vendor. It enables the eventual commitment to be made on better evidence.
- This plan applies only to the qualifying exam proposal corpus. Downstream artifacts (Approach implementation chapters, IRB protocols, manuscript methods sections) will inherit from these notes but are out of scope here.

## 11. Single-Sentence Fallback

If the project needs one sentence to justify this pass to a committee or to a future reader: *The existing seven literature notes establish where the project sits in the field and why the gap is defensible; the two new sibling notes establish how prior work actually measured the endpoints the Specific Aims promise to report and what hardware substrate made those measurements possible, so the Approach section can defend its measurement choices and platform commitments on the same evidentiary terms the rest of the proposal already meets.*

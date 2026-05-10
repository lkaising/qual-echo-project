> Need to review.

# Core Research Gap for Closed-Loop Robotic TTE Acquisition: Runtime Integration Under Realistic Cardiac Disturbances

**File name:** `closed_loop_tte_core_research_gap_revised.md`

**Location:** `03_literature/03_core_research_gap/`

**Document role:** Core-gap literature note. Converts adjacent prior art on robotic ultrasound, runtime perception-to-control coupling, cardiac semi-autonomous acquisition, and stronger non-cardiac autonomy into a narrow, defensible statement of the integration gap that closed-loop transthoracic echocardiography (TTE) acquisition still occupies.

**Project anchor:** Supports the central hypothesis that integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard TTE views, evaluated through acquisition-side engineering endpoints under staged validation.

**This note is not:** a survey of robotic ultrasound, a methods architecture document, an argument that robotic ultrasound or cardiac robotic acquisition is absent from the field, or a claim that the project will deliver fully autonomous clinical echocardiography. The broader landscape map lives in the sibling note `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md`, and the technical method space lives in `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md`. This note assumes both and is deliberately narrower.

**This note is:** a project-specific core-gap synthesis that distinguishes established runtime perception-to-control prior art (registration-driven, force-only, RGB-driven, vascular, thyroid, carotid, and cardiac-adjacent) from the unresolved integration problem that closed-loop TTE view attainment and maintenance under realistic cardiac disturbances continues to pose.

---

## 1. Purpose of This Literature Note

This note narrows the literature to a single proposal-facing question: has prior work already solved the runtime integration problem at the center of the project, namely closed-loop robotic attainment and maintenance of a defined subset of diagnostic-quality TTE views using real-time image-quality feedback and contact-aware adaptive force-pose control? Its source cluster spans the closest forms of runtime perception-to-control coupling reported to date, cardiac and TTE-adjacent semi-autonomous acquisition systems, the strongest integrated autonomy demonstrations in non-cardiac anatomies, and echocardiographic perception models that establish image-quality feedback as a credible control input. The note converts that evidence into a precise gap statement aligned with the project's bounded-autonomy scope, acquisition-side endpoint logic, and staged validation plan.

## 2. Project-Relevant Takeaway

The literature already establishes most of the enabling pieces for closed-loop robotic TTE acquisition: robotic probe manipulation, force regulation, image-based guidance, echocardiographic view recognition, real-time quality scoring, semi-autonomous cardiac window search, and strong human-subject autonomy in mechanically and acoustically simpler anatomies such as thyroid and carotid imaging [1-3, 12, 13]. What it does *not* yet establish is robust closed-loop TTE view *attainment and maintenance* under realistic transthoracic disturbances, in which image quality, probe pose, contact force, acoustic coupling, respiratory motion, anatomical variability, and rib interference must be handled together and evaluated against a consistent set of acquisition-side engineering endpoints [8-13, 18, 19]. The defensible proposal claim is therefore an *integration gap* under TTE-specific constraints, not a "first robotic ultrasound" claim and not a "no one has done cardiac acquisition" claim.

## 3. What This Literature Establishes

This section honestly maps what existing systems and signals already provide. The point is to disarm the predictable committee question, "what is new here if X already exists?" by acknowledging adjacent prior art accurately before naming the unresolved residue.

### 3.1 Robotic ultrasound and partial autonomy are an established field

Recent reviews converge on the conclusion that robotic ultrasound is now a mature-enough research area that includes teleoperation, cooperative scanning, force control, preplanned autonomy, learning-based navigation, and image-guided adjustment [1-3]. On a committee-facing reading, this means the project cannot defensibly claim that robotic ultrasound, autonomous ultrasound, or image-guided robotic scanning is absent from the field. The field-level claim available to the proposal is that prior work establishes partial autonomy across multiple anatomies and autonomy classes, and that the project is positioned within this field rather than outside it.

### 3.2 Genuine runtime perception-to-control loops exist, but are heterogeneous

The field already contains genuine examples of runtime perception-to-control coupling, although they vary substantially in the nature of the perception signal, the dimensionality of the control output, and the anatomical target. Hennersperger et al. demonstrated that robotic ultrasound trajectories can be refined online through automatic MRI-to-ultrasound registration during autonomous acquisition, which is a real closed-loop update even though it is registration-driven rather than image-quality-driven and was not designed for cardiac TTE [4]. Akbari et al. used real-time image-quality assessment as an online control signal to modulate probe contact force during robotic scanning, but only along the compression axis and only on tissue phantoms [5]. Ning et al. reported two adjacent lines of work: an earlier reinforcement-learning system for autonomous imaging of a soft moving target driven by RGB sensing rather than ultrasound-image quality [6], and a later vascular system that decoupled image-guided orientation control from force-guided posture control to image arm vessels reproducibly across conditions [7]. These papers matter because they show that online image-informed and contact-aware control is feasible in principle, even though none of them addresses the integrated TTE problem.

### 3.3 Cardiac and TTE-adjacent semi-autonomous acquisition is directly adjacent prior art

Cardiac-specific robotic acquisition is now clearly present in the literature, and these papers represent the closest threat to an overstated novelty claim. Soemantoro et al. proposed an AI-powered framework for autonomous echocardiography acquisition validated in simulation [8]. Tang et al. combined human posture recognition, region-of-interest localization, cardiac-image edge correction, and admittance-based position compensation for cardiac scanning on a human model and a cardiac model [9]. Echo-Robot combined image transfer, image-quality scoring, apical-view classification, spiral search, and stepwise orientation optimization following manual initial probe placement, with semi-autonomous apical four-chamber acquisition in simulator-centered validation [10]. Windram et al. reported a robot-arm-assisted echocardiography proof of concept in 31 volunteers, with low-force acquisition and mostly diagnostic-quality images, but the sonographer continued to remotely manipulate the probe in real time, so this is best read as robot-assisted feasibility rather than closed-loop autonomy [11].

These systems demonstrate that cardiac robotic acquisition is being actively pursued. Their existence sharpens, rather than eliminates, the project niche: the unresolved question is not whether cardiac views can sometimes be acquired in constrained validation settings, but whether the runtime integration problem can be closed under realistic disturbances and consistent acquisition-side endpoints.

### 3.4 Stronger integrated autonomy with human-subject validation exists, but in easier anatomies

Outside TTE, stronger evidence exists for joint image, force, and pose adaptation with human-subject validation. The fully autonomous thyroid system of Su et al. fused force and visual information, dynamically optimized probe orientation, adjusted translation to maintain centering and contact, and incorporated shadow-related correction during scanning on human participants [12]. The carotid system of Jiang et al. dynamically analyzed ultrasound signals, adjusted probe trajectories and poses in real time, used variable impedance control to maintain comfortable contact force, and was validated on dozens of previously unseen volunteers with robustness analyses across age, body mass index, plaque presence, and machine settings [13]. These systems matter not because they solve TTE, but because they show that the integration problem is tractable in anatomies that are mechanically and acoustically easier than transthoracic cardiac imaging. They also raise the bar for what counts as a credible integrated autonomy demonstration: real-time image-derived adaptation, contact regulation, and across-subject robustness analyses on human participants.

### 3.5 Echocardiographic perception is mature enough to serve as a control input

Echocardiography perception has advanced to the point that real-time acquisition feedback is a credible control input rather than a speculative one. Madani et al. demonstrated accurate standard-view classification from echocardiograms using deep learning [14]. Sabo et al. reported real-time deep-learning guidance to standardize echocardiographic acquisitions, including actionable cues delivered to a human operator during scanning [15]. Li et al. reported an automatic real-time echocardiography quality scoring system aligned with manual quality scoring [16]. These studies do not close a robotic loop on their own, but they materially weaken any argument that the missing ingredient is simply "better AI recognition." The missing step is control integration under contact and disturbance, not proof that ultrasound images contain view-relevant or quality-relevant information.

### 3.6 Recent and near-current work attacks subproblems of the TTE gap directly

Recent and near-current papers show that the field is attacking exactly the kinds of hard subproblems that matter for TTE, but still in fragmented ways. Li et al. used deep reinforcement learning to navigate toward standard scan planes in simulation [17]. Cao et al. proposed an anatomical-prior-driven framework for autonomous robotic *cardiac* standard-view acquisition with simulation and phantom validation in a preprint and accepted-record form [18]. Bi et al. addressed intercostal robotic ultrasound path planning using CT-based reinforcement learning, explicitly framed rib shadowing and limited acoustic access as a central problem, and stated that robotic execution and control integration remain future work [19]. This is the strongest evidence that the project's gap is real without being empty: the field is moving toward the problem, but the full runtime TTE integration problem is still decomposed into partial solutions rather than addressed as a single integrated acquisition system.

## 4. What Remains Unresolved for This Project

The gap is not the absence of robotic ultrasound, the absence of image-driven control, or the absence of cardiac-targeted acquisition systems. It is the incomplete integration of the components needed for reliable closed-loop TTE acquisition under realistic disturbances. The six subsections below define that gap narrowly enough to be defensible and broad enough to support a meaningful contribution. Section 4.7 then synthesizes this argument with a system-by-system gap matrix.

### 4.1 Latency-aware perception for control

Prior echocardiography models show that view identity and image quality can be estimated in real time or near real time, and several robotic systems consume image-derived signals online [5, 14-16]. The literature rarely treats perception latency, uncertainty, and update rate as explicit control-design variables for TTE. Most papers prove that a score or class can be produced; far fewer prove that the signal is timely and stable enough to drive safe, contact-aware runtime adaptation in a transthoracic cardiac task, where cardiac and respiratory motion impose tight bandwidth requirements on the feedback loop [1]. Demonstrating strong offline analytic accuracy does not by itself demonstrate a usable control signal during acquisition.

### 4.2 Runtime coupling between image-quality feedback and robotic control in cardiac TTE

Some systems do close a loop at runtime, but few are simultaneously TTE-targeted, image-quality-driven, and contact-aware in the required sense. Hennersperger's loop is registration-driven and intervention-oriented rather than diagnostic TTE [4]. Akbari's loop adjusts compression force but not full probe pose, and is not cardiac [5]. Tang's cardiac system and Echo-Robot are the closest TTE-adjacent examples, but both operate in constrained settings and use cardiac-image feedback primarily for search, alignment, or stepwise optimization rather than for robust continuous attainment and maintenance of a predefined clinical view subset under realistic transthoracic disturbances [9, 10]. The runtime image-quality-to-control coupling for cardiac TTE specifically is therefore visible in the literature only in partial form.

### 4.3 Contact-aware integration of image feedback, pose, and force

A recurring pattern in the literature is decomposition: force is regulated in one subsystem, image-based search in another, and pose optimization in a third. Ning's vascular system explicitly uses a decoupled image-guided-orientation plus force-guided-posture strategy [7]. Akbari changes force while holding lateral position fixed [5]. Soemantoro's simulator framework emphasizes navigation logic more than physical contact realism [8]. Even in the thyroid and carotid systems that fuse vision and force more tightly, the acoustic window is broader and the anatomy is far less obstructed than TTE [12, 13]. What is still not demonstrated with strong evidence is a transthoracic cardiac controller that *jointly* adapts normal force, lateral translation, axial rotation, and angular orientation in response to ongoing image-quality degradation while preserving safe contact and stable acoustic coupling.

### 4.4 View attainment versus view maintenance

Much of the closest literature is organized around finding a target plane, detecting that a good frame has been reached, or optimizing acquisition along a short search path [8-10, 17, 18]. That is not the same as maintaining a clinically acceptable TTE view over time while the chest wall moves, the heart beats, gel coupling drifts, and the acoustic window intermittently degrades. Reported endpoints concentrate on one-shot or short-horizon success rather than sustained quality stability, perturbation recovery, reacquisition latency, or maintenance duration. This is a substantively distinct control problem and is exactly where a qualifying-exam project can define a narrow but meaningful contribution.

### 4.5 Robustness under realistic TTE disturbances

The TTE-specific challenge stack is unusually adversarial: intercostal access, rib shadowing, respiratory motion, cardiac motion, subject-to-subject anatomical variability, soft-tissue compliance, and dynamic acoustic coupling all occur together. Bi et al. show that intercostal path planning under ribs is challenging enough to justify its own paper, and they explicitly leave execution and control integration for future work [19]. The closest cardiac robotic acquisition papers do not jointly evaluate rib interference, respiratory perturbation, coupling drift, and anatomical variability under transthoracic conditions [9, 10]. The strongest robustness evidence in the current literature comes from thyroid and carotid studies with broader windows and less severe acoustic occlusion [12, 13]. The project does not need to close all of these gaps, but it does need to argue that their integrated treatment under transthoracic conditions remains incompletely demonstrated.

### 4.6 Validation logic and endpoint consistency

Existing studies report heterogeneous endpoints: registration accuracy, force tracking, success rate, quality score, image counts per minute, reproducibility, comfort, or lesion visualization [4, 5, 7-13, 18, 19]. These are useful locally, but they do not yet provide a stable acquisition-side benchmark set for closed-loop TTE. The result is that the literature establishes many component capabilities while leaving open what counts, operationally, as success for a bounded-autonomy TTE acquisition system. View-attainment success, time-to-view, maintenance duration, quality stability, perturbation recovery, force safety, repeatability, and cross-subject generalization are rarely measured together across stages, and no consistent benchmark spans the staged validation chain (computational and benchtop, phantom, healthy volunteer feasibility) that the project plans to use.

### 4.7 Cross-system gap synthesis

The table below condenses the systems most relevant to the core gap. The pattern is read across the rows: real-time perception, force-pose control, runtime image-quality feedback, cardiac targeting, and human-subject validation each exist somewhere in the literature, but rarely in the same TTE system, and never in a way that jointly addresses runtime integration, view maintenance under transthoracic disturbances, and consistent acquisition-side endpoints [4-13, 17-19].

| Source / system | Anatomy or view target | Autonomy class | Runtime image-quality feedback? | Force-pose control? | Attainment vs maintenance | Disturbances tested | Validation setting | Limitation relative to this project |
|---|---|---|---|---|---|---|---|---|
| Hennersperger et al. [4] | MRI-guided non-cardiac US trajectory | Autonomous path execution with online refinement | Yes, via MRI/US registration | Pose refinement; not contact-aware TTE force control | Trajectory following or refinement | Registration error, calibration drift | Feasibility study | Not TTE; not image-quality-driven; not view maintenance |
| Akbari et al. [5] | Generic soft tissue contact | Real-time robotic scanning assistant | Yes, quality score drives compression | Mainly z-axis force modulation; lateral position held fixed | Local quality optimization | Contact quality changes | Biological tissue and phantom | Force only, not full pose; not cardiac |
| Ning et al. [6] | Soft moving target | RL-based autonomy | Not ultrasound-quality-driven; RGB-based | Admittance/contact handling present | Target localization | Soft motion and uncertainty | Simulation | Not US-image-driven; not cardiac |
| Ning et al. [7] | Arm vessels | Autonomous vascular imaging | Yes, image-guided orientation | Decoupled image-guided orientation plus force-guided posture | Plane attainment and reproducible imaging | Different vessel conditions and arm scenarios | Human arm imaging | Non-cardiac; decoupled rather than jointly optimized |
| Soemantoro et al. [8] | Echocardiography acquisition in simulation | Autonomous navigation framework | Yes | Limited physical-contact realism | Attainment | Mainly simulated variability | Simulation | No realistic contact, coupling, or rib constraints |
| Tang et al. [9] | Cardiac imaging window | Autonomous scanning after body and ROI localization | Yes, image-servo by cardiac edge correction | Position compensation via admittance | Attainment and quality optimization | Limited model-based perturbations | Human model and cardiac model | Not defined clinical view maintenance; not human-volunteer TTE |
| Echo-Robot [10] | Apical four-chamber | Semi-autonomous after manual initial placement | Yes, quality score plus view classifier | Position and orientation search; manual initialization persists | View attainment | Search-region variation | Cardiac simulator centered | One view; simulator-heavy; no sustained maintenance study |
| Windram et al. [11] | Parasternal and apical 2D and 3D echo | Robot-assisted, human-in-the-loop | Human interprets image online | Force measurement and safety cap | Acquisition feasibility only | Human comfort and safe force | 31 volunteers (conference abstract) | Not autonomous runtime control |
| Su et al. [12] | Thyroid | Fully autonomous | Yes | Visual-force fusion with orientation and translational correction | Sequential scan execution | Shadowing and anatomy during scan | Human participants | Strong integration, but mechanically and acoustically easier non-cardiac anatomy |
| Jiang et al. [13] | Carotid transverse and longitudinal views | Fully autonomous | Yes, real-time ultrasound signal analysis | Real-time pose adjustment plus variable impedance control | Sequential attainment with robustness analyses | BMI, age, plaque presence, machine settings | Tens of unseen volunteers | Strongest human validation, but not TTE or intercostal |
| Li et al. [17] | Standard scan planes | DRL probe navigation | Yes, in simulation loop | Pose actions in simulation | Attainment | Simulated variability | Simulation | Not contact-aware; not cardiac TTE |
| Cao et al. [18] | Cardiac standard views | Autonomous cardiac view acquisition | Yes | Cardiac-view guidance; early-stage record | Attainment | Phantom and simulation perturbations | Simulation and phantom | Preprint or accepted record; no human TTE maintenance |
| Bi et al. [19] | Intercostal under-rib scanning path | Autonomous path planning | No runtime US image loop in execution | Planning only | Neither attainment nor maintenance in hardware | Rib shadowing, limited acoustic access | CT-based simulation | Execution and control integration explicitly left for future work |

The matrix also illustrates an asymmetry in evidentiary strength: the strongest integrated and human-validated demonstrations are non-cardiac [12, 13], while cardiac-targeted systems are concentrated in simulator- or model-centered validation [8-10, 18] or in robot-assisted rather than autonomous regimes [11]. That asymmetry is what the project's gap statement should track.

## 5. Project-Specific Interpretation

The strongest defensible reading of this evidence is that the project's novelty is *not* robotic hardware, *not* echocardiography perception in isolation, and *not* the general idea of semi-autonomous cardiac ultrasound. It is that robust closed-loop TTE acquisition remains an unresolved *integration* problem. Specifically, prior work does not yet show that a bounded-autonomy robot can use real-time image-quality feedback to co-regulate force and pose so that it both reaches and sustains a defined subset of diagnostic-quality transthoracic views under realistic disturbances and consistent acquisition-side endpoints [8-13, 18, 19].

This interpretation is strengthened, not weakened, by the existence of sophisticated non-cardiac autonomy. The thyroid and carotid systems show that real-time image-driven, force-aware robotic scanning can generalize across human subjects while maintaining practical safety and comfort [12, 13]. Those successes do not collapse the TTE gap; they sharpen it by showing where transthoracic cardiac imaging is qualitatively harder. TTE is constrained by narrower acoustic windows, stronger rib occlusion, higher sensitivity to small angular errors, and a moving target inside a moving chest. The proposal therefore does not need to argue that autonomy is impossible in general. It needs to argue only, accurately, that TTE remains the unresolved case where the hard variables have not yet been shown to work together [12, 13, 19].

The cardiac-specific literature also disciplines how narrowly the project should bound itself. A claim about *all* standard TTE views, broad patient populations, or clinically deployed autonomous echocardiography would overreach what existing prior art leaves open and what the project's central hypothesis claims. A claim about a *defined subset* of views, runtime view attainment and maintenance under controlled disturbances, and staged validation against acquisition-side engineering endpoints is well aligned with what the prior art leaves open, with the project's bounded-autonomy scope, and with what a qualifier proposal can credibly defend [8-11, 18, 19].

Finally, the evidence supports treating the project's contribution as an integration claim, not an architecture claim. The proposal can name perception models, force-pose controllers, simulators, and learned guidance approaches as candidate implementation choices, but the central hypothesis should remain algorithm- and platform-agnostic: the contribution is that closing the perception-control loop with real-time image-quality feedback and adaptive force-pose control improves acquisition-side endpoints under realistic TTE constraints, not that any one stack is required.

## 6. Claim Guardrails

### Claims this literature supports

- Robotic ultrasound already provides many enabling components, including robotic probe manipulation, force regulation, image-based guidance, and semi-autonomous cardiac acquisition prototypes [1-3, 8-10].
- Some systems do close a runtime loop between perception and control, and some use image-derived or quality-derived signals online, but these demonstrations are anatomy-specific and uneven in control scope [4-7, 12, 13].
- Echocardiographic perception is mature enough to supply view-relevant and quality-relevant signals as candidate control inputs, though their usability as low-latency, stable feedback under acquisition-time conditions remains to be evaluated [14-16].
- Strong integrated autonomy with human-subject validation has been shown in non-cardiac anatomies; this raises the bar for credible integrated autonomy without resolving the transthoracic case [12, 13].
- The defensible project niche is robust runtime integration of real-time image-quality feedback with contact-aware adaptive force-pose control for TTE view attainment *and* maintenance under realistic transthoracic disturbances [8-13, 18, 19].
- Staged validation against acquisition-side engineering endpoints is the appropriate evaluation strategy because the existing literature is fragmented across simulation, phantom, model, abstract-level human feasibility, and full-volunteer validation regimes with inconsistent metrics [4, 5, 7-13, 18, 19].

### Claims this literature does not support

- Robotic ultrasound, autonomous ultrasound, or cardiac-specific robotic acquisition is absent from the field [1-3, 8-10].
- The project is the first use of image feedback, the first use of force control, or the first semi-autonomous cardiac ultrasound system [4-10, 12, 13].
- Fully autonomous clinical echocardiography, sonographer replacement, all-view coverage, all-patient generalization, patient-outcome improvement, or regulatory readiness follows from the cited evidence; the strongest cardiac-specific autonomy results remain bounded and validation-limited, and the strongest human-subject autonomy results are in non-TTE anatomies [8-13, 18, 19].
- Simulator, phantom, or healthy-volunteer feasibility is equivalent to clinical validation in patient workflow [8-13, 18, 19].
- Teleoperation or remote-ultrasound demonstrations are equivalent to closed-loop acquisition.
- Any single existing system has solved the integration of real-time image-quality feedback with contact-aware force-pose control for robust TTE view attainment and maintenance under realistic in vivo constraints.

A final caution: several of the records closest to the target problem are conference papers, preprints, or accepted-but-not-yet-finalized records [11, 17, 18]. These are useful for orientation and for pre-empting stale novelty claims, but load-bearing proposal language should rest primarily on the peer-reviewed primary literature.

## 7. Implications for the Qualifying Exam Project

This note feeds several proposal-facing artifacts in `01_project_baseline/` and `04_proposal_development/`. The single sentence the proposal should be able to fall back on, anchored in this core-gap synthesis, is: existing robotic ultrasound, runtime perception-to-control coupling, cardiac-adjacent acquisition, and non-cardiac integrated autonomy collectively establish enabling components, but robust closed-loop TTE view attainment and maintenance under realistic transthoracic disturbances remains an unresolved integration problem and is the project's defensible niche.

For the **central hypothesis** in `01_project_baseline/central_hypothesis.md`, this note tightens the hypothesis around runtime integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views under realistic constraints. The hypothesis should remain algorithm- and platform-agnostic, with the contribution measured by acquisition-side endpoints rather than by commitment to any particular controller, perception model, or simulator.

For **scope and non-goals** in `01_project_baseline/scope_and_non_goals.md`, this note reinforces that fully autonomous clinical echocardiography, sonographer replacement, complete echocardiographic workflow automation, all-view and all-patient claims, regulatory readiness, and clinical-outcome endpoints are out of scope. The note also clarifies that "robotic ultrasound" and "cardiac robotic acquisition" are in scope as adjacent prior art and as comparator classes, not as the project's novelty claim.

For **innovation and the committee-facing novelty explanation**, this note supplies the answer to the predictable critique that "robotic ultrasound and cardiac-adjacent acquisition already exist." The project's contribution is not the invention of any single component. It is the bounded acquisition-side integration of real-time image-quality feedback with contact-aware force-pose control under realistic TTE disturbances, evaluated through engineering endpoints under staged validation. Innovation language should be framed around bounded integration plus staged validation, not around being first.

For **specific aims**, this note suggests organizing aims around acquisition-side engineering endpoints rather than around named methods. View attainment, view maintenance under defined disturbances, contact-aware force-pose adaptation, and staged validation across computational and benchtop, phantom, and healthy-volunteer conditions are the natural axes for aim definition. The six unresolved-issue subsections in Section 4 of this note (latency-aware perception, runtime image-control coupling, contact-aware joint adaptation, attainment versus maintenance, robustness, and endpoint consistency) provide candidate organizing axes.

For **validation logic**, this note tightens the staged plan. Simulation and benchtop studies should be used to test controller structure, perception latency sensitivity, ablations, and planned disturbance injection, but not to claim clinical adequacy. Phantom or cardiac-model studies should test view-attainment success, time-to-view, maintenance duration, quality stability, perturbation recovery, and force safety under repeatable respiratory, rib, and coupling surrogates. Healthy-volunteer feasibility should then test across-subject variability, repeatability, comfort, and diagnostic-quality attainment and maintenance for the chosen subset of views. This staged logic fits the baseline documents and is well aligned with where the literature is currently thin.

For **endpoint design**, this note narrows the committee-facing endpoints to acquisition-side engineering metrics rather than downstream diagnostic claims: view-attainment success, time-to-view, maintenance duration above a quality threshold, frame-to-frame quality stability, perturbation recovery time, force-safety and comfort metrics, coupling-loss frequency, repeatability across repeated trials, and generalization across subjects. These endpoints are observable, reportable, and tied to the central hypothesis without requiring clinical-outcome data.

For **baseline and comparator framing**, the most defensible comparators are not imagined fully autonomous clinical echo baselines. They are acquisition-side baselines such as open-loop planned scanning, force-only stabilization without image feedback, image-only pose adjustment without adaptive force regulation, or expert-guided robotic acquisition under matched conditions. Echo-Robot [10] and Tang et al. [9] are the closest direct cardiac-adjacent comparators; comparisons should be made on acquisition-side endpoints under matched conditions, with explicit acknowledgment that both are constrained by their reported validation regimes. The thyroid and carotid systems [12, 13] are not appropriate as TTE comparators because they target different anatomies and easier acoustic conditions, but they are appropriate as evidence that the integration *class* is tractable when transthoracic constraints are absent.

For **follow-on literature organization**, this core-gap note is best used together with the sibling landscape note in `03_literature/02_current_field/` and the methods note in `03_literature/04_methods_and_control/`. The landscape note carries the field map and niche definition; the methods note carries the technical substrate and method-space-versus-project-commitment framing; this note carries the integration-gap argument. Future validation and competitor notes in `03_literature/05_validation_models/` and `03_literature/06_competitors_and_prior_systems/` should inherit this gap framing rather than re-deriving it.

## 8. Source Map

The source map below groups citations by claim cluster, not by section. Every major claim in Sections 2 through 5 should be traceable through this table. Background-only and weaker sources are surfaced explicitly so that they do not quietly carry primary scientific claims.

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| Robotic ultrasound and partial autonomy as an established field | [1] | [2, 3] | — | Use in the introduction and innovation section to block strawman novelty claims. | [1] is the strongest field-level review. [2, 3] are review and survey sources useful for breadth; do not let any one of them carry system-specific novelty claims alone. |
| Runtime perception-to-control loops exist but are heterogeneous | [4, 5, 7] | [6, 12, 13, 17] | — | Use to argue that the unresolved problem is not "whether any loop can be closed" but "which loop is still missing for TTE." | Distinguish registration-driven [4], force-only [5], RGB-driven [6], and quality-driven [7, 12, 13] loops carefully so the gap statement is not blunted by cross-class generalization. |
| Cardiac and TTE-adjacent semi-autonomous acquisition | [10] | [8, 9, 11, 18] | — | Use as the closest adjacent prior art and the closest direct comparator cluster; position the project as bounded integration plus robustness rather than as the first cardiac robotic ultrasound system. | [10] is peer-reviewed but starts from manual probe placement and uses simulator-centered validation. [8, 9] are cardiac-targeted but limited in disturbance realism. [11] is a conference abstract and human-in-the-loop. [18] is a preprint or accepted record. Avoid presenting any of these as solved benchmarks. |
| Strongest integrated autonomy with human-subject validation, in non-cardiac anatomy | [12, 13] | [7] | — | Use to sharpen the "why TTE is still open" argument; cite as evidence the integration *class* is tractable in easier anatomies, not as direct TTE evidence. | Do not imply direct transfer from thyroid [12] or carotid [13] to TTE. The asymmetry between anatomies is the point of the citation, not a claim of generalization. |
| Echocardiographic perception as a credible control input | [14] | [15, 16] | — | Use to support the plausibility of image-quality and view signals as control inputs while making clear that perception alone is not the project's contribution and that acquisition-time latency and stability remain to be evaluated. | [14] is foundational view classification. [15, 16] are real-time guidance and quality scoring; do not equate perception performance with successful robotic control. |
| TTE-specific disturbance stack remains fragmented across subproblems | [19] | [18, 9, 10] | — | Use to justify view-maintenance aims, perturbation testing, and rib-or-intercostal constraints as a defined evaluation axis. | [18] is a preprint or accepted record. [19] is planning-only, not execution; do not present either as a complete cardiac TTE solution. |
| Validation endpoints inconsistent across studies | [11, 12, 13] | [4-10, 18, 19] | [2, 3] | Use to justify acquisition-side endpoint design and staged validation in the research strategy section. | Avoid claiming a field-standard benchmark where none yet exists. [11] is a conference abstract; weight accordingly. |
| Integration gap synthesis (the project's central niche claim) | [8-10, 12, 13] | [4-7, 11, 14-19] | — | Use as the proposal's central claim that closed-loop runtime integration under realistic TTE disturbances is the defensible niche. Anchor the hypothesis statement here. | Avoid all-encompassing gap claims. The gap is specifically runtime integration under realistic TTE constraints with consistent acquisition-side endpoints, not the absence of any single component. |

## 9. References

Reference labels are preserved from the current project source index for this note to avoid renumbering churn while the literature folder is still evolving. The entries below distinguish review and survey sources, primary peer-reviewed system papers, and preprints or accepted records that require cautious use, so that proposal claims are not accidentally supported by weaker or less directly relevant material.

**Review and survey sources**

[1] Jiang, Z., Salcudean, S. E., & Navab, N. (2023). *Robotic ultrasound imaging: State-of-the-art and future perspectives.* Medical Image Analysis, 89, 102878. https://doi.org/10.1016/j.media.2023.102878

[2] Munir, K., Al-Battal, A. F., Alsheghri, A., Becher, H., Noga, M., & Punithakumar, K. (2025). *A Survey of Autonomous Robotic Ultrasound Scanning Systems.* IEEE Access, 13, 103178-103197. https://doi.org/10.1109/ACCESS.2025.3574464

[3] Qin, Y., Dang, L., Ren, F., Li, Z., Duan, L., Wang, H., & Han, J. (2026). *A Review and Perspective of Techniques for Autonomous Robotic Ultrasound Acquisitions.* Sensors, 26(7), 2081. https://doi.org/10.3390/s26072081

**Primary peer-reviewed system and method sources**

[4] Hennersperger, C., Fuerst, B., Virga, S., Zettinig, O., Frisch, B., Neff, T., & Navab, N. (2017). *Towards MRI-Based Autonomous Robotic US Acquisitions: A First Feasibility Study.* IEEE Transactions on Medical Imaging, 36(2), 538-548. https://doi.org/10.1109/TMI.2016.2620723

[5] Akbari, M. A. M., Carriere, J. C., Meyer, T., Sloboda, R., Husain, S., Usmani, N., & Tavakoli, M. (2021). *Robotic Ultrasound Scanning With Real-Time Image-Based Force Adjustment: Quick Response for Enabling Physical Distancing During the COVID-19 Pandemic.* Frontiers in Robotics and AI, 8, 645424. https://doi.org/10.3389/frobt.2021.645424

[6] Ning, G.-Z., Zhang, X., & Liao, H. (2021). *Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning.* IEEE Transactions on Biomedical Engineering, 68(9), 2787-2797. https://doi.org/10.1109/TBME.2021.3054413

[7] Ning, G., Liang, H., Zhang, X., & Liao, H. (2023). *Autonomous Robotic Ultrasound Vascular Imaging System With Decoupled Control Strategy for External-Vision-Free Environments.* IEEE Transactions on Biomedical Engineering, 70(11), 3166-3177. https://doi.org/10.1109/tbme.2023.3279114

[8] Soemantoro, R., Reddy, S., Zolgharni, M., et al. (2023). *An AI-powered navigation framework to achieve autonomous acquisition of echocardiography images.* Scientific Reports, 13, 16857. https://doi.org/10.1038/s41598-023-42263-2

[9] Tang, X., Wang, H., Luo, J., Jiang, J., Nian, F., Qi, L., Sang, L., & Gan, Z. (2024). *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* Frontiers in Robotics and AI, 11, 1383732. https://doi.org/10.3389/frobt.2024.1383732

[10] Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025). *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316. https://doi.org/10.1109/TMRB.2025.3590471

[12] Su, K., Liu, J., Ren, X., & Liu, P. X. (2024). *A fully autonomous robotic ultrasound system for thyroid scanning.* Nature Communications, 15(1), Article 4004. https://doi.org/10.1038/s41467-024-48421-y

[13] Jiang, H., et al. (2025). *Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system.* Nature Communications, 16(1), Article 7893. https://doi.org/10.1038/s41467-025-62865-w

[14] Madani, A., Arnaout, R., Mofrad, M., & Arnaout, R. (2018). *Fast and accurate view classification of echocardiograms using deep learning.* npj Digital Medicine, 1, 6. https://doi.org/10.1038/s41746-017-0013-1

[15] Sabo, S., Pasdeloup, D., Pettersen, H. N., Smistad, E., Østvik, A., Olaisen, S. H., Stølen, S. B., Grenne, B. L., Holte, E., Lovstakken, L., & Dalen, H. (2023). *Real-time guidance by deep learning of experienced operators to improve the standardization of echocardiographic acquisitions.* European Heart Journal - Imaging Methods and Practice, 1(2), qyad040. https://doi.org/10.1093/ehjimp/qyad040

[16] Li, X., Liao, L., Wu, K., et al. (2025). *An automatic and real-time echocardiography quality scoring system based on deep learning to improve reproducible assessment of left ventricular ejection fraction.* Quantitative Imaging in Medicine and Surgery, 15(1), 770-785. https://doi.org/10.21037/qims-24-512

[19] Bi, Y., Qian, C., Zhang, Z., Navab, N., & Jiang, Z. (2026). *Autonomous path planning for intercostal robotic ultrasound imaging using reinforcement learning.* Scientific Reports, 16, 6356. https://doi.org/10.1038/s41598-026-37702-9

**Conference abstracts and proceedings (cautious use)**

[11] Windram, J., Ahmed, A., Becher, H., et al. (2025). *Robotic acquisition of echocardiographic images, a proof of concept and safety study.* European Heart Journal - Cardiovascular Imaging, 26(Suppl 1), i21-i22. Conference abstract. https://doi.org/10.1093/ehjci/jeae333.014

**Preprints and accepted preprint or conference records (cautious use)**

[17] Li, K., Wang, J., Xu, Y., Qin, H., Liu, D., Liu, L., & Meng, M. Q.-H. (2021). *Autonomous Navigation of an Ultrasound Probe Towards Standard Scan Planes with Deep Reinforcement Learning.* arXiv:2103.00718. https://doi.org/10.48550/arXiv.2103.00718

[18] Cao, Z., Wu, Z., Wang, Y., Lin, P.-H., Zhang, L., Xie, Z., Zhao, H., & Ding, H. (2026). *Anatomical Prior-Driven Framework for Autonomous Robotic Cardiac Ultrasound Standard View Acquisition.* arXiv:2603.21134. Accepted for IEEE International Conference on Robotics and Automation (ICRA 2026). https://doi.org/10.48550/arXiv.2603.21134

---

## 10. Development Notes and Revision Audit

> Optional and temporary. Include only during active drafting, early revision passes, or active reorganization of the source cluster. Remove, relocate to `99_archive/`, or clearly mark as removable before this note is treated as a stable proposal-facing reference. See Section 9 of `literature_note_template_and_source_mapping_guide.md` for the full removal and archival policy.

- **What structure worked well in this revision.** Splitting the unresolved-gap argument into six narrow sub-issues (Sections 4.1-4.6) and then resolving them with a system-by-system gap matrix (Section 4.7) gave the integration-gap claim a falsifiable, visual form. The three-way separation between landscape note (field map), methods note (technical substrate), and this core-gap note (integration claim) is now cleaner and avoids overlapping claims.
- **Strong source clusters.** Reviews [1-3]; force/runtime-loop primary sources [4, 5, 7]; non-cardiac integrated autonomy [12, 13]; cardiac-adjacent acquisition [9, 10]; perception-as-feedback [14-16].
- **Source clusters that need follow-up.**
  - [11] is a conference abstract; the proposal should not lean on it as a primary peer-reviewed claim. Confirm whether a journal or full proceedings version is now available before final submission.
  - [17] and [18] are preprint or accepted records. Update bibliographic detail when final versions appear.
  - [12] and [13] bibliographic metadata verified against Crossref (Nature Communications 15(1):4004 and 16(1):7893 respectively). [13] first-author initial corrected from Z to H (Haojun Jiang). The sibling landscape note still carries the prior "Jiang, Z." rendering; that divergence is intentional pending a separate pass on that file.
  - [15] originally cited "Labs, A., Brattain, L., Ouyang, D." in *Intelligent Medicine* with DOI 10.1016/j.imed.2021.12.004; that DOI returns 404 from Crossref and no paper exists with that author combination. Replaced with Sabo et al. (2023), which matches the in-text claim about real-time deep-learning guidance to operators. The same fabricated entry still appears in `04_proposal_development/specific_aims/specific_aims.md` and should be corrected there.
  - [16] DOI and bibliographic metadata should be cross-verified against the original publisher page before this note is treated as committee-facing.
- **Claims that require caution.**
  - Section 4.6 (validation endpoint inconsistency) draws on a heterogeneous evidence base; the claim is the absence of a shared benchmark, not a contested benchmark, so it should be framed as an integration-gap rather than an empirical disagreement.
  - Section 5's "asymmetry" argument (non-cardiac autonomy stronger than cardiac autonomy) depends on [12, 13] versus [8-11, 18]. If a stronger transthoracic peer-reviewed result appears, the asymmetry claim must be revised.
- **What to improve in the next revision.**
  - Verify all DOIs and author orderings against publisher records.
  - If Cao et al. [18] is published in final form, replace the preprint citation.
  - Consider tightening any remaining four-or-more-source citation bundles in Sections 4 and 5 by splitting into more specific sub-claims when the evidence supports it.
  - Once specific aims are drafted, return and ensure that the six-axis gap framing in Section 4 maps cleanly to the aim structure.
- **What should be folded into the project-wide template, if anything.** A "cross-system gap matrix" pattern of the kind used in Section 4.7 may be useful as an optional sub-section for other core-gap notes. If multiple core-gap notes adopt it, consider adding it as a named optional section in `literature_note_template_and_source_mapping_guide.md`.

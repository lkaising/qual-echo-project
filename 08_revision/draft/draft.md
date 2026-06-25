## SPECIFIC AIMS

Transthoracic echocardiography (TTE) is the frontline bedside cardiac modality, yet its diagnostic value depends on continuous operator regulation of probe pose, contact force, and acoustic coupling on a moving, compliant chest wall [1]. Demand keeps rising while the sonography workforce faces elevated vacancies and work-related musculoskeletal discomfort, leaving bedside acquisition the access bottleneck [2, 3]. Robotic ultrasound, image-quality assessment, and cardiac acquisition prototypes exist individually, not as one runtime system under realistic disturbances [4, 5]. The barrier is runtime integration, not component invention: image-derived feedback has not been qualified as a control-ready signal coupled with adaptive force-pose control in a low-latency, contact-aware loop that attains and maintains TTE views [5].

The long-term goal is supervised shared-autonomy robotic assistance that expands access to high-quality bedside cardiac imaging. The **objective** is to test whether closed-loop coupling of runtime image-derived feedback with adaptive force-pose control can attain and maintain an initial three-view TTE subset under increasingly realistic conditions [6]: parasternal long-axis (PLAX), mid-papillary parasternal short-axis (PSAX), and apical four-chamber (A4C). The **central hypothesis** is twofold. First, a characterized runtime signal can guide bounded local pose refinement to attain the target views from controlled near-view starts while preserving independently judged diagnostic quality. Second, coupling that refinement to adaptive contact-force regulation will improve maintenance duration, recovery time, and degradation under disturbance relative to pose-only image feedback. The **rationale**: diagnostic-quality acquisition requires co-regulating image quality, pose, and contact force, shown individually, not coupled at runtime [4, 5].

**Aim 1. Establish a control-relevant image-quality feedback signal and pose-response envelope for runtime TTE acquisition.** In offline and benchtop characterization, this aim tests whether a deep-learning view-adequacy model emits a structured per-frame packet, summarized by a view-quality index and paired with per-direction scores, that is low-latency, stable, and pose-sensitive enough for closed-loop control rather than offline classification [4]. Primary endpoints are sensor-to-formed-signal latency, stability, graded decline under coupling loss, and local pose-response in a bounded envelope; agreement with expert-rated adequacy is secondary. This qualifies the signal as the control input for Aims 2 and 3.

**Aim 2. Test whether bounded image-guided force-pose control can reliably and efficiently attain diagnostic-quality selected TTE views.** This aim couples the Aim 1 signal to bounded derivative-free pose refinement and adaptive force-pose control, evaluating attainment in a static TTE-relevant phantom. The primary endpoint is attainment success rate, with time-to-view a supporting efficiency contrast; blinded diagnostic-quality rate at attainment guards against trading quality for speed [6]. The key contrast, integrated control versus pose-only image feedback, isolates whether adaptive force coupling adds a static-attainment benefit.

**Aim 3. Evaluate whether integrated closed-loop control improves view maintenance, perturbation recovery, and robustness across staged validation.** To test this integration claim under realistic conditions, a programmable TTE-relevant motion phantom imposes respiratory, rib-interference, acoustic-window, and coupling-loss disturbances; exploratory healthy-volunteer feasibility under operator and safety oversight follows, with claims restricted to tested conditions [5]. The primary endpoint is maintenance duration above the runtime signal threshold with blinded diagnostic-quality confirmation, compared against pose-only image feedback; recovery time is supporting, and force-safety bounds constrain any claimed gain.

The central contribution is runtime perception-control integration: image-derived feedback and adaptive force-pose control as one acquisition capability. The controller's signal stays separate from the blinded diagnostic-quality standard, so control-proxy failures are measured, not hidden. The work claims no sonographer replacement, autonomous diagnosis, clinical deployment, or patient-outcome improvement; it establishes the acquisition-side foundation for broader views, disturbances, and clinical populations.

## BACKGROUND & SIGNIFICANCE

Echocardiography is the frontline cardiac diagnostic modality, informing triage and management across emergency, intensive care, and operative settings [1]. Its reach is limited less by interpretation than by acquisition. Diagnostic-quality TTE acquisition is structurally operator-dependent: the probe must be threaded between ribs while contact force and acoustic coupling are continuously adapted to a moving, compliant chest wall under cardiac and respiratory motion [1]. The task is iterative and physical, the operator first locating a usable acoustic window, then sustaining it by adjusting probe pose and contact pressure in response to real-time image-quality feedback. This skill is also scarce. Sonographer demand has outpaced the training pipeline: from 2011 to 2021, open positions rose 36.3% while graduates increased 23.5% [7], and the vacancy rate reached 12.4% in 2025 [2]. The constraint is structural rather than temporary, and it reaches the patient, because access to a timely, diagnostic-quality cardiac study can hinge on whether a skilled operator is available to acquire it [2]. Better interpretation tools, scheduling, or distance-bridging cannot remove the bedside acquisition step. Acquisition-side robotic assistance is therefore positioned to extend diagnostic access and reduce operator dependence under workforce constraints, in support of trained sonographers rather than as a replacement [1].

Two questions follow: whether a robotic system is the right response to that bottleneck, and what role the operator keeps. The bottleneck is the scarce skilled operator, not the imaging modality, so substituting a modality does not resolve it. Echocardiography is already the low-cost, portable, radiation-free frontline cardiac study; the alternatives that could replace a difficult transthoracic study, such as cardiac CT or MRI, carry higher per-study cost, less bedside availability, and added contrast or ionizing-radiation burden, and they still require expert acquisition and interpretation. The relevant comparison is therefore not a robot against another modality, but assisted against unassisted acquisition of the same modality, weighed against the marginal cost and growing scarcity of trained sonographers. A robotic platform carries a higher short-term cost than a handheld probe, but a supervised system that lets one expert oversee more studies, or extend reach to settings without a resident sonographer, can amortize that cost where the workforce constraint is structural and persistent, which is the long-term benefit this work targets rather than an immediate per-study saving. The system is deliberately semi-automatic, not fully autonomous: the operator selects the target view, places the probe near the acoustic window, authorizes assistance, retains final authority throughout, and resumes control on a handoff, while the robot performs bounded local refinement and maintenance. Full autonomy would add global window search, whole-chest modeling, and accountability for diagnosis, raising cost, validation burden, and risk without a matching near-term benefit, whereas supervised shared autonomy keeps a trained human in the safety and diagnostic loop while reducing the manual-acquisition burden that drives the workforce constraint.

The robotic ultrasound field has responded along three fronts, each demonstrating one ingredient a closed-loop TTE system would need. Telerobotic and robot-assisted echocardiography shows that robot-mediated probe manipulation under continuous human control is feasible for remote acquisition, solving a workflow and access problem rather than runtime perception-control integration [8]. Runtime AI guidance to a human scanner improves novice performance on standard echocardiographic views, showing that real-time acquisition-side feedback materially aids scanning even when a person still executes the motion [9]. Non-cardiac autonomous robotic ultrasound shows that anatomy-specific autonomy with image-driven, force-aware adaptation can reach high performance in human subjects, though in anatomies with broader acoustic windows, less respiratory and cardiac motion, and less rib occlusion than TTE [10]. Embodied execution, runtime image-quality feedback, and integrated force-aware adaptation thus all exist, but each matures in a research class adjacent to transthoracic cardiac acquisition, and the cardiac-targeted work that does exist remains fragmented.

Cardiac-targeted prototypes are themselves heterogeneous: simulation-stage standard-view navigation frameworks, single-view robotic acquisition pipelines [11], and force-pose-image scanning robots whose force loop is admittance-compensated rather than driven from image quality. Runtime image-quality feedback, contact-force regulation, pose adjustment, and disturbance handling each appear in some cardiac system, but in different ones and under different evaluation regimes. Integration demands more than that these capabilities exist; it demands that they co-function on the same patient under one disturbance budget, which component demonstrations spread across separate systems cannot establish. The field is therefore non-empty but unconsolidated, populated by multiple prototypes that are each rigorous within scope, yet no single cardiac system has consolidated and characterized this integration for diagnostic-quality TTE acquisition under realistic transthoracic disturbances.

The barrier, then, is not that perception and control have never been coupled to reach cardiac views. The most tightly integrated cardiac prior art, Zakeri's deep-reinforcement-learning visual-servoing system, already closes a learned image signal onto a hybrid force/position controller and autonomously reaches its target cardiac views [12]. The barrier is what that integration leaves unestablished. The image-derived feedback driving the loop has not been qualified as a control-ready signal, the loop is judged against its own internal target rather than an independently rated diagnostic-quality endpoint, and view maintenance and recovery under realistic transthoracic disturbance remain untested. No system yet couples a characterized image-quality signal to adaptive force-pose control as a low-latency, contact-aware runtime loop that attains and sustains diagnostic-quality TTE views under those disturbances.

Three structural reasons explain why closure has not been shown, and each maps to one face of that gap. First, perception latency, update rate, and uncertainty are rarely treated as explicit control-design variables in robotic TTE acquisition. Deep-learning view scoring can produce a continuous quality measure [13], but few studies establish that the signal is timely and stable enough to drive safe contact-aware adaptation across the bandwidth of cardiac and respiratory motion. Second, force, image search, and pose optimization are decomposed across separate subsystems rather than jointly adapted from one image-quality signal, and where force is image-informed it tracks a feature-keyed force setpoint rather than adapting to graded image quality [12]. Tang's cardiac scanning robot, for instance, integrates image-servo orientation with axial admittance compensation but keeps its force loop admittance-driven rather than image-driven, and targets ROI localization and window optimization rather than diagnostic-view endpoints [14]. Third, prior cardiac work concentrates on attaining a view rather than sustaining it under perturbation. Echo-Robot regulates constant-force compliance only along the probe z-axis, decoupled from its image-quality classifier, and terminates upon view acquisition with patient motion left as future work [15]; Zakeri's system is validated only in simulation and on a static phantom, again deferring patient motion [12]. Compounding all three, the realistic disturbance stack of rib and lung interference, acoustic-coupling drift, and respiratory motion has been handled piecewise rather than as a coordinated bundle under transthoracic conditions, a pattern visible in respiratory compensation demonstrated in isolation [16].

Resolving this barrier would establish the acquisition-side foundation for the next class of robotic-acquisition studies. The non-cardiac autonomous robotic-ultrasound literature already shows that anatomy-specific autonomy with image-driven, force-aware adaptation is tractable in easier-anatomy classes [10]. Those integration concepts remain usable analogues for cardiac work even where anatomical asymmetry prevents direct transfer: intercostal access, rib shadowing, narrow acoustic windows, and combined cardiac and respiratory motion. This grounds the step as continuous with an active research arc rather than a discontinuous leap, narrowing the open question to whether the runtime coupling closes under transthoracic conditions rather than whether closed-loop acquisition is plausible in the abstract. Closure would replace an assumed controller with an acquisition-side controller class whose behavior under realistic transthoracic disturbances is characterized rather than presumed. That turns subsequent staged evaluation into a well-posed engineering question, and reduces how much a timely, diagnostic-quality cardiac study depends on the availability of a skilled operator. That integration is the precondition for broader view subsets, more demanding disturbances, and clinical populations, framed as enabling future supervised shared-autonomy bedside acquisition assistance, not as a substitute for that broader translational program.

## INNOVATION

Closing a perception-control loop to reach cardiac views has been demonstrated [5, 12]. What remains open is not integration itself, but three questions: whether the feedback signal is control-ready, whether the controller is held to an external diagnostic standard, and whether the loop survives realistic transthoracic disturbance. Prior systems treat image quality as a measure read after the fact, as guidance displayed to a human operator [4], or as a learned feature target a controller servos toward. In each case the signal is consumed as a black box rather than characterized as a runtime control input, and the loop satisfies its own internal target rather than independently judged diagnostic quality. Integration is the vehicle. The distinctive contribution is the qualified signal, the external diagnostic standard, and the disturbance-tested maintenance claim.

First, the project establishes image quality as a control-relevant signal rather than a simple scalar label. Deep-learning view-adequacy models already run at low latency to guide operators in real time [4], but their output is used as a label or a display, not characterized as something a controller can safely consume. The project converts that output into a structured runtime signal, a per-frame packet that pairs a view-quality index with explicit per-direction scores and uncertainty, characterized by a defined latency-stability-pose-response operating envelope and a graded response to loss of acoustic coupling. This tests directly whether the signal carries usable local structure over probe pose, supplied as direction scores rather than inferred from a bare score, instead of treating a black-box scalar as if it provided an analytic gradient. The signal then becomes a quantity the field can reason about and reuse, with its control-readiness established directly. An end-to-end policy's task-level convergence never shows this: reaching a target reveals nothing about whether the underlying signal is timely, stable, locally informative, and graded enough to drive safe adaptation [12].

Second, the project drives force and pose from that characterized signal as one adaptive loop, then judges that loop by an external standard. Realized cardiac systems either keep force and image quality on separate loops, or close the loop by servoing toward an internally defined target [12]. This work instead asks whether the views the coupled loop attains pass independent, blinded diagnostic-quality criteria, a harder and more meaningful test than whether a controller reaches its own target. Because the loop is compared against less-integrated alternatives that remove force regulation, image feedback, or both, the design isolates whether image-guided pose refinement and image-quality-modulated force regulation each contribute to independently judged attainment. The separation is deliberate: the runtime signal drives the controller and the stopping rule, but high-signal, low-quality cases are scored as control-proxy failures, not successes.

Third, the project asks what prior cardiac acquisition has largely left open: not whether a view can be reached, but whether it can be held and recovered. The closest systems report how efficiently a view is found, then stop once it is attained. Sustained maintenance and recovery under realistic transthoracic disturbance are rarely the measured outcome. The project makes maintenance duration the primary measured endpoint under programmable disturbance and across stages of increasing realism, with recovery after an imposed loss as a supporting endpoint and force safety as a within-bounds constraint. This turns robustness into a measured quantity comparable on matched terms, and isolates the behavior most likely to require true force-pose integration rather than pose refinement alone. If these predictions hold, the field gains a characterized, independently judged, disturbance-tested foundation for closed-loop cardiac acquisition: the acquisition-side basis on which broader view subsets, more demanding disturbances, and eventually clinical populations can be studied. The contribution is that foundation, not a deployable system, an autonomous diagnosis, or a substitute for the sonographer.

### Aim 1. Establish a control-relevant image-quality feedback signal and pose-response envelope for runtime TTE acquisition.

Aim 1 qualifies the image-quality signal before any controller uses it. The work uses recorded echocardiography clips and benchtop tests, not closed-loop control.
A deep-learning model emits a structured per-frame packet rather than one score.
Its main runtime summary is the view-quality index, Q = p_target × A: the selected view’s probability times its adequacy score.
In Aims 2 and 3, direction scores guide probe motion, while Q gates step size and contributes to attainment and stopping logic.
Diagnostic adequacy is evaluated separately by blinded expert review.

**Rationale.** Deep-learning echo quality scoring is well developed for offline assessment and real-time operator guidance [4, 13], but its output is not established as control-ready.
Even reaching a target view on a phantom [12] does not prove the signal has the properties a controller needs.
The signal must update with a short, predictable delay, stay stable under held conditions, respond in a graded way as acoustic coupling degrades, and provide usable local structure as the probe’s position and angle change.
These scores can also be nonlinear and jump between frames.
The main risk is a flat-then-cliff response: nearly flat across small probe adjustments, then falling sharply, so the local image evidence may not distinguish improving from worsening moves.
Aim 1 therefore treats the packet as a sensor to qualify, not as a classifier to trust on accuracy alone.

**Design and methods.** At each model update, the packet reports view probabilities (PLAX, PSAX, A4C, other), adequacy components, degradation indicators (coupling, shadowing, penetration), ten direction scores (five opposed plus/minus pairs over five image-guided probe degrees of freedom), and four uncertainty values.
The direction scores suggest how to nudge the probe.
For the view-quality index, p_target comes from the view probabilities, and A comes from the adequacy components: anatomic visibility, correct plane and level, and correct proportions without foreshortening.
A is the geometric mean of these components, each clipped to a small floor.
This makes A a soft-AND: high only when all three components are high, so a correctly classified but distorted view receives a low score.
Q is therefore the model's runtime adequacy proxy for the selected view.

The model is a multi-head convolutional neural network (CNN).
An ImageNet-pretrained ResNet-50 serves as the shared feature extractor, chosen because B-mode echocardiography has limited data and depends on local texture and shape.
At each update, the network reads either one grayscale frame or a short frame window; each frame is copied into three channels for ResNet-50.
For a window, their features are averaged, reducing speckle and single-frame jumps.
The shared features feed four heads (Figure 1).
The view and degradation heads are image-only.
The adequacy and direction heads are conditioned on the operator-selected target view through feature-wise linear modulation (FiLM), which maps the target to per-feature scale and shift values.
By design, the target reaches only these two heads, and the view head is trained to report the visible view, not the requested one.
Aim 1 tests this firewall by holding the image fixed, changing only the target, and requiring the view probabilities to stay the same.

![Figure 1. Shared CNN packet architecture for Aim 1](aim_1/figures/figure1.png)

**Figure 1.** The shared CNN separates image-only view/degradation outputs from target-conditioned adequacy/direction outputs, so Q combines p_target and A without letting the target bias the view estimate.

No single public dataset contains all needed views and labels, so four are combined: CAMUS provides expert quality grades for adequacy scoring, TMED-2 supplies view labels and examples outside the target views, EchoNet-Dynamic adds many A4C clips, and Unity Imaging adds graded PLAX clips.
PSAX is included only if enough reliable examples are available.
Each patient, or each study when patient identity is unavailable, goes into one training, validation, or test set, so its frames are never split across sets.
The test set is used only for final evaluation.
The same preprocessing runs in training and at runtime (Figure 2): it removes scanner text and graphics, puts anatomy on a common pixel scale, and normalizes image brightness.
This reduces the chance the model learns scanner appearance instead of cardiac anatomy.

![Figure 2. Preprocessing standardizes frames across devices](aim_1/figures/figure2.png)

**Figure 2.** Raw frames from two different scanners are masked, rescaled, and normalized into comparable network inputs.

During training, frames are augmented with gain shifts, speckle, blur, and small shifts or scale changes that imitate scanner settings and operator framing.
This reduces reliance on scanner appearance and exact probe placement.
An augmentation is used only if it preserves the view, adequacy, and direction labels; left-right flips are excluded because they reverse anatomy and direction-label signs.
Transfer learning runs in two stages.
Stage 1 trains the output heads and FiLM conditioning while the shared ResNet feature extractor is frozen, protecting pretrained filters from unstable early gradients.
Stage 2 unfreezes the feature extractor with smaller updates in early layers than later layers, adapting the model to echocardiography and packet outputs.

When a dataset lacks adequacy grades, blinded echocardiography readers supply them by scoring the same three adequacy components predicted by the adequacy head, so the labels match the structure the model must learn.
Benchtop pose-response tests supply the direction labels: a small, known probe move that improves the image identifies the corrective direction for the starting frame.
The model learns this relationship from before-and-after image pairs and never receives probe pose at runtime.
During training, each head learns only from clips that carry its label.
A missing label is ignored for that head, not filled with zero, because zero is a real negative label, not a placeholder for an unknown value.

Uncertainty is not produced by a separate uncertainty head in the model.
Instead, the model is run as an ensemble: several networks with the same architecture, trained separately, so their outputs can differ on the same input.
For each value in the packet, the reported number is the average across the networks, and its uncertainty is the spread across them.
Each output group reports its largest component uncertainty, so one unstable component is not hidden by stable ones.
A small spread means the networks largely agree; a large spread means weaker agreement, so later stages place less confidence in that output.
Agreement among the networks, however, does not prove the output is correct, the image diagnostically adequate, or a probe motion safe.

Each model head is evaluated on reserved test data against its own labels, but that does not settle the central question: can the assembled packet and view-quality index Q behave like a usable sensor before a controller acts on them?
This characterization step therefore tests the signal-level properties that no single head reports and that training does not guarantee.
It asks whether the signal updates quickly and often, stays steady when the scene holds still, shows higher uncertainty when outputs are less reliable, and gives usable guidance over a local region near a known-good acoustic window.
That region is the capture basin: the nearby probe positions and orientations where the direction scores point toward better images and Q changes consistently with image quality.
Two settings supply these measurements.
A live benchtop rig measures end-to-end latency and clean stability, then sweeps probe pose to map the capture basin's extent.
Offline replay adds patient and device diversity to test the model at scale and to calibrate Q against blinded reader adequacy.

| Property | Metric | Acceptance target |
|---|---|---|
| Latency | Image-to-packet delay and update rate | Median ≤ 100 ms; 95th percentile ≤ 150 ms; ≥ 10 Hz |
| Stability | Median absolute deviation of Q (0 to 1 scale), static probe and phantom | ≤ 0.05 |
| Uncertainty informativeness | Ensemble disagreement vs. prediction reliability | Disagreement separates reliable from unreliable predictions |

**Expected outcomes.** Aim 1 produces three operating curves, relating latency to stability, Q to blinded-reader adequacy, and ensemble disagreement to reliability, plus a mapped capture basin.
From these, Aim 1 measures rather than assumes the values later control needs: when uncertainty blocks action, when Q counts as attained, the smallest meaningful Q change, and how large each local step may be.
Inside the resulting envelope, Q serves as a bounded image-quality input for Aims 2 and 3; outside it, the signal does not drive motion.
Aim 1 predicts the packet meets control-eligible targets, the firewall holds, and off-target views are rejected.

**Potential problems and alternatives.** Aim 1 could fail to produce a control-ready signal in four ways: the packet updates too slowly, Q is too unstable when the probe is held still, ensemble disagreement does not flag unreliable predictions, or the capture basin is too small or absent to guide refinement.
One specific instability is a sharp Q jump when one adequacy component drops toward zero; an adequacy floor keeps the value used in Q above zero and bounds the jump.
The alternatives are set before testing, so the aim's endpoints do not change.
If PSAX lacks enough data or reliable reader agreement, the target set narrows to PLAX and A4C.
If the direction scores do not reliably point toward improvement, a bounded scripted probe sweep with image-quality stopping replaces direction-guided refinement.
If no usable operating envelope emerges, the signal is not passed forward, and Aim 1 instead reports a negative offline and benchtop characterization.

**Rigor.** Aim 1's operating envelope is measured fairly because its analysis rules are fixed before any results are seen, not adjusted afterward to fit them.
Repeated measurements from the same recording session are not counted as if they came from fully separate tests, so the evidence is not overstated.
Each characterized quantity is reported with a confidence interval or equivalent, not a single number.
A triggered fallback narrows the scope or produces a negative result without relaxing the success criteria.
Diagnostic adequacy is judged by blinded echocardiography readers, not by the model's own output.
Together, these rules establish an offline and benchtop operating envelope before any closed-loop performance is tested.

### Aim 2. Test whether bounded image-guided force-pose control can reliably and efficiently attain diagnostic-quality selected TTE views.

Aim 2 is the static-phantom closed-loop attainment test.
From a near-window probe pose set by the operator, it uses the qualified Aim 1 signal to guide bounded local refinement and attain selected TTE views.
It evaluates attainment only, without global window search; maintenance and recovery under disturbance are Aim 3.
The comparison is integrated control versus pose-only image feedback.
Both arms use the same image-guided pose refinement and force control; only the integrated arm lets the image-derived coupling evidence modulate the normal-force reference within bounded limits.
The runtime signal drives control, while blinded expert review judges whether attained views are diagnostically adequate.

**Rationale.** A prior robotic cardiac system reached roughly 78% A4C attainment from randomized starts [15], establishing a pose-only attainment benchmark.
The open question is whether letting the image-derived coupling evidence adjust the target normal force within limits, rather than holding it fixed, improves attainment under the same image-guided pose refinement.
Pose refinement can attain views, but contact force also changes the image [5], so force and pose may need to be coordinated for better attainment.
A static phantom gives repeatable starts, and the matched-arm design focuses the comparison on the added value of force adaptation rather than differences in starting pose.

**Design and methods.** The robot's control is split into three parts.
Image guidance proposes bounded pose corrections in five directions: two in-plane slides and all three rotations.
Measured force regulates the sixth motion, the probe's pressing into the surface.
The robotic arm turns these corrections into bounded joint motion.
A force/torque sensor at the probe connection lets the controller regulate pressing force to a target, not to an image-inferred depth.
This force loop runs faster than the image loop, so contact force stays regulated while pose corrections happen more slowly.
The arm has seven joints, and the controller maps their positions to the probe's pose.
The extra joint allows more than one arm configuration for a given probe pose, leaving room to avoid poorly conditioned postures without moving the contact point.
Inverse kinematics maps each small probe motion to joint commands.
Damping limits the joint response, and commands that would put the arm in a poorly conditioned posture are not executed.
The controller does not compute an analytic gradient of image quality.
Instead, direction scores estimate which way to move; the arm takes one bounded step, checks the next image, and the measured change in the view-quality index Q indicates whether it helped.
This propose-and-check loop is derivative-free.

![Figure 3. Kinematics, Frames, and the Force Decomposition](aim_2/figures/figure1_generated_example.png)

**Figure 3.** The robotic arm and its sensing: image-guided pose directions, force-regulated normal pressing, and bounded contact behavior across stiff and compliant regions.

The controller does not model the whole chest.
A full model would require registration and would claim more chest geometry than local refinement needs.
Instead, the controller carries a small surface patch where the probe touches, giving the local surface normal, tangent plane, and curvature used to keep contact as the probe slides.
The patch is refined from each new contact point and force-derived normal, using only motion and force information the controller already has.
It is trusted only while recent contact evidence still fits a single smooth surface.
A rib-like transition breaks that assumption, so the controller lowers confidence in the estimate rather than smoothing the edge over.

From image direction evidence, the controller forms bounded probe corrections aimed at improving the view without overshoot.
For each axis, the model gives positive and negative direction scores; their difference is one signed value, so conflicting evidence reduces or cancels motion on that axis.
Each value becomes a capped move: millimeters for a slide, degrees for a rotation.
These moves are checked against one shared step budget; if their combined size is too large, all shrink by the same factor, keeping their relative sizes.
The budget shrinks as Q nears attainment, when the model's ensemble disagrees, or after failed or oscillating steps, toward a small floor.
Scores are in the probe’s coordinates, so the controller converts each slide to world motion using the current probe orientation, and each rotation to a small probe turn.
The local surface estimate shapes the slide to follow the curved surface, so the probe keeps contact while still producing the image-suggested slide or tilt.

The probe's pressing axis is driven by force, not by the image direction scores that move the other axes.
The controller holds measured contact force to a target, not a commanded depth, because no single depth keeps contact firm across changing stiffness: too hard on a rib, too light between ribs.
Admittance control holds this target: it turns the gap between measured and target force into a small, capped move, pressing when force is low and retracting when high, only enough to close it.
Because the axis is regulated to a force, the target can stay fixed or shift.
On a stiff rib a small move raises force sharply, so a responsiveness suited to soft tissue would overshoot the target there.
The loop therefore tracks the local stiffness, reading how much the force changes for the small moves it already makes, and updates this estimate only while there is enough motion to read it reliably.
It then shrinks the move on stiff tissue and allows a larger one on soft tissue to recover contact, so each correction approaches the target without passing it, because the loop holds responsiveness times stiffness below one.

No validated transthoracic contact-force limit exists, so the force band is anchored to obstetric probe-force measurements as a conservative reference [17]: a reported sonographer mean axial force near 9 N and an observed maximum near 38 N.
The baseline target force is set near that literature mean, the absolute ceiling set conservatively below the literature maximum, near 20 N, and a light seating minimum keeps the probe in contact.
A breach of the ceiling is a safety stop, not a control target.
Because no fixed depth keeps coupling firm across changing stiffness, this force band, not a commanded depth, defines safe contact.
These are conservative references borrowed from a different scan, not a claimed TTE force range.

The force axis and the pose axes are kept apart during normal operation and coupled only slowly and within bounds.
They are decoupled by the split itself and by the two loop rates: the fast force loop holds contact while the slower image loop refines pose.
Controlled coupling is allowed only as a rate-limited exchange in time.
When the contact force changes, the small pose shift it causes is held within one bounded step, so the system behaves as a slow adjust-force-then-re-steer loop rather than two controllers fighting over the same instant.

In the integrated arm, the same force loop can track a slightly raised target instead of the fixed baseline.
The raised target is the baseline plus a small, upward-only increment, clipped to the same hard band.
This increment is never driven by the view-quality index.
A low Q alone does not press harder, because a low selected-view score is cause-ambiguous: it can come from poor pose, shadowing, a penetration limit, or lost coupling.
The increment is permitted only when the degradation head reports coupling-specific loss, the force sensor confirms the probe is under-pressing, contact is stable, and that degradation estimate is confident.
This is how image evidence reaches the force axis without the image ever commanding a depth.

The controller therefore does not read a drop in Q as an instruction to press.
Coupling-specific degradation together with measured under-press may permit a small bounded press; a low view probability or low adequacy routes instead to pose refinement; a penetration or shadowing indication triggers no press at all.
Ambiguous cases hold position and let the measured change in Q after a small test step decide.
This is the direct answer to telling lost coupling apart from moving off the window: the two have different degradation signatures and different correct responses, and only confirmed coupling loss with under-press is allowed to add force.

Both image-guided arms run the same pose refinement and the same force loop, and differ in one place only, the force target.
The pose-only arm holds the force target at the fixed baseline, so image evidence can refine the five pose directions but cannot change contact force.
The integrated arm lets the force target rise by the bounded, evidence-gated increment just described.
In both arms a completed action is kept only after a measured rise in Q, and Q never sets the increment directly.
Two further arms, open-loop scripted scanning and force-only stabilization, carry no image feedback and serve as floor references.
All arms start from the same randomized in-basin pose within matched blocks, so any difference in attainment traces to the force-target adaptation and not to an easier start.

Each control update assembles one working state from the image packet, the probe pose, the contact force resolved into the base frame, the local surface patch, the recent action history, and a combined reliability summary.
Fusion time-aligns these streams and checks that they agree before any motion is proposed.
The packet and the other signals then enter the controller in four distinct roles, which keeps explicit how the signal drives the probe's free parameters rather than leaving it implied.

| Role | What it does | Inputs used |
|---|---|---|
| Drive | choose a direction to move | the ten image direction scores across the five pose axes, plus the press-and-retract pair on the force-controlled normal axis |
| Gate | scale or permit a move | ensemble uncertainty, combined reliability, action history, and the force-increment permission |
| Inform and stop | judge progress and attainment | Q, uncertainty, the size of the net direction scores, and the force band |
| Project | shape the move to the surface | the local surface patch and its outward normal |

View probability and adequacy steer nothing on their own; they act only through Q.
One control cycle proposes the budget-limited step, passes it to a supervisor that issues a motion only on an explicit act decision, executes the step and lets contact settle, then accepts, holds, or reverses the step or the force increment based on the measured change in Q.
The combined reliability summary measures physical coherence the model cannot see: whether contact is stable, whether the force-derived surface normal agrees with the geometric one, and whether the fused streams are recent and aligned.
It is combined with the Aim 1 ensemble uncertainty by requiring both to pass, never by trading one against the other, so a confident packet on an incoherent contact state is still blocked.

The operator selects the target view, places the probe near the acoustic window, and authorizes assistance, then keeps final authority at every update.
When the bounded search stalls, the controller hands back to the operator with a tag naming the likely cause.
The robot performs bounded local refinement inside an operator-established window; it does not search the chest, diagnose, or replace the sonographer.

![Figure 4. Runtime control loop for Aim 2](aim_2/figures/figure2_generated_example.png)

**Figure 4.** The runtime control loop. The probe-face normal axis is force-controlled by a faster inner loop, while the five pose degrees of freedom are refined through one bounded, re-imaged step in the slower outer loop. The image signal proposes a direction and limits step size at the bounded-step stage, but a motion is kept only after a measured rise in the view-quality index Q.

The model's view and adequacy outputs are nonlinear and can jump between frames, so the controller is built to bound the consequences of any single output rather than to assume the output is well behaved.
The model proposes a direction and limits step size, but it never commits a motion.
Every completed step or force increment is judged afterward by its measured effect on Q: the action is kept if Q rose by at least the smallest meaningful amount, held if the change is negligible, and reversed if Q fell.
A force increment that fails this test returns priority to pose refinement instead of pressing further.
A confident but wrong proposal, in pose or in force, therefore costs at most one small, reversible step.

The default is to do nothing.
The robot moves only on an explicit act decision from the supervisor, so a stalled or uncertain supervisor produces no motion.
Model confidence is never treated as permission to act: a confident packet can still be rejected when the frame is stale or force is near its cap, and an uncertain packet never produces a large move.

For a frame-to-frame jump to move the robot, it must clear three independent barriers at once, none of which trusts the raw value of the packet.
The temporal barrier requires a persistent direction and declares attainment only when Q stays high across a short dwell, so one spike cannot end a trial.
The epistemic barrier requires acceptable ensemble agreement and acceptable physical reliability.
The physical barrier holds every move inside the per-axis caps, the shrinking step budget, and the force, force-rate, and workspace limits.
A spike that is brief, uncertain, or physically unsafe is stopped by whichever barrier it reaches first.

The supervisor's responses are a small fixed set: act; hold, the default resting state where a stale-frame burst lands; unload; retract or safety-stop, in which force is ramped down rather than released so contact does not change suddenly; and handoff, tagged with a cause, when the bounded search cannot make further progress.
Two rules never bend.
The force loop that maintains safe contact is never switched off by image uncertainty; only the unload, retract, and safety-stop responses touch it, and they only lower force.
And the force loop always runs faster and at higher priority than the image loop.

These barriers defeat transient and uncertain errors, but not a persistent, confident, correlated model error, one with low uncertainty that survives the dwell.
That case is caught only after the fact, by the measured Q reversal and by two checks outside the model, the blinded diagnostic-quality endpoint and the supervising operator.
The posture is deliberate: the controller bounds what a bad signal can do, and never lets the control proxy certify its own diagnostic success.

**Expected outcomes.** The primary endpoint is the attainment success rate, the fraction of trials that reach and hold attainment within a fixed search-window cap of 120 s.
The integration benefit is declared only if the lower bound of the 95% confidence interval for the integrated-minus-pose-only difference clears a pre-specified minimum meaningful difference of 10 percentage points, the smallest gain that would justify the added force-coupling complexity.
Time-to-view is a supporting efficiency measure against the same comparator.
A quality guardrail protects against trading quality for speed: the blinded diagnostic-quality rate at attainment is treated as preserved only if the lower bound of its 95% confidence interval stays above minus 15 percentage points, read from the interval rather than from a powered equivalence test.
Aim 2 also measures the actuator-and-execution latency leg, from controller-ready signal to commanded motion, closing the full-loop timing budget that Aim 1's sensor-to-signal half left open.
The primary prediction is that image-guided refinement supports bounded attainment, with the integrated contrast deciding whether force coupling adds a static-stage benefit.

| Metric | Target or rule | Source |
|---|---|---|
| Actuator-and-execution latency leg | measured to close the full-loop timing budget | Aim 2 bench |
| Attainment success rate | integrated over pose-only, lower 95% bound clears +10 pp | Aim 2 experiment |
| Diagnostic-quality rate at attainment | lower 95% bound above -15 pp | Aim 2, blinded readers |
| Peak force, contact-force variance, dwell in band | held within the force band | Aim 2; band from [17] |

The attainment threshold on Q, the dwell time, the uncertainty cutoff, the smallest meaningful change in Q, the per-axis caps, the frame-window length, and the ensemble size are inherited from Aim 1's operating envelope and are referenced here, not re-derived.

**Potential problems and alternatives.** The main falsifying result is that pose-only image feedback matches the integrated arm on attainment.
That is a bounded negative result, independent of Aim 3: the attainment claim then narrows to pose refinement, and the force-coupling question passes to the maintenance and recovery tests, where its effect is expected to be larger.
A second pattern is proxy-quality divergence, in which Q reaches the threshold and holds but blinded review fails the view; this is scored as controller attainment with a diagnostic-quality failure, and if it is frequent it is reported as a failure of the control proxy, not a success.
No static phantom reproduces the full transthoracic acoustic-window stack, so the phantom is treated as an attainment substrate only, with dynamic and volunteer testing deferred to Aim 3.
Two scope-narrowing rules carry no change to the endpoints: if Aim 1's view fallback fired, the target set is already narrowed to PLAX and A4C; and if Aim 1 resolved only coarse local response, a bounded scripted sweep with image-quality stopping replaces direction-guided refinement.

**Rigor.** The primary contrast, the threshold rule, the quality guardrail, and the failed-trial accounting are fixed before any data are collected.
Elevated trial-to-trial variance is modeled rather than collapsed to a single number [23].
The independent unit is the matched start-pose block, with within-block repeats nested; run order is randomized and counterbalanced, and the contrast is powered through matched-block pairing rather than an unpaired per-arm comparison.
The experiment runs roughly 50 matched blocks, all arms per block, about 200 arm-trials in total, balanced across the selected views.
Two independent readers, the same across all arms and blinded to arm assignment, score each view against society-anchored criteria [6, 21], so the control proxy never grades its own target.
Hardware and safety limits are identical across arms, so attainment differences trace to the control law and not to the platform.
Failed trials, whether a search-window timeout or a force-safety abort, stay in the denominator and are tabulated per arm, so no arm can win by discarding its failures.
Every reported quantity carries its uncertainty, and the force-safety descriptors remain a within-bounds constraint rather than a performance score.

### Aim 3. Evaluate whether integrated closed-loop control improves view maintenance, perturbation recovery, and robustness across staged validation.

Aim 3 carries the proposal's main integration claim: whether the bounded image-guided pose refinement that attains views, once coupled to adaptive contact-force regulation, also maintains and recovers them under disturbance while staying inside the force-safety envelope.
It runs in two stages, a primary phantom experiment under programmed disturbance and an exploratory healthy-volunteer feasibility test, with claims restricted to the conditions tested.

**Rationale.** Prior cardiac robotic acquisition has focused on reaching a target view, not on how long it stays usable, how fast it recovers after loss, or whether adaptive force regulation helps beyond pose correction [15, 25].
Aim 3 tests a bounded prediction: compared with pose-only image feedback, the integrated loop maintains diagnostic-quality views longer, recovers them faster after an imposed loss, and, while comparable at low respiratory severity, degrades less as severity rises.
This is the more demanding force-coupling test.
Respiration moves the acoustic window itself, so maintenance is not holding a fixed pose but tracking a moving target on a compliant chest wall, which adaptive force regulation can follow and pose correction alone cannot.
Because no single substrate reproduces every acquisition constraint, the claim is staged: phantom experiments test the primary maintenance and recovery hypothesis, and healthy-volunteer experiments test feasibility and supervised operation on real anatomy.

**Design and methods.** The phantom stage is the primary experiment.
Once a target view is attained and held at the in-basin pose, controlled disturbance is applied while maintenance and recovery are logged.
The committed core disturbance is respiratory motion.
The Aim 2 adult TTE training phantom is mounted on a programmable single-axis stage, with severity set by a commanded displacement that is fixed independently of the runtime signal and of the arm under test [16, 24].
Severity is swept at roughly 5, 10, and 15 mm peak-to-peak near 0.25 Hz, plus an irregular-breathing condition.
Rib-like shadowing, limited window geometry, and coupling loss are modular additions, included only if they can be reproduced and otherwise reported as not built rather than used to support a partial claim.
Recovery uses a defined imposed-loss event: a discrete, larger-than-breathing excursion of the same stage, calibrated to carry the target out of the acoustic window and drive Q below the attainment threshold.
Recovery is clocked from the moment Q falls below the threshold, and the known loss time aligns recovery timing across arms and separates the acute event from the continuous respiratory motion used for maintenance.

All four Aim 2 arms run on the phantom under disturbance.
Because only the two image-feedback arms can steer the probe back toward the target, the maintenance and recovery contrast is integrated closed-loop versus pose-only image feedback, with open-loop and force-only as floor references.
Pose-only is the strongest comparator: it keeps the same direction-guided pose refinement but holds the force target at the fixed baseline, removing only the adaptive force coupling.
The same safety floor, force cap, and abort criteria from Aim 2 apply across arms, so differences trace to the control law and not to the safety architecture.
The runtime signal controls the robot only within its characterized latency, stability, and pose-response envelope.
Its operating point and capture basin are re-validated under the committed respiratory motion before Aim 3 and again before any volunteer use, since the static Aim 1 characterization can shift once the window moves; actuator latency is inherited from the Aim 2 platform [16].
The runtime signal does not grade diagnostic quality: two independent blinded readers apply the same society-anchored view-adequacy criteria used in Aim 2, so the control proxy never adjudicates its own target.
Segments where Q stays high while blinded readers fail the view are scored as diagnostic-quality failures, not as successful maintenance [21].

The volunteer stage is exploratory feasibility, not clinical validation [22]: roughly 8 to 12 healthy adults recruited across sex and body habitus.
The view subset follows Aim 1, narrowing to PLAX and A4C, with PSAX opportunistic, if the expert-agreement fallback applied.
Because the phantom's scripted geometric approach cannot reach a volunteer window, a supervising operator places the probe near the window and hands off to the robot for fine refinement and maintenance.
This bounds the feasibility claim to supervised near-window placement, the shared-autonomy division this work targets.
Only the integrated and pose-only arms run in volunteers, under natural breathing, with no robot-commanded imposed loss.
Scans are supervised under the inherited safety stops, the force cap, hard abort, comfort, and operator authority, with a force band derived from phantom behavior and the same conservative literature anchoring used earlier, since no validated transthoracic limit exists [17].

**Expected outcomes.** As predicted, the integrated arm should hold views at or above the attainment threshold, with blinded diagnostic-quality confirmation, longer than pose-only, and should recover lost views faster, both inside the force band.
The two arms should match at low severity and diverge as severity rises, so the benefit widens with disturbance.
Volunteer results should agree in direction if the phantom behavior translates, but remain descriptive and unpowered.

**Potential problems and alternatives.** The main falsifying result is that pose-only image feedback matches the integrated loop on maintenance duration, with a matching recovery contrast.
That would show runtime force coupling adds no demonstrable maintenance-side benefit in the tested regime, a bounded negative finding independent of Aim 2, which tests attainment rather than maintenance.
The result cannot be manufactured by self-grading or selective accounting, because blinded review confirms diagnostic quality and every endpoint keeps its denominator, so a match reads as a lack of demonstrated advantage, not as proven equivalence.
A signal that stays high while blinded quality fails is scored as a failure, not a win on the controller's own index.
The largest feasibility risk is the disturbance rig, since no phantom reproduces the full transthoracic disturbance taxonomy [16].
If the optional disturbance modules cannot be built repeatably, the aim narrows to the respiratory-motion core and reports them as unbuilt, leaving the maintenance, recovery, force-safety, and severity-degradation claims intact.
If the signal fails the per-stage re-confirmation gate, Aim 3 follows the inherited Aim 1 fallback.

**Rigor.** Phantom trials use randomized starts, matched arm exposure, randomized run order, and time-aligned logs, on the order of two dozen or more trials per arm within each disturbance condition.
Maintenance duration is timed from attainment onset as the interval Q stays at or above the attainment threshold under continuous respiratory motion.
Sub-threshold dips under about 0.5 s are tolerated; a longer drop ends the maintained state, and holds still intact at the 60 s observation window are right-censored.
Recovery time runs from imposed-loss onset to re-attainment, Q re-crossing the threshold and holding the same dwell used in Aim 2 [11], within a 30 s budget.
Trials that do not recover are kept as non-recoveries rather than assigned a maximum.
Both outcomes are right-censored times to event, summarized per arm by Kaplan-Meier curves and compared with a shared-frailty mixed-effects survival model that absorbs the nested within-condition repeats.
Maintenance is the lead primary endpoint, and its model effect is the hazard ratio for loss of maintenance, integrated versus pose-only.
The restricted mean survival time to 60 s is the interpretable companion and carries the pre-specified minimum meaningful difference, since it stays defined under the heavy 60 s censoring; following the Aim 2 device, the benefit is declared only if the lower bound of the 95% confidence interval on that difference clears the minimum meaningful difference.
Recovery is supporting and does not co-gate: recovery time among recovered trials and recovery success across all loss-subjected trials each carry their own minimum meaningful difference under the same rule, and severity degradation is the change in the maintenance effect across the sweep.
Each endpoint keeps its denominator, so no arm can look better by attaining, maintaining, or recovering rarely, and the force-safety descriptors, peak force, contact-force variance, and dwell within the band, remain a within-bounds constraint rather than a non-inferiority test.
Volunteer analysis is descriptive and treats each participant as the independent unit; the diversity goal is a commitment, not a result, and a force-safety abort during a hold right-censors maintenance.
Target-view status that blinded readers cannot resolve is scored conservatively as a quality failure.
Aim 3 completes the experimental arc, testing whether the integration characterized in Aim 1 and used for attainment in Aim 2 also sustains diagnostic-quality acquisition under realistic disturbance, without claiming clinical deployment or validation.

### Proposed Timeline

| Activity | 0-3 | 3-6 | 6-9 | 9-12 | 12-15 | 15-18 | 18-21 | 21-24 | 24-27 | 27-30 | 30-33 | 33-36 |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **Aim 1: Establish a control-relevant image-quality feedback signal** | | | | | | | | | | | | |
| Signal-model development and offline characterization | █ | █ | █ | | | | | | | | | |
| Benchtop signal characterization and pose-response envelope | | | █ | █ | | | | | | | | |
| **Aim 2: Test closed-loop attainment of diagnostic-quality views** | | | | | | | | | | | | |
| Feedback-to-force-pose integration and comparators | | | | █ | █ | █ | | | | | | |
| Phantom attainment experiments and analysis | | | | | | █ | █ | █ | | | | |
| **Aim 3: Evaluate maintenance, recovery, and robustness across staged validation** | | | | | | | | | | | | |
| IRB and human-subjects protocol preparation | | | | | █ | █ | █ | █ | | | | |
| Motion-phantom disturbance, maintenance and recovery | | | | | | | | █ | █ | █ | █ | |
| Exploratory healthy-volunteer feasibility | | | | | | | | | | █ | █ | █ |
| Analysis, integration, and reporting | | | | | | | | | | | █ | █ |

## REFERENCES

[1] M. T. H. Lowry and P. H. Gibson, "Echocardiography," *Medicine*, vol. 50, no. 6, pp. 357–362, 2022, doi: 10.1016/j.mpmed.2022.03.008.

[2] American Society of Radiologic Technologists, *Radiologic Sciences Workplace and Staffing Survey 2025*, 2025. [Online]. Available: https://www.asrt.org/docs/default-source/research/staffing-surveys/2025-radiologic-sciences-workplace-and-staffing-survey.pdf

[3] R. J. Walsh, K. D. Evans, C. M. Sommerich, and S. C. Roll, "Work Systems Factors Associated With Burnout in Sonographers Working in the United States and Canada," *Journal of Diagnostic Medical Sonography*, vol. 40, no. 6, pp. 529–540, 2024, doi: 10.1177/87564793241254843.

[4] S. Sabo et al., "Real-time guidance by deep learning of experienced operators to improve the standardization of echocardiographic acquisitions," *European Heart Journal - Imaging Methods and Practice*, vol. 1, no. 2, Art. no. qyad040, 2023, doi: 10.1093/ehjimp/qyad040.

[5] Y. Han, P. Wen, Z. Liu, R. Yi, Y. Chen, and S. Cao, "From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography," *Ultrasound in Medicine & Biology*, vol. 52, no. 4, pp. 727–746, 2026, doi: 10.1016/j.ultrasmedbio.2025.12.007.

[6] C. Mitchell et al., "Guidelines for performing a comprehensive transthoracic echocardiographic examination in adults: recommendations from the American Society of Echocardiography," *Journal of the American Society of Echocardiography*, vol. 32, no. 1, pp. 1–64, 2019, doi: 10.1016/j.echo.2018.06.004.

[7] D. Won, J. Walker, R. Horowitz, S. Bharadwaj, E. Carlton, and H. Gabriel, "Sound the Alarm: The Sonographer Shortage Is Echoing Across Healthcare," *Journal of Ultrasound in Medicine*, vol. 43, no. 7, pp. 1289–1301, 2024, doi: 10.1002/jum.16453.

[8] P. Arbeille, R. Provost, K. Zuj, D. Dimouro, and M. Georgescu, "Teles-operated echocardiography using a robotic arm and an Internet connection," *Ultrasound in Medicine & Biology*, vol. 40, no. 10, pp. 2521–2529, 2014, doi: 10.1016/j.ultrasmedbio.2014.05.015.

[9] A. Narang et al., "Utility of a Deep-Learning Algorithm to Guide Novices to Acquire Echocardiograms for Limited Diagnostic Use," *JAMA Cardiology*, vol. 6, no. 6, pp. 624–632, 2021, doi: 10.1001/jamacardio.2021.0185.

[10] K. Su et al., "A fully autonomous robotic ultrasound system for thyroid scanning," *Nature Communications*, vol. 15, Art. no. 4004, 2024, doi: 10.1038/s41467-024-48421-y.

[11] Y. Shida, S. Kumagai, R. Tsumura, and H. Iwata, "Automated Image Acquisition of Parasternal Long-Axis View With Robotic Echocardiography," *IEEE Robotics and Automation Letters*, vol. 8, no. 8, pp. 5228–5235, 2023, doi: 10.1109/LRA.2023.3292568.

[12] E. Zakeri et al., "Deep Reinforcement Learning-Based Ultrasound Visual Servoing Scheme for Autonomous Robotic Echocardiography," *IEEE Transactions on Medical Robotics and Bionics*, vol. 8, no. 1, pp. 151–166, 2026, doi: 10.1109/TMRB.2025.3646715.

[13] X. Li et al., "An automatic and real-time echocardiography quality scoring system based on deep learning to improve reproducible assessment of left ventricular ejection fraction," *Quantitative Imaging in Medicine and Surgery*, vol. 15, no. 1, pp. 770–785, 2025, doi: 10.21037/qims-24-512.

[14] X. Tang et al., "Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging," *Frontiers in Robotics and AI*, vol. 11, Art. no. 1383732, 2024, doi: 10.3389/frobt.2024.1383732.

[15] E. Laurent, R. Soemantoro, K. Jenner, A. Kardos, G. Tang, and Y. Zhao, "Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics," *IEEE Transactions on Medical Robotics and Bionics*, vol. 7, no. 3, pp. 1307–1316, 2025, doi: 10.1109/TMRB.2025.3590471.

[16] S. An and S. Y. Ko, "Automatic Robotic Scanning System for Echocardiography: Patient Posture Identification and Respiratory Compensation Using Deep Learning," *Mechatronics*, vol. 117, Art. no. 103513, 2026, doi: 10.1016/j.mechatronics.2026.103513.

[17] C. M. Ulrich and L. N. S. A. Struijk, "Probe contact forces during obstetric ultrasound scans: A design parameter for robot-assisted ultrasound," *International Journal of Industrial Ergonomics*, vol. 86, Art. no. 103224, 2021, doi: 10.1016/j.ergon.2021.103224.

[18] M. Akbari et al., "Robotic Ultrasound Scanning With Real-Time Image-Based Force Adjustment: Quick Response for Enabling Physical Distancing During the COVID-19 Pandemic," *Frontiers in Robotics and AI*, vol. 8, Art. no. 645424, 2021, doi: 10.3389/frobt.2021.645424.

[19] K. Alquwaynim et al., "Robotic-Arm Assisted Multi-Apical View 3-D Fusion of Echocardiography for Enhanced Left Ventricular Assessment Using Wavelet," *Ultrasound in Medicine & Biology*, vol. 52, no. 4, pp. 947–953, 2026, doi: 10.1016/j.ultrasmedbio.2026.01.006.

[20] D. Raina et al., "AURA-CVC: Autonomous Ultrasound-guided Robotic Assistance for Central Venous Catheterization," *International Journal of Computer Assisted Radiology and Surgery*, 2026, doi: 10.1007/s11548-026-03572-9.

[21] S. Robinson et al., "A practical guideline for performing a comprehensive transthoracic echocardiogram in adults: the British Society of Echocardiography minimum dataset," *Echo Research & Practice*, vol. 7, no. 4, pp. G59–G93, 2020, doi: 10.1530/ERP-20-0026.

[22] H. Solvin et al., "Feasibility of teleoperated robotic echocardiography - A pilot study," *WFUMB Ultrasound Open*, vol. 1, no. 2, Art. no. 100018, 2023, doi: 10.1016/j.wfumbo.2023.100018.

[23] X.-X. Lin et al., "Autonomous robotic ultrasound scanning system: a key to enhancing image analysis reproducibility and observer consistency in ultrasound imaging," *Frontiers in Robotics and AI*, vol. 12, Art. no. 1527686, 2025, doi: 10.3389/frobt.2025.1527686.

[24] K. Bolwin, B. Czekalla, L. J. Frohwein, F. Büther, and K. P. Schäfers, "Anthropomorphic thorax phantom for cardio-respiratory motion simulation in tomographic imaging," *Physics in Medicine and Biology*, vol. 63, no. 3, Art. no. 035009, 2018, doi: 10.1088/1361-6560/aaa201.

[25] Y. Shida, S. Kumagai, and H. Iwata, "Robotic navigation with deep reinforcement learning in transthoracic echocardiography," *International Journal of Computer Assisted Radiology and Surgery*, vol. 20, pp. 191–202, 2025, doi: 10.1007/s11548-024-03275-z.

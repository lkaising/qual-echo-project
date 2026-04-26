# Enabling Technologies for Closed-Loop Robotic TTE Acquisition

**File name:** `enabling_technologies_for_closed_loop_tte_acquisition.md`

**Location:** `03_literature/04_methods_and_control/`

**Document role:** Methods and control literature note. Reviews the perception, control, learned navigation, foundation-model, vision-language-action (VLA), and simulation method space surrounding closed-loop robotic transthoracic echocardiography (TTE) acquisition, and identifies the integration gaps that remain before these technologies can support reliable acquisition of diagnostic-quality TTE view candidates evaluated through acquisition-side engineering endpoints.

**Project anchor:** Supports the central hypothesis that integrating real-time image-quality feedback into adaptive robotic force-pose control will enable more reliable closed-loop attainment and maintenance of a defined subset of standard TTE views, evaluated through acquisition-side engineering endpoints under staged validation.

**This note is not:** a generic robotic ultrasound landscape memo, a generic cardiac AI survey, an architectural commitment to any named foundation model, VLA controller, differentiable simulator, or vendor platform, or a roadmap toward fully autonomous clinical echocardiography. The broader robotic ultrasound field map and niche definition belong to the sibling note `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md` and are not duplicated here.

**This note is:** a project-specific methods note, organized by technical role inside a closed-loop acquisition system, that distinguishes what the literature establishes as enabling building blocks from the integration conditions that remain incompletely resolved for TTE acquisition under realistic disturbances.

---

## 1. Purpose of This Literature Note

This note exists to make the technical method space around closed-loop robotic TTE acquisition tractable for proposal writing. Its source cluster covers ultrasound perception models for echocardiography, robotic ultrasound autonomy and force-pose control, contact-aware probe-tissue interaction, learned probe guidance and world models, cardiac-specific semi-autonomous acquisition systems, multimodal echocardiography foundation models and agentic reasoning systems as adjacent method space, VLA controllers and generalist robot policies as future-facing context, and simulation, differentiable ultrasound rendering, and sim-to-real tools as supports for staged validation. Each technology class is evaluated by its potential role in real-time perception-control coupling under realistic acquisition constraints, not by its standalone analytic, robotic, or generative merits. The note assumes the field-level mapping established in the sibling landscape note and concentrates on what each technical class contributes to, or fails to contribute to, an integrated acquisition system.

## 2. Project-Relevant Takeaway

Recent advances in deep learning for echocardiography, robotic ultrasound autonomy and force-pose control, learned probe guidance and world models, multimodal echocardiography foundation models, and physics-informed ultrasound simulation have made closed-loop robotic TTE acquisition technically plausible without requiring the project to invent any of these technologies in isolation [1-3, 9]. The available literature supports the feasibility of many enabling components, but their integration under TTE-specific acquisition constraints, including respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling, remains incompletely resolved [1-3]. The project's niche is therefore not the invention of robotic ultrasound, perception, or simulation, but the acquisition-side integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views, evaluated through acquisition-side engineering endpoints (view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, and contact-force safety) under staged validation. The contribution remains algorithm- and platform-agnostic at the baseline level; named systems and vendor platforms are treated as adjacent method space, not as required commitments.

## 3. What This Literature Establishes

This section is organized by the technical function each technology class plays in a closed-loop acquisition system rather than by chronology or by individual systems. The aim is to identify what the literature already supports as a building block and to name the surrounding method space without committing the project to any one architecture.

### 3.1 TTE acquisition is a contact-rich perception-control problem

Diagnostic-quality TTE acquisition is fundamentally a coupled perception-control problem on a compliant, moving thorax, not an image-classification problem. View quality depends on the simultaneous regulation of probe pose, contact force, and acoustic coupling while the underlying anatomy is in continuous cardiac and respiratory motion [1]. Acoustic coupling is non-linear in contact force: insufficient pressure produces signal dropout, while excessive pressure introduces tissue deformation, patient discomfort, and rib shadowing [1, 3]. Maintaining a usable acoustic window therefore requires continuous, coordinated management of pose and contact state at control-loop rates, which software-only image analysis cannot supply.

This distinction matters because much of the cardiac AI literature targets disembodied interpretation, in which a model receives a curated image stream and produces a diagnostic output [13-15]. That work is valuable but addresses a different problem class. The acquisition problem requires an integrated perception-control loop in which image-derived signals drive physical adjustments and in which image quality itself is a function of the controller's behavior. Teleoperated cardiac ultrasound platforms, although technically mature, do not by themselves close this loop because they preserve the requirement for continuous remote operator input rather than autonomously regulating pose and force from image feedback [6].

### 3.2 Real-time perception can provide image-quality feedback, but offline performance is not enough

For closed-loop acquisition, perception serves as a feedback signal rather than as a terminal diagnostic output. The relevant question is whether perception can supply a stable, low-latency, control-relevant quality signal under acquisition-time conditions, not whether it can analyze curated study clips post hoc.

Convolutional architectures including ResNet, U-Net, DeepLab, and Mask R-CNN provided the first generation of TTE perception models capable of standard view classification and chamber segmentation [1]. These spatial models perform well on static, high-quality frames but degrade on noisy, artifact-laden ultrasound, and frame-by-frame inference produces unstable outputs that are inadequate as a control signal [1]. View-quality scoring used as control feedback therefore requires temporal stability, not only per-frame accuracy.

Spatio-temporal modeling has emerged as a partial answer. 3D convolutional networks, recurrent architectures including LSTM and GRU, and ultrasound video transformers aggregate information across the cardiac cycle, allowing the network to infer obscured boundaries from preceding and subsequent frames and to track structures across systolic and diastolic phases [1]. Self-attention-based video models have shown gains for sequence-level tasks such as beat-to-beat ejection-fraction estimation [1]. Self-supervised foundation-style predictive models such as EchoJEPA explore latent pretraining as a route to more transferable echocardiography representations [8].

Two limitations are central for closed-loop control. First, computational cost: video transformers and large temporal models can have inference latency that exceeds the bandwidth required for tight perception-control coupling under cardiac motion [1]. Second, temporal generalization: most temporal models are trained on curated, post-hoc study clips rather than on noisy, mid-acquisition data, so their behavior under partial acoustic windows, respiratory excursion, and probe-induced perturbations is less well characterized in the source cluster reviewed here. For the project, perception methods are useful to the extent that they can supply a stable, low-latency, control-relevant quality signal under acquisition-time conditions, and that property must be evaluated under acquisition-side endpoints rather than assumed from offline benchmarks.

### 3.3 Robotic ultrasound autonomy and force-pose control provide the physical substrate

Acquisition control couples the perception signal to physical actuation. The relevant control framework regulates probe pose and contact force jointly, since either dimension alone is insufficient for view attainment and maintenance.

Image-based and pose-based visual servoing approaches treat a perception output, typically a view-quality or confidence score, as a control objective and adjust the probe's six-degree-of-freedom pose to climb the score gradient [1]. Hybrid pose-force strategies extend this by partitioning task-space directions: position is regulated along directions where geometry dominates, while force is regulated along directions where contact compliance dominates [1, 2]. Impedance and admittance control allow the robot to behave as a tunable mass-spring-damper, compliantly absorbing patient motion such as respiratory excursion rather than rigidly enforcing a trajectory [1, 3]. These low-level loops typically run at frequencies well above perception inference, providing the safety substrate on which slower image-driven adjustments are layered [1].

Empirical work has characterized the parabolic relationship between contact force and image confidence: quality is poor at low force due to coupling loss and poor at high force due to shadowing and tissue deformation, with an interior optimum that varies across patients and views [1]. Reinforcement learning has been explored as one route to learning this relationship without hand-tuned heuristics, with reported feasibility on autonomic robotic ultrasound platforms [7]. Visual servoing has been combined with external posture recognition for cardiac applications, supporting initial coarse alignment before fine ultrasound-driven adjustment [5]. Survey work confirms that contact-aware control under deformable patient anatomy remains a defining engineering challenge for autonomous robotic ultrasound rather than a solved subproblem [2, 3].

A key constraint for closed-loop TTE acquisition is the temporal alignment between perception inference and physical actuation. If the perception pipeline supplies feedback at rates substantially below those required to track cardiac and respiratory motion, the controller acts on stale observations, producing compounding tracking error and inappropriate force responses [1]. The project's control framing therefore treats perception latency, not only perception accuracy, as a first-order design constraint.

### 3.4 Learned probe guidance and world models are an active method space

Beyond classical visual servoing, several recent systems treat probe guidance as a learned policy problem. These systems are useful as illustrative examples of distinct method directions for acquisition control, not as required project commitments.

EchoWorld trains a motion-aware world model on large-scale ultrasound data using masked anatomical-volume prediction, explicitly modeling the causal relationship between six-degree-of-freedom probe kinematics and subsequent visual changes [9]. By learning how specific probe adjustments alter acoustic shadowing and anatomical visibility, world models of this form may reduce the dependence of guidance policies on noisy raw demonstration trajectories. UltraStar approaches the demonstration-noise problem differently, abandoning sequential trajectory regression in favor of an anchor-based topological "Star Graph" that treats historical scanning keyframes as spatial references and enforces geometric constraints between the current view and learned anchors [10]. SonoSelect formulates ultrasound acquisition as active perception under a partially observable Markov decision process, fusing sequential 2D slices into a 3D spatial memory and selecting the next-best-view to maximize anatomical coverage and resolve occlusions [11]. DAISS introduces phase-aware imitation learning with a dynamic mask loss for bimanual ultrasound-guided interventions, shifting representational focus across phases of a procedure [12].

Each of these systems demonstrates a distinct facet of acquisition control: causal motion modeling, geometry-grounded localization, active perception under uncertainty, and phase-aware policy structure. Style-transfer Sim2Real frameworks for robotic ultrasound image analysis show that synthetic-to-real adaptation is feasible for some perception subtasks [21]. Several of these systems remain at preprint or early conference acceptance stage, and their evidentiary weight should be calibrated accordingly.

### 3.5 Cardiac-specific semi-autonomous acquisition is directly adjacent prior art

Cardiac and TTE-adjacent acquisition systems are the closest analogues to the project's target problem. Echo-Robot demonstrates a semi-autonomous cardiac ultrasound acquisition pipeline that combines a robotic arm, real-time ultrasound image transfer, image-quality scoring, apical-view classification, spiral position search, and stepwise orientation optimization following manual initial probe placement [4]. Earlier cardiac-specific work has combined human posture recognition with image-servo control to coarsely align the probe before fine ultrasound-driven adjustment [5]. These systems demonstrate that integrated AI-and-robotics cardiac acquisition is being pursued in parallel by multiple groups and that semi-autonomous cardiac acquisition is achievable under constrained validation regimes [4, 5].

Their existence sharpens, rather than eliminates, the project question. The unresolved issue is not whether cardiac views can sometimes be acquired under simulator- or phantom-centered validation, but whether closed-loop integration of real-time image-quality feedback with contact-aware force-pose adaptation can robustly attain and maintain selected standard TTE views under realistic disturbances and across staged validation, evaluated against consistent acquisition-side endpoints. Existing cardiac-adjacent systems should therefore be cited as comparators and prior art rather than treated as solved benchmarks.

### 3.6 Foundation models and multimodal echo models are adjacent method space

Multimodal echocardiography foundation models and agentic reasoning systems represent adjacent method space rather than core project components. They may inform future semantic perception, representation learning, or image interpretation, but they are not closed-loop controllers and should not be presented as solving acquisition.

Vision-language models for echocardiography align ultrasound video with clinical text reports through contrastive pretraining and demonstrate zero-shot capabilities on diagnostic tasks such as ejection-fraction estimation and device identification [13, 14]. EchoFM uses a spatio-temporal masking strategy adapted to periodic cardiac patterns to support generalizable echocardiogram analysis [15]. Agentic systems such as MARCUS orchestrate specialized vision-language experts across echocardiography, ECG, and CMR and target hallucination-resistant clinical reasoning [16]. These systems consume image and signal streams and produce textual or symbolic outputs; they do not actuate a probe and do not close a perception-control loop. Their relevance to the project is as adjacent evidence that semantic representation learning for echocardiography is advancing, which may eventually inform downstream view-quality assessment, not as components the project depends on.

Multimodal reasoning models may inform future semantic image assessment, but the project remains focused on acquisition-side view quality, stability, and maintenance rather than autonomous diagnosis. Disembodied diagnostic AI and embodied acquisition control are distinct problem classes, and the project addresses the latter.

### 3.7 VLA models and generalist robot policies are future-facing context

Vision-language-action models and generalist robot foundation policies are future-facing context for embodied medical robotics. They are not established solutions for safe medical TTE acquisition and are not required project commitments.

VLA models map images, text, and proprioceptive state to continuous motor commands and have been surveyed as an emerging paradigm [17]. Generalist systems such as GR00T N1 combine large vision-language backbones with diffusion-transformer action heads and demonstrate cross-embodiment generalization across non-medical tasks [18]. Recent post-training analyses suggest that VLA performance depends heavily on action representation, latency-aware deployment, and proprioceptive grounding [19, 20]. The contact-rich, force-sensitive, low-latency requirements of TTE acquisition, including safety-critical contact regulation on a deformable thorax, differ substantially from the manipulation tasks on which generalist VLAs have been benchmarked, and the qualifying exam project does not require commitment to a VLA architecture. Treating VLA controllers as method-space context, rather than as required project architecture, is the appropriate framing for this proposal.

### 3.8 Simulation and differentiable ultrasound rendering can support staged validation

Simulation and synthetic data are relevant to the project as supports for controlled development and ablation, not as substitutes for phantom or volunteer feasibility testing.

Acquiring large robot-executed ultrasound datasets on human subjects is constrained by ethics, cost, and data privacy [21], so much of the recent learned-control literature relies on simulation. A related line of work targets the physical fidelity of ultrasound rendering. Reviews of B-mode simulators document the longstanding limitations of GAN-based or geometric slicing approaches, which fail to capture acoustic shadowing, multi-path reverberation, and speckle realistically [22]. UltraRay introduces full-path ray tracing modeling acoustic reflection and transmission through heterogeneous tissue within a differentiable framework, enabling gradients to flow from simulated images back to environment and kinematic parameters [23]. DiffUS formulates wave propagation as sparse linear systems for fast differentiable rendering from volumetric imaging [24]. End-to-end differentiable optimization of probe geometry has also been demonstrated for sparse linear arrays, indicating that differentiable acoustic simulation is becoming a usable tool rather than a speculative one [25]. Vendor and developer platforms such as NVIDIA Isaac for Healthcare provide integrated simulation and synthetic-data generation infrastructure as enabling context [BG1], although they are not treated here as primary scientific evidence and they do not establish clinical validity.

Differentiable and physics-informed ultrasound simulation may support synthetic-data generation, controlled policy development, and acquisition-side ablation studies. Phantom and human feasibility testing remain necessary, however, because simulation alone cannot establish real-world acquisition robustness. This aligns with the project's staged validation logic, which moves from computational and benchtop modeling, to phantom validation, to healthy volunteer feasibility, with each stage exposing the system to constraints absent in earlier ones.

## 4. What Remains Unresolved for This Project

The preceding evidence supports the claim that the underlying technologies exist as building blocks. What remains incompletely resolved are the integration conditions specific to closed-loop TTE acquisition. The unresolved problems below are framed narrowly and tied to the central hypothesis. They are not claims that no prior work exists.

### 4.1 Latency-aware perception for control

Most echocardiography perception models in the source cluster reviewed here are evaluated for analytic accuracy on curated, post-hoc clips rather than for stable, low-latency feedback under acquisition-time conditions [1, 8]. Reliable closed-loop control requires quality signals that are temporally consistent across cardiac and respiratory motion and that arrive at rates compatible with safe force-pose adjustment. Demonstrating that a perception module produces strong offline analytic performance does not by itself demonstrate that it produces a usable control signal during acquisition.

### 4.2 Contact-aware integration of image feedback and force regulation

Hybrid pose-force control, impedance and admittance control, and image-quality scoring exist as individually mature components [1, 2, 3]. Their tight coupling to learned image-quality signals under TTE-specific anatomy and motion is incompletely demonstrated as a single integrated system in the source cluster reviewed here. Force regulation must remain safe in regions of poor visual feedback, including rib shadowing and acoustic dropout, which means the integration must reason about the reliability of the image-derived feedback in addition to its content.

### 4.3 View attainment versus view maintenance

Much of the navigation literature targets reaching a target view from an initial state [9-11]. Maintaining the view across cardiac cycles, respiratory excursions, patient motion, and slow coupling drift is a related but distinct control problem and is less extensively characterized than view attainment in the cluster reviewed here. The two regimes share perception-control machinery but impose different stability and disturbance-rejection requirements that the integration design must explicitly address.

### 4.4 Robustness under realistic acquisition disturbances

Anatomical variability, rib interference, dynamic acoustic coupling, respiratory motion, and acoustic dropout are central to real TTE acquisition but are often abstracted in simulation environments or held fixed in benchmarks [1, 3, 22]. The project does not claim that these disturbances have not been studied. It claims that they remain insufficiently resolved as an integrated closed-loop TTE acquisition problem under consistent acquisition-side endpoints, and that demonstrating graceful degradation across these disturbances is a defensible engineering contribution.

### 4.5 Staged validation with consistent acquisition-side endpoints

Sim-to-real transfer is being addressed through better physics-grounded simulators [21, 23, 24], and phantom and volunteer feasibility studies appear in the broader robotic ultrasound and cardiac-acquisition literature [2-4]. Existing systems motivate the proposed work while leaving room for staged validation focused on view attainment, view maintenance, time-to-view, quality stability under perturbation, perturbation recovery, and contact-force safety, evaluated consistently across computational, phantom, and healthy-volunteer stages. The project should be framed as staged validation, not clinical deployment, and each stage should be reported against the same set of acquisition-side endpoints.

These gaps are interrelated. The project does not need to resolve all of them to make a defensible contribution. It needs to demonstrate that closing the perception-control loop with real-time image-quality feedback and adaptive force-pose control improves acquisition-side endpoints for a defined subset of standard TTE views under progressively realistic conditions, evaluated against appropriate baselines.

## 5. Project-Specific Interpretation

The literature reviewed here positions the qualifying exam project in three ways.

First, the project is justified because the enabling pieces exist. Perception models for echocardiography, robotic ultrasound autonomy and force-pose control, learned probe-guidance approaches, cardiac-specific semi-autonomous acquisition, and physics-grounded ultrasound simulation are all available as method-space resources [1-4, 9, 22, 23]. The project does not need to invent any of these in isolation. Rhetorically, the proposal should not claim that "no perception model exists" or "no robotic ultrasound exists" because such claims are easily falsified and would weaken the proposal.

Second, the project remains novel because robust closed-loop integration under TTE-specific constraints is incompletely resolved. Existing robotic ultrasound systems address teleoperation, isolated subtasks, simpler anatomies, or constrained validation regimes [2-4, 6, 7]. Existing cardiac AI systems address disembodied interpretation [13-16]. The integration of real-time image-quality feedback with adaptive robotic force-pose control, evaluated under realistic cardiac acquisition disturbances and across staged validation, is the niche [1]. Naming the niche this narrowly is what makes it defensible.

Third, the contribution is bounded. The project is not a new foundation model, a new general-purpose robot policy, or an autonomous diagnostic agent. Foundation models, agentic clinical reasoning frameworks, VLA controllers, generalist humanoid policies, and differentiable simulators are treated as adjacent method space and future-facing context, not as required architecture. This is the method-space-versus-project-commitment distinction in operational form: the proposal can cite these systems as evidence of an active and advancing field without inheriting their assumptions, validation gaps, or scope ambitions. The project remains algorithm- and platform-agnostic at the baseline level, targets a defined subset of standard TTE views, and evaluates view quality, stability, and maintenance through acquisition-side engineering endpoints rather than through autonomous diagnosis or clinical-outcome metrics.

## 6. Claim Guardrails

### Claims this literature supports

- Robotic ultrasound autonomy, force-pose control, and contact-aware probe-tissue interaction are established research areas with mature substrates relevant to closed-loop acquisition [1-3, 7].
- Real-time perception for echocardiography exists and can supply structured signals usable as acquisition feedback, though its usability as a low-latency control signal must be evaluated under acquisition-time conditions [1, 8].
- Hybrid pose-force, impedance, and admittance control provide a mature physical substrate for compliant, safety-respecting probe interaction on deformable tissue [1, 2].
- Learned probe guidance and world models constitute an active and diverse method space for acquisition control [9-12].
- Cardiac-specific semi-autonomous acquisition is being actively pursued, and constrained-setting demonstrations exist [4, 5].
- Multimodal echocardiography models and agentic reasoning systems are advancing as adjacent method space for representation learning and image interpretation, but they do not close a perception-control loop [13-16].
- VLA models and generalist robot policies are future-facing context relevant to long-term embodied medical AI directions, not established solutions for safe TTE acquisition [17-20].
- Simulation, differentiable ultrasound rendering, and sim-to-real tools can support controlled development and ablation, but cannot by themselves establish real-world acquisition robustness or clinical validity [21-25].
- A staged validation plan (computational and benchtop, phantom, healthy volunteer feasibility) using consistent acquisition-side engineering endpoints is appropriate for a qualifying exam proposal in this area [1-3].
- The defensible project niche is the acquisition-side integration of real-time image-quality feedback with adaptive force-pose control for selected TTE views, evaluated through engineering endpoints under staged validation [1, 4].

### Claims this literature does not support

- Robotic ultrasound, autonomous ultrasound, or cardiac-specific autonomous acquisition is absent from the field.
- The project will replace sonographers, automate the complete echocardiography exam, or perform autonomous diagnosis.
- The project is ready for clinical deployment, regulatory clearance, or measured clinical-outcome endpoints.
- Foundation models, agentic clinical reasoning systems, or multimodal echocardiography models solve closed-loop acquisition.
- VLA models, generalist humanoid foundation policies, or any specific frontier architecture are required components, baseline architectures, or proven solutions for safe medical TTE acquisition.
- Simulation, differentiable rendering, or any vendor simulation platform, on its own, establishes clinical validity.
- Teleoperation or modern remote-ultrasound platforms are equivalent to closed-loop acquisition.
- Phantom or healthy-volunteer validation is equivalent to clinical deployment.
- The project will acquire all standard TTE views in all patients across all clinical settings.
- Any single existing system has solved the integration of closed-loop image-quality feedback with contact-aware force-pose control for robust TTE view attainment and maintenance under realistic in vivo constraints.

## 7. Implications for the Qualifying Exam Project

This methods note feeds several proposal-facing artifacts in `01_project_baseline/` and `04_proposal_development/`. The single sentence the proposal should be able to fall back on, anchored in this methods note, is: the literature establishes that many enabling technologies already exist, including robotic ultrasound systems, force-aware control, image-based perception, learned navigation, foundation models, and simulation tools, and the qualifying exam project is justified not because these fields are absent, but because robust closed-loop integration of real-time image-quality feedback with adaptive force-pose control for selected TTE views remains a bounded, defensible, acquisition-side engineering problem.

For the **central hypothesis**, the note constrains the hypothesis to integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views under realistic constraints. The hypothesis should remain algorithm-agnostic and should not commit the project to a particular policy class, perception architecture, simulation stack, or vendor platform.

For **significance**, this note grounds the technical-feasibility argument: enough of the enabling technical substrate exists for a bounded integration project to be plausible. Workforce, access, operator-dependence, and ergonomic-burden arguments belong in `03_literature/01_significance/` notes and should not be argued from this methods note.

For **innovation and the committee-facing novelty explanation**, the note supplies the answer to the predictable critique that "robotic ultrasound and cardiac AI already exist." The project's contribution is not the invention of any of these components. It is the bounded acquisition-side integration of real-time image-quality feedback with contact-aware force-pose control, evaluated through engineering endpoints under staged validation. Innovation language should be framed around bounded integration plus staged validation, not around being first.

For the **approach section**, the note suggests describing the perception-control loop in terms of function: a low-latency image-quality feedback signal driving adaptive force-pose control, with explicit treatment of contact compliance, respiratory excursion, rib interference, and acoustic dropout. Specific algorithms, simulators, and platforms should be named only as illustrative examples within a clearly bounded method space.

For **scope and non-goals**, the note reinforces that autonomous diagnosis, sonographer replacement, complete echocardiographic workflow automation, regulatory readiness, and clinical-outcome endpoints are out of scope. Foundation models, VLA controllers, generalist robot policies, and named differentiable simulators are out of scope as required architecture, although they may appear as method-space context.

For **staged validation**, the note suggests a chain of computational and benchtop, phantom, and healthy-volunteer feasibility stages, evaluated against a consistent set of acquisition-side endpoints (view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, contact-force safety, and repeatability). Simulation and differentiable rendering should be presented as development and ablation tools, not as stand-ins for phantom or volunteer data.

For **baseline comparisons**, baselines should be drawn from the same autonomy class, anatomy, and validation stage as the project. Echo-Robot [4] and the human-posture-plus-image-servo cardiac system [5] are the closest direct comparators in the methods space; comparisons should be made on acquisition-side endpoints under matched conditions, with explicit acknowledgement that both are constrained by their reported validation regimes. Disembodied diagnostic AI systems and generalist robot policies are not appropriate comparators because they target different problem classes.

For **follow-on literature organization**, this methods note is best treated as the technical-substrate source. The sibling landscape note in `03_literature/02_current_field/` carries the field map and niche definition; a future core-gap note in `03_literature/03_core_research_gap/` may carry the integration-gap argument in greater depth if the proposal needs a tighter explanation of why closed-loop TTE acquisition remains unresolved despite the building blocks summarized here.

## 8. Source Map

The source map below groups citations by claim cluster, not by section. Every major claim in Sections 2 through 5 should be traceable through this table. Background-only sources are surfaced explicitly so they do not quietly carry primary scientific claims.

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| TTE as a contact-rich perception-control problem | [1] | [2, 3] | — | Use to motivate the central hypothesis: TTE acquisition cannot be reduced to image classification; pose, force, and coupling must be regulated jointly. Anchor the contact-rich framing here. | [1] is a peer-reviewed review-style synthesis, appropriate for the framing claim. Avoid using [1] alone for absolute novelty claims; surveys [2, 3] should support, not replace, primary system evidence. |
| Robotic ultrasound autonomy and force-pose control | [2, 3] | [1, 7] | — | Use to argue that hybrid pose-force, impedance, and admittance control are mature substrates and that contact-aware control under deformable anatomy remains a defining engineering challenge. | [2, 3] are peer-reviewed reviews. They establish the field-level claim but do not by themselves establish TTE-specific robustness; do not import their generalizations as TTE-specific evidence. |
| Real-time image-quality feedback (perception adjacency) | [1] | [8] | — | Use to justify perception-derived signals as candidate inputs to closed-loop control while making clear that perception alone is not the project's contribution and that acquisition-time latency and stability remain to be evaluated. | [1] carries the spatial-and-temporal-perception story. [8] is a recent preprint and adjacent rather than a closed-loop demonstration; do not present it as proven control feedback. |
| Learned navigation and world-model probe guidance | [9] | [10-12, 21] | — | Use to demonstrate that the method space for learned acquisition policies is active and diverse and to position the project as integration work within that space rather than as architectural commitment. | [9] is peer-reviewed (CVPR 2025); [10-12] are preprints with limited independent replication. Treat as method space, not as benchmarked baselines. |
| Cardiac-specific semi-autonomous acquisition | [4] | [5] | — | Use as the closest adjacent prior-art cluster; position the project's contribution as bounded integration plus robustness rather than as the first cardiac robotic ultrasound system. | [4] is peer-reviewed but starts from manual probe placement and uses constrained validation. [5] is peer-reviewed but uses external posture priors before image-driven adjustment. Neither is a complete closed-loop TTE acquisition benchmark; do not present either as a solved baseline. |
| Foundation models and multimodal echo models (adjacent method space) | [15] | [13, 14, 16] | — | Use as adjacent evidence that semantic representation learning for echocardiography is advancing; explicitly distinguish disembodied interpretation from embodied acquisition. Apply the method-space-versus-project-commitment framing on first mention. | High risk of overreach. [15] is peer-reviewed; [13, 16] are preprints; [14] is published but in the diagnostic-interpretation domain. Do not import diagnostic claims as evidence for acquisition control. |
| VLA models and generalist robot policies (future-facing context) | — | [17-20] | — | Use only to acknowledge that VLA and generalist robot learning are an active method space; explicitly state that they are not project commitments and that medical TTE acquisition is not a benchmarked task for these systems. | All sources are arXiv preprints, including broad surveys. These should support, not carry, any claim. Generalist VLAs are benchmarked on non-medical tasks; do not import their performance numbers as evidence for medical acquisition. |
| Simulation, differentiable rendering, and sim-to-real | [22] | [21, 23-25] | [BG1] | Use to argue that physics-grounded simulation is becoming usable for synthetic-data generation and ablation. Frame simulation as supporting staged validation, not as replacing it or establishing clinical validity. | [22] is a peer-reviewed review. [21, 23-25] are preprints with internal validation in their own methods papers; do not treat differentiable rendering as evidence of clinical realism. [BG1] is vendor documentation only. |
| Staged validation and acquisition-side robustness | [1-3] | [4] | — | Use to justify staged validation logic and the consistent-endpoints framing across computational, phantom, and volunteer stages. | The source cluster reviewed here does not yet establish a full staged progression for closed-loop TTE acquisition under consistent acquisition-side endpoints; this is the project's contribution rather than an inherited result. |
| Remaining closed-loop integration gap (synthesis) | [1-3] | [4, 9, 13-16, 21, 23] | — | Use as the proposal's central claim that integration under realistic TTE constraints remains incompletely resolved and is the project's defensible niche. | Avoid all-encompassing gap claims. The gap is integration under realistic TTE acquisition constraints, not the absence of any single component. |

## 9. References

References are numbered in first-use order through the body of the note. They are grouped by source type so that proposal claims are not accidentally supported by weaker or less directly relevant material. Preprints, broad VLA surveys, and vendor documentation are explicitly flagged so that they are used as supporting or background material rather than as primary scientific evidence.

**Peer-reviewed journal articles and reviews**

[1] Han, Y., Wen, P., Liu, Z., Yi, R., Chen, Y., & Cao, S. (2026). *From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography.* Ultrasound in Medicine & Biology. https://doi.org/10.1016/j.ultrasmedbio.2025.12.007

[2] Munir, K., Al-Battal, A. F., Alsheghri, A., Becher, H., Noga, M., & Punithakumar, K. (2025). *A Survey of Autonomous Robotic Ultrasound Scanning Systems.* IEEE Access, 13, 103178-103197. https://doi.org/10.1109/ACCESS.2025.3574464

[3] Qin, Y., Dang, L., Ren, F., Li, Z., Duan, L., Wang, H., & Han, J. (2026). *A Review and Perspective of Techniques for Autonomous Robotic Ultrasound Acquisitions.* Sensors, 26(7), 2081. https://doi.org/10.3390/s26072081

[4] Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025). *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316. https://doi.org/10.1109/TMRB.2025.3590471

[5] (2024). *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* Frontiers in Robotics and AI, Article 1383732. https://doi.org/10.3389/frobt.2024.1383732 [Author list not fully resolved in available metadata.]

[6] Monsky, W. L., James, R. C., Krishnan, A. U., & Seslar, S. P. (2025). *Remote and Telerobotic Ultrasound Imaging.* Methodist DeBakey Cardiovascular Journal, 21(5), 60-70. https://doi.org/10.14797/mdcvj.1645

[7] Ning, G.-Z., Zhang, X., & Liao, H. (2021). *Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning.* IEEE Transactions on Biomedical Engineering, 68(9), 2787-2797. https://doi.org/10.1109/TBME.2021.3054413

[14] Christensen, M., Vukadinovic, M., Yuan, N., & Ouyang, D. (2024). *Vision-language foundation model for echocardiogram interpretation* (EchoCLIP). Peer-reviewed publication; venue likely Nature Medicine. https://pmc.ncbi.nlm.nih.gov/articles/PMC11108770/ [Exact issue and pagination metadata not fully resolved in available source materials.]

[15] Kim, S., Jin, P., Song, S., Chen, C., Li, Y., Ren, H., Li, X., Liu, T., & Li, Q. (2025). *EchoFM: Foundation Model for Generalizable Echocardiogram Analysis.* IEEE Transactions on Medical Imaging, 44(10), 4049-4062. https://doi.org/10.1109/TMI.2025.3580713

[22] Solano-Cordero, C. M., Encina-Baranda, N., Pérez-Liva, M., & Herraiz, J. L. (2025). *Recent Advances in B-Mode Ultrasound Simulators.* Applied Sciences, 15(23), 12535. https://doi.org/10.3390/app152312535

**Peer-reviewed conference papers**

[9] Yue, Y., Wang, Y., Jiang, H., Liu, P., Song, S., & Huang, G. (2025). *EchoWorld: Learning Motion-Aware World Models for Echocardiography Probe Guidance.* In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2025). https://openaccess.thecvf.com/content/CVPR2025/papers/Yue_EchoWorld_Learning_Motion-Aware_World_Models_for_Echocardiography_Probe_Guidance_CVPR_2025_paper.pdf (arXiv companion: https://doi.org/10.48550/arXiv.2504.13065)

**Preprints and accepted preprint/conference records requiring cautious use**

[8] Munim, A., Fallahpour, A., Szasz, T., Attarpour, A., Jiang, R., Sooriyakanthan, B., Sooriyakanthan, M., Whitney, H., Slivnick, J., Rubin, B., Tsang, W., & Wang, B. (2026). *EchoJEPA: A Latent Predictive Foundation Model for Echocardiography.* arXiv:2602.02603. https://doi.org/10.48550/arXiv.2602.02603

[10] Wang, T., Jiang, H., Li, C., Wang, D., Tang, Y., Sun, Z., Deng, Y., Song, S., & Huang, G. (2026). *UltraStar: Semantic-Aware Star Graph Modeling for Echocardiography Navigation.* arXiv:2603.01461. https://doi.org/10.48550/arXiv.2603.01461

[11] Zhang, Y., Hou, Y., Li, L., Qin, Z., Liu, Y., & Yao, Y. (2026). *SonoSelect: Efficient Ultrasound Perception via Active Probe Exploration.* arXiv:2604.05933. https://doi.org/10.48550/arXiv.2604.05933

[12] Li, K., Gao, J., & Wang, D. (2026). *DAISS: Phase-Aware Imitation Learning for Dual-Arm Robotic Ultrasound-Guided Interventions.* arXiv:2603.07663. Listed as accepted for ICLR 2026. https://doi.org/10.48550/arXiv.2603.07663

[13] Christensen, M., Vukadinovic, M., Yuan, N., & Ouyang, D. (2023). *Multimodal Foundation Models For Echocardiogram Interpretation.* arXiv:2308.15670. https://doi.org/10.48550/arXiv.2308.15670

[16] O'Sullivan, J. W., Asadi, M., Elbe, L., Chaudhari, A., Nedaee, T., Haddad, F., Salerno, M., Fei-Fei, L., Adeli, E., Arnaout, R., & Ashley, E. A. (2026). *MARCUS: An Agentic, Multimodal Vision-Language Model for Cardiac Diagnosis and Management.* arXiv:2603.22179. https://doi.org/10.48550/arXiv.2603.22179

[17] Sapkota, R., Cao, Y., Roumeliotis, K. I., & Karkee, M. (2025). *Vision-Language-Action Models: Concepts, Progress, Applications and Challenges.* arXiv:2505.04769. https://doi.org/10.48550/arXiv.2505.04769

[18] Bjorck, J., Castañeda, F., Cherniadev, N., Da, X., Ding, R., Fan, L. J., Fang, Y., Fox, D., Hu, F., Huang, S., Jang, J., Jiang, Z., Kautz, J., Kundalia, K., Lao, L., Li, Z., Lin, Z., Lin, K., Liu, G., Llontop, E., Magne, L., Mandlekar, A., Narayan, A., Nasiriany, S., Reed, S., Tan, Y. L., Wang, G., Wang, Z., Wang, J., Wang, Q., Xiang, J., Xie, Y., Xu, Y., Xu, Z., Ye, S., Yu, Z., Zhang, A., Zhang, H., Zhao, Y., Zheng, R., & Zhu, Y. (2025). *GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.* NVIDIA technical report / arXiv:2503.14734. https://doi.org/10.48550/arXiv.2503.14734

[19] Xiang, T.-Y., Jin, A.-Q., Zhou, X.-H., Gui, M.-J., Xie, X.-L., Liu, S.-Q., Wang, S.-Y., Duan, S.-B., Xie, F.-C., Wang, W.-K., Wang, S.-C., Li, L.-Y., Tu, T., & Hou, Z.-G. (2025). *Parallels Between VLA Model Post-Training and Human Motor Learning: Progress, Challenges, and Trends.* arXiv:2506.20966. https://doi.org/10.48550/arXiv.2506.20966

[20] Wang, F., Zhou, P., Qi, J., Lyu, S., Navarro-Alarcon, D., & Guo, G. (2026). *Think Proprioceptively: Embodied Visual Reasoning for VLA Manipulation.* arXiv:2602.06575. https://doi.org/10.48550/arXiv.2602.06575

[21] Li, J., Uddin, M. M. E., Howe, R. D. J., & Fan, R. E. (2023). *Style Transfer Enabled Sim2Real Framework for Efficient Learning of Robotic Ultrasound Image Analysis Using Simulated Data.* arXiv:2305.09169. https://doi.org/10.48550/arXiv.2305.09169

[23] Duelmer, F., Azampour, M. F., & Navab, N. (2025). *UltraRay: Full-Path Ray Tracing for Enhancing Realism in Ultrasound Simulation.* arXiv:2501.05828. Companion record at MICCAI 2025. https://doi.org/10.48550/arXiv.2501.05828

[24] Bertramo, N., Duguey, G., & Gopalakrishnan, V. (2025). *DiffUS: Differentiable Ultrasound Rendering from Volumetric Imaging.* arXiv:2508.06768. Accepted for MICCAI ASMUS 2025. https://doi.org/10.48550/arXiv.2508.06768

[25] Urrea, S., Basarab, A., Liebgott, H., & Arguello, H. (2026). *End-to-end optimization of sparse ultrasound linear probes.* arXiv:2603.29014. https://doi.org/10.48550/arXiv.2603.29014

**Background-only sources (not used to support primary scientific claims)**

These sources establish that a broader vendor and developer ecosystem exists around closed-loop robotic TTE acquisition. They are listed for traceability and to acknowledge the surrounding method space. They do not carry primary scientific claims in this note.

[BG1] *Isaac for Healthcare.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only. https://developer.nvidia.com/isaac/healthcare

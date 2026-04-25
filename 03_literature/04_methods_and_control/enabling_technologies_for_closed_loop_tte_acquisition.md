# Enabling Technologies for Closed-Loop Robotic TTE Acquisition

**Suggested file name:** `enabling_technologies_for_closed_loop_tte_acquisition.md`

**Suggested location:** `03_literature/04_methods_and_control/`

**Document role:** Methods and control literature note. Reviews the perception, control, learned navigation, foundation-model, and simulation method space surrounding closed-loop robotic transthoracic echocardiography (TTE) acquisition, and identifies the integration gaps that remain before these technologies can support reliable diagnostic-quality view attainment and maintenance under realistic acquisition constraints.

**Project anchor:** Supports the central hypothesis that integrating real-time image-quality feedback into adaptive robotic force-pose control will enable more reliable closed-loop attainment and maintenance of a defined subset of standard TTE views, evaluated through acquisition-side engineering endpoints under staged validation.

**This note is not:** a general survey of robotic ultrasound, a survey of cardiac AI, an architectural commitment to any named foundation model, vision-language-action (VLA) controller, differentiable simulator, or vendor platform, or a roadmap toward fully autonomous clinical echocardiography. It is also not a duplicate of the sibling landscape note `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md`.

**This note is:** a project-specific review of enabling perception, control, learned navigation, foundation-model context, VLA context, simulation, and validation methods, organized by technical role inside a closed-loop acquisition system, that distinguishes what the literature establishes from the integration gaps the qualifying exam project addresses.

---

## 1. Purpose of This Literature Note

This note exists to make the technical method space around closed-loop robotic TTE acquisition tractable for proposal writing. Its source cluster covers ultrasound perception models for echocardiography, robotic ultrasound control, learned probe guidance and world models, multimodal echocardiography foundation models and agentic reasoning systems as adjacent context, VLA controllers as surrounding method space, and simulation and differentiable rendering as supports for staged validation. Each technology class is evaluated by its potential role in real-time perception-control coupling under realistic acquisition constraints, not by its standalone analytic, robotic, or generative merits. The note assumes the field-level mapping established in the sibling landscape note and concentrates on what each technical class contributes to, or fails to contribute to, an integrated acquisition system.

## 2. Project-Relevant Takeaway

Recent advances in deep learning for echocardiography, robotic ultrasound control, world-model-based probe guidance, multimodal echocardiography models, and physics-informed ultrasound simulation have made closed-loop robotic TTE acquisition technically plausible without requiring the project to invent any of these technologies in isolation [1, 2, 9]. The unresolved problem is not the absence of enabling components. It is the reliable integration of real-time image-quality feedback with adaptive robotic force-pose control for a defined subset of standard TTE views under realistic cardiac acquisition constraints, including respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling [1, 3]. This integration gap, evaluated through acquisition-side engineering endpoints under staged validation, is the niche the qualifying exam project occupies. The contribution is bounded to acquisition-side view attainment and maintenance and remains algorithm and platform agnostic at the baseline level.

## 3. What This Literature Establishes

This section is organized by the technical function each technology class plays in a closed-loop acquisition system rather than by chronology or by individual systems. The aim is to identify what the literature already supports and to name the surrounding method space without committing the project to any one architecture.

### 3.1 TTE acquisition is a contact-rich perception-control problem

Diagnostic TTE acquisition is fundamentally a coupled perception-control problem on a compliant, moving thorax, not an image-classification problem. View quality depends on the simultaneous regulation of probe pose, contact force, and acoustic coupling while the underlying anatomy is in continuous cardiac and respiratory motion [1]. Acoustic coupling is non-linear in contact force: insufficient pressure produces signal dropout, while excessive pressure introduces tissue deformation, patient discomfort, and rib shadowing [1, 3]. Maintaining a usable acoustic window therefore requires continuous, coordinated management of pose and contact state at control-loop rates, which software-only image analysis cannot supply.

This distinction matters because much of the cardiac AI literature targets disembodied interpretation, in which a model receives a curated image stream and produces a diagnostic output [13, 14, 15]. That work is valuable but addresses a different problem class. The acquisition problem requires an integrated perception-control loop in which image-derived signals drive physical adjustments and in which image quality itself is a function of the controller's behavior. Teleoperated cardiac ultrasound platforms, although technically mature, do not by themselves close this loop because they preserve the requirement for continuous remote operator input rather than autonomously regulating pose and force from image feedback [6].

### 3.2 Real-time perception can provide image-quality feedback, but offline performance is not enough

For closed-loop acquisition, perception serves as a feedback signal rather than as a terminal diagnostic output. The relevant question is whether perception can supply a stable, low-latency, control-relevant quality signal under acquisition-time conditions, not whether it can analyze curated study clips post hoc.

Convolutional architectures including ResNet, U-Net, DeepLab, and Mask R-CNN provided the first generation of TTE perception models capable of standard view classification and chamber segmentation [1]. These spatial models perform well on static, high-quality frames but degrade on noisy, artifact-laden ultrasound, and frame-by-frame inference produces unstable outputs that are inadequate as a control signal [1]. View-quality scoring as control feedback therefore requires temporal stability, not only per-frame accuracy.

Spatio-temporal modeling has emerged as a partial answer. 3D convolutional networks, recurrent architectures including LSTM and GRU, and ultrasound video transformers aggregate information across the cardiac cycle, allowing the network to infer obscured boundaries from preceding and subsequent frames and to track structures across systolic and diastolic phases [1]. Self-attention-based video models have shown gains for sequence-level tasks such as beat-to-beat ejection-fraction estimation [1]. Self-supervised foundation-style predictive models such as EchoJEPA explore latent pretraining as a route to more transferable echocardiography representations [8].

Two limitations are central for closed-loop control. First, computational cost: video transformers and large temporal models can have inference latency that exceeds the bandwidth required for tight perception-control coupling under cardiac motion [1]. Second, temporal generalization: most temporal models are trained on curated, post-hoc study clips rather than on noisy, mid-acquisition data, so their behavior under partial acoustic windows, respiratory excursion, and probe-induced perturbations is not well characterized. For the project, perception methods are useful to the extent that they can supply a stable, low-latency, control-relevant quality signal under acquisition-time conditions, and that property must be evaluated, not assumed.

### 3.3 Robotic ultrasound control provides the physical substrate for closed-loop acquisition

Acquisition control couples the perception signal to physical actuation. The relevant control framework regulates probe pose and contact force jointly, since either dimension alone is insufficient for view attainment and maintenance.

Image-based and pose-based visual servoing approaches treat a perception output, typically a view-quality or confidence score, as a control objective and adjust the probe's six-degree-of-freedom pose to climb the score gradient [1]. Hybrid pose-force strategies extend this by partitioning task-space directions: position is regulated along directions where geometry dominates, while force is regulated along directions where contact compliance dominates [1, 2]. Impedance and admittance control allow the robot to behave as a tunable mass-spring-damper, compliantly absorbing patient motion such as respiratory excursion rather than rigidly enforcing a trajectory [1]. These low-level loops typically run at frequencies well above perception inference, providing the safety substrate on which slower image-driven adjustments are layered [1].

Empirical work has characterized the parabolic relationship between contact force and image confidence: quality is poor at low force due to coupling loss and poor at high force due to shadowing and tissue deformation, with an interior optimum that varies across patients and views [1]. Reinforcement learning has been explored as one route to learning this relationship without hand-tuned heuristics, with reported feasibility on autonomic robotic ultrasound platforms [7]. Visual servoing has been combined with external posture recognition for cardiac applications, supporting initial coarse alignment before fine ultrasound-driven adjustment [5]. Survey work confirms that contact-aware control under deformable patient anatomy remains a defining challenge for autonomous robotic ultrasound rather than a solved subproblem [2, 3].

A key constraint for closed-loop TTE acquisition is the temporal misalignment between perception inference and physical actuation. If the perception pipeline supplies feedback at rates substantially below those required to track cardiac and respiratory motion, the controller acts on stale observations, producing compounding tracking error and inappropriate force responses [1]. The project's control framing therefore treats perception latency, not only perception accuracy, as a first-order design constraint.

### 3.4 Learned probe guidance and world models are active method space

Beyond classical visual servoing, several recent systems treat probe guidance as a learned policy problem. These systems are useful as illustrative examples of distinct method directions for acquisition control, not as required project commitments.

EchoWorld trains a motion-aware world model on large-scale ultrasound data using masked anatomical-volume prediction, explicitly modeling the causal relationship between six-degree-of-freedom probe kinematics and subsequent visual changes [9]. By learning how specific probe adjustments alter acoustic shadowing and anatomical visibility, world models of this form may reduce the dependence of guidance policies on noisy raw demonstration trajectories. UltraStar approaches the demonstration-noise problem differently, abandoning sequential trajectory regression in favor of an anchor-based topological "Star Graph" that treats historical scanning keyframes as spatial references and enforces geometric constraints between the current view and learned anchors [10]. SonoSelect formulates ultrasound acquisition as active perception under a partially observable Markov decision process, fusing sequential 2D slices into a 3D spatial memory and selecting the next-best-view to maximize anatomical coverage and resolve occlusions [11]. DAISS introduces phase-aware imitation learning with a dynamic mask loss for bimanual ultrasound-guided interventions, shifting representational focus across phases of a procedure [12].

Each of these systems demonstrates a distinct facet of acquisition control: causal motion modeling, geometry-grounded localization, active perception under uncertainty, and phase-aware policy structure. Style-transfer Sim2Real frameworks for robotic ultrasound image analysis show that synthetic-to-real adaptation is feasible for some perception subtasks, though not yet end-to-end for closed-loop control [21]. Echo-Robot and related semi-autonomous platforms illustrate that integrated AI-and-robotics cardiac acquisition is being pursued in parallel by multiple groups, with most current systems sitting at conditional or supervised autonomy levels [4].

The relevant takeaway is that the method space for learned probe guidance is active and diverse, but no single architecture has demonstrated robust closed-loop attainment and maintenance of a defined subset of standard TTE views under the full set of realistic cardiac acquisition constraints. The project's contribution is positioned within this method space rather than as a commitment to any one approach.

### 3.5 Multimodal foundation models and VLA models are relevant but bounded

Multimodal echocardiography foundation models, agentic reasoning systems, and VLA models represent the most aspirational part of the surrounding method space. Their relevance to closed-loop robotic TTE acquisition should be carefully bounded as enabling context, not project commitment.

Vision-language models for echocardiography align ultrasound video with clinical text reports through contrastive pretraining and demonstrate zero-shot capabilities on diagnostic tasks such as ejection-fraction estimation and device identification [13, 14]. EchoFM uses a spatio-temporal masking strategy adapted to periodic cardiac patterns to support generalizable echocardiogram analysis [15]. Agentic systems such as MARCUS orchestrate specialized vision-language experts across echocardiography, ECG, and CMR and target hallucination-resistant clinical reasoning [16]. These systems are notable, but they are disembodied. They consume image and signal streams and produce textual or symbolic outputs. They do not actuate a probe and do not close a perception-control loop. Their relevance to the project is as adjacent evidence for future semantic perception or downstream view-quality assessment, not as components the project depends on.

VLA models extend this lineage by mapping images, text, and proprioceptive state to continuous motor commands [17]. Generalist systems such as GR00T N1 combine large vision-language backbones with diffusion-transformer action heads and demonstrate cross-embodiment generalization across non-medical tasks [18]. Reviews and post-training analyses suggest that VLA performance depends heavily on action representation, latency-aware deployment, and proprioceptive grounding [19, 20]. For closed-loop robotic TTE acquisition, VLA architectures represent one possible future direction for learning perception-action mappings, but their relevance depends on whether they can meet the latency, safety, contact-force, and validation requirements of ultrasound control. The contact-rich, force-sensitive, low-latency requirements of TTE acquisition differ substantially from the manipulation tasks on which generalist VLAs have been benchmarked, and the qualifying exam project does not require commitment to a VLA architecture. Treating VLA controllers as method space rather than as required project architecture is the appropriate framing.

A final clarification: multimodal reasoning models may inform future semantic image assessment, but the project remains focused on acquisition control rather than autonomous diagnostic reasoning. Disembodied diagnostic AI and embodied acquisition control are distinct problem classes, and the project addresses the latter.

### 3.6 Simulation and differentiable ultrasound rendering can support staged validation

Simulation and synthetic data are relevant to the project as supports for staged validation, not as substitutes for it.

Acquiring large robot-executed ultrasound datasets on human subjects is constrained by ethics, cost, and data privacy [21], so much of the recent learned-control literature relies on simulation. A related line of work targets the physical fidelity of ultrasound rendering. Reviews of B-mode simulators document the longstanding limitations of GAN-based or geometric slicing approaches, which fail to capture acoustic shadowing, multi-path reverberation, and speckle realistically [22]. UltraRay introduces full-path ray tracing modeling acoustic reflection and transmission through heterogeneous tissue within a differentiable framework, enabling gradients to flow from simulated images back to environment and kinematic parameters [23]. DiffUS formulates wave propagation as sparse linear systems for fast differentiable rendering from volumetric imaging [24]. End-to-end differentiable optimization of probe geometry has also been demonstrated for sparse linear arrays, indicating that differentiable acoustic simulation is becoming a usable tool rather than a speculative one [25]. Vendor and developer platforms such as NVIDIA Isaac for Healthcare provide integrated simulation, synthetic-data generation, and edge-deployment infrastructure as enabling context, although they are not treated here as primary scientific evidence.

Differentiable and physics-informed ultrasound simulation may support synthetic-data generation, controlled policy development, and acquisition-side ablation studies. Phantom and human feasibility testing remain necessary, however, because simulation cannot by itself establish real-world acquisition robustness. This aligns with the project's staged validation logic, which moves from computational and benchtop modeling, to phantom validation, to healthy volunteer feasibility under defined acquisition-quality criteria. Each stage exposes the system to constraints absent in earlier ones, including realistic compliant tissue mechanics, rib interference, respiratory excursion, and inter-subject anatomical variability.

## 4. What Remains Unresolved for This Project

The preceding evidence supports the claim that the underlying technologies exist. What remains unresolved are the integration conditions specific to closed-loop TTE acquisition. The unresolved problems below are framed narrowly, are tied to the central hypothesis, and are not claims that no prior work exists.

### 4.1 Latency-aware perception for control

Most echocardiography perception models are evaluated for analytic accuracy on curated, post-hoc clips rather than for stable, low-latency feedback under acquisition-time conditions [1, 8]. Reliable closed-loop control requires quality signals that are temporally consistent across cardiac and respiratory motion and that arrive at rates compatible with safe force-pose adjustment. Demonstrating that a perception module produces strong offline analytic performance does not demonstrate that it produces a usable control signal during acquisition.

### 4.2 Contact-aware integration of image feedback and force regulation

Hybrid pose-force control, impedance and admittance control, and image-quality scoring exist as individually mature components [1, 2, 3]. Their tight coupling to learned image-quality signals under TTE-specific anatomy and motion has not been robustly demonstrated as a single integrated system. Force regulation must remain safe in regions of poor visual feedback, including rib shadowing and acoustic dropout, which means the integration must reason about the reliability of the image-derived feedback in addition to its content.

### 4.3 View attainment versus view maintenance

Much of the navigation literature targets reaching a target view from an initial state [9, 10, 11]. Maintaining the view across cardiac cycles, respiratory excursions, patient motion, and slow coupling drift is a related but distinct control problem and is less well characterized than view attainment. The two regimes share perception-control machinery but impose different stability and disturbance-rejection requirements that the integration design must explicitly address.

### 4.4 Robustness under realistic acquisition disturbances

Anatomical variability, rib interference, dynamic acoustic coupling, respiratory motion, and acoustic dropout are central to real TTE acquisition but are often abstracted in simulation environments or held fixed in benchmarks [1, 3, 22]. The project does not claim that these disturbances have not been studied. It claims that they remain insufficiently resolved as an integrated closed-loop TTE acquisition problem under consistent acquisition-side endpoints, and that demonstrating graceful degradation across these disturbances is a defensible engineering contribution.

### 4.5 Staged validation with consistent acquisition-side endpoints

Sim-to-real transfer is being addressed through better physics-grounded simulators [21, 23, 24], and phantom and volunteer feasibility studies appear in the broader robotic ultrasound literature [2, 3, 4]. No published TTE system, however, has demonstrated a full progression from computational and benchtop modeling, through phantom validation, to healthy volunteer feasibility within a single closed-loop acquisition framework using consistent acquisition-side engineering endpoints. The project should be framed as staged validation, not clinical deployment, and each stage should be reported against the same set of view-attainment, view-maintenance, quality-stability, and force-safety endpoints.

These gaps are interrelated. The project does not need to resolve all of them to make a defensible contribution. It needs to demonstrate that closing the perception-control loop with real-time image-quality feedback and adaptive force-pose control improves view attainment and maintenance for a defined subset of standard TTE views under progressively realistic conditions, evaluated against appropriate baselines.

## 5. Project-Specific Interpretation

The literature reviewed here positions the qualifying exam project in three ways.

First, the project is justified because the enabling pieces exist. Perception models for echocardiography, robotic ultrasound control strategies, learned probe-guidance approaches, and physics-grounded ultrasound simulation are all available as method-space resources [1, 2, 3]. The project does not need to invent any of these in isolation. This is an important rhetorical move: the proposal should not claim that "no perception model exists" or "no robotic ultrasound exists" because such claims are easily falsified and would weaken the proposal.

Second, the project remains novel because robust integration under TTE-specific constraints remains unresolved. Existing robotic ultrasound systems address teleoperation, isolated subtasks, simpler anatomies, or simulation-only conditions [2, 3, 4, 6]. Existing cardiac AI systems address disembodied interpretation [13, 14, 15, 16]. The integration of real-time image-quality feedback with adaptive robotic force-pose control, evaluated under realistic cardiac acquisition disturbances and across staged validation, is the niche [1]. Naming the niche this narrowly is what makes it defensible.

Third, the contribution is bounded. The project is not a new foundation model, a new general-purpose robot policy, or an autonomous diagnostic agent. Frontier systems including multimodal echocardiography models, agentic clinical reasoning frameworks, VLA controllers, and differentiable simulators are treated as enabling context and surrounding method space, not as required architecture. This is the method-space-versus-project-commitment distinction in operational form: the proposal can cite these systems as evidence of an active and advancing field without inheriting their assumptions, validation gaps, or scope ambitions. The project remains algorithm and platform agnostic at the baseline level, targets a defined subset of standard TTE views, and evaluates acquisition-side engineering endpoints rather than clinical outcomes.

## 6. Claim Guardrails

The bullets below state what the proposal can and cannot safely claim from this source cluster. They are derived from the evidence reviewed in Sections 3 and 4 and are intended to be checked directly against the project's allowed and forbidden language.

### Claims this literature supports

- Perception, robotic control, learned navigation, and simulation methods relevant to closed-loop TTE acquisition already exist as an active and advancing method space.
- TTE acquisition is a contact-rich, force-sensitive, real-time control problem in which probe pose, contact force, and acoustic coupling must be regulated jointly.
- Real-time image-quality feedback is a plausible control signal, but its usability must be evaluated under acquisition-time conditions, not only on curated post-hoc clips.
- Hybrid pose-force, impedance, and admittance control provide a mature physical substrate for compliant, safety-respecting probe interaction.
- Existing methods motivate, but do not by themselves implement, a closed-loop acquisition system that integrates real-time image-quality feedback with adaptive force-pose control under realistic TTE constraints.
- The defensible project gap is integration under realistic TTE acquisition constraints, not invention of every underlying technology.
- Simulation, including differentiable ultrasound rendering, can support controlled development and ablation but cannot, by itself, establish real-world acquisition robustness.
- Staged validation across computational and benchtop, phantom, and healthy volunteer feasibility is the appropriate evaluation logic for this project.

### Claims this literature does not support

- That fully autonomous clinical echocardiography is solved or near-solved.
- That this project will replace sonographers or provide autonomous diagnostic interpretation.
- That foundation models, including multimodal echocardiography models or agentic clinical reasoning systems, solve closed-loop acquisition.
- That VLA models, generalist humanoid foundation policies, or any specific frontier architecture are required components of the project.
- That simulation, differentiable rendering, or NVIDIA Isaac, on its own, establishes clinical validity.
- That teleoperation, including modern remote-ultrasound platforms, is equivalent to closed-loop acquisition.
- That phantom or healthy-volunteer validation is equivalent to clinical deployment.
- That the project will acquire all standard TTE views in all patients across all clinical settings.
- That the project will demonstrate clinical-outcome endpoints during the qualifying exam horizon.

## 7. Implications for the Qualifying Exam Project

This section translates the literature into concrete commitments for downstream proposal sections and should feed directly into `01_project_baseline/central_hypothesis.md`, `01_project_baseline/scope_and_non_goals.md`, and the relevant drafts in `04_proposal_development/`.

**Central hypothesis framing.** The literature allows the proposal to argue that closed-loop robotic TTE acquisition is technically plausible because enabling perception, control, learning, and simulation methods exist, while preserving the claim that robust diagnostic-quality acquisition under realistic constraints is not yet solved. The hypothesis should foreground the integration of real-time image-quality feedback with adaptive force-pose control as the engineered novelty, not the invention of any individual component.

**Specific aims.** The aims should map onto the unresolved gaps in Section 4. Aim-level structure should distinguish view attainment from view maintenance, treat perception latency and force-pose coupling as first-order design constraints, and articulate robustness conditions as testable endpoints rather than as background motivations. The aims should not commit to any named architecture as a baseline.

**Significance and innovation language.** Significance should rest on workforce, access, and operator-dependence arguments documented in the project's significance notes, not duplicated here. Innovation should rest on the integration framework and on the staged-validation logic, not on the use of any specific frontier system. The innovation argument should explicitly use the method-space-versus-project-commitment distinction so that surrounding literature strengthens rather than constrains the proposal.

**Approach section.** The approach should describe the perception-control loop in terms of function: a low-latency image-quality feedback signal driving adaptive force-pose control, with explicit treatment of contact compliance, respiratory excursion, rib interference, and acoustic dropout. Specific algorithms, simulators, and platforms should be named only as illustrative examples within a clearly bounded method space.

**Validation strategy.** Validation should be framed as staged: computational and benchtop modeling, phantom validation under TTE-relevant geometry, and healthy volunteer feasibility. Each stage should report against a consistent set of acquisition-side endpoints, including view attainment, view maintenance, image-quality stability across cardiac and respiratory cycles, force safety, and graceful degradation under disturbances. Simulation should be presented as a development and ablation tool, not as a stand-in for phantom or volunteer data.

**Baseline comparisons.** Baselines should be drawn from the same autonomy class, anatomy, and validation stage as the project. Comparing closed-loop acquisition against teleoperated systems or against disembodied diagnostic AI is methodologically inappropriate and should be flagged in the project's baseline document. Where directly comparable systems are scarce, the proposal should describe its own ablations and disturbance studies as the meaningful comparison.

**Scope and non-goals.** The literature reinforces, but does not modify, the existing scope boundaries: a defined subset of standard TTE views, acquisition-side engineering endpoints, shared or bounded autonomy under human oversight, and staged validation rather than clinical deployment. This note should be cited from `scope_and_non_goals.md` as the source for the method-space-versus-project-commitment language used elsewhere in the proposal.

## 8. Source Map

The table below groups sources by claim cluster. Every major claim in Sections 2 through 5 should be traceable through this table. Background-only sources are listed in the rightmost column and are not used as primary support for any claim. The caution column flags thin evidence, indirect adjacency, single-source dependencies, or contested interpretations.

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| TTE as a contact-rich acquisition and control problem | [1] | [2, 3] | BG1 | Use to motivate the central hypothesis: TTE acquisition cannot be reduced to image classification; pose, force, and coupling must be regulated jointly. | Claim rests heavily on a single foundational synthesis source. Supporting surveys generalize across robotic ultrasound rather than focusing on cardiac. |
| Robotic ultrasound autonomy and force-pose control | [2, 3] | [1, 4, 5, 6, 7] | BG1, BG2 | Use to argue that hybrid pose-force, impedance, and admittance control are mature substrates and that contact-aware control under deformable anatomy remains a defining challenge. | Some primary citations are review articles; care needed not to overstate empirical performance from review-level claims. |
| Real-time perception and image-quality feedback | [1] | [8] | BG3 | Use to argue that perception models for echocardiography exist but require evaluation under acquisition-time latency and stability conditions. | Spatial-and-temporal-perception story leans heavily on a single source [1]. EchoJEPA is recent and adjacent rather than a direct closed-loop demonstration. |
| Learned navigation and world-model probe guidance | [9, 10, 11, 12] | [4, 21] | — | Use to demonstrate that the method space for learned acquisition policies is active and diverse and to position the project as integration work within that space rather than an architectural commitment. | Each system is recent; few have been independently replicated. Treat as method space, not as benchmarked baselines. |
| Multimodal foundation models for echocardiography | [13, 14, 15] | [16] | BG4 | Use as adjacent evidence that semantic echocardiography models exist; explicitly distinguish disembodied interpretation from embodied acquisition. | High risk of overreach. These are diagnostic-interpretation systems, not acquisition controllers. Always use the method-space-versus-project-commitment framing on first mention. |
| Agentic clinical reasoning | [16] | [13, 14] | BG4 | Use to acknowledge agentic multimodal systems as enabling context for future semantic perception, not as project components. | Single-source primary citation; agentic claims rest on recent preprint-level evidence. Do not import claims of clinician-level reasoning into the proposal. |
| VLA models and embodied policy learning | [17, 18] | [19, 20] | BG5, BG6 | Use to acknowledge VLA controllers as a possible future direction for perception-action mapping, while emphasizing latency, safety, force, and validation gaps relative to TTE. | Generalist VLAs are benchmarked on non-medical tasks. Do not import their performance numbers as evidence for medical acquisition. |
| Simulation, differentiable rendering, and sim-to-real | [22, 23, 24, 25] | [21] | BG2, BG7 | Use to argue that physics-grounded simulation is becoming usable for synthetic-data generation and ablation. Frame simulation as supporting staged validation, not replacing it. | Simulator validation is mostly internal to the methods papers. Do not treat differentiable rendering as evidence of clinical realism. |
| Staged validation for acquisition-side robustness | [1, 2, 3] | [4, 21] | BG2 | Use to justify staged validation logic and the consistent-endpoints framing across computational, phantom, and volunteer stages. | No published TTE system has demonstrated the full staged progression; this is the project's contribution rather than an inherited result. |
| Remaining closed-loop integration gap (synthesis) | [1, 2, 3] | [9, 13, 14, 15, 16, 21, 23] | — | Use as the proposal's central claim that integration under realistic TTE constraints is unresolved and is the project's defensible niche. | Avoid all-encompassing gap claims. The gap is integration under realistic TTE acquisition constraints, not "no one has solved anything." |
| ECG-gated cardiac imaging context | — | — | BG7 | Use only as background reference for ECG-synchronized acquisition; do not present as cardiac-acquisition control evidence. | Adjacent to TTE acquisition; cited percutaneous LAA closure paper is tangential and should not be allowed to carry primary claims. |

## 9. References

References are numbered in first-use order through the body of the note. Background-only sources, including vendor pages, GitHub repositories, paper digests, and trade press, are grouped in a single labeled block and are not used as primary support for any major scientific claim.

**Primary peer-reviewed and canonical sources**

1. *From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography.* Source synthesis PDF. Full bibliographic metadata not available in the source materials; cited as the foundational synthesis underlying multiple acquisition-and-control claims throughout this note.
2. *A Survey of Autonomous Robotic Ultrasound Scanning Systems.* Available via ResearchGate, publication 392176160. https://www.researchgate.net/publication/392176160_A_Survey_of_Autonomous_Robotic_Ultrasound_Scanning_Systems
3. *A Review and Perspective of Techniques for Autonomous Robotic Ultrasound Acquisitions.* MDPI Sensors. https://www.mdpi.com/1424-8220/26/7/2081
4. *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* University of Manchester Research Explorer. https://research.manchester.ac.uk/en/publications/echo-robot-semi-autonomous-cardiac-ultrasound-image-acquisition-u/
5. *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* PMC11106497. https://pmc.ncbi.nlm.nih.gov/articles/PMC11106497/
6. *Remote and Telerobotic Ultrasound Imaging.* PMC12513344. https://pmc.ncbi.nlm.nih.gov/articles/PMC12513344/
7. *Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning.* PubMed 33497322. https://pubmed.ncbi.nlm.nih.gov/33497322/
8. *EchoJEPA: A Latent Predictive Foundation Model for Echocardiography.* arXiv:2602.02603. https://arxiv.org/html/2602.02603v1
9. Yue et al. *EchoWorld: Learning Motion-Aware World Models for Echocardiography Probe Guidance.* CVPR 2025. https://openaccess.thecvf.com/content/CVPR2025/papers/Yue_EchoWorld_Learning_Motion-Aware_World_Models_for_Echocardiography_Probe_Guidance_CVPR_2025_paper.pdf (companion records: arXiv:2504.13065; CVPR virtual poster page)
10. *UltraStar: Semantic-Aware Star Graph Modeling for Echocardiography Navigation.* arXiv:2603.01461. https://arxiv.org/abs/2603.01461
11. *SonoSelect: Efficient Ultrasound Perception via Active Probe Exploration.* arXiv:2604.05933. https://arxiv.org/html/2604.05933
12. *DAISS: Phase-Aware Imitation Learning for Dual-Arm Robotic Ultrasound-Guided Interventions.* arXiv:2603.07663. https://arxiv.org/html/2603.07663v1
13. *Multimodal Foundation Models For Echocardiogram Interpretation.* arXiv:2308.15670. https://arxiv.org/abs/2308.15670
14. *Vision-language foundation model for echocardiogram interpretation* (EchoCLIP). PMC11108770. https://pmc.ncbi.nlm.nih.gov/articles/PMC11108770/
15. *EchoFM: Foundation Model for Generalizable Echocardiogram Analysis.* PMC12616925. https://pmc.ncbi.nlm.nih.gov/articles/PMC12616925/
16. *MARCUS: An Agentic, Multimodal Vision-Language Model for Cardiac Diagnosis and Management.* arXiv:2603.22179. https://arxiv.org/html/2603.22179v1
17. *Vision-Language-Action Models: Concepts, Progress, Applications and Challenges.* arXiv:2505.04769. https://arxiv.org/html/2505.04769v1
18. *GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.* arXiv:2503.14734. https://arxiv.org/html/2503.14734v1
19. *Parallels Between VLA Model Post-Training and Human Motor Learning: Progress, Challenges, and Trends.* arXiv:2506.20966. https://arxiv.org/html/2506.20966v2
20. *Think Proprioceptively: Embodied Visual Reasoning for VLA Manipulation.* arXiv:2602.06575. https://arxiv.org/html/2602.06575v1
21. *Style Transfer Enabled Sim2Real Framework for Efficient Learning of Robotic Ultrasound Image Analysis Using Simulated Data.* arXiv:2305.09169. https://arxiv.org/abs/2305.09169
22. *Recent Advances in B-Mode Ultrasound Simulators.* MDPI Applied Sciences. https://www.mdpi.com/2076-3417/15/23/12535
23. *UltraRay: Full-Path Ray Tracing for Enhancing Realism in Ultrasound Simulation.* arXiv:2501.05828, also published as MICCAI 2025. https://arxiv.org/html/2501.05828v1 (companion records: MICCAI 2025 paper PDF; MICCAI 2025 open-access record)
24. *DiffUS: Differentiable Ultrasound Rendering from Volumetric Imaging.* arXiv:2508.06768. https://arxiv.org/abs/2508.06768
25. *End-to-end optimization of sparse ultrasound linear probes.* arXiv:2603.29014. https://arxiv.org/html/2603.29014v1

**Vendor or product pages, GitHub repositories, paper digests, and web explainers (background only, not used to support primary scientific claims)**

- BG1. *Medical Robotics: Autonomous Ultrasound Scanning.* Carnegie Mellon University Robotics Institute project page. https://www.ri.cmu.edu/project/medical-robotics-autonomous-ultrasound-scanning/
- BG2. *Isaac Robotics Platform for Healthcare.* NVIDIA Developer. https://developer.nvidia.com/isaac/healthcare. Companion vendor pages: *isaac-for-healthcare/i4h-workflows* GitHub (https://github.com/isaac-for-healthcare/i4h-workflows); *MAISI Synthetic Medical Data — Getting Started With Isaac for Healthcare* (https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-for-healthcare/latest/training-healthcare-robots-from-scratch/02-data-loading/03-maisi-synthetic-medical-data.html); *Review — Getting Started With Isaac for Healthcare* (https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-for-healthcare/latest/training-healthcare-robots-from-scratch/02-data-loading/06-review.html).
- BG3. Oxford-led cardiac AI research featured as the February cover article in Nature Machine Intelligence. IBME, University of Oxford news article. https://ibme.ox.ac.uk/2026/02/26/oxford-led-cardiac-ai-research-featured-as-the-february-cover-article-in-nature-machine-intelligence/
- BG4. MARCUS paper digest (ChatPaper) and MARCUS YouTube summary, treated as companion to [16]. https://chatpaper.com/chatpaper/paper/255539; https://www.youtube.com/watch?v=e6CFpVZK6Q8
- BG5. *Vision-language-action models are the next leap in autonomous robotics.* The Robot Report (trade press). https://www.therobotreport.com/vision-language-action-models-are-the-next-leap-in-autonomous-robotics/
- BG6. NVIDIA Humanoid Robots use-case page. https://www.nvidia.com/en-us/use-cases/humanoid-robots/. Companion: *Vision-Language-Action Models: Concepts, Progress, Applications and Challenges* GitHub repo (https://github.com/Applied-AI-Research-Lab/Vision-Language-Action-Models-Concepts-Progress-Applications-and-Challenges), companion to [17].
- BG7. *Imaging assessment after percutaneous left atrial appendage closure: from immediate to long-term follow-up.* European Heart Journal Cardiovascular Imaging. https://academic.oup.com/ehjcimaging/article/26/6/993/8051650. Retained for traceability of ECG-gated cardiac imaging context only; not used as cardiac-acquisition control evidence.

These background-only entries were used in the original source memo to support several major claims. They have been moved to background here because they are vendor pages, paper-digest pages, GitHub aggregators, news items, or only tangentially related sources, and the underlying claims they were supporting are now grounded in peer-reviewed or canonical preprint primary sources where possible.

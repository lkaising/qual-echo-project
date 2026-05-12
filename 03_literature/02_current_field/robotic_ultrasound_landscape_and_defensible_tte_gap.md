# Robotic Ultrasound Landscape and Defensible TTE Gap for Closed-Loop TTE Acquisition

**File name:** `robotic_ultrasound_landscape_and_defensible_tte_gap.md`

**Location:** `03_literature/02_current_field/`

**Document role:** Map the current robotic ultrasound landscape across teleoperated, semi-autonomous, and research-grade autonomous systems, and use that map to define the qualifying exam project's defensible niche in closed-loop robotic TTE acquisition.

**Project anchor:** This note supports the project's central direction of closed-loop robotic control for attaining and maintaining a defined subset of standard transthoracic echocardiography (TTE) views under realistic acquisition constraints, including respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling.

**This note is not:** a generic robotic ultrasound survey, a methods architecture document, a clinical deployment claim, or an argument that robotic ultrasound is absent from the field.

**This note is:** a field-mapping and niche-definition note that distinguishes established robotic ultrasound prior art from the unresolved integration gap relevant to closed-loop TTE acquisition, and translates that distinction into proposal-facing claim discipline.

---

## 1. Purpose of This Literature Note

This note exists to disarm the predictable committee critique that "robotic ultrasound already exists" by mapping the current field accurately and locating the project within it. The source cluster covers reviews and surveys of the robotic ultrasound field, representative teleoperated systems, semi-autonomous assistance systems, research-grade autonomous ultrasound systems on non-cardiac and cardiac anatomy, and TTE-adjacent perception work that informs image-quality feedback. The note translates that field map into a narrow, defensible project niche tied to the central hypothesis. Methods-level coverage of perception architectures, control and learning algorithms, and simulation infrastructure is deliberately deferred to the sibling methods note in `03_literature/04_methods_and_control/`, and is referenced here only as it helps draw the boundary of the field.

## 2. Project-Relevant Takeaway

Robotic ultrasound is an established and active field that already includes teleoperated systems, semi-autonomous assistance, force-guided control, learning-based probe navigation, research-grade autonomous scanning, anatomy-aware intercostal path planning, and a small but growing set of cardiac-specific acquisition systems [1, 2, 5, 7-9, 12]. This prior art supports the feasibility of robotic ultrasound components and narrows, rather than defeats, the novelty claim. The defensible gap for this qualifying exam project is robust closed-loop TTE view *attainment and maintenance* using real-time image-quality feedback coupled to contact-aware force-pose control under realistic cardiac acquisition constraints. The proposal should therefore be framed around acquisition-side engineering endpoints, including view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, contact-force safety, and repeatability, and should explicitly avoid framings tied to autonomous diagnosis, sonographer replacement, complete echocardiographic workflow automation, or clinical deployment readiness.

## 3. What This Literature Establishes

This section honestly maps the existing field. The point is to ensure the proposal does not retreat from overstated novelty later. The five subsections below reflect the autonomy classes and adjacency types that recur across recent reviews.

### 3.1 Robotic ultrasound is an established field

Recent reviews and surveys describe robotic ultrasound as a multi-decade field that now spans teleoperation, partial autonomy, autonomous scanning, perception-driven probe control, force/contact regulation, and integrated robotic ultrasound workflows [1, 12]. Reviews distinguish autonomy by class (teleoperated, semi-autonomous, fully autonomous) and by axis of variation (anatomy, sensing assumptions, validation setting, control structure) [1]. Treating robotic ultrasound as a single category collapses these distinctions and produces strawman novelty claims that the committee will reject. The field-level claim that this project should make is that robotic ultrasound exists across multiple autonomy classes and anatomical targets, and that the project's contribution is positioned within this established field rather than outside it.

### 3.2 Teleoperated and telerobotic ultrasound redistribute expertise but do not solve closed-loop acquisition

Teleoperated ultrasound systems use a robotic interface to allow a clinician or trained operator to manipulate the probe remotely, with optional haptics, force feedback, or robot-assisted stabilization [2]. The principal value of teleoperation is access (geographic distribution of expertise) and ergonomics (reduced operator physical burden), and reviews emphasize that adoption depends on workflow, networking, safety, regulatory, and cybersecurity constraints rather than on closed-loop autonomy [2]. For this project, teleoperation should be treated as adjacent prior art and as a comparator class. It is important and should be acknowledged, but it solves a different problem: a human operator remains responsible for deciding where and how the probe should move, for adapting to view degradation, and for maintaining diagnostic image quality during respiratory motion, rib shadowing, or coupling change. Teleoperation therefore supports the feasibility of robot-mediated ultrasound but does not by itself resolve closed-loop view attainment or view maintenance.

### 3.3 Semi-autonomous assistance supports feasibility but often leaves acquisition decisions unresolved

Semi-autonomous robotic ultrasound systems automate constrained subtasks such as contact-force regulation, planned trajectory following, probe stabilization, cooperative force assistance, or repeatable scanning over a defined region of interest [1, 3, 18]. These systems are important because they demonstrate that robotic assistance can reduce variability, improve repeatability, stabilize contact, and reduce operator burden without requiring full autonomy [3, 18]. However, semi-autonomous assistance often leaves the harder acquisition decisions to the operator or to simplified task assumptions. Maintaining a target contact force is not the same as recognizing that a standard TTE view has degraded, and following a planned trajectory is not the same as adapting probe pose and force to real-time ultrasound image quality. Semi-autonomous systems therefore support the feasibility of robotic probe control while exposing the integration problem the project targets.

### 3.4 Research-grade autonomous ultrasound shows that autonomy is feasible but heterogeneous

Research-grade autonomous ultrasound is an active research area, not a solved category. Reported systems include learning-based probe navigation from image feedback in simulation environments built from real data [4], force-guided autonomous scanning on deformable tissue [3], expert-level autonomous carotid ultrasonography with real-time trajectory adjustment [5], end-to-end pipelines reporting reproducibility and observer-consistency comparisons against clinicians [6], autonomous path planning under intercostal anatomical constraints [7], and recent cardiac standard-view acquisition frameworks that combine anatomical priors, segmentation, and probe-adjustment policies [8]. These systems differ markedly by anatomy, imaging task, sensing assumptions, control structure, validation setting, and degree of human oversight. Some work remains simulation- or phantom-centered, and other work addresses one anatomical target or one constrained acquisition task rather than general TTE acquisition [4, 7, 8]. The honest summary is that autonomous ultrasound exists, but is fragmented, and that the existence of autonomous ultrasound for one anatomy or one task does not establish autonomous TTE under realistic constraints.

### 3.5 Cardiac and TTE-adjacent work sharpens rather than eliminates the project niche

A small but directly adjacent literature exists on cardiac and TTE acquisition. Recent cardiac standard-view acquisition work combines anatomical priors, cardiac-chamber segmentation, and learning-based probe adjustment for apical four-chamber acquisition, with validation reported in simulation and cardiac phantom settings [8]. Echo-Robot demonstrates a semi-autonomous cardiac ultrasound acquisition system that combines a robotic arm, real-time ultrasound image transfer, image-quality scoring, apical-view classification, spiral position search, and stepwise orientation optimization after manual initial probe placement [9]. Echocardiographic perception methods, including standard-view classification and video-based functional analysis, demonstrate that ultrasound images can yield structured signals about view identity, anatomy, and image quality [10, 11]. These are not obstacles to the project's novelty; they are important adjacent prior art. Their existence sharpens, rather than eliminates, the project question. The unresolved issue is not whether cardiac views can be recognized, segmented, or sometimes acquired, but what integration of real-time image-quality feedback, contact-aware force-pose adaptation, and staged validation is needed to attain and maintain selected standard TTE views robustly under respiratory motion, rib interference, anatomical variability, soft-tissue deformation, cardiac motion, and dynamic acoustic coupling. Cardiac-adjacent work should therefore be cited honestly as prior art and used to position the project's contribution as bounded integration plus robustness, rather than as the first cardiac robotic ultrasound system.

## 4. What Remains Unresolved for This Project

The remaining gap is not the absence of robotic ultrasound. It is the incomplete integration of the components needed for reliable closed-loop TTE acquisition. The five subsections below define that gap narrowly enough to be defensible and broad enough to support a meaningful contribution.

### 4.1 Runtime coupling between image-quality feedback and robotic control

Many perception systems can classify echocardiographic views or extract cardiac functional information from ultrasound videos [10, 11], and many robotic ultrasound systems can move, stabilize, or regulate the probe [1, 3, 18]. The unresolved issue is the runtime coupling between these capabilities. The gap is not the existence of an image-quality classifier or a probe-motion policy in isolation; it is the use of image-quality feedback *during acquisition* to drive pose and force decisions. Until perception and control are coupled at runtime, image-quality feedback functions as a post hoc evaluation rather than as a control signal, and the system cannot adapt acquisition behavior to current image state.

### 4.2 View attainment plus view maintenance

Finding a standard TTE view once, on a cooperative subject, in a single short window, is not the same as acquiring diagnostic-quality TTE imagery. A clinically meaningful TTE acquisition system must also *maintain* image quality as conditions change due to respiratory motion, body motion, coupling drift, rib interference, and soft-tissue deformation. Most autonomous ultrasound demonstrations report attainment-style endpoints, often in narrow validation regimes, and cardiac-adjacent systems still tend to emphasize view acquisition rather than sustained view maintenance under realistic disturbances [4, 5, 8, 9]. A defensible contribution for this project is therefore not a one-time view-finding demonstration, but closed-loop attainment *and* maintenance under defined perturbations.

### 4.3 Contact-aware force-pose adaptation

Force-guided and cooperative robotic ultrasound work establishes that contact regulation is central to scanning on deformable tissue and that contact force is part of the imaging process, not only a safety variable [3, 18]. For TTE specifically, force and pose cannot be optimized independently. A small pose adjustment may improve view alignment but worsen rib shadowing; additional contact force may improve coupling but increase tissue deformation, discomfort, or image artifact. The controller must regulate contact while preserving acoustic coupling and view geometry simultaneously. The gap is not the existence of force-controlled ultrasound; it is contact-aware control that adapts pose and force jointly in response to image-quality feedback.

### 4.4 Robustness under realistic TTE constraints

TTE acquisition is constrained by respiratory motion, anatomical variability across patients, rib shadowing, lung interference, patient and probe motion during scanning, soft-tissue compliance, cardiac motion, and dynamic acoustic coupling at the probe-skin interface. Learning-based ultrasound control systems frequently show distribution shift across subjects, anatomies, devices, or acquisition conditions, and recent cardiac-specific work still leaves important in vivo constraints outside its demonstrated scope [4, 8, 12]. For a qualifying exam project, this does not require all-patient generalization, which would be an overreach. It does require a research plan that explicitly tests robustness across controlled sources of variation rather than reporting a single best-case result.

### 4.5 Staged validation without overclaiming clinical deployment

Robotic ultrasound papers vary widely in validation setting: simulation, benchtop, phantom, healthy volunteer, or integrated clinical workflow [1, 12]. Each stage tests different aspects of an acquisition system, and no single stage is sufficient on its own. The project can be novel by specifying a staged validation pathway that increases realism without claiming deployment: computational and benchtop development, phantom testing with controlled disturbances, and healthy volunteer feasibility. The unresolved issue is not the availability of any one validation modality but the design of a validation chain that is appropriate to acquisition-side endpoints under realistic TTE constraints, and that does not implicitly equate any one stage with clinical validity.

## 5. Project-Specific Interpretation

The robotic ultrasound literature already establishes feasibility for the major components the project will integrate: robotic probe motion, force-controlled contact, cooperative force assistance, image-based perception, and partial autonomy [1, 3, 4, 12, 18]. The cardiac-adjacent literature establishes that researchers are actively working on autonomous and semi-autonomous cardiac acquisition [8, 9]. The project does not need to claim that any of these capabilities are absent. It should not.

What the project should claim is a *bounded integration problem*: closing the loop between real-time image-quality feedback and adaptive force-pose control for selected standard TTE views, and demonstrating robustness through a staged validation plan. The contribution is therefore measured on the acquisition side, through endpoints such as view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, contact-force safety, and repeatability across subjects and disturbance conditions. These endpoints are committee-defensible because they are observable, reportable, and tied to the central hypothesis without requiring clinical outcome data.

This framing also imposes a discipline on the methods space. Perception architectures, control and learning algorithms, simulation environments, and frontier robot-learning systems should be treated as candidate implementation strategies for the integration problem, not as required project commitments. The central hypothesis should remain algorithm-agnostic enough that the project's claim does not depend on the success of any particular technical stack. Any deeper engagement with method-space prior art belongs in the sibling methods note, not in this landscape document.

## 6. Claim Guardrails

### Claims this literature supports

- Robotic ultrasound is an established and active field that includes teleoperated, semi-autonomous, and research-grade autonomous systems [1, 2, 12].
- Teleoperated and telerobotic ultrasound systems are important prior art and demonstrate that robot-mediated ultrasound is feasible for redistributing expertise and reducing operator burden [2].
- Force and contact regulation is central to robotic ultrasound, because ultrasound acquisition on deformable tissue is a physical interaction problem rather than a pure imaging problem [3, 18].
- Image-based perception methods (echo view classification, segmentation, video-based functional analysis, and image-quality scoring) can supply structured signals usable as acquisition feedback, but perception alone does not solve robotic acquisition [8-11].
- Cardiac-specific autonomous and semi-autonomous acquisition is an active and directly adjacent research area [8, 9].
- The qualifying exam project can defensibly focus on closed-loop integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views.
- A staged validation plan (computational and benchtop, phantom, healthy volunteer feasibility) is appropriate scope for a qualifying exam proposal in this area [1, 12].

### Claims this literature does not support

- Robotic ultrasound does not exist, or is absent from the field.
- No one has worked on autonomous ultrasound, or autonomous ultrasound is unsolved across the board in a way the project will resolve.
- No one has worked on cardiac ultrasound automation.
- The project will replace sonographers, automate the complete echocardiography exam, or perform autonomous diagnosis.
- The project is ready for clinical deployment, regulatory clearance, or measured clinical-outcome endpoints.
- Foundation models, vision-language-action systems, reinforcement learning agents, or differentiable simulators are required project commitments, baseline architectures, or proven solutions for closed-loop TTE acquisition.
- Simulation alone, phantom testing alone, or healthy-volunteer feasibility alone is sufficient validation for a deployable TTE acquisition system.
- Any single existing system has solved the integration of closed-loop image-quality feedback with contact-aware force-pose control for robust TTE view attainment and maintenance under realistic in vivo constraints.

## 7. Implications for the Qualifying Exam Project

This landscape note feeds several proposal-facing artifacts in `01_project_baseline/` and `04_proposal_development/`.

For the **project brief and central hypothesis**, the note constrains the hypothesis to the integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views under realistic constraints. The hypothesis should remain algorithm-agnostic and should not commit the project to a particular policy class, perception architecture, or simulation stack.

For **scope and non-goals**, the note reinforces that teleoperation, full echocardiographic workflow automation, autonomous diagnosis, and sonographer replacement are explicitly out of scope. It also clarifies that "robotic ultrasound" as a category is in scope as adjacent prior art, not as the project's novelty claim.

For **significance**, the note grounds the framing in realistic acquisition constraints (respiratory motion, anatomical variability, rib interference, dynamic acoustic coupling) and in the fragmented state of cardiac-specific autonomy, rather than in workforce or access claims. Significance language tied to workforce, access, or sonographer ergonomics belongs in `03_literature/01_significance/` notes and should not be argued from this landscape note.

For **innovation and the committee-facing novelty explanation**, the note supplies the answer to the predictable critique. The project's contribution is not that robotic ultrasound has not been done. It is that existing robotic ultrasound work establishes feasibility for many components, while robust closed-loop TTE view attainment and maintenance remains a difficult integration problem because image quality, probe pose, contact force, acoustic coupling, respiratory motion, anatomical variability, and rib interference must be handled together. Innovation language should be framed around bounded integration plus staged validation, not around being first.

For **specific aims**, the note suggests that aims should be organized around acquisition-side engineering endpoints rather than around named methods. View attainment, view maintenance under defined disturbances, contact-aware force-pose adaptation, and staged validation across simulation or benchtop, phantom, and healthy-volunteer conditions are the natural axes for aim definition.

For **validation logic and baseline or comparator framing**, the note suggests positioning teleoperated and semi-autonomous systems as comparator classes (not as failed predecessors), and using the anatomical-prior cardiac acquisition framework [8] and Echo-Robot [9] as the closest direct comparators. Comparisons should be made on acquisition-side endpoints under matched conditions, not on hypothetical clinical outcomes. Because [8] is a preprint/accepted conference paper and [9] is a peer-reviewed journal article with constrained simulator-centered validation, neither source should be treated as a solved clinical benchmark.

For **follow-on literature organization**, this note is best treated as the field-map source for the robotics landscape. A sibling note in `03_literature/03_core_research_gap/` should carry the integration-gap argument in more depth, especially if the proposal later needs a tighter explanation of why closed-loop TTE acquisition remains unresolved despite adjacent progress in robotic ultrasound, force-guided scanning, image-quality feedback, and cardiac standard-view acquisition.

Use this note to support current-field positioning and novelty discipline; use the sibling methods note for algorithmic implementation details.

The single sentence the proposal should be able to fall back on, anchored in this landscape, is: existing robotic ultrasound work establishes feasibility of many components, but robust closed-loop TTE view attainment and maintenance remains a difficult integration problem because image quality, probe pose, contact force, acoustic coupling, respiratory motion, anatomical variability, and rib interference must be handled together.

## 8. Source Map

The source map below groups citations by claim cluster, not by section. Every major claim in Sections 2 through 5 should be traceable through this table. Background-only sources are surfaced explicitly so they do not quietly carry primary scientific claims.

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| Robotic ultrasound field landscape | [1] | [12] | — | Use to map autonomy classes (teleoperated, semi-autonomous, autonomous) and to disarm strawman novelty claims. Anchor field-level statements here. | [1] is the strongest field-level review. [12] is useful for machine-learning and autonomy framing, but because it is an arXiv review/preprint, it should support rather than carry committee-facing field claims alone. |
| Teleoperation and telerobotic ultrasound | [2] | [1] | — | Use to establish teleoperation as a comparator class and a clinical access/ergonomics motivation source; do not conflate teleoperation with closed-loop acquisition. | [2] is a review article, so it is appropriate for landscape and translational motivation. If the proposal makes a stronger claim about specific telerobotic outcomes, add specific clinical/system papers. |
| Semi-autonomous robotic ultrasound assistance | [9], [18] | [1], [3] | — | Use to support feasibility of constrained assistance, cooperative force assistance, image-guided search, and partial automation; use this row to motivate the gap between subtask automation and robust closed-loop TTE acquisition. | [9] is peer-reviewed and cardiac-adjacent, but it starts from manual probe placement and uses constrained simulator-centered validation. [18] is human-in-the-loop force assistance, not autonomous acquisition. Do not present either as complete robotic TTE autonomy. |
| Force/contact-guided robotic ultrasound | [3], [18] | [1] | — | Use to justify contact-aware force-pose control as a necessary, not optional, component for TTE acquisition. | These sources support force/contact control generally. They do not by themselves establish TTE-specific robustness under respiratory motion, rib interference, cardiac motion, or broad anatomical variability. |
| Learning-based probe navigation and autonomous scanning | [4], [5], [6] | [12] | — | Use to acknowledge that autonomy exists and is heterogeneous, and to motivate generalization-aware validation. | [4] is an arXiv preprint. [5] is a strong non-cardiac autonomous-system source. [6] can support reproducibility/standardization framing but should not carry a major claim alone if stronger sources are available. |
| Cardiac and TTE-adjacent acquisition systems | [9] | [8], [10], [11] | — | Use as the closest adjacent prior-art cluster; position the project's contribution as bounded integration plus robustness rather than as the first cardiac robotic ultrasound system. | [9] is peer-reviewed but constrained by manual initialization and simulator-centered testing. [8] is highly relevant but should be cited as an arXiv preprint/accepted ICRA paper until final proceedings metadata are available. [10] and [11] are perception papers, not robotic-acquisition papers. |
| Image-quality feedback and view assessment (perception adjacency) | [10], [11] | [8], [9] | — | Use to justify perception-derived signals as candidate inputs to closed-loop control, while making clear that perception alone is not the project's contribution. | [10] and [11] address perception, not control. [8] and [9] use image-derived feedback more directly, but they still do not close the broader view-maintenance and realistic-disturbance gap. |
| Rib and intercostal anatomical constraints | [7] | [1] | — | Use to support the project's framing of rib interference and limited acoustic windows as relevant acquisition constraints. | [7] is strong prior art for anatomy-aware intercostal path planning, but it does not demonstrate complete robotic execution, force-controlled contact, real-time ultrasound acquisition, patient validation, or clinical TTE view acquisition. |
| Validation settings and staged realism | [1] | [12], [4], [5], [8], [9] | — | Use to motivate staged validation across simulation or benchtop, phantom, and healthy-volunteer feasibility. | Reviews are appropriate for field-level validation landscape claims. Use the primary system papers as examples of validation regimes, not as proof that any one regime is sufficient for deployable TTE acquisition. |
| Method-space context (perception, control, learning, simulation, frontier policies) | — | — | [13-17] | Background-only. Use only to acknowledge that the broader method space exists and that the project is not committing to any specific stack. Detailed treatment lives in the sibling methods note. | Do not let any of [13-17] support a primary scientific claim. Treat all as method-space context, not project commitments. This cluster is where the most common drift toward speculative project commitments has historically occurred. |

## 9. References

Reference labels are preserved from the current project source index to avoid renumbering churn while the literature folder is still evolving. The entries below distinguish review/survey sources, primary system papers, preprints/accepted conference work, and background-only method-space sources so that proposal claims are not accidentally supported by weaker or less directly relevant material.

**Review and survey sources**

[1] Jiang, Z., Salcudean, S. E., & Navab, N. (2023). *Robotic ultrasound imaging: State-of-the-art and future perspectives.* Medical Image Analysis, 89, 102878. https://doi.org/10.1016/j.media.2023.102878

[2] Monsky, W. L., James, R. C., Krishnan, A. U., & Seslar, S. P. (2025). *Remote and Telerobotic Ultrasound Imaging.* Methodist DeBakey Cardiovascular Journal, 21(5), 60-70. https://doi.org/10.14797/mdcvj.1645

[12] Bi, Y., Jiang, Z., Duelmer, F., Huang, D., & Navab, N. (2024). *Machine Learning in Robotic Ultrasound Imaging: Challenges and Perspectives.* Annual Review of Control, Robotics, and Autonomous Systems, 7, 335-357. https://doi.org/10.1146/annurev-control-091523-100042

**Primary peer-reviewed system and method sources**

[3] Ning, G., Chen, J., Zhang, X., & Liao, H. (2021). *Force-guided autonomous robotic ultrasound scanning control method for soft uncertain environment.* International Journal of Computer Assisted Radiology and Surgery, 16(12), 2189–2199. https://doi.org/10.1007/s11548-021-02462-6

[5] Jiang, H. et al. (2025). *Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system.* Nature Communications, 16(1), Article 7893. https://www.nature.com/articles/s41467-025-62865-w

[6] Lin, X. X. et al. (2025). *Autonomous robotic ultrasound scanning system: a key to standardization and reproducibility.* Frontiers in Robotics and AI. https://doi.org/10.3389/frobt.2025.1527686

[7] Bi, Y., Qian, C., Zhang, Z., Navab, N., & Jiang, Z. (2026). *Autonomous path planning for intercostal robotic ultrasound imaging using reinforcement learning.* Scientific Reports, 16, Article 6356. https://doi.org/10.1038/s41598-026-37702-9

[9] Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025). *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316. https://doi.org/10.1109/TMRB.2025.3590471

[10] Madani, A. et al. (2018). *Fast and accurate view classification of echocardiograms using deep learning.* npj Digital Medicine, 1, Article 6. https://doi.org/10.1038/s41746-017-0013-1

[11] Ouyang, D. et al. (2020). *Video-based AI for beat-to-beat assessment of cardiac function.* Nature, 580, 252-256. https://doi.org/10.1038/s41586-020-2145-8

[18] Finocchi, R., Aalamifar, F., Fang, T. Y., Taylor, R. H., & Boctor, E. M. (2017). *Co-robotic ultrasound imaging: A cooperative force control approach.* In *Medical Imaging 2017: Image-Guided Procedures, Robotic Interventions, and Modeling*, Proceedings of SPIE, 10135, 1013510. https://doi.org/10.1117/12.2255271

**Preprints and accepted conference work requiring cautious use**

[4] Li, K., Wang, J., Xu, Y., Qin, H., Liu, D., Liu, L., & Meng, M. Q.-H. (2021). *Autonomous Navigation of an Ultrasound Probe Towards Standard Scan Planes with Deep Reinforcement Learning.* In *2021 IEEE International Conference on Robotics and Automation (ICRA)*, 8302-8308. https://doi.org/10.1109/ICRA48506.2021.9561295

[8] Cao, Z., Wu, Z., Wang, Y., Lin, P.-H., Zhang, L., Xie, Z., Zhao, H., & Ding, H. (2026). *Anatomical Prior-Driven Framework for Autonomous Robotic Cardiac Ultrasound Standard View Acquisition.* arXiv:2603.21134. Accepted for IEEE International Conference on Robotics and Automation (ICRA 2026). https://doi.org/10.48550/arXiv.2603.21134

**Background-only sources (not used to support primary scientific claims)**

These sources establish that a broader method space exists around closed-loop robotic TTE acquisition. They are listed for traceability and to avoid the appearance of dismissing prior method-space work. None of them should carry a primary scientific claim in this note. Detailed engagement with this method space belongs in the sibling methods note in `03_literature/04_methods_and_control/`.

[13] Muratore, F., Ramos, F., Turk, G., Yu, W., Gienger, M., & Peters, J. (2022). *Robot Learning From Randomized Simulations: A Review.* Frontiers in Robotics and AI, 9, 799893. https://doi.org/10.3389/frobt.2022.799893

[14] Chen, L. et al. *Decision Transformer: Reinforcement Learning via Sequence Modeling.* NeurIPS Proceedings, 2021. https://proceedings.neurips.cc/paper/2021/hash/7f489f642a0ddb10272b5c31057f0663-Abstract.html

[15] Chi, C., Xu, Z., Feng, S., Cousineau, E., Du, Y., Burchfiel, B., Tedrake, R., & Song, S. (2025). *Diffusion policy: Visuomotor policy learning via action diffusion.* The International Journal of Robotics Research, 44(10-11). https://doi.org/10.1177/02783649241273668

[16] Brohan, A. et al. *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.* arXiv preprint, 2023. https://arxiv.org/abs/2307.15818

[17] *Isaac Sim - Robotics Simulation and Synthetic Data.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only. https://developer.nvidia.com/isaac/sim

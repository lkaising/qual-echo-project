# Robotic Ultrasound Landscape and Defensible TTE Gap for Closed-Loop TTE Acquisition

**Suggested file name:** `robotic_ultrasound_landscape_and_defensible_tte_gap.md`

**Suggested location:** `03_literature/02_current_field/`

**Document role:** Map the current robotic ultrasound landscape across teleoperated, semi-autonomous, and research-grade autonomous systems, and use that map to define the qualifying exam project's defensible niche in closed-loop robotic TTE acquisition.

**Project anchor:** This note supports the project's central direction of closed-loop robotic control for attaining and maintaining a defined subset of standard transthoracic echocardiography (TTE) views under realistic acquisition constraints, including respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling.

**This note is not:** a generic robotic ultrasound survey, a methods architecture document, a clinical deployment claim, or an argument that robotic ultrasound is absent from the field.

**This note is:** a field-mapping and niche-definition note that distinguishes established robotic ultrasound prior art from the unresolved integration gap relevant to closed-loop TTE acquisition, and translates that distinction into proposal-facing claim discipline.

---

## 1. Purpose of This Literature Note

This note exists to disarm the predictable committee critique that "robotic ultrasound already exists" by mapping the current field accurately and locating the project within it. The source cluster covers reviews and surveys of the robotic ultrasound field, representative teleoperated systems, semi-autonomous assistance systems, research-grade autonomous ultrasound systems on non-cardiac and cardiac anatomy, and TTE-adjacent perception work that informs image-quality feedback. The note translates that field map into a narrow, defensible project niche tied to the central hypothesis. Methods-level coverage of perception architectures, control and learning algorithms, and simulation infrastructure is deliberately deferred to the sibling methods note in `03_literature/04_methods_and_control/`, and is referenced here only as it helps draw the boundary of the field.

## 2. Project-Relevant Takeaway

Robotic ultrasound is an established and active field that already includes teleoperated systems, semi-autonomous assistance, force-guided control, learning-based probe navigation, research-grade autonomous scanning, and a small but growing set of cardiac-specific acquisition systems [1, 2, 5, 8, 9, 12]. This prior art supports the feasibility of robotic ultrasound components and narrows, rather than defeats, the novelty claim. The defensible gap for this qualifying exam project is robust closed-loop TTE view *attainment and maintenance* using real-time image-quality feedback coupled to contact-aware force-pose control under realistic cardiac acquisition constraints. The proposal should therefore be framed around acquisition-side engineering endpoints, including view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, contact-force safety, and repeatability, and should explicitly avoid framings tied to autonomous diagnosis, sonographer replacement, complete echocardiographic workflow automation, or clinical deployment readiness.

## 3. What This Literature Establishes

This section honestly maps the existing field. The point is to ensure the proposal does not retreat from overstated novelty later. The five subsections below reflect the autonomy classes and adjacency types that recur across recent reviews.

### 3.1 Robotic ultrasound is an established field

Recent reviews and surveys describe robotic ultrasound as a multi-decade field that now spans teleoperation, partial autonomy, autonomous scanning, perception-driven probe control, and integrated robotic ultrasound workflows [1, 12]. Surveys consistently distinguish autonomy by class (teleoperated, semi-autonomous, fully autonomous) and by axis of variation (anatomy, sensing assumptions, validation setting, control structure) [1]. Treating robotic ultrasound as a single category collapses these distinctions and produces strawman novelty claims that the committee will reject. The field-level claim that this project should make is that robotic ultrasound exists across multiple autonomy classes and anatomical targets, and that the project's contribution is positioned within this established field rather than outside it.

### 3.2 Teleoperated and telerobotic ultrasound redistribute expertise but do not solve closed-loop acquisition

Teleoperated ultrasound systems use a robotic interface to allow a clinician or trained operator to manipulate the probe remotely, with optional haptics, force feedback, or robot-assisted stabilization [2]. The principal value of teleoperation is access (geographic distribution of expertise) and ergonomics (reduced operator physical burden), and reviews emphasize that adoption depends on workflow, networking, and safety constraints rather than on closed-loop autonomy [2]. For this project, teleoperation should be treated as adjacent prior art and as a comparator class. It is important and should be acknowledged, but it solves a different problem: a human operator remains responsible for deciding where and how the probe should move, for adapting to view degradation, and for maintaining diagnostic image quality during respiratory motion, rib shadowing, or coupling change. Teleoperation therefore supports the feasibility of robot-mediated ultrasound but does not by itself resolve closed-loop view attainment or view maintenance.

### 3.3 Semi-autonomous assistance supports feasibility but often leaves acquisition decisions unresolved

Semi-autonomous robotic ultrasound systems automate constrained subtasks such as contact-force regulation, planned trajectory following, probe stabilization, or repeatable scanning over a defined region of interest [1, 3]. These systems are important because they demonstrate that robotic assistance can reduce variability and improve repeatability without requiring full autonomy, and they establish that contact regulation is feasible for ultrasound scanning on deformable tissue [3]. However, semi-autonomous assistance often leaves the harder acquisition decisions to the operator or to simplified task assumptions. Maintaining a target contact force is not the same as recognizing that a standard TTE view has degraded, and following a planned trajectory is not the same as adapting probe pose and force to real-time ultrasound image quality. Semi-autonomous systems therefore support the feasibility of robotic probe control while exposing the integration problem the project targets.

### 3.4 Research-grade autonomous ultrasound shows that autonomy is feasible but heterogeneous

Research-grade autonomous ultrasound is an active research area, not a solved category. Reported systems include learning-based probe navigation from image feedback in simulation environments built from real data [4], force-guided autonomous scanning on deformable tissue [3], expert-level autonomous carotid ultrasonography with real-time trajectory adjustment [5], end-to-end pipelines reporting reproducibility and observer-consistency comparisons against clinicians [6], autonomous path planning under intercostal anatomical constraints [7], and recent cardiac standard-view acquisition frameworks that combine anatomical priors and segmentation with probe-adjustment policies [8]. These systems differ markedly by anatomy, imaging task, sensing assumptions, control structure, validation setting, and degree of human oversight. Performance also differs across evaluation regimes: a recurring observation in the learning-based literature is that intra-patient performance can be substantially better than inter-patient performance, which highlights generalization as an open challenge rather than a solved one [4, 12]. The honest summary is that autonomous ultrasound exists, but is fragmented, and that the existence of autonomous ultrasound for one anatomy or one task does not establish autonomous TTE under realistic constraints.

### 3.5 Cardiac and TTE-adjacent work sharpens rather than eliminates the project niche

A small but directly adjacent literature exists on cardiac and TTE acquisition. Cardiac standard-view acquisition frameworks combine anatomical priors and segmentation-style perception with probe-adjustment policies [8]. Semi-autonomous cardiac acquisition systems aimed at TTE workflow and repeatability have been reported [9]. Echocardiographic perception methods, including standard-view classification and video-based functional analysis, demonstrate that ultrasound images can yield structured signals about view identity, anatomy, and image quality [10, 11]. These are not obstacles to the project's novelty; they are important adjacent prior art. Their existence sharpens, rather than eliminates, the project question. The unresolved issue is not whether cardiac views can be recognized, segmented, or sometimes acquired, but what integration of real-time image-quality feedback, contact-aware force-pose adaptation, and staged validation is needed to attain and maintain selected standard TTE views robustly under respiratory motion, rib interference, anatomical variability, and dynamic acoustic coupling. Cardiac-adjacent work should therefore be cited honestly as prior art and used to position the project's contribution as bounded integration plus robustness, rather than as the first cardiac robotic ultrasound system.

## 4. What Remains Unresolved for This Project

The remaining gap is not the absence of robotic ultrasound. It is the incomplete integration of the components needed for reliable closed-loop TTE acquisition. The five subsections below define that gap narrowly enough to be defensible and broad enough to support a meaningful contribution.

### 4.1 Runtime coupling between image-quality feedback and robotic control

Many perception systems can classify echocardiographic views or segment cardiac anatomy [10, 11], and many robotic ultrasound systems can move and stabilize the probe [1, 3]. The unresolved issue is the runtime coupling between these capabilities. The gap is not the existence of an image-quality classifier or a probe-motion policy in isolation; it is the use of image-quality feedback *during acquisition* to drive pose and force decisions. Until perception and control are coupled at runtime, image-quality feedback functions as a post hoc evaluation rather than as a control signal, and the system cannot adapt acquisition behavior to current image state.

### 4.2 View attainment plus view maintenance

Finding a standard TTE view once, on a cooperative subject, in a single short window, is not the same as acquiring diagnostic-quality TTE imagery. A clinically meaningful TTE acquisition system must also *maintain* image quality as conditions change due to respiratory motion, body motion, coupling drift, and rib interference. Most autonomous ultrasound demonstrations report attainment-style endpoints, often in narrow validation regimes [4, 5, 8]. Maintenance under realistic disturbances is reported much less consistently. A defensible contribution for this project is therefore not a one-time view-finding demonstration, but closed-loop attainment *and* maintenance under defined perturbations.

### 4.3 Contact-aware force-pose adaptation

Force-guided robotic ultrasound work establishes that contact regulation is central to scanning on deformable tissue and that contact force is part of the imaging process, not only a safety variable [3]. For TTE specifically, force and pose cannot be optimized independently. A small pose adjustment may improve view alignment but worsen rib shadowing; additional contact force may improve coupling but increase tissue deformation, discomfort, or image artifact. The controller must regulate contact while preserving acoustic coupling and view geometry simultaneously. The gap is not the existence of force-controlled ultrasound; it is contact-aware control that adapts pose and force jointly in response to image-quality feedback.

### 4.4 Robustness under realistic TTE constraints

TTE acquisition is constrained by respiratory motion, anatomical variability across patients, rib shadowing, lung interference, patient and probe motion during scanning, and dynamic acoustic coupling at the probe-skin interface. Learning-based ultrasound control systems frequently show distribution shift across subjects, anatomies, devices, or acquisition conditions [4, 12]. For a qualifying exam project, this does not require all-patient generalization, which would be an overreach. It does require a research plan that explicitly tests robustness across controlled sources of variation rather than reporting a single best-case result.

### 4.5 Staged validation without overclaiming clinical deployment

Robotic ultrasound papers vary widely in validation setting: simulation, benchtop, phantom, healthy volunteer, or integrated clinical workflow [1, 12]. Each stage tests different aspects of an acquisition system, and no single stage is sufficient on its own. The project can be novel by specifying a staged validation pathway that increases realism without claiming deployment: computational and benchtop development, phantom testing with controlled disturbances, and healthy volunteer feasibility. The unresolved issue is not the availability of any one validation modality but the design of a validation chain that is appropriate to acquisition-side endpoints under realistic TTE constraints, and that does not implicitly equate any one stage with clinical validity.

## 5. Project-Specific Interpretation

The robotic ultrasound literature already establishes feasibility for the major components the project will integrate: robotic probe motion, force-controlled contact, image-based perception, and partial autonomy [1, 3, 4, 12]. The cardiac-adjacent literature establishes that researchers are actively working on autonomous and semi-autonomous cardiac acquisition [8, 9]. The project does not need to claim that any of these capabilities are absent. It should not.

What the project should claim is a *bounded integration problem*: closing the loop between real-time image-quality feedback and adaptive force-pose control for selected standard TTE views, and demonstrating robustness through a staged validation plan. The contribution is therefore measured on the acquisition side, through endpoints such as view attainment, view maintenance, time-to-view, image-quality stability under perturbation, perturbation recovery, contact-force safety, and repeatability across subjects and disturbance conditions. These endpoints are committee-defensible because they are observable, reportable, and tied to the central hypothesis without requiring clinical outcome data.

This framing also imposes a discipline on the methods space. Perception architectures, control and learning algorithms, simulation environments, and frontier robot-learning systems should be treated as candidate implementation strategies for the integration problem, not as required project commitments. The central hypothesis should remain algorithm-agnostic enough that the project's claim does not depend on the success of any particular technical stack. Any deeper engagement with method-space prior art belongs in the sibling methods note, not in this landscape document.

## 6. Claim Guardrails

### Claims this literature supports

- Robotic ultrasound is an established and active field that includes teleoperated, semi-autonomous, and research-grade autonomous systems [1, 2, 12].
- Teleoperated and telerobotic ultrasound systems are important prior art and demonstrate that robot-mediated ultrasound is feasible for redistributing expertise and reducing operator burden [2].
- Force and contact regulation is central to robotic ultrasound, because ultrasound acquisition on deformable tissue is a physical interaction problem rather than a pure imaging problem [3].
- Image-based perception methods (echo view classification, segmentation, video-based functional analysis) can supply structured signals usable as acquisition feedback, but perception alone does not solve robotic acquisition [10, 11].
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
- Any single existing system has solved the integration of closed-loop image-quality feedback with contact-aware force-pose control for robust TTE view attainment and maintenance.

## 7. Implications for the Qualifying Exam Project

This landscape note feeds several proposal-facing artifacts in `01_project_baseline/` and `04_proposal_development/`.

For the **project brief and central hypothesis**, the note constrains the hypothesis to the integration of real-time image-quality feedback with adaptive force-pose control for a defined subset of standard TTE views under realistic constraints. The hypothesis should remain algorithm-agnostic and should not commit the project to a particular policy class, perception architecture, or simulation stack.

For **scope and non-goals**, the note reinforces that teleoperation, full echocardiographic workflow automation, autonomous diagnosis, and sonographer replacement are explicitly out of scope. It also clarifies that "robotic ultrasound" as a category is in scope as adjacent prior art, not as the project's novelty claim.

For **significance**, the note grounds the framing in realistic acquisition constraints (respiratory motion, anatomical variability, rib interference, dynamic acoustic coupling) and in the fragmented state of cardiac-specific autonomy, rather than in workforce or access claims. Significance language tied to workforce, access, or sonographer ergonomics belongs in `03_literature/01_significance/` notes and should not be argued from this landscape note.

For **innovation and the committee-facing novelty explanation**, the note supplies the answer to the predictable critique. The project's contribution is not that robotic ultrasound has not been done. It is that existing robotic ultrasound work establishes feasibility for many components, while robust closed-loop TTE view attainment and maintenance remains a difficult integration problem because image quality, probe pose, contact force, acoustic coupling, respiratory motion, anatomical variability, and rib interference must be handled together. Innovation language should be framed around bounded integration plus staged validation, not around being first.

For **specific aims**, the note suggests that aims should be organized around acquisition-side engineering endpoints rather than around named methods. View attainment, view maintenance under defined disturbances, contact-aware force-pose adaptation, and staged validation across simulation or benchtop, phantom, and healthy-volunteer conditions are the natural axes for aim definition.

For **validation logic and baseline or comparator framing**, the note suggests positioning teleoperated and semi-autonomous systems as comparator classes (not as failed predecessors), and using cardiac standard-view acquisition frameworks [8] and semi-autonomous cardiac systems [9] as the closest direct comparators. Comparisons should be made on acquisition-side endpoints under matched conditions, not on hypothetical clinical outcomes.

The single sentence the proposal should be able to fall back on, anchored in this landscape, is: existing robotic ultrasound work establishes feasibility of many components, but robust closed-loop TTE view attainment and maintenance remains a difficult integration problem because image quality, probe pose, contact force, acoustic coupling, respiratory motion, anatomical variability, and rib interference must be handled together.

## 8. Source Map

The source map below groups citations by claim cluster, not by section. Every major claim in Sections 2 through 5 should be traceable through this table. Background-only sources are surfaced explicitly so they do not quietly carry primary scientific claims.

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| Robotic ultrasound field landscape | [1] | [12] | — | Use to map autonomy classes (teleoperated, semi-autonomous, autonomous) and to disarm strawman novelty claims. Anchor field-level statements here. | Both sources are reviews; treat them as field-level, not as evidence for any specific system claim. Confirm that the [12] preprint version matches its final published form before citing for committee material. |
| Teleoperation and telerobotic ultrasound | [2] | [1] | — | Use to establish teleoperation as comparator class; do not conflate teleoperation with closed-loop acquisition. | Single primary source for teleoperation. Acceptable for landscape framing; if the proposal makes a stronger claim about teleoperation outcomes, add a second peer-reviewed source. |
| Semi-autonomous robotic ultrasound assistance | [1], [3] | [9] | — | Use to support feasibility of robotic probe control and to motivate the gap between subtask automation and closed-loop view attainment. | [9] is a research-record entry rather than a peer-reviewed primary paper; verify the underlying publication and re-cite if available. |
| Force/contact-guided robotic ultrasound | [3] | [1] | — | Use to justify contact-aware force-pose control as a necessary, not optional, component for TTE acquisition. | A single primary force-control source carries this cluster; consider adding a second peer-reviewed primary source to strengthen the claim. |
| Learning-based probe navigation and autonomous scanning | [4], [5], [6] | [12] | — | Use to acknowledge that autonomy exists and is heterogeneous, and to motivate generalization-aware validation. | [4] is an arXiv preprint; verify peer-reviewed venue if available. [6] is on a venue lower in the source hierarchy than the others; do not let it carry a claim alone. |
| Cardiac and TTE-adjacent acquisition systems | [8], [9] | [1] | — | Use as the closest adjacent prior art; position the project's contribution as bounded integration plus robustness rather than as the first cardiac robotic ultrasound system. | [8] is a recent arXiv entry whose bibliographic details should be confirmed (see references). [9] is a research-record entry. Treat both honestly as adjacent rather than as gold-standard comparators. |
| Image-quality feedback and view assessment (perception adjacency) | [10], [11] | — | — | Use to justify perception-derived signals as candidate inputs to closed-loop control, while making clear that perception alone is not the project's contribution. | [10] and [11] address perception, not control. Do not let them carry a claim about closed-loop acquisition. |
| Rib and intercostal anatomical constraints | [7] | [1] | — | Use to support the project's framing of rib interference and anatomical access constraints as TTE-relevant. | Recent journal entry; confirm citation format. Use as one element of the constraint set, not as a stand-alone claim about TTE specifically. |
| Validation settings and staged realism | [1], [12] | [4], [5] | — | Use to motivate staged validation across simulation or benchtop, phantom, and healthy-volunteer feasibility. | Reviews are appropriate here; avoid using primary system papers to make field-level claims about the validation landscape. |
| Method-space context (perception, control, learning, simulation, frontier policies) | — | — | [13-17] | Background-only. Use only to acknowledge that the broader method space exists and that the project is not committing to any specific stack. Detailed treatment lives in the sibling methods note. | Do not let any of [13-17] support a primary scientific claim. Treat all as method-space context, not project commitments. The [13-17] cluster is also where the most common drift toward speculative project commitments has historically occurred. |

## 9. References

References are numbered in first-use order through the body of the note. Where bibliographic detail is incomplete or based on a URL-only inheritance from earlier drafts, the entry is flagged with a brief verification note. Background-only references are grouped under their own labeled heading at the end so they cannot quietly carry primary scientific claims.

**Primary peer-reviewed sources**

[2] *Remote and Telerobotic Ultrasound Imaging.* PubMed listing, accessed via PMID 41078853. *Verification needed: confirm authors, journal, year, and final venue against the PubMed record before citing in committee-facing material.* https://pubmed.ncbi.nlm.nih.gov/41078853/

[3] *Force-guided autonomous robotic ultrasound scanning.* PubMed listing, accessed via PMID 34373973. *Verification needed: confirm authors, journal, year, and DOI against the PubMed record.* https://pubmed.ncbi.nlm.nih.gov/34373973/

[5] Jiang, Z. et al. *Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system.* Nature Communications, 2025. *Verification needed: confirm full author list and final article identifier.* https://www.nature.com/articles/s41467-025-62865-w

[6] *Autonomous robotic ultrasound scanning system: a key to standardization and reproducibility.* Frontiers in Robotics and AI, 2025. *Verification needed: confirm full citation, author list, and final article identifier.* https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2025.1527686/full

[7] *Autonomous path planning for intercostal robotic ultrasound scanning.* Scientific Reports, 2026. *Verification needed: confirm full citation, author list, and final article identifier; the article identifier suggests very recent publication.* https://www.nature.com/articles/s41598-026-37702-9

[10] Madani, A. et al. *Fast and accurate view classification of echocardiograms using deep learning.* npj Digital Medicine, 2018. https://www.nature.com/articles/s41746-017-0013-1

[11] Ouyang, D. et al. *Video-based AI for beat-to-beat assessment of cardiac function.* Nature, 2020. *Companion record on PMC; primary publication is the Nature article. Verify if the prototype's PMC link should be replaced with the Nature DOI for the proposal-facing reference list.* https://pmc.ncbi.nlm.nih.gov/articles/PMC8979576/

**Review and survey sources**

[1] Li, K. et al. *Robotic ultrasound imaging: State-of-the-art and future perspectives.* Medical Image Analysis (or related journal), via ScienceDirect, 2023. *Verification needed: confirm exact title, full author list, journal name, volume, and DOI before final citation.* https://www.sciencedirect.com/science/article/abs/pii/S136184152300138X

[12] Jiang, Z. et al. *Machine Learning in Robotic Ultrasound Imaging: Challenges and Perspectives.* arXiv preprint, 2024. *Verification needed: confirm whether a peer-reviewed venue has been published since; if so, replace this entry with the peer-reviewed citation.* https://arxiv.org/html/2401.02376v1

**Preprints**

[4] *Autonomous robotic ultrasound scanning / probe navigation framework with image-quality feedback.* arXiv preprint 2103.00718. *Verification needed: confirm authors, full title, and any peer-reviewed venue.* https://arxiv.org/pdf/2103.00718

[8] *Anatomical Prior-Driven Framework for Autonomous Robotic Cardiac Ultrasound Standard View Acquisition.* arXiv preprint 2603.21134. *Verification needed: the arXiv identifier appears to be very recent; confirm it is correctly transcribed and that the underlying paper is real and retrievable. Confirm authors, version, and any peer-reviewed venue before relying on this source for committee-facing claims.* https://arxiv.org/abs/2603.21134

[9] *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition.* University of Manchester research record. *Verification needed: locate the underlying peer-reviewed publication and re-cite; treat the research-record page as a pointer, not as the citable source.* https://ieeexplore.ieee.org/document/11085004

**Background-only sources (not used to support primary scientific claims)**

These sources establish that a broader method space exists around closed-loop robotic TTE acquisition. They are listed for traceability and to avoid the appearance of dismissing prior method-space work. None of them is used to support a primary scientific claim in this note. Detailed engagement with this method space belongs in the sibling methods note in `03_literature/04_methods_and_control/`.

[13] Muratore, F. et al. *Robot Learning from Randomized Simulations: A Review.* arXiv preprint, 2021. https://arxiv.org/pdf/2111.00956

[14] Chen, L. et al. *Decision Transformer: Reinforcement Learning via Sequence Modeling.* NeurIPS Proceedings, 2021. https://proceedings.neurips.cc/paper/2021/hash/7f489f642a0ddb10272b5c31057f0663-Abstract.html

[15] Chi, C. et al. *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion.* arXiv preprint, 2023. https://arxiv.org/abs/2303.04137

[16] Brohan, A. et al. *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.* arXiv preprint, 2023. https://arxiv.org/abs/2307.15818

[17] *Isaac Sim - Robotics Simulation and Synthetic Data.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only. https://developer.nvidia.com/isaac/sim

## 10. Development Notes and Revision Audit

> Optional and temporary. Include only during active drafting or revision. Remove, relocate to `99_archive/`, or clearly mark as removable before the note is treated as a stable proposal-facing reference. See Section 9 of `literature_note_template_and_source_mapping_guide.md` for full guidance.

**What structure worked well in this note.** The "this note is not / this note is" framing in the metadata block proved effective at preventing drift into a generic survey. Separating "what the literature establishes" (Section 3) from "what remains unresolved for this project" (Section 4) is the central organizing move and should be preserved in any future revision. The five-subsection split inside Section 3 (field, teleoperation, semi-autonomous, research-grade autonomous, cardiac-adjacent) maps cleanly onto the autonomy-class taxonomy used in the field's reviews and onto the source map clusters.

**Which source clusters are strongest.** The robotic ultrasound field landscape cluster ([1, 12]) is the strongest, because it is carried by review-level sources that are explicitly positioned for field-level claims. The cardiac and TTE-adjacent cluster ([8, 9]) is the most important for the project's positioning, even though it is not yet the strongest cluster on bibliographic depth. The teleoperation cluster ([2]) is acceptable for landscape framing but thin if the proposal needs to make stronger comparator claims later.

**Which source clusters remain weak or need follow-up.** Several primary sources are inherited from the prototype as URL-and-title records and need bibliographic normalization (full author lists, journal volumes, DOIs, peer-reviewed venues where preprints have been replaced). The most urgent verifications are [8] (the arXiv identifier 2603.21134 is unusually recent and should be checked for transcription accuracy and retrievability), [11] (the prototype's PMC link should likely be replaced with the primary Nature article DOI), and [9] (the Manchester research record should be replaced with the underlying peer-reviewed publication if available). The force-control cluster ([3]) currently rests on a single primary source and would be strengthened by a second peer-reviewed primary citation. The intercostal-constraints cluster ([7]) is also single-source.

**Which claims require caution and why.** The strongest claim risk is over-reading the cardiac-adjacent literature ([8, 9]). These sources are directly adjacent and must be acknowledged honestly; they should not be treated either as having solved closed-loop TTE acquisition or as failed predecessors that the project will surpass. The second risk is allowing the method-space cluster ([13-17]) to creep upward in the document. Those sources have been kept in the background-only block deliberately; future revisions should not promote them into Sections 3 or 4 without careful review.

**What should be improved in the next revision.** Replace URL-only inheritance with normalized references for the verification-flagged entries. Expand the force-control cluster with one additional peer-reviewed primary source. Consider whether a sibling note in `03_literature/03_core_research_gap/` should carry the integration-gap argument in more detail, leaving this landscape note focused on field mapping. Re-check [8] and [9] after the next literature pass; if [8] turns out to be unverifiable, cite [9] as the cardiac-adjacent anchor and treat [8] as removed. After the next two revisions of related notes, this Section 10 should be removed or relocated to `99_archive/literature_revision_audits/`.

> Need to review.

# Cardiac TTE View Selection for Closed-Loop Robotic Acquisition

**File name:** `cardiac_view_selection_for_closed_loop_acquisition.md`

**Location:** `03_literature/03_core_research_gap/`

**Document role:** Translates the literature on standard adult TTE views and prior cardiac robotic ultrasound acquisition into a defensible, bounded view subset for the qualifying-exam project, and locates the project's narrow integration contribution within that prior-art landscape.

**Project anchor:** Anchors the view-scope decision to the central hypothesis that real-time image-quality feedback plus adaptive force-pose control supports diagnostic-quality view attainment and maintenance under realistic TTE constraints, applied to a defined subset of standard views rather than to comprehensive exam coverage.

**This note is not:** a comprehensive review of TTE view protocols, a complete prior-art survey of robotic or AI-guided echocardiography, a methods note on perception or control, or a planning memo of decision options.

**This note is:** a literature-grounded justification for the project's bounded view subset, and a mapping of where prior cardiac robotic acquisition work sits relative to the closed-loop maintenance gap the project targets.

---

## 2. Project-Relevant Takeaway

Cardiac robotic and AI-guided ultrasound acquisition work to date has concentrated on view attainment for a small number of standard parasternal and apical views, primarily PLAX and A4C, with simulator-centered, model-based, or robot-assisted validation rather than autonomous closed-loop maintenance under realistic acquisition disturbances [3, 4, 5, 7, 8]. Standard adult TTE protocols define an established universe of named views from which a bounded subset can be selected without claiming comprehensive exam coverage [1, 2]. Together, these literatures support a defined three-view subset comprising parasternal long-axis, mid-papillary parasternal short-axis, and apical four-chamber views as the project's target scope, with PLAX plus A4C as a defensible two-view fallback. The combined parasternal-plus-apical subset is the most defensible choice because it spans two standard acoustic windows, remains directly comparable to existing cardiac robotic acquisition prior art, and isolates closed-loop view maintenance as the project's narrow integration contribution.

## 3. What This Literature Establishes

Two literatures bear on the view-selection question for this project: clinical standard-view protocols and prior cardiac-targeted robotic or AI-guided ultrasound acquisition.

**Standard adult TTE view protocols.** British Society of Echocardiography minimum-dataset guidance defines adult TTE as a structured protocol across parasternal, apical, subcostal, and suprasternal acoustic windows, not as a single image or arbitrary anatomical target [1, 2]. Within the parasternal window, PLAX and PSAX (with the mid-papillary level as a standardized PSAX target) are core named views; within the apical window, A4C is the central reference view, complemented by A2C, A3C, and A5C in a complete exam [1, 2]. Equivalent ASE comprehensive adult TTE guidance frames the same view universe in the United States echocardiography setting. These protocols establish that the named views the project will target are part of a recognized clinical standard universe, while also showing that many additional views belong to a complete exam rather than to any bounded acquisition demonstration.

**Prior cardiac robotic and AI-guided acquisition.** Echo-Robot is the closest direct prior art for autonomous-style cardiac view acquisition: it targets semi-autonomous A4C acquisition after manual initial placement, with primarily attainment-focused validation in simulator-centered settings [3]. Automated PLAX robotic echocardiography work has demonstrated PLAX acquisition feasibility in small healthy-subject studies and reported that PLAX is not trivial because rib and lung interference and acoustic-coupling artifacts substantially affect image quality [4]. AI-powered navigation frameworks for autonomous echo acquisition treat standard-view acquisition as a navigation problem, but the strongest reported demonstrations have used CT-derived or simulation environments rather than realistic TTE contact conditions [5]. Prior knowledge-based visual navigation for cardiac ultrasound scanning has been reported in volunteer studies with non-sonographer operators using AI guidance, supporting PLAX, PSAX, and A4C-style targets as practical guidance targets, but without closed-loop robotic control [6]. A cardiac robotic system combining body-posture localization with ultrasound image-servo control has demonstrated cardiac imaging feasibility on a human model and a cardiac model, again primarily for attainment and quality optimization rather than maintenance under realistic disturbances [7]. A 2025 framework for autonomous cardiac ultrasound scanning of standard views shows that the field is moving toward autonomous cardiac view acquisition, but remains primarily attainment-oriented and is not yet validated as closed-loop maintenance under realistic contact conditions [8]. Robot-arm-assisted echocardiography proof-of-concept work in 31 volunteers establishes acquisition feasibility for parasternal and apical views, but operates with a human in the loop rather than as autonomous closed-loop acquisition [9]. Intercostal robotic ultrasound path planning supports rib and intercostal acoustic access as a real engineering constraint, although it does not constitute full TTE view acquisition [10].

The combined picture is that PLAX, PSAX, and A4C are well-represented as targets in cardiac robotic and AI-guided acquisition prior art, while subcostal and suprasternal windows are thinly represented in this prior-art cluster.

## 4. What Remains Unresolved for This Project

Three project-relevant gaps remain for the named view subset.

First, an integration gap. Prior cardiac robotic acquisition work has primarily addressed attainment for individual views, with closed-loop maintenance of view quality under realistic disturbances (respiratory motion, anatomical variability, rib interference, dynamic acoustic coupling) treated as adjacent rather than central [3, 4, 7, 8]. The project's target subset isolates this maintenance integration as the narrow contribution.

Second, a validation gap. Cardiac-targeted demonstrations are concentrated in simulator-centered, CT-derived, or model-system settings, while stronger integrated human-volunteer validation in robotic ultrasound has more often been demonstrated in non-cardiac anatomies [3, 5, 7]. For the chosen view subset, staged validation across computational and benchtop, phantom, and healthy-volunteer feasibility settings remains incompletely established in the cardiac robotic acquisition literature.

Third, a view-pair coverage gap. PLAX and A4C appear individually as targets in prior cardiac robotic work, but joint closed-loop attainment and maintenance across a parasternal-plus-apical pair, or across the proposed three-view subset (PLAX, mid-papillary PSAX, A4C), has not been demonstrated under unified contact-aware control in cardiac TTE [3, 4]. Adding mid-papillary PSAX introduces a within-window rotation and level-selection control problem that neither PLAX nor A4C alone isolates.

These gaps are narrow and defensible. They do not depend on claims that no robotic ultrasound system exists, that no cardiac robotic acquisition has been demonstrated, or that the project will solve all view-acquisition problems for all patients.

## 6. Claim Guardrails

### Claims this literature supports

- The selected subset (PLAX, mid-papillary PSAX, A4C) is composed of standard named adult TTE views drawn from a recognized clinical universe defined by BSE and ASE protocols [1, 2].
- PLAX and A4C are well-supported as cardiac robotic acquisition targets in prior art and are directly comparable to existing demonstrations [3, 4].
- Mid-papillary PSAX is a defensible standardized parasternal target that adds a within-window rotation and level-selection control problem not isolated by PLAX or A4C alone [1, 6].
- Closed-loop view maintenance under realistic acquisition disturbances for a defined cardiac-view subset remains an underdeveloped integration target in the prior art [3, 4, 7, 8].
- A bounded subset of standard TTE views is appropriate for a qualifying-exam-scoped acquisition demonstration, and is distinct from comprehensive echocardiographic exam automation.
- Rib and intercostal acoustic access constitute a real engineering constraint on parasternal acquisition that motivates contact-aware control [4, 10].

### Claims this literature does not support

- That the system acquires all standard TTE views or constitutes a complete echocardiographic exam.
- That fully autonomous clinical echocardiography or unsupervised operation has been demonstrated in this prior art.
- That sonographer replacement is implied or supported by the cited work.
- That diagnostic AI, autonomous interpretation, clinical decision-making, or downstream patient-outcome improvement is in scope for the project.
- That clinical deployment readiness, regulatory readiness, or broad patient-population generalization follows from any of the cited demonstrations.
- That robotic acquisition is superior to expert sonographers; the safer claim is that closed-loop integration may improve acquisition-side robustness compared with matched less-integrated robotic or assisted baselines.
- That simulator-centered, CT-derived, or model-system validation in the prior art establishes clinical validity for the chosen views.
- That subcostal or suprasternal windows are part of the project's target view subset.

## 8. Source Map

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| Standardness of the named view subset (PLAX, mid-papillary PSAX, A4C as named adult TTE views) | [1, 2] | - | - | Cite for any claim that the chosen views are standard named adult TTE views, and to disclaim comprehensive exam coverage in Specific Aims and Significance | Guidelines define clinical standardness only; do not use to support engineering or robotic-acquisition difficulty claims. [2] is a companion record to [1]. ASE comprehensive adult TTE guidance is referenced in field but its specific bibliographic record was not normalized in the source materials underlying this note |
| Cardiac robotic attainment prior art for the chosen views | [3, 4] | [7, 8] | [9] | Cite for direct comparability of PLAX and A4C to existing cardiac robotic demonstrations; cite for feasibility framing in Significance and for prior-art positioning in the core-gap and Specific Aims sections | A4C demonstrations are simulator-centered or partially manual; PLAX demonstrations are small-N volunteer feasibility; do not present either as solved benchmarks or as closed-loop maintenance evidence |
| AI-guided cardiac view acquisition adjacency | [5, 6] | - | - | Cite for evidence that standard-view acquisition is treated as a navigation problem in adjacent literature, while flagging that these are not closed-loop robotic systems | Navigation framework is CT or simulation; volunteer-AI guidance is human-operated, not robotic. Use to motivate the navigation framing, not to support closed-loop control claims |
| Closed-loop maintenance gap for cardiac views | [3, 4, 7, 8] | [10] | - | Cite collectively as the integration gap when framing the project's narrow contribution in Specific Aims and the core-gap section | Gap is real but narrow; do not overstate as "no cardiac robotic acquisition exists." Frame as a maintenance and integration gap, not as a field-wide absence |
| Engineering constraints on parasternal acquisition (rib and intercostal access) | [10] | [4] | - | Cite when motivating contact-aware control and acoustic-window sensitivity for the parasternal subset | Path-planning evidence is in CT/simulation; do not present as full TTE acquisition validation |
| Robot-assisted versus autonomous closed-loop framing | - | [9] | - | Cite as background context for acquisition feasibility and operator-in-the-loop safety, not as autonomy-class evidence | Conference- or abstract-level evidence; do not treat as load-bearing for closed-loop autonomy claims |

## 9. References

**Official documentation and standards**

1. *A minimum dataset for a standard adult transthoracic echocardiogram.* British Society of Echocardiography minimum-dataset guidance, deposited at LJMU Research Online (institutional repository record). https://researchonline.ljmu.ac.uk/id/eprint/3916/
2. *British Society of Echocardiography minimum dataset for a standard adult transthoracic echocardiogram.* PubMed Central, PMC7923056. (Companion record to [1].) https://pmc.ncbi.nlm.nih.gov/articles/PMC7923056/

**Primary peer-reviewed sources**

3. **Echo-Robot.** Semi-autonomous apical four-chamber acquisition system using robotic movement plus image-quality and view-feedback control. Direct cardiac robotic acquisition prior art. Full bibliographic record (authors, venue, year, DOI) to be normalized when verified against the original publication.
4. **Automated PLAX robotic echocardiography study (2023).** Reported feasibility study in five healthy subjects. Full bibliographic record to be normalized when verified against the original publication.
5. *An AI-powered navigation framework to achieve an automated acquisition of cardiac ultrasound images.* Scientific Reports, 2023. https://www.nature.com/articles/s41598-023-42263-2
6. *Development and preliminary testing of a prior knowledge-based visual navigation system for cardiac ultrasound scanning.* PubMed Central, PMC10874367, 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC10874367/
7. *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* Frontiers in Robotics and AI, 2024. https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2024.1383732/full
8. **Towards autonomous cardiac ultrasound scanning (2025).** Reported in IEEE Transactions on Medical Robotics and Bionics. Bibliographic record originally located via the principal investigator's institutional page; the primary publication should be cited directly when the formal record is located. https://people.ucas.ac.cn/~shuangyiwang
10. **Intercostal robotic ultrasound path planning (2026).** Path-planning study of under-rib and intercostal acoustic access, validated in CT or simulation. Full bibliographic record to be normalized when verified against the original publication.

**Background and conference- or abstract-level (not used to support primary scientific claims)**

9. **Robot-arm-assisted echocardiography proof-of-concept.** Conference- or abstract-level work reporting parasternal and apical echo acquisition feasibility in 31 volunteers with a human in the loop. Retained for traceability. Full bibliographic record to be normalized when verified against the original publication.

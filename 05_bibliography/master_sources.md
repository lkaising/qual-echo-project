# Master Sources

Single source of truth for every unique citation used anywhere in this qualifying-exam project.

**Current corpus:** 103 unique works. 184 local citation slots span the nine literature files under `03_literature/`; four works are not part of any literature file — two standards added as claim-bank derivation references ([M100], [M101]), the ASE comprehensive-exam guideline cited on the Specific Aims page ([M102]), and the AURA-CVC autonomous vascular-access comparator cited in the final proposal draft ([M103]).
**Stable handles:** citekeys support search/prose/tooling; master numbers `[M1]` through `[M103]` support proposal drafting.

Active unresolved tasks should live in `citation_todo.md`.

---

## 0. How to use this file

- Use `[Mxx]` as the stable citation handle while drafting proposal sections.
- Use the citekey to search, discuss, or organize source-specific notes.
- Use `Cited in` to trace where a source appears in the literature-review corpus.
- Treat `Type` as the source class and `tier` as the source's role within a specific literature file.
- Do not record resolved metadata-audit history here; archive those details by creating seperate file.

---

## 1. Conventions

### Stable handles

- **Citekey:** `firstauthorYearWord`, all lowercase. Hyphenated first-initial disambiguators are used only when needed for duplicate last names, e.g., `jiang-z` vs. `jiang-h`.
- **Master number:** `[M1]` through `[M102]`. Numbers are stable identity handles only; they do not imply topic, importance, or citation order.

### `type` values

- `peer-reviewed-primary` — journal/conference paper with new findings
- `peer-reviewed-review` — review or survey article
- `preprint` — arXiv etc., including accepted-but-not-yet-published works
- `conference-abstract` — limited detail; use cautiously
- `standard-or-official` — society guidelines and government/professional reports
- `vendor-or-web` — vendor documentation or web-only material; background only

### `tier` values

Tier is assigned per provenance entry, not globally.

- `primary` — carries primary weight in the citing literature note
- `supporting` — used as supporting evidence
- `background` — background marker or background-only use

### File shortcodes

- **F1** = `03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md`
- **F2** = `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md`
- **F3a** = `03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md`
- **F3b** = `03_literature/03_core_research_gap/closed_loop_tte_core_research_gap.md`
- **F4** = `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md`
- **F5** = `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md`
- **F6** = `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md`
- **F7** = `03_literature/07_methods_extraction/methods_corpus.md`
- **F8** = `03_literature/08_hardware_and_system_architecture/architecture_corpus.md`

---

## 2. Index 1 — by citekey (alphabetical)

- [M51] `akbari2021force` — Robotic ultrasound scanning with real-time image-based force adjustment
- [M99] `alquwaynim2026fusion` — Robotic-arm assisted multi-apical 3-D fusion echo for LV assessment
- [M11] `alsaikhan2024prevalence` — MSK pain prevalence among cardiac sonographers (Saudi Arabia)
- [M75] `amadou2024simulation` — Cardiac ultrasound simulation for autonomous navigation
- [M97] `an2026posture` — Automatic robotic echo: patient posture ID + respiratory compensation (DL)
- [M20] `aneja2011cardiologist` — US cardiologist workforce, geographic maldistribution
- [M85] `arbeille2014teleoperated` — Tele-operated echocardiography over internet
- [M4]  `asrt2023staffing` — ASRT Radiologic Sciences Workplace and Staffing Survey 2023
- [M5]  `asrt2025staffing` — ASRT Radiologic Sciences Workplace and Staffing Survey 2025
- [M10] `bagley2024exploring` — WRMSDs and burnout among sonographers
- [M72] `bertramo2025diffus` — DiffUS differentiable US rendering
- [M33] `bi2024machine` — ML in robotic US imaging review (preprint)
- [M28] `bi2026intercostal` — Intercostal robotic US RL path planning
- [M66] `bjorck2025gr00t` — GR00T N1 generalist humanoid foundation
- [M3]  `bls2024cardiovascular` — BLS Cardiovascular Technologists OOH
- [M2]  `bls2024diagnostic` — BLS Diagnostic Medical Sonographers OOH
- [M78] `bolwin2018thorax` — Anthropomorphic thorax phantom for cardio-respiratory motion
- [M19] `bremer2016credentialing` — Sonographer credentialing and image quality
- [M37] `brohan2023rt2` — RT-2 VLA models for robotic control
- [M29] `cao2026anatomical` — Anatomical prior cardiac view acquisition (ICRA 2026)
- [M87] `chatelain2015visualservoing` — Visual servoing for US image quality (ICRA 2015)
- [M88] `chatelain2017confidencedriven` — Confidence-driven US probe control (IEEE TRO)
- [M35] `chen2021decision` — Decision Transformer (NeurIPS 2021)
- [M36] `chi2023diffusion` — Diffusion Policy visuomotor learning
- [M62] `christensen2024visionlanguage` — Vision-language echo foundation model (Nat Med; arXiv companion recorded)
- [M16] `constantinescu2018teleultrasonography` — Tele-ultrasonography developments review
- [M15] `dewyer2021telehealth` — Cardiac telehealth Uganda LMIC
- [M71] `duelmer2025ultraray` — UltraRay full-path ray tracing US simulation (MICCAI 2025)
- [M8]  `evans2009musculoskeletal` — WRMSDs among sonographers and vascular techs
- [M76] `fang2017forceassisted` — Force-assisted US dual force + admittance control
- [M39] `finocchi2017corobotic` — Co-robotic US cooperative force control (SPIE 2017)
- [M56] `han2026recognition` — From recognition to action: DL+robotic control in TTE (review)
- [M46] `hao2024visual` — Prior-knowledge visual navigation cardiac US
- [M43] `hao2025physician` — Autonomous cardiac scanning combining physician expertise and ML
- [M50] `hennersperger2017mribased` — MRI-based autonomous robotic US (IEEE TMI)
- [M93] `huang2021imitation` — Imitation learning carotid US robot
- [M101] `iec2024ultrasound` — IEC 60601-2-37 ultrasonic diagnostic/monitoring equipment safety (F1 derivation ref)
- [M83] `illi2022translating` — 3D printed cardiovascular phantoms review
- [M100] `iso2016cobot` — ISO/TS 15066 collaborative-robot biomechanical force/pressure limits (F1 derivation ref)
- [M96] `jiang-h2024cardiaccopilot` — Cardiac Copilot probe guidance (MICCAI 2024)
- [M26] `jiang-h2025carotid` — Expert-level autonomous carotid ultrasonography (Nat Commun)
- [M89] `jiang-z2020normal` — Automatic normal positioning via confidence-map optimization
- [M23] `jiang-z2023robotic` — Robotic US imaging state-of-the-art review (Med Image Anal)
- [M63] `kim2025echofm` — EchoFM foundation model for echo analysis
- [M12] `labs2023assessment` — Automated TTE image quality assessment via DNN
- [M30] `laurent2025echorobot` — Echo-Robot semi-autonomous cardiac US acquisition
- [M69] `li-j2023style` — Style transfer Sim2Real for robotic TEE simulation
- [M25] `li-k2021navigation` — DRL probe navigation to standard scan planes
- [M61] `li-f2026daiss` — DAISS phase-aware imitation for dual-arm US-guided interventions
- [M55] `li-x2025quality` — Automatic real-time echo quality scoring (LVEF)
- [M27] `lin2025standardization` — Autonomous robotic US scanning for standardization/reproducibility
- [M1]  `lowry2022echocardiography` — Echocardiography (Medicine clinical review)
- [M31] `madani2018classification` — Fast accurate DL echo view classification
- [M102] `mitchell2019guidelines` — ASE comprehensive adult TTE examination guideline
- [M24] `monsky2025telerobotic` — Remote and telerobotic US imaging review
- [M95] `moravi2023guidance` — Real-time AI-based echo guidance by novices (CCI)
- [M57] `munim2026echojepa` — EchoJEPA latent predictive foundation model
- [M48] `munir2025survey` — Survey of autonomous robotic US scanning systems
- [M34] `muratore2021robot` — Robot learning from randomized simulations review
- [M22] `narang2021utility` — DL algorithm to guide novices in echo acquisition (JAMA Cardiol)
- [M52] `ning2021autonomic` — Autonomic robotic US RL system (IEEE TBME)
- [M91] `ning2021forcecontrol` — Force-guided autonomous robotic US for soft uncertain env (PMID 34373973 recorded)
- [M53] `ning2023vascular` — Autonomous vascular US with decoupled control (IEEE TBME)
- [M74] `nvidia-isaachealthcare` — NVIDIA Isaac for Healthcare (vendor doc)
- [M38] `nvidia-isaacsim` — NVIDIA Isaac Sim Robotics Simulation (vendor doc)
- [M21] `okrah2011echocardiogram` — Rural-urban veteran echo utilization
- [M64] `osullivan2026marcus` — MARCUS agentic multimodal VLM for cardiac diagnosis
- [M32] `ouyang2020videobased` — Video-based AI for beat-to-beat cardiac function (Nature)
- [M13] `picard2011ase` — ASE recommendations for quality echo lab operations
- [M49] `qin2026review` — Review of techniques for autonomous robotic US acquisitions
- [M103] `raina2026aura` — AURA-CVC autonomous robotic central venous catheterization
- [M45] `robinson2020practical` — BSE comprehensive TTE minimum dataset guideline
- [M14] `rouse2018pediatric` — Pediatric tele-echocardiography trans-Pacific transport
- [M17] `sabo2023guidance` — Real-time DL guidance for experienced echo operators
- [M65] `sapkota2025visionlanguageaction` — VLA models concepts/progress survey
- [M86] `sharifi2017teleechography` — Impedance-controlled tele-echography of moving organs
- [M40] `shida2023parasternal` — Automated PLAX acquisition with robotic echo (IEEE RA-L)
- [M94] `shida2023posture` — Diagnostic posture control for seated-style echo robot
- [M84] `shida2025navigation` — Robotic navigation with DRL in TTE
- [M79] `smith1989anthropomorphic` — Anthropomorphic cardiac US phantom (foundational)
- [M77] `smith1994improvedphantom` — Improved cardiac anthropomorphic phantom
- [M41] `soemantoro2023aipowered` — AI-powered cardiac US navigation framework
- [M70] `solanocordero2025bmode` — Recent advances in B-mode US simulators (review)
- [M80] `solvin2023teleoperated` — Teleoperated robotic echocardiography pilot study
- [M54] `su2024thyroid` — Autonomous robotic US for thyroid scanning (Nat Commun)
- [M42] `tang2024posture` — Posture recognition + servo control for cardiac US
- [M18] `tran2024burnout` — Burnout syndrome among sonographers
- [M82] `ulrich2021probecontact` — Probe contact forces during obstetric US
- [M73] `urrea2026sparse` — End-to-end optimization of sparse US linear probes
- [M92] `virga2016forcecompliant` — Force-compliant robotic US for AAA screening (IROS 2016)
- [M7]  `walsh2024burnout` — Work-systems factors associated with sonographer burnout
- [M68] `wang-f2026proprioceptively` — Think proprioceptively for VLA manipulation
- [M59] `wang-t2026ultrastar` — UltraStar semantic-aware star graph for echo navigation
- [M90] `welleweerd2020breast` — Robotic breast US acquisition with feedback (ICRA 2020)
- [M44] `wharton2015minimum` — BSE minimum dataset for standard adult TTE
- [M47] `windram2025proofofconcept` — Robotic acquisition of echo images proof of concept (EHJCI abstract)
- [M81] `windram2026pilot` — Robotic-assisted echo pilot clinical validation (EHJCI abstract)
- [M6]  `won2024soundalarm` — Sound the Alarm: Sonographer Shortage
- [M67] `xiang2025parallels` — Parallels between VLA post-training and human motor learning
- [M58] `yue2025echoworld` — EchoWorld motion-aware world models for echo probe guidance (CVPR 2025)
- [M98] `zakeri2026visualservoing` — Deep RL-based US visual servoing for autonomous robotic echo
- [M9]  `zangiabadi2024musculoskeletal` — MSDs among sonographers systematic review
- [M60] `zhang2026sonoselect` — SonoSelect efficient US perception via active probe exploration (withdrawn)

---

## 3. Index 2 — by literature file

Master numbers cited in each literature note (unique, sorted ascending). File-shortcode legend in §1.

- **F1** (significance, 22 slots): [M1], [M2], [M3], [M4], [M5], [M6], [M7], [M8], [M9], [M10], [M11], [M12], [M13], [M14], [M15], [M16], [M17], [M18], [M19], [M20], [M21], [M22]
- **F2** (current field, 18 slots): [M23], [M24], [M25], [M26], [M27], [M28], [M29], [M30], [M31], [M32], [M33], [M34], [M35], [M36], [M37], [M38], [M39], [M91]
- **F3a** (cardiac view selection, 10 slots): [M28], [M30], [M40], [M41], [M42], [M43], [M44], [M45], [M46], [M47]
- **F3b** (closed-loop core gap, 19 slots): [M17], [M23], [M25], [M26], [M28], [M29], [M30], [M31], [M41], [M42], [M47], [M48], [M49], [M50], [M51], [M52], [M53], [M54], [M55]
- **F4** (enabling tech, 25 slots): [M24], [M30], [M42], [M48], [M49], [M52], [M56], [M57], [M58], [M59], [M60], [M61], [M62], [M63], [M64], [M65], [M66], [M67], [M68], [M69], [M70], [M71], [M72], [M73], [M74]
- **F5** (validation models, 24 slots): [M17], [M23], [M26], [M30], [M40], [M41], [M42], [M45], [M47], [M49], [M50], [M51], [M54], [M55], [M70], [M75], [M76], [M77], [M78], [M79], [M80], [M81], [M82], [M83]
- **F6** (prior systems, 25 slots): [M17], [M22], [M23], [M26], [M30], [M40], [M41], [M42], [M50], [M51], [M54], [M80], [M84], [M85], [M86], [M87], [M88], [M89], [M90], [M91], [M92], [M93], [M94], [M95], [M96]
- **F7** (methods extraction, 20 slots): [M17], [M26], [M27], [M28], [M30], [M40], [M42], [M51], [M54], [M55], [M56], [M57], [M58], [M62], [M80], [M84], [M91], [M97], [M98], [M99]
- **F8** (hardware and system architecture, 20 slots): [M17], [M26], [M27], [M28], [M30], [M40], [M42], [M51], [M54], [M55], [M56], [M57], [M58], [M62], [M80], [M84], [M91], [M97], [M98], [M99]

---

## 4. Entries

Grouped by `type`; within each group, ordered by master number ascending.

### Type: peer-reviewed-primary

#### `won2024soundalarm` — [M6]

**Citation:**
Won, D., Walker, J., Horowitz, R., Bharadwaj, S., Carlton, E., & Gabriel, H. (2024). *Sound the Alarm: The Sonographer Shortage Is Echoing Across Healthcare.* Journal of Ultrasound in Medicine, 43(7), 1289-1301.

**Identifiers:** DOI: 10.1002/jum.16453

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [6] — tier: primary

---

#### `walsh2024burnout` — [M7]

**Citation:**
Walsh, R. J., Sommerich, C. M., Evans, K. D., & Roll, S. C. (2024). *Work Systems Factors Associated With Burnout in Sonographers Working in the United States and Canada.* Journal of Diagnostic Medical Sonography.

**Identifiers:** DOI: 10.1177/87564793241254843

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [7] — tier: primary

---

#### `evans2009musculoskeletal` — [M8]

**Citation:**
Evans, K. D., Roll, S., & Baker, J. (2009). *Work-Related Musculoskeletal Disorders Among Registered Diagnostic Medical Sonographers and Vascular Technologists: A Representative Sample.* Journal of Diagnostic Medical Sonography, 25(6), 287-299.

**Identifiers:** DOI: 10.1177/8756479309351748

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [8] — tier: primary

---

#### `bagley2024exploring` — [M10]

**Citation:**
Bagley, J. E., Amos, D., & Baldwin, J. D. (2024). *Exploring the Relationship Between Sonographers' Work-Related Musculoskeletal Disorders and Occupational Burnout.* Journal of Diagnostic Medical Sonography.

**Identifiers:** DOI: 10.1177/87564793231211325

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [10] — tier: supporting

---

#### `alsaikhan2024prevalence` — [M11]

**Citation:**
Al Saikhan, L., & Alshami, A. M. (2024). *Prevalence and Burden of Musculoskeletal Pain among Cardiac Sonographers in Eastern Province of Saudi Arabia: A Cross-Sectional Study.* Journal of Clinical Medicine, 13(11), 3184.

**Identifiers:** DOI: 10.3390/jcm13113184

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [11] — tier: primary

---

#### `labs2023assessment` — [M12]

**Citation:**
Labs, R. B., Vrettos, A., Loo, J., & Zolgharni, M. (2023). *Automated assessment of transthoracic echocardiogram image quality using deep neural networks.* Intelligent Medicine, 3(3), 191-199.

**Identifiers:** DOI: 10.1016/j.imed.2022.08.001

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [12] — tier: primary

---

#### `rouse2018pediatric` — [M14]

**Citation:**
Rouse, C. A., Woods, B. T., & Mahnke, C. B. (2018). *A retrospective analysis of a pediatric tele-echocardiography service to treat, triage, and reduce trans-Pacific transport.* Journal of Telemedicine and Telecare, 24(3), 224-230.

**Identifiers:** DOI: 10.1177/1357633X16689500

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [14] — tier: primary

---

#### `dewyer2021telehealth` — [M15]

**Citation:**
DeWyer, A., Scheel, A., Kamarembo, J., et al. (2021). *Establishment of a cardiac telehealth program to support cardiovascular diagnosis and care in a remote, resource-poor setting in Uganda.* PLoS One, 16(8), e0255918.

**Identifiers:** DOI: 10.1371/journal.pone.0255918

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [15] — tier: primary

---

#### `sabo2023guidance` — [M17]

**Citation:**
Sabo, S., Pasdeloup, D., Pettersen, H. N., Smistad, E., Østvik, A., Olaisen, S. H., Stølen, S. B., Grenne, B. L., Holte, E., Lovstakken, L., & Dalen, H. (2023). *Real-time guidance by deep learning of experienced operators to improve the standardization of echocardiographic acquisitions.* European Heart Journal – Imaging Methods and Practice, 1(2), qyad040.

**Identifiers:** DOI: 10.1093/ehjimp/qyad040

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [17] — tier: supporting
- F3b [15] — tier: supporting
- F5 [20] — tier: primary
- F6 [24] — tier: primary
- F7 [8] — tier: primary
- F8 [15] — tier: primary

**Notes:** AI-guidance and acquisition-standardization paper; primary in validation and prior-systems contexts.

---

#### `tran2024burnout` — [M18]

**Citation:**
Tran, M. (2024). *Burnout Syndrome Among Sonographers.* Journal of Diagnostic Medical Sonography.

**Identifiers:** DOI: 10.1177/87564793231213364

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [18] — tier: supporting

---

#### `bremer2016credentialing` — [M19]

**Citation:**
Bremer, M. L. (2016). *Relationship of Sonographer Credentialing to Intersocietal Accreditation Commission Echocardiography Case Study Image Quality.* Journal of the American Society of Echocardiography, 29(1), 43-48.

**Identifiers:** DOI: 10.1016/j.echo.2015.09.002

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [19] — tier: primary

---

#### `aneja2011cardiologist` — [M20]

**Citation:**
Aneja, S., Ross, J. S., Wang, Y., et al. (2011). *US Cardiologist Workforce From 1995 to 2007: Modest Growth, Continued Geographic Maldistribution, and Implications for Access to Care.* Health Affairs.

**Identifiers:** DOI: 10.1377/hlthaff.2011.0255

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [20] — tier: supporting

---

#### `okrah2011echocardiogram` — [M21]

**Citation:**
Okrah, K., Vaughan-Sarrazin, M., & Cram, P. (2011). *Echocardiogram Utilization Among Rural and Urban Veterans.* Journal of Rural Health.

**Identifiers:** DOI: 10.1111/j.1748-0361.2011.00380.x

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [21] — tier: primary

---

#### `narang2021utility` — [M22]

**Citation:**
Narang, A., Bae, R., Hong, H., Thomas, Y., Surette, S., Cadieu, C., Chaudhry, A., Martin, R. P., McCarthy, P. M., Rubenson, D. S., Goldstein, S., Little, S. H., Lang, R. M., Weissman, N. J., & Thomas, J. D. (2021). *Utility of a Deep-Learning Algorithm to Guide Novices to Acquire Echocardiograms for Limited Diagnostic Use.* JAMA Cardiology, 6(6), 624-632.

**Identifiers:** DOI: 10.1001/jamacardio.2021.0185

**Type:** peer-reviewed-primary

**Cited in:**
- F1 [BG1] — tier: background
- F6 [22] — tier: primary

**Notes:** Background in the significance note; primary comparator in the prior-systems note.

---

#### `li-k2021navigation` — [M25]

**Citation:**
Li, K., Wang, J., Xu, Y., Qin, H., Liu, D., Liu, L., & Meng, M. Q.-H. (2021). *Autonomous Navigation of an Ultrasound Probe Towards Standard Scan Planes with Deep Reinforcement Learning.* In *2021 IEEE International Conference on Robotics and Automation (ICRA)*, 8302-8308.

**Identifiers:** DOI: 10.1109/ICRA48506.2021.9561295; arXiv: 2103.00718

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [4] — tier: supporting
- F3b [17] — tier: supporting

**Notes:** ICRA 2021 conference paper; Li-K citekey distinguishes this entry from Li-X and Li-J entries.

---

#### `jiang-h2025carotid` — [M26]

**Citation:**
Jiang, H., Zhao, A., Yang, Q., Yi, X., Inoue, T., Yang, S., Wang, T., Li, X., Wang, L., Wang, B., Yan, Y., Lou, T., Lu, P., Xu, Z., Li, S., Zhao, X., Cui, P., & Wang, J. (2025). *Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system.* Nature Communications, 16, Article 7893.

**Identifiers:** DOI: 10.1038/s41467-025-62865-w

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [5] — tier: primary
- F3b [13] — tier: primary
- F5 [18] — tier: supporting
- F6 [20] — tier: primary
- F7 [13] — tier: primary
- F8 [10] — tier: primary

**Notes:** Large-scale autonomous carotid-ultrasound comparator; useful as adjacent robotic-US evidence.

---

#### `lin2025standardization` — [M27]

**Citation:**
Lin, X. X. et al. (2025). *Autonomous robotic ultrasound scanning system: a key to standardization and reproducibility.* Frontiers in Robotics and AI.

**Identifiers:** DOI: 10.3389/frobt.2025.1527686

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [6] — tier: primary
- F7 [15] — tier: primary
- F8 [12] — tier: primary

---

#### `bi2026intercostal` — [M28]

**Citation:**
Bi, Y., Qian, C., Zhang, Z., Navab, N., & Jiang, Z. (2026). *Autonomous path planning for intercostal robotic ultrasound imaging using reinforcement learning.* Scientific Reports, 16, Article 6356.

**Identifiers:** DOI: 10.1038/s41598-026-37702-9

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [7] — tier: primary
- F3a [10] — tier: supporting
- F3b [19] — tier: supporting
- F7 [19] — tier: primary
- F8 [14] — tier: primary

---

#### `laurent2025echorobot` — [M30]

**Citation:**
Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025). *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316.

**Identifiers:** DOI: 10.1109/TMRB.2025.3590471

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [9] — tier: primary
- F3a [1] — tier: primary
- F3b [10] — tier: primary
- F4 [4] — tier: primary
- F5 [10] — tier: primary
- F6 [6] — tier: primary
- F7 [2] — tier: primary
- F8 [1] — tier: primary

**Notes:** Most-cited paper in the project corpus. Direct cardiac robotic echo comparator; semi-autonomous, not fully autonomous.

---

#### `madani2018classification` — [M31]

**Citation:**
Madani, A., Arnaout, R., Mofrad, M., & Arnaout, R. (2018). *Fast and accurate view classification of echocardiograms using deep learning.* npj Digital Medicine, 1, Article 6.

**Identifiers:** DOI: 10.1038/s41746-017-0013-1

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [10] — tier: primary
- F3b [14] — tier: supporting

---

#### `ouyang2020videobased` — [M32]

**Citation:**
Ouyang, D. et al. (2020). *Video-based AI for beat-to-beat assessment of cardiac function.* Nature, 580, 252-256.

**Identifiers:** DOI: 10.1038/s41586-020-2145-8

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [11] — tier: primary

---

#### `chen2021decision` — [M35]

**Citation:**
Chen, L. et al. *Decision Transformer: Reinforcement Learning via Sequence Modeling.* NeurIPS Proceedings, 2021.

**Identifiers:** URL: https://proceedings.neurips.cc/paper/2021/hash/7f489f642a0ddb10272b5c31057f0663-Abstract.html

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [14] — tier: background

**Notes:** NeurIPS 2021 conference proceedings. Background-tier cite per F2's source map (method-space context only).

---

#### `chi2023diffusion` — [M36]

**Citation:**
Chi, C., Xu, Z., Feng, S., Cousineau, E., Du, Y., Burchfiel, B., Tedrake, R., & Song, S. (2025). *Diffusion policy: Visuomotor policy learning via action diffusion.* The International Journal of Robotics Research, 44(10-11).

**Identifiers:** DOI: 10.1177/02783649241273668; arXiv: 2303.04137

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [15] — tier: background

**Notes:** Extended journal version of the original RSS 2023 paper; background-tier cite per F2.

---

#### `finocchi2017corobotic` — [M39]

**Citation:**
Finocchi, R., Aalamifar, F., Fang, T. Y., Taylor, R. H., & Boctor, E. M. (2017). *Co-robotic ultrasound imaging: A cooperative force control approach.* In *Medical Imaging 2017: Image-Guided Procedures, Robotic Interventions, and Modeling*, Proceedings of SPIE, 10135, 1013510.

**Identifiers:** DOI: 10.1117/12.2255271

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [18] — tier: primary

**Notes:** SPIE Medical Imaging conference proceedings.

---

#### `shida2023parasternal` — [M40]

**Citation:**
Shida, Y., Kumagai, S., Tsumura, R., & Iwata, H. (2023). *Automated Image Acquisition of Parasternal Long-Axis View With Robotic Echocardiography.* IEEE Robotics and Automation Letters, 8(8), 5228-5235.

**Identifiers:** DOI: 10.1109/LRA.2023.3292568

**Type:** peer-reviewed-primary

**Cited in:**
- F3a [2] — tier: primary
- F5 [14] — tier: primary
- F6 [3] — tier: primary
- F7 [3] — tier: primary
- F8 [2] — tier: primary

**Notes:** Direct robotic echocardiography PLAX acquisition comparator.

---

#### `soemantoro2023aipowered` — [M41]

**Citation:**
Soemantoro, R., Kardos, A., Tang, G., & Zhao, Y. (2023). *An AI-powered navigation framework to achieve an automated acquisition of cardiac ultrasound images.* Scientific Reports, 13, Article 15008.

**Identifiers:** DOI: 10.1038/s41598-023-42263-2

**Type:** peer-reviewed-primary

**Cited in:**
- F3a [3] — tier: primary
- F3b [8] — tier: primary
- F5 [5] — tier: primary
- F6 [2] — tier: primary

**Notes:** AI-powered cardiac ultrasound navigation framework; direct prior-system comparator.

---

#### `tang2024posture` — [M42]

**Citation:**
Tang, X., Wang, H., Luo, J., Jiang, J., Nian, F., Qi, L., Sang, L., & Gan, Z. (2024). *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* Frontiers in Robotics and AI, 11, Article 1383732.

**Identifiers:** DOI: 10.3389/frobt.2024.1383732

**Type:** peer-reviewed-primary

**Cited in:**
- F3a [4] — tier: primary
- F3b [9] — tier: primary
- F4 [5] — tier: primary
- F5 [11] — tier: supporting
- F6 [5] — tier: primary
- F7 [5] — tier: primary
- F8 [3] — tier: primary

**Notes:** Cardiac-imaging robotic system using posture recognition and image servo control.

---

#### `hao2025physician` — [M43]

**Citation:**
Hao, M., Zhang, P., Hou, X., Gu, X., Zhou, X.-H., Hou, Z.-G., Chen, C., & Wang, S. (2025). *Towards Autonomous Cardiac Ultrasound Scanning: Combining Physician Expertise and Machine Intelligence.* IEEE Transactions on Medical Robotics and Bionics, 7(2), 782-792.

**Identifiers:** DOI: 10.1109/TMRB.2025.3556539

**Type:** peer-reviewed-primary

**Cited in:**
- F3a [5] — tier: primary

---

#### `hao2024visual` — [M46]

**Citation:**
Hao, M., Guo, J., Liu, C., Chen, C., & Wang, S. (2024). *Development and preliminary testing of a prior knowledge-based visual navigation system for cardiac ultrasound scanning.* Biomedical Engineering Letters, 14(2), 307-316.

**Identifiers:** DOI: 10.1007/s13534-023-00338-z

**Type:** peer-reviewed-primary

**Cited in:**
- F3a [8] — tier: supporting

---

#### `hennersperger2017mribased` — [M50]

**Citation:**
Hennersperger, C., Fuerst, B., Virga, S., Zettinig, O., Frisch, B., Neff, T., & Navab, N. (2017). *Towards MRI-Based Autonomous Robotic US Acquisitions: A First Feasibility Study.* IEEE Transactions on Medical Imaging, 36(2), 538-548.

**Identifiers:** DOI: 10.1109/TMI.2016.2620723

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [4] — tier: primary
- F5 [3] — tier: primary
- F6 [16] — tier: primary

**Notes:** MRI-based robotic ultrasound acquisition feasibility study.

---

#### `akbari2021force` — [M51]

**Citation:**
Akbari, M., Carriere, J., Meyer, T., Sloboda, R., Husain, S., Usmani, N., & Tavakoli, M. (2021). *Robotic Ultrasound Scanning With Real-Time Image-Based Force Adjustment: Quick Response for Enabling Physical Distancing During the COVID-19 Pandemic.* Frontiers in Robotics and AI, 8, Article 645424.

**Identifiers:** DOI: 10.3389/frobt.2021.645424

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [5] — tier: primary
- F5 [7] — tier: primary
- F6 [14] — tier: primary
- F7 [7] — tier: primary
- F8 [13] — tier: primary

**Notes:** Robotic ultrasound force-adjustment comparator.

---

#### `ning2021autonomic` — [M52]

**Citation:**
Ning, G.-Z., Zhang, X., & Liao, H. (2021). *Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning.* IEEE Transactions on Biomedical Engineering, 68(9), 2787-2797.

**Identifiers:** DOI: 10.1109/TBME.2021.3054413

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [6] — tier: supporting
- F4 [7] — tier: supporting

**Notes:** Distinct from `ning2021forcecontrol` ([M91]).

---

#### `ning2023vascular` — [M53]

**Citation:**
Ning, G., Liang, H., Zhang, X., & Liao, H. (2023). *Autonomous Robotic Ultrasound Vascular Imaging System With Decoupled Control Strategy for External-Vision-Free Environments.* IEEE Transactions on Biomedical Engineering, 70(11), 3166-3177.

**Identifiers:** DOI: 10.1109/TBME.2023.3279114

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [7] — tier: primary

---

#### `su2024thyroid` — [M54]

**Citation:**
Su, K., Liu, J., Ren, X., Huo, Y., Du, G., Zhao, W., Wang, X., Liang, B., Li, D., & Liu, P. X. (2024). *A fully autonomous robotic ultrasound system for thyroid scanning.* Nature Communications, 15, Article 4004.

**Identifiers:** DOI: 10.1038/s41467-024-48421-y

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [12] — tier: primary
- F5 [8] — tier: supporting
- F6 [19] — tier: primary
- F7 [12] — tier: primary
- F8 [9] — tier: primary

**Notes:** Fully autonomous thyroid-scanning comparator; adjacent non-cardiac robotic-US evidence.

---

#### `li-x2025quality` — [M55]

**Citation:**
Li, X., Liao, L., Wu, K., Meng, A. T., Jiang, Y., Zhu, Y., Cui, C., Xu, X., Shi, B., & Fei, H. (2025). *An automatic and real-time echocardiography quality scoring system based on deep learning to improve reproducible assessment of left ventricular ejection fraction.* Quantitative Imaging in Medicine and Surgery, 15(1), 770-785.

**Identifiers:** DOI: 10.21037/qims-24-512

**Type:** peer-reviewed-primary

**Cited in:**
- F3b [16] — tier: supporting
- F5 [19] — tier: primary
- F7 [9] — tier: primary
- F8 [16] — tier: primary

---

#### `yue2025echoworld` — [M58]

**Citation:**
Yue, Y., Wang, Y., Jiang, H., Liu, P., Song, S., & Huang, G. (2025). *EchoWorld: Learning Motion-Aware World Models for Echocardiography Probe Guidance.* In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2025).

**Identifiers:** arXiv: 2504.13065; URL: https://openaccess.thecvf.com/content/CVPR2025/papers/Yue_EchoWorld_Learning_Motion-Aware_World_Models_for_Echocardiography_Probe_Guidance_CVPR_2025_paper.pdf

**Type:** peer-reviewed-primary

**Cited in:**
- F4 [9] — tier: primary
- F7 [16] — tier: primary
- F8 [17] — tier: primary

**Notes:** CVPR 2025 conference paper with arXiv companion recorded in identifiers.

---

#### `christensen2024visionlanguage` — [M62]

**Citation:**
Christensen, M., Vukadinovic, M., Yuan, N., & Ouyang, D. (2024). *Vision-language foundation model for echocardiogram interpretation.* Nature Medicine, 30(5), 1481-1488.

**Identifiers:** DOI: 10.1038/s41591-024-02959-y; arXiv: 2308.15670

**Type:** peer-reviewed-primary

**Cited in:**
- F4 [13] — tier: supporting
- F4 [14] — tier: supporting
- F7 [17] — tier: primary
- F8 [19] — tier: primary

**Notes:** Published Nature Medicine version; arXiv companion recorded in identifiers.

---

#### `kim2025echofm` — [M63]

**Citation:**
Kim, S., Jin, P., Song, S., Chen, C., Li, Y., Ren, H., Li, X., Liu, T., & Li, Q. (2025). *EchoFM: Foundation Model for Generalizable Echocardiogram Analysis.* IEEE Transactions on Medical Imaging, 44(10), 4049-4062.

**Identifiers:** DOI: 10.1109/TMI.2025.3580713

**Type:** peer-reviewed-primary

**Cited in:**
- F4 [15] — tier: primary

---

#### `li-j2023style` — [M69]

**Citation:**
Li, J., Uddin, M. M. E., Howe, R. D. J., & Fan, R. E. (2023). *Style transfer-enabled Sim2Real framework for efficient learning of robotic transesophageal echocardiography using simulation.* Procedia Computer Science, 226, 99-105.

**Identifiers:** DOI: 10.1016/j.procs.2023.10.642; arXiv: 2305.09169

**Type:** peer-reviewed-primary

**Cited in:**
- F4 [21] — tier: supporting

**Notes:** Published proceedings article; Li-J citekey distinguishes this entry from Li-K and Li-X.

---

#### `duelmer2025ultraray` — [M71]

**Citation:**
Duelmer, F., Azampour, M. F., Wysocki, M., & Navab, N. (2025). *UltraRay: Introducing Full-Path Ray Tracing in Physics-Based Ultrasound Simulation.* In *Medical Image Computing and Computer Assisted Intervention -- MICCAI 2025*, Lecture Notes in Computer Science, 15961, 653-662.

**Identifiers:** DOI: 10.1007/978-3-032-04937-7_62; arXiv: 2501.05828

**Type:** peer-reviewed-primary

**Cited in:**
- F4 [23] — tier: supporting

**Notes:** MICCAI 2025 conference paper; validation detail is limited.

---

#### `amadou2024simulation` — [M75]

**Citation:**
Amadou, A. A., Pototzky, T., Bendahan, L., Saloux, E., Mertens, L., Cumen, A., Lalande, A., Bernard, O., & Jodoin, P. M. (2024). *Cardiac ultrasound simulation for autonomous ultrasound navigation.* Frontiers in Cardiovascular Medicine, 11, Article 1384421.

**Identifiers:** DOI: 10.3389/fcvm.2024.1384421

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [4] — tier: supporting

---

#### `fang2017forceassisted` — [M76]

**Citation:**
Fang, T. Y., Zhang, H. K., Finocchi, R., Taylor, R. H., & Boctor, E. M. (2017). *Force-assisted ultrasound imaging system through dual force sensing and admittance robot control.* International Journal of Computer Assisted Radiology and Surgery, 12(6), 983-991.

**Identifiers:** DOI: 10.1007/s11548-017-1566-9

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [6] — tier: primary

---

#### `smith1994improvedphantom` — [M77]

**Citation:**
Smith, S. W., Combs, M. P., Adams, D. B., & Kisslo, J. A. (1994). *Improved cardiac anthropomorphic phantom.* Journal of Ultrasound in Medicine, 13(8), 601-605.

**Identifiers:** DOI: 10.7863/jum.1994.13.8.601

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [9] — tier: primary

**Notes:** Cardiac anthropomorphic phantom paper; related to Smith 1989 ([M79]).

---

#### `bolwin2018thorax` — [M78]

**Citation:**
Bolwin, K., Czekalla, B., Frohwein, L. J., Büther, F., & Schäfers, K. P. (2018). *Anthropomorphic thorax phantom for cardio-respiratory motion simulation in tomographic imaging.* Physics in Medicine and Biology, 63(3), 035009.

**Identifiers:** DOI: 10.1088/1361-6560/aaa201

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [12] — tier: primary

---

#### `smith1989anthropomorphic` — [M79]

**Citation:**
Smith, S. W., & Rinaldi, J. E. (1989). *Anthropomorphic Cardiac Ultrasound Phantom.* IEEE Transactions on Biomedical Engineering, 36(10), 1055-1058.

**Identifiers:** DOI: 10.1109/10.40807

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [13] — tier: supporting

**Notes:** Foundational cardiac ultrasound phantom paper; related to Smith 1994 ([M77]).

---

#### `solvin2023teleoperated` — [M80]

**Citation:**
Solvin, H., Sajadi, S. M. R., Lippert, M., Massey, R., Holmstrøm, H., Elle, O. J., Mathiassen, K., & Brun, H. (2023). *Feasibility of teleoperated robotic echocardiography – A pilot study.* WFUMB Ultrasound Open, 1(2), 100018.

**Identifiers:** DOI: 10.1016/j.wfumbo.2023.100018

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [15] — tier: primary
- F6 [9] — tier: primary
- F7 [14] — tier: primary
- F8 [8] — tier: primary

**Notes:** Teleoperated robotic echocardiography pilot study.

---

#### `ulrich2021probecontact` — [M82]

**Citation:**
Ulrich, C. M., & Struijk, L. N. S. A. (2021). *Probe contact forces during obstetric ultrasound scans: A design parameter for robot-assisted ultrasound.* International Journal of Industrial Ergonomics, 86, 103224.

**Identifiers:** DOI: 10.1016/j.ergon.2021.103224

**Type:** peer-reviewed-primary

**Cited in:**
- F5 [21] — tier: supporting

---

#### `shida2025navigation` — [M84]

**Citation:**
Shida, Y., Kumagai, S., & Iwata, H. (2025). *Robotic navigation with deep reinforcement learning in transthoracic echocardiography.* International Journal of Computer Assisted Radiology and Surgery, 20, 191-202.

**Identifiers:** DOI: 10.1007/s11548-024-03275-z

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [4] — tier: primary
- F7 [4] — tier: primary
- F8 [5] — tier: primary

**Notes:** Distinct from Shida 2023 PLAX ([M40]) and Shida 2023 seated-style system ([M94]).

---

#### `arbeille2014teleoperated` — [M85]

**Citation:**
Arbeille, P., Poisson, G., Vieyres, P., Ayoub, J., Porcher, M., & Boulay, J.-L. (2014). *Tele-operated echocardiography using a robotic arm and an internet connection.* Ultrasonics.

**Identifiers:** DOI: 10.1016/j.ultras.2014.10.015

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [7] — tier: primary

---

#### `sharifi2017teleechography` — [M86]

**Citation:**
Sharifi, M., Behzadipour, S., Salarieh, H., & Tavakoli, M. (2017). *Tele-echography of moving organs using an impedance-controlled telerobotic system.* Mechatronics.

**Identifiers:** DOI: 10.1016/j.mechatronics.2017.05.006

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [8] — tier: primary

---

#### `chatelain2015visualservoing` — [M87]

**Citation:**
Chatelain, P., Krupa, A., & Navab, N. (2015). *Optimization of ultrasound image quality via visual servoing.* In Proceedings of the IEEE International Conference on Robotics and Automation (ICRA), 5997-6002.

**Identifiers:** DOI: 10.1109/ICRA.2015.7140040

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [10] — tier: primary

**Notes:** ICRA 2015 conference proceedings.

---

#### `chatelain2017confidencedriven` — [M88]

**Citation:**
Chatelain, P., Krupa, A., & Navab, N. (2017). *Confidence-driven control of an ultrasound probe.* IEEE Transactions on Robotics, 33(6), 1410-1424.

**Identifiers:** DOI: 10.1109/TRO.2017.2723618

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [11] — tier: primary

---

#### `jiang-z2020normal` — [M89]

**Citation:**
Jiang, Z., Grimm, M., Zhou, M., Hu, Y., Esteban, J., & Navab, N. (2020). *Automatic normal positioning of robotic ultrasound probe based only on confidence map optimization and force measurement.* IEEE Robotics and Automation Letters, 5(2), 1342-1349.

**Identifiers:** DOI: 10.1109/LRA.2020.2967682

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [12] — tier: primary

**Notes:** Robotic ultrasound probe positioning/control comparator; Jiang-Z citekey distinguishes this entry from Jiang-H entries.

---

#### `welleweerd2020breast` — [M90]

**Citation:**
Welleweerd, M. K., de Groot, A. G., de Looijer, S. O. H., Siepel, F. J., & Stramigioli, S. (2020). *Automated robotic breast ultrasound acquisition using ultrasound feedback.* In Proceedings of the IEEE International Conference on Robotics and Automation (ICRA), 9946-9952.

**Identifiers:** DOI: 10.1109/ICRA40945.2020.9196736

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [13] — tier: primary

**Notes:** ICRA 2020 conference proceedings.

---

#### `ning2021forcecontrol` — [M91]

**Citation:**
Ning, G., Chen, J., Zhang, X., & Liao, H. (2021). *Force-guided autonomous robotic ultrasound scanning control method for soft uncertain environment.* International Journal of Computer Assisted Radiology and Surgery, 16(12), 2189-2199.

**Identifiers:** DOI: 10.1007/s11548-021-02462-6; PMID: 34373973

**Type:** peer-reviewed-primary

**Cited in:**
- F2 [3] — tier: primary
- F6 [15] — tier: primary
- F7 [10] — tier: primary
- F8 [11] — tier: primary

**Notes:** Force-guided autonomous robotic ultrasound scanning; PMID recorded with DOI. Distinct from `ning2021autonomic` ([M52]).

---

#### `virga2016forcecompliant` — [M92]

**Citation:**
Virga, S., Zettinig, O., Esposito, M., Pfister, K., Frisch, B., Neff, T., Navab, N., & Hennersperger, C. (2016). *Automatic force-compliant robotic ultrasound screening of abdominal aortic aneurysms.* In Proceedings of the IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 508-513.

**Identifiers:** DOI: 10.1109/IROS.2016.7759101

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [17] — tier: primary

**Notes:** IROS 2016 conference proceedings.

---

#### `huang2021imitation` — [M93]

**Citation:**
Huang, Y., Xiao, W., Wang, C., Liu, H., Huang, R., & Sun, Z. (2021). *Towards fully autonomous ultrasound scanning robot with imitation learning based on clinical protocols.* IEEE Robotics and Automation Letters, 6(2), 3671-3678.

**Identifiers:** DOI: 10.1109/LRA.2021.3064283

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [18] — tier: primary

---

#### `shida2023posture` — [M94]

**Citation:**
Shida, Y., Sugawara, M., Tsumura, R., Chiba, H., Uejima, T., & Iwata, H. (2023). *Diagnostic posture control system for seated-style echocardiography robot.* International Journal of Computer Assisted Radiology and Surgery, 18(5), 887-897.

**Identifiers:** DOI: 10.1007/s11548-022-02829-3

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [21] — tier: primary

**Notes:** Distinct from Shida 2023 PLAX ([M40]) and Shida 2025 DRL navigation ([M84]).

---

#### `moravi2023guidance` — [M95]

**Citation:**
Mor-Avi, V., Khandheria, B., Klempfner, R., et al. (2023). *Real-Time Artificial Intelligence-Based Guidance of Echocardiographic Imaging by Novices: Image Quality and Suitability for Diagnostic Interpretation and Quantitative Analysis.* Circulation: Cardiovascular Imaging, 16(11), e015569.

**Identifiers:** DOI: 10.1161/CIRCIMAGING.123.015569

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [23] — tier: primary

**Notes:** Hyphen in surname "Mor-Avi" collapsed to `moravi` in citekey.

---

#### `jiang-h2024cardiaccopilot` — [M96]

**Citation:**
Jiang, H., Sun, Z., Jia, N., et al. (2024). *Cardiac Copilot: Automatic Probe Guidance for Echocardiography with World Model.* In Medical Image Computing and Computer-Assisted Intervention (MICCAI 2024).

**Identifiers:** DOI: 10.1007/978-3-031-72378-0_18; arXiv: 2406.13165

**Type:** peer-reviewed-primary

**Cited in:**
- F6 [25] — tier: primary

**Notes:** MICCAI 2024 conference proceedings with arXiv companion recorded in identifiers.

---

#### `an2026posture` — [M97]

**Citation:**
An, S., & Ko, S. Y. (2026). *Automatic Robotic Scanning System for Echocardiography: Patient Posture Identification and Respiratory Compensation Using Deep Learning.* Mechatronics, 117, 103513.

**Identifiers:** DOI: 10.1016/j.mechatronics.2026.103513

**Type:** peer-reviewed-primary

**Cited in:**
- F7 [6] — tier: primary
- F8 [4] — tier: primary

**Notes:** Cardiac robotic-US system with patient posture identification and respiratory compensation via deep learning.

---

#### `zakeri2026visualservoing` — [M98]

**Citation:**
Zakeri, E., Spilkin, A., Elmekki, H., Zanuttini, A., Xie, W. F., Kadem, L., Bentahar, J., & Pibarot, P. (2026). *Deep Reinforcement Learning-Based Ultrasound Visual Servoing Scheme for Autonomous Robotic Echocardiography.* IEEE Transactions on Medical Robotics and Bionics, 8(1), 151-166.

**Identifiers:** DOI: 10.1109/TMRB.2025.3646715

**Type:** peer-reviewed-primary

**Cited in:**
- F7 [11] — tier: primary
- F8 [6] — tier: primary

**Notes:** Deep RL-based ultrasound visual servoing scheme for autonomous robotic echocardiography.

---

#### `alquwaynim2026fusion` — [M99]

**Citation:**
Alquwaynim, K., Noga, M., Becher, H., Windram, J., Alharkan, W., Foster, B., & Punithakumar, K. (2026). *Robotic-Arm Assisted Multi-Apical View 3-D Fusion of Echocardiography for Enhanced Left Ventricular Assessment Using Wavelet.* Ultrasound in Medicine & Biology, 52(4), 947-953.

**Identifiers:** DOI: 10.1016/j.ultrasmedbio.2026.01.006

**Type:** peer-reviewed-primary

**Cited in:**
- F7 [20] — tier: primary
- F8 [7] — tier: primary

**Notes:** Robotic-arm assisted multi-apical view 3-D fusion echocardiography for enhanced LV assessment.

---

#### `raina2026aura` — [M103]

**Citation:**
Raina, D., Al-Zogbi, L., Teixeira, B., Singh, V., Kapoor, A., Fleiter, T., Bell, M. A. L., Pandian, V., & Krieger, A. (2026). *AURA-CVC: Autonomous Ultrasound-guided Robotic Assistance for Central Venous Catheterization.* International Journal of Computer Assisted Radiology and Surgery.

**Identifiers:** DOI: 10.1007/s11548-026-03572-9

**Type:** peer-reviewed-primary

**Cited in:**
- Not in an F-file. Cited in `04_proposal_development/outlines/final_proposal_draft.md` (Aim 2, [M103]) — tier: supporting.

**Notes:** Autonomous ultrasound-guided robotic vascular-access (central venous catheterization) system; cited as the precedent for generalizing the in-basin approach to an unknown patient surface, named as future work rather than built here.

---

### Type: peer-reviewed-review

#### `lowry2022echocardiography` — [M1]

**Citation:**
Lowry, M. T. H., & Gibson, P. H. (2022). *Echocardiography.* Medicine, 50(6), 357-362.

**Identifiers:** DOI: 10.1016/j.mpmed.2022.03.008

**Type:** peer-reviewed-review

**Cited in:**
- F1 [1] — tier: primary

**Notes:** Clinical review in the Medicine journal.

---

#### `zangiabadi2024musculoskeletal` — [M9]

**Citation:**
Zangiabadi, Z., Makki, F., & Tahernejad, S. (2024). *Musculoskeletal disorders among sonographers: a systematic review and meta-analysis.* BMC Health Services Research, 24, 1233.

**Identifiers:** DOI: 10.1186/s12913-024-11666-w

**Type:** peer-reviewed-review

**Cited in:**
- F1 [9] — tier: primary

**Notes:** Systematic review and meta-analysis.

---

#### `constantinescu2018teleultrasonography` — [M16]

**Citation:**
Constantinescu, E. C., Nicolau, C., & Saftoiu, A. (2018). *Recent Developments in Tele-Ultrasonography.* Current Health Sciences Journal, 44(2), 1.

**Identifiers:** DOI: 10.12865/CHSJ.44.02.01

**Type:** peer-reviewed-review

**Cited in:**
- F1 [16] — tier: supporting

---

#### `jiang-z2023robotic` — [M23]

**Citation:**
Jiang, Z., Salcudean, S. E., & Navab, N. (2023). *Robotic ultrasound imaging: State-of-the-art and future perspectives.* Medical Image Analysis, 89, 102878.

**Identifiers:** DOI: 10.1016/j.media.2023.102878

**Type:** peer-reviewed-review

**Cited in:**
- F2 [1] — tier: primary
- F3b [1] — tier: supporting
- F5 [1] — tier: primary
- F6 [1] — tier: primary

**Notes:** Robotic ultrasound review; cited for field, gap, validation, and prior-systems framing.

---

#### `monsky2025telerobotic` — [M24]

**Citation:**
Monsky, W. L., James, R. C., Krishnan, A. U., & Seslar, S. P. (2025). *Remote and Telerobotic Ultrasound Imaging.* Methodist DeBakey Cardiovascular Journal, 21(5), 60-70.

**Identifiers:** DOI: 10.14797/mdcvj.1645

**Type:** peer-reviewed-review

**Cited in:**
- F2 [2] — tier: primary
- F4 [6] — tier: supporting

---

#### `bi2024machine` — [M33]

**Citation:**
Bi, Y., Jiang, Z., Duelmer, F., Huang, D., & Navab, N. (2024). *Machine Learning in Robotic Ultrasound Imaging: Challenges and Perspectives.* Annual Review of Control, Robotics, and Autonomous Systems, 7, 335-357.

**Identifiers:** DOI: 10.1146/annurev-control-091523-100042; arXiv: 2401.02376

**Type:** peer-reviewed-review

**Cited in:**
- F2 [12] — tier: supporting

---

#### `muratore2021robot` — [M34]

**Citation:**
Muratore, F., Ramos, F., Turk, G., Yu, W., Gienger, M., & Peters, J. (2022). *Robot Learning From Randomized Simulations: A Review.* Frontiers in Robotics and AI, 9, 799893.

**Identifiers:** DOI: 10.3389/frobt.2022.799893; arXiv: 2111.00956

**Type:** peer-reviewed-review

**Cited in:**
- F2 [13] — tier: background

---

#### `munir2025survey` — [M48]

**Citation:**
Munir, K., Al-Battal, A. F., Alsheghri, A., Becher, H., Noga, M., & Punithakumar, K. (2025). *A Survey of Autonomous Robotic Ultrasound Scanning Systems.* IEEE Access, 13, 103178-103197.

**Identifiers:** DOI: 10.1109/ACCESS.2025.3574464

**Type:** peer-reviewed-review

**Cited in:**
- F3b [2] — tier: supporting
- F4 [2] — tier: supporting

---

#### `qin2026review` — [M49]

**Citation:**
Qin, Y., Dang, L., Ren, F., Li, Z., Duan, L., Wang, H., & Han, J. (2026). *A Review and Perspective of Techniques for Autonomous Robotic Ultrasound Acquisitions.* Sensors, 26(7), 2081.

**Identifiers:** DOI: 10.3390/s26072081

**Type:** peer-reviewed-review

**Cited in:**
- F3b [3] — tier: supporting
- F4 [3] — tier: supporting
- F5 [2] — tier: primary

---

#### `han2026recognition` — [M56]

**Citation:**
Han, Y., Wen, P., Liu, Z., Yi, R., Chen, Y., & Cao, S. (2026). *From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography.* Ultrasound in Medicine & Biology.

**Identifiers:** DOI: 10.1016/j.ultrasmedbio.2025.12.007

**Type:** peer-reviewed-review

**Cited in:**
- F4 [1] — tier: primary
- F7 [1] — tier: primary
- F8 [18] — tier: primary

**Notes:** Synthesis/review paper integrating deep-learning perception with robotic control for TTE.

---

#### `solanocordero2025bmode` — [M70]

**Citation:**
Solano-Cordero, C. M., Encina-Baranda, N., Pérez-Liva, M., & Herraiz, J. L. (2025). *Recent Advances in B-Mode Ultrasound Simulators.* Applied Sciences, 15(23), 12535.

**Identifiers:** DOI: 10.3390/app152312535

**Type:** peer-reviewed-review

**Cited in:**
- F4 [22] — tier: primary
- F5 [BG2] — tier: background

**Notes:** B-mode ultrasound simulator review; primary in enabling technologies and background in validation models.

---

#### `illi2022translating` — [M83]

**Citation:**
Illi, J., Bernhard, B., Nguyen, C., Pilgrim, T., Praz, F., Gloeckler, M., Windecker, S., Haeberlin, A., & Gräni, C. (2022). *Translating Imaging Into 3D Printed Cardiovascular Phantoms: A Systematic Review of Applications, Technologies, and Validation.* JACC: Basic to Translational Science, 7(10), 1050-1062.

**Identifiers:** DOI: 10.1016/j.jacbts.2022.01.002

**Type:** peer-reviewed-review

**Cited in:**
- F5 [BG1] — tier: background

**Notes:** Background source for cardiovascular phantom landscape; not specific to closed-loop TTE validation.

---

### Type: preprint

#### `cao2026anatomical` — [M29]

**Citation:**
Cao, Z., Wu, Z., Wang, Y., Lin, P.-H., Zhang, L., Xie, Z., Zhao, H., & Ding, H. (2026). *Anatomical Prior-Driven Framework for Autonomous Robotic Cardiac Ultrasound Standard View Acquisition.* arXiv:2603.21134. Accepted for IEEE International Conference on Robotics and Automation (ICRA 2026).

**Identifiers:** DOI: 10.48550/arXiv.2603.21134; arXiv: 2603.21134

**Type:** preprint

**Cited in:**
- F2 [8] — tier: supporting
- F3b [18] — tier: supporting

**Notes:** Accepted at ICRA 2026; treat as preprint until a published proceedings DOI is available.

---

#### `brohan2023rt2` — [M37]

**Citation:**
Brohan, A. et al. *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.* arXiv preprint, 2023.

**Identifiers:** arXiv: 2307.15818

**Type:** preprint

**Cited in:**
- F2 [16] — tier: background

---

#### `munim2026echojepa` — [M57]

**Citation:**
Munim, A., Fallahpour, A., Szasz, T., Attarpour, A., Jiang, R., Sooriyakanthan, B., Sooriyakanthan, M., Whitney, H., Slivnick, J., Rubin, B., Tsang, W., & Wang, B. (2026). *EchoJEPA: A Latent Predictive Foundation Model for Echocardiography.* arXiv:2602.02603.

**Identifiers:** DOI: 10.48550/arXiv.2602.02603; arXiv: 2602.02603

**Type:** preprint

**Cited in:**
- F4 [8] — tier: supporting
- F7 [18] — tier: primary
- F8 [20] — tier: primary

---

#### `wang-t2026ultrastar` — [M59]

**Citation:**
Wang, T., Jiang, H., Li, C., Wang, D., Tang, Y., Sun, Z., Deng, Y., Song, S., & Huang, G. (2026). *UltraStar: Semantic-Aware Star Graph Modeling for Echocardiography Navigation.* arXiv:2603.01461.

**Identifiers:** DOI: 10.48550/arXiv.2603.01461; arXiv: 2603.01461

**Type:** preprint

**Cited in:**
- F4 [10] — tier: supporting

**Notes:** Wang-T citekey distinguishes this entry from Wang-F.

---

#### `zhang2026sonoselect` — [M60]

**Citation:**
Zhang, Y., Hou, Y., Li, L., Qin, Z., Liu, Y., & Yao, Y. (2026). *SonoSelect: Efficient Ultrasound Perception via Active Probe Exploration.* arXiv:2604.05933.

**Identifiers:** DOI: 10.48550/arXiv.2604.05933; arXiv: 2604.05933

**Type:** preprint

**Cited in:**
- F4 [11] — tier: supporting

**Notes:** arXiv record was withdrawn due to incorrect institutional affiliation information; use cautiously or replace before relying on it.

---

#### `li-f2026daiss` — [M61]

**Citation:**
Li, F., Liu, P., Wang, S., Wang, N., Jiang, Z., Navab, N., & Bi, Y. (2026). *DAISS: Phase-Aware Imitation Learning for Dual-Arm Robotic Ultrasound-Guided Interventions.* arXiv:2603.07663.

**Identifiers:** DOI: 10.48550/arXiv.2603.07663; arXiv: 2603.07663

**Type:** preprint

**Cited in:**
- F4 [12] — tier: supporting

**Notes:** ArXiv preprint; earlier ICLR-acceptance note was not confirmed in the targeted metadata check.

---

#### `osullivan2026marcus` — [M64]

**Citation:**
O'Sullivan, J. W., Asadi, M., Elbe, L., Chaudhari, A., Nedaee, T., Haddad, F., Salerno, M., Fei-Fei, L., Adeli, E., Arnaout, R., & Ashley, E. A. (2026). *MARCUS: An Agentic, Multimodal Vision-Language Model for Cardiac Diagnosis and Management.* arXiv:2603.22179.

**Identifiers:** DOI: 10.48550/arXiv.2603.22179; arXiv: 2603.22179

**Type:** preprint

**Cited in:**
- F4 [16] — tier: supporting

---

#### `sapkota2025visionlanguageaction` — [M65]

**Citation:**
Sapkota, R., Cao, Y., Roumeliotis, K. I., & Karkee, M. (2025). *Vision-Language-Action Models: Concepts, Progress, Applications and Challenges.* arXiv:2505.04769.

**Identifiers:** DOI: 10.48550/arXiv.2505.04769; arXiv: 2505.04769

**Type:** preprint

**Cited in:**
- F4 [17] — tier: supporting

**Notes:** VLA survey; currently supporting-tier only. Revisit during proposal citation checks if it becomes load-bearing.

---

#### `bjorck2025gr00t` — [M66]

**Citation:**
Bjorck, J., Castañeda, F., Cherniadev, N., Da, X., Ding, R., Fan, L. J., Fang, Y., Fox, D., Hu, F., Huang, S., Jang, J., Jiang, Z., Kautz, J., Kundalia, K., Lao, L., Li, Z., Lin, Z., Lin, K., Liu, G., Llontop, E., Magne, L., Mandlekar, A., Narayan, A., Nasiriany, S., Reed, S., Tan, Y. L., Wang, G., Wang, Z., Wang, J., Wang, Q., Xiang, J., Xie, Y., Xu, Y., Xu, Z., Ye, S., Yu, Z., Zhang, A., Zhang, H., Zhao, Y., Zheng, R., & Zhu, Y. (2025). *GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.* NVIDIA technical report / arXiv:2503.14734.

**Identifiers:** DOI: 10.48550/arXiv.2503.14734; arXiv: 2503.14734

**Type:** preprint

**Cited in:**
- F4 [18] — tier: supporting

**Notes:** NVIDIA technical report released as arXiv preprint.

---

#### `xiang2025parallels` — [M67]

**Citation:**
Xiang, T.-Y., Jin, A.-Q., Zhou, X.-H., Gui, M.-J., Xie, X.-L., Liu, S.-Q., Wang, S.-Y., Duan, S.-B., Xie, F.-C., Wang, W.-K., Wang, S.-C., Li, L.-Y., Tu, T., & Hou, Z.-G. (2025). *Parallels Between VLA Model Post-Training and Human Motor Learning: Progress, Challenges, and Trends.* arXiv:2506.20966.

**Identifiers:** DOI: 10.48550/arXiv.2506.20966; arXiv: 2506.20966

**Type:** preprint

**Cited in:**
- F4 [19] — tier: supporting

---

#### `wang-f2026proprioceptively` — [M68]

**Citation:**
Wang, F., Zhou, P., Qi, J., Lyu, S., Navarro-Alarcon, D., & Guo, G. (2026). *Think Proprioceptively: Embodied Visual Reasoning for VLA Manipulation.* arXiv:2602.06575.

**Identifiers:** DOI: 10.48550/arXiv.2602.06575; arXiv: 2602.06575

**Type:** preprint

**Cited in:**
- F4 [20] — tier: supporting

**Notes:** Wang-F citekey distinguishes this entry from Wang-T.

---

#### `bertramo2025diffus` — [M72]

**Citation:**
Bertramo, N., Duguey, G., & Gopalakrishnan, V. (2025). *DiffUS: Differentiable Ultrasound Rendering from Volumetric Imaging.* arXiv:2508.06768. Accepted for MICCAI ASMUS 2025.

**Identifiers:** DOI: 10.48550/arXiv.2508.06768; arXiv: 2508.06768

**Type:** preprint

**Cited in:**
- F4 [24] — tier: supporting

**Notes:** Accepted for MICCAI ASMUS 2025; treat as preprint until proceedings metadata is available.

---

#### `urrea2026sparse` — [M73]

**Citation:**
Urrea, S., Basarab, A., Liebgott, H., & Arguello, H. (2026). *End-to-end optimization of sparse ultrasound linear probes.* arXiv:2603.29014.

**Identifiers:** DOI: 10.48550/arXiv.2603.29014; arXiv: 2603.29014

**Type:** preprint

**Cited in:**
- F4 [25] — tier: supporting

---

### Type: conference-abstract

#### `windram2025proofofconcept` — [M47]

**Citation:**
Windram, J., Ahmed, A., Becher, H., Foster, B., Noga, M., Almajed, N., Boulanger, P., & Punithakumar, K. (2025). *Robotic acquisition of echocardiographic images, a proof of concept and safety study.* European Heart Journal – Cardiovascular Imaging, 26(Supplement_1), jeae333.014.

**Identifiers:** DOI: 10.1093/ehjci/jeae333.014

**Type:** conference-abstract

**Cited in:**
- F3a [9] — tier: background
- F3b [11] — tier: background
- F5 [16] — tier: primary

**Notes:** Conference abstract; use cautiously and do not present as mature validation evidence.

---

#### `windram2026pilot` — [M81]

**Citation:**
Windram, J., Ahmed, A., Becher, H., Foster, B., Noga, M., Almajed, N., Boulanger, P., & Punithakumar, K. (2026). *Robotic assisted echocardiography, a pilot clinical validation study.* European Heart Journal – Cardiovascular Imaging, 27(Supplement 1), jeaf367.005.

**Identifiers:** DOI: 10.1093/ehjci/jeaf367.005

**Type:** conference-abstract

**Cited in:**
- F5 [17] — tier: primary

**Notes:** Conference abstract; use cautiously and do not present as mature validation evidence.

---

### Type: standard-or-official

#### `bls2024diagnostic` — [M2]

**Citation:**
U.S. Bureau of Labor Statistics. *Diagnostic Medical Sonographers.* Occupational Outlook Handbook (2024-2034 projections).

**Identifiers:** URL: https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm

**Type:** standard-or-official

**Cited in:**
- F1 [2] — tier: supporting

**Notes:** U.S. government labor statistics; page may update over time.

---

#### `bls2024cardiovascular` — [M3]

**Citation:**
U.S. Bureau of Labor Statistics. *Cardiovascular Technologists and Technicians.* Occupational Outlook Handbook (2024-2034 projections).

**Identifiers:** URL: https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm

**Type:** standard-or-official

**Cited in:**
- F1 [3] — tier: supporting

---

#### `asrt2023staffing` — [M4]

**Citation:**
American Society of Radiologic Technologists. (2023). *Radiologic Sciences Workplace and Staffing Survey 2023.*

**Identifiers:** URL: https://www.asrt.org/docs/default-source/research/staffing-surveys/radiologic-sciences-workplace-and-staffing-survey-2023.pdf

**Type:** standard-or-official

**Cited in:**
- F1 [4] — tier: primary

**Notes:** Society staffing survey PDF.

---

#### `asrt2025staffing` — [M5]

**Citation:**
American Society of Radiologic Technologists. (2025). *Radiologic Sciences Workplace and Staffing Survey 2025.*

**Identifiers:** URL: https://www.asrt.org/docs/default-source/research/staffing-surveys/2025-radiologic-sciences-workplace-and-staffing-survey.pdf

**Type:** standard-or-official

**Cited in:**
- F1 [5] — tier: primary

**Notes:** Society staffing survey PDF.

---

#### `picard2011ase` — [M13]

**Citation:**
Picard, M. H., Adams, D., Bierig, S. M., et al. (2011). *American Society of Echocardiography recommendations for quality echocardiography laboratory operations.* Journal of the American Society of Echocardiography, 24(1), 1-10.

**Identifiers:** DOI: 10.1016/j.echo.2010.11.006

**Type:** standard-or-official

**Cited in:**
- F1 [13] — tier: primary

**Notes:** ASE society recommendations.

---

#### `wharton2015minimum` — [M44]

**Citation:**
Wharton, G., Steeds, R., Allen, J., Phillips, H., Jones, R., Kanagala, P., Lloyd, G., Masani, N., Mathew, T., Oxborough, D., Rana, B., Sandoval, J., Wheeler, R., O'Gallagher, K., & Sharma, V. (2015). *A minimum dataset for a standard adult transthoracic echocardiogram: a guideline protocol from the British Society of Echocardiography.* Echo Research & Practice, 2(1), G9-G24.

**Identifiers:** DOI: 10.1530/ERP-14-0079

**Type:** standard-or-official

**Cited in:**
- F3a [6] — tier: supporting

**Notes:** BSE 2015 minimum dataset guideline.

---

#### `robinson2020practical` — [M45]

**Citation:**
Robinson, S., Rana, B., Oxborough, D., Steeds, R., Monaghan, M., Stout, M., Pearce, K., Harkness, A., Ring, L., Paton, M., Akhtar, W., Bedair, R., Bhattacharyya, S., Collins, K., Oxley, C., Sandoval, J., Schofield, R., Siva, A., Parker, K., Willis, J., & Augustine, D. X. (2020). *A practical guideline for performing a comprehensive transthoracic echocardiogram in adults: the British Society of Echocardiography minimum dataset.* Echo Research & Practice, 7(4), G59-G93.

**Identifiers:** DOI: 10.1530/ERP-20-0026

**Type:** standard-or-official

**Cited in:**
- F3a [7] — tier: supporting
- F5 [22] — tier: primary

**Notes:** BSE 2020 comprehensive TTE minimum dataset guideline.

---

#### `iso2016cobot` — [M100]

**Citation:**
International Organization for Standardization. (2016). *ISO/TS 15066:2016 — Robots and robotic devices — Collaborative robots.* ISO Technical Specification.

**Identifiers:** URL: https://www.iso.org/standard/62996.html

**Type:** standard-or-official

**Cited in:**
- Not in an F-file. Derivation reference cited in `04_proposal_development/claim_bank.md` (9F) — tier: background.

**Notes:** ISO technical specification for collaborative industrial robot systems and the work environment. Used as a derivation reference for the F1 force-safety bound, **not** as a compliance claim.


---

#### `iec2024ultrasound` — [M101]

**Citation:**
International Electrotechnical Commission. (2024). *IEC 60601-2-37:2024 — Medical electrical equipment — Part 2-37: Particular requirements for the basic safety and essential performance of ultrasonic medical diagnostic and monitoring equipment.* IEC.

**Identifiers:** URL: https://webstore.iec.ch/en/publication/78093

**Type:** standard-or-official

**Cited in:**
- Not in an F-file. Derivation reference cited in `04_proposal_development/claim_bank.md` (9F) — tier: background.

**Notes:** Current IEC standard for basic safety and essential performance of ultrasonic diagnostic equipment. Used as a derivation reference for the F1 force-safety bound, **not** as a compliance claim.

---

#### `mitchell2019guidelines` — [M102]

**Citation:**
Mitchell, C., Rahko, P. S., Blauwet, L. A., Canaday, B., Finstuen, J. A., Foster, M. C., Horton, K., Ogunyankin, K. O., Palma, R. A., & Velazquez, E. J. (2019). *Guidelines for performing a comprehensive transthoracic echocardiographic examination in adults: recommendations from the American Society of Echocardiography.* Journal of the American Society of Echocardiography, 32(1), 1-64.

**Identifiers:** DOI: 10.1016/j.echo.2018.06.004

**Type:** standard-or-official

**Cited in:**
- Not in an F-file. Cited in `04_proposal_development/specific_aims/specific_aims.md` ([M102]) — tier: primary.

**Notes:** ASE 2019 comprehensive adult TTE examination guideline. Anchors the project's three-view subset and the view-specific diagnostic-quality attainment criteria used across the aims.

---

### Type: vendor-or-web

#### `nvidia-isaacsim` — [M38]

**Citation:**
*Isaac Sim - Robotics Simulation and Synthetic Data.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only.

**Identifiers:** URL: https://developer.nvidia.com/isaac/sim

**Type:** vendor-or-web

**Cited in:**
- F2 [17] — tier: background

**Notes:** Vendor documentation; add accessed date later if final citation style requires it.

---

#### `nvidia-isaachealthcare` — [M74]

**Citation:**
*Isaac for Healthcare.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only.

**Identifiers:** URL: https://developer.nvidia.com/isaac/healthcare

**Type:** vendor-or-web

**Cited in:**
- F4 [BG1] — tier: background

**Notes:** Vendor documentation; add accessed date later if final citation style requires it.

---

*End of cleaned master_sources.md.*

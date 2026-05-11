# Master Sources

Single source of truth for every unique citation used anywhere in this qualifying-exam project. Built in Phase 2 of the master citation system rollout (design: `master_citation_system_comprehensive_plan.md`; Phase 1 inventory archived at `99_archive/phase1_citation_inventory_working.md`).

**Final unique-work count: 96**, across **144 local citation slots** in the seven literature files under `03_literature/`. Master numbers `[M1]` through `[M96]` are assigned append-only in PM-insertion order from the Phase 1 walk (compact: two slots were merged — see Conventions §PM→M Map below). Citekeys are stable handles for prose / search / tooling; master numbers are the stable inline-citation handle for proposal drafts.

---

## 0. Conventions

### Citekey convention

`firstauthorYearWord`, all lowercase, ASCII alphanumerics. Hyphen allowed only as first-initial disambiguator when the project corpus contains multiple distinct first-authors sharing a lastname (`jiang-z` vs `jiang-h`, `li-k` vs `li-x` vs `li-j`, `wang-t` vs `wang-f`).

Title-word picked from the first content word of the title after stripping leading articles (`a`, `an`, `the`), generic preambles (`towards`, `automated`, `autonomous`, `fast`, `real-time`, `improved`, `recent`, `automatic`), and too-generic content words (`system`, `study`, `paper`, `model`, `method`, `ultrasound` in domain-generic head position). Up to two title words concatenated when one alone is too generic.

### Master-number convention

`[M1]` through `[M96]`, assigned append-only in PM-insertion order from the Phase 1 dedup walk. Numbers carry no semantic meaning beyond identity — `[M1] < [M2]` does not imply ordering of any kind. Their job is to be stable across proposal drafts so that re-ordering paragraphs costs nothing.

### `type` values

- `peer-reviewed-primary` — journal/conference paper with new findings
- `peer-reviewed-review` — review or survey article
- `preprint` — arXiv etc., including accepted-but-not-yet-published
- `conference-abstract` — limited detail; cautious use
- `standard-or-official` — society guidelines, gov reports (BLS, ASRT, ASE, BSE)
- `vendor-or-web` — vendor docs, blogs (always background)

### `tier` values (per provenance entry, not on the master entry)

- `primary` — paper carries primary weight in the citing literature note
- `supporting` — used as supporting evidence
- `background` — `[BGn]` background marker or background-only use

The same paper can carry different tiers in different files; see e.g., `narang2021utility` ([M22]: background in F1, primary in F6).

### File shortcodes (used in `Cited in` lists below for compactness)

- **F1** = `03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md`
- **F2** = `03_literature/02_current_field/robotic_ultrasound_landscape_and_defensible_tte_gap.md`
- **F3a** = `03_literature/03_core_research_gap/cardiac_view_selection_for_closed_loop_acquisition.md`
- **F3b** = `03_literature/03_core_research_gap/closed_loop_tte_core_research_gap.md`
- **F4** = `03_literature/04_methods_and_control/enabling_technologies_for_closed_loop_tte_acquisition.md`
- **F5** = `03_literature/05_validation_models/staged_validation_models_for_closed_loop_tte_acquisition.md`
- **F6** = `03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md`

### PM→M Map (from Phase 1 working file)

Phase 1 enumerated 98 proto-master entries (`PM1`–`PM98`). Two were absorbed via ambiguous-case merges in Phase 2:

- **PM25** (`ning2021forceguided`, F2-[3] PubMed-only cite) → absorbed into **PM93** (`ning2021forcecontrol`, IJCARS DOI). PMID 34373973 confirmed via NCBI to map to DOI `10.1007/s11548-021-02462-6`. Merged work assigned `[M91]`.
- **PM63** (`christensen2023multimodal`, F4-[13] arXiv preprint) → absorbed into **PM64** (`christensen2024visionlanguage`, F4-[14] Nature Medicine). Same 4 authors, same EchoCLIP work-trajectory, preprint→journal flow. Merged work assigned `[M62]`.

Resulting M-number offset: `PM_n → M_n` for n ≤ 24; `PM_n → M_{n-1}` for 26 ≤ n ≤ 62; `PM_n → M_{n-2}` for 64 ≤ n ≤ 98.

### Sidelined items (per master plan §8)

- `annotated_bibliography.md` — kept empty; revisit later.
- Tier index — not built; entries grouped by `type` only.
- `[BGn]` renumbering — not done; literature files retain `[BGn]` markers in place.
- Template-guide / navigation-guide updates — scheduled for post-Phase-2.

---

## 1. Index 1 — by citekey (alphabetical)

- [M51] `akbari2021force` — Robotic ultrasound scanning with real-time image-based force adjustment
- [M11] `alsaikhan2024prevalence` — MSK pain prevalence among cardiac sonographers (Saudi Arabia)
- [M75] `amadou2024simulation` — Cardiac ultrasound simulation for autonomous navigation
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
- [M62] `christensen2024visionlanguage` — Vision-language echo foundation model (Nat Med; absorbs EchoCLIP arXiv preprint)
- [M16] `constantinescu2018teleultrasonography` — Tele-ultrasonography developments review
- [M15] `dewyer2021telehealth` — Cardiac telehealth Uganda LMIC
- [M71] `duelmer2025ultraray` — UltraRay ray tracing US simulation (MICCAI 2025)
- [M8]  `evans2009musculoskeletal` — WRMSDs among sonographers and vascular techs
- [M76] `fang2017forceassisted` — Force-assisted US dual force + admittance control
- [M39] `finocchi2017corobotic` — Co-robotic US cooperative force control (SPIE 2017)
- [M56] `han2026recognition` — From recognition to action: DL+robotic control in TTE (review)
- [M46] `hao2024visual` — Prior-knowledge visual navigation cardiac US
- [M43] `hao2025physician` — Autonomous cardiac scanning combining physician expertise and ML
- [M50] `hennersperger2017mribased` — MRI-based autonomous robotic US (IEEE TMI)
- [M93] `huang2021imitation` — Imitation learning carotid US robot
- [M83] `illi2022translating` — 3D printed cardiovascular phantoms review
- [M96] `jiang-h2024cardiaccopilot` — Cardiac Copilot probe guidance (MICCAI 2024)
- [M26] `jiang-h2025carotid` — Expert-level autonomous carotid ultrasonography (Nat Commun)
- [M89] `jiang-z2020normal` — Automatic normal positioning via confidence-map optimization
- [M23] `jiang-z2023robotic` — Robotic US imaging state-of-the-art review (Med Image Anal)
- [M63] `kim2025echofm` — EchoFM foundation model for echo analysis
- [M12] `labs2023assessment` — Automated TTE image quality assessment via DNN
- [M30] `laurent2025echorobot` — Echo-Robot semi-autonomous cardiac US acquisition
- [M69] `li-j2023style` — Style transfer Sim2Real for robotic US image analysis
- [M25] `li-k2021navigation` — DRL probe navigation to standard scan planes
- [M61] `li-k2026daiss` — DAISS phase-aware imitation for dual-arm US-guided interventions
- [M55] `li-x2025quality` — Automatic real-time echo quality scoring (LVEF)
- [M27] `lin2025standardization` — Autonomous robotic US scanning for standardization/reproducibility
- [M1]  `lowry2022echocardiography` — Echocardiography (Medicine clinical review)
- [M31] `madani2018classification` — Fast accurate DL echo view classification
- [M24] `monsky2025telerobotic` — Remote and telerobotic US imaging review
- [M95] `moravi2023guidance` — Real-time AI-based echo guidance by novices (CCI)
- [M57] `munim2026echojepa` — EchoJEPA latent predictive foundation model
- [M48] `munir2025survey` — Survey of autonomous robotic US scanning systems
- [M34] `muratore2021robot` — Robot learning from randomized simulations review
- [M22] `narang2021utility` — DL algorithm to guide novices in echo acquisition (JAMA Cardiol)
- [M52] `ning2021autonomic` — Autonomic robotic US RL system (IEEE TBME)
- [M91] `ning2021forcecontrol` — Force-guided autonomous robotic US for soft uncertain env (absorbs PMID 34373973 cite)
- [M53] `ning2023vascular` — Autonomous vascular US with decoupled control (IEEE TBME)
- [M74] `nvidia-isaachealthcare` — NVIDIA Isaac for Healthcare (vendor doc)
- [M38] `nvidia-isaacsim` — NVIDIA Isaac Sim Robotics Simulation (vendor doc)
- [M21] `okrah2011echocardiogram` — Rural-urban veteran echo utilization
- [M64] `osullivan2026marcus` — MARCUS agentic multimodal VLM for cardiac diagnosis
- [M32] `ouyang2020videobased` — Video-based AI for beat-to-beat cardiac function (Nature)
- [M13] `picard2011ase` — ASE recommendations for quality echo lab operations
- [M49] `qin2026review` — Review of techniques for autonomous robotic US acquisitions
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
- [M9]  `zangiabadi2024musculoskeletal` — MSDs among sonographers systematic review
- [M60] `zhang2026sonoselect` — SonoSelect efficient US perception via active probe exploration

---

## 2. Index 2 — by literature file

Master numbers cited in each literature note (unique, sorted ascending). File-shortcode legend in §0.

- **F1** (significance, 22 slots): [M1], [M2], [M3], [M4], [M5], [M6], [M7], [M8], [M9], [M10], [M11], [M12], [M13], [M14], [M15], [M16], [M17], [M18], [M19], [M20], [M21], [M22]
- **F2** (current field, 18 slots): [M23], [M24], [M25], [M26], [M27], [M28], [M29], [M30], [M31], [M32], [M33], [M34], [M35], [M36], [M37], [M38], [M39], [M91]
- **F3a** (cardiac view selection, 10 slots): [M28], [M30], [M40], [M41], [M42], [M43], [M44], [M45], [M46], [M47]
- **F3b** (closed-loop core gap, 19 slots): [M17], [M23], [M25], [M26], [M28], [M29], [M30], [M31], [M41], [M42], [M47], [M48], [M49], [M50], [M51], [M52], [M53], [M54], [M55]
- **F4** (enabling tech, 26 slots → 25 unique M's; F4-[13] and F4-[14] both → [M62] after A5 merge): [M24], [M30], [M42], [M48], [M49], [M52], [M56], [M57], [M58], [M59], [M60], [M61], [M62], [M63], [M64], [M65], [M66], [M67], [M68], [M69], [M70], [M71], [M72], [M73], [M74]
- **F5** (validation models, 24 slots): [M17], [M23], [M26], [M30], [M40], [M41], [M42], [M45], [M47], [M49], [M50], [M51], [M54], [M55], [M70], [M75], [M76], [M77], [M78], [M79], [M80], [M81], [M82], [M83]
- **F6** (prior systems, 25 slots): [M17], [M22], [M23], [M26], [M30], [M40], [M41], [M42], [M50], [M51], [M54], [M80], [M84], [M85], [M86], [M87], [M88], [M89], [M90], [M91], [M92], [M93], [M94], [M95], [M96]

---

## 3. Entries

Grouped by `type`; within each group, ordered by master number ascending.

### Type: peer-reviewed-primary

#### `won2024soundalarm` — [M6]

**Citation (canonical):**  
Won, D., Walker, J., Horowitz, R., Bharadwaj, S., Carlton, E., & Gabriel, H. (2024). *Sound the Alarm: The Sonographer Shortage Is Echoing Across Healthcare.* Journal of Ultrasound in Medicine, 43(7), 1289-1301.

**Identifiers:**  
- DOI: 10.1002/jum.16453  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [6] — tier: primary

**Notes:** —

---

#### `walsh2024burnout` — [M7]

**Citation (canonical):**  
Walsh, R. J., Sommerich, C. M., Evans, K. D., & Roll, S. C. (2024). *Work Systems Factors Associated With Burnout in Sonographers Working in the United States and Canada.* Journal of Diagnostic Medical Sonography.

**Identifiers:**  
- DOI: 10.1177/87564793241254843  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [7] — tier: primary

**Notes:** —

---

#### `evans2009musculoskeletal` — [M8]

**Citation (canonical):**  
Evans, K. D., Roll, S., & Baker, J. (2009). *Work-Related Musculoskeletal Disorders Among Registered Diagnostic Medical Sonographers and Vascular Technologists: A Representative Sample.* Journal of Diagnostic Medical Sonography, 25(6), 287-299.

**Identifiers:**  
- DOI: 10.1177/8756479309351748  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [8] — tier: primary

**Notes:** —

---

#### `bagley2024exploring` — [M10]

**Citation (canonical):**  
Bagley, J. E., Amos, D., & Baldwin, J. D. (2024). *Exploring the Relationship Between Sonographers' Work-Related Musculoskeletal Disorders and Occupational Burnout.* Journal of Diagnostic Medical Sonography.

**Identifiers:**  
- DOI: 10.1177/87564793231211325  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [10] — tier: supporting

**Notes:** —

---

#### `alsaikhan2024prevalence` — [M11]

**Citation (canonical):**  
Al Saikhan, L., & Alshami, A. M. (2024). *Prevalence and Burden of Musculoskeletal Pain among Cardiac Sonographers in Eastern Province of Saudi Arabia: A Cross-Sectional Study.* Journal of Clinical Medicine, 13(11), 3184.

**Identifiers:**  
- DOI: 10.3390/jcm13113184  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [11] — tier: primary

**Notes:** —

---

#### `labs2023assessment` — [M12]

**Citation (canonical):**  
Labs, R. B., Vrettos, A., Loo, J., & Zolgharni, M. (2023). *Automated assessment of transthoracic echocardiogram image quality using deep neural networks.* Intelligent Medicine, 3(3), 191-199.

**Identifiers:**  
- DOI: 10.1016/j.imed.2022.08.001  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [12] — tier: primary

**Notes:** —

---

#### `rouse2018pediatric` — [M14]

**Citation (canonical):**  
Rouse, C. A., Woods, B. T., & Mahnke, C. B. (2018). *A retrospective analysis of a pediatric tele-echocardiography service to treat, triage, and reduce trans-Pacific transport.* Journal of Telemedicine and Telecare, 24(3), 224-230.

**Identifiers:**  
- DOI: 10.1177/1357633X16689500  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [14] — tier: primary

**Notes:** —

---

#### `dewyer2021telehealth` — [M15]

**Citation (canonical):**  
DeWyer, A., Scheel, A., Kamarembo, J., et al. (2021). *Establishment of a cardiac telehealth program to support cardiovascular diagnosis and care in a remote, resource-poor setting in Uganda.* PLoS One, 16(8), e0255918.

**Identifiers:**  
- DOI: 10.1371/journal.pone.0255918  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [15] — tier: primary

**Notes:** —

---

#### `sabo2023guidance` — [M17]

**Citation (canonical):**  
Sabo, S., Pasdeloup, D., Pettersen, H. N., Smistad, E., Østvik, A., Olaisen, S. H., Stølen, S. B., Grenne, B. L., Holte, E., Lovstakken, L., & Dalen, H. (2023). *Real-time guidance by deep learning of experienced operators to improve the standardization of echocardiographic acquisitions.* European Heart Journal – Imaging Methods and Practice, 1(2), qyad040.

**Identifiers:**  
- DOI: 10.1093/ehjimp/qyad040  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [17] — tier: supporting  
- F3b [15] — tier: supporting  
- F5 [20] — tier: primary  
- F6 [24] — tier: primary

**Notes:** F5-[20] originally cited a wrong author list (Salte, Brunvand, Skjøtskift, Aase — likely cribbed from a different Sabo paper); corrected in Phase 2 to the canonical 11-author list per Oxford Academic EHJ-IMP record.

---

#### `tran2024burnout` — [M18]

**Citation (canonical):**  
Tran, M. (2024). *Burnout Syndrome Among Sonographers.* Journal of Diagnostic Medical Sonography.

**Identifiers:**  
- DOI: 10.1177/87564793231213364  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [18] — tier: supporting

**Notes:** —

---

#### `bremer2016credentialing` — [M19]

**Citation (canonical):**  
Bremer, M. L. (2016). *Relationship of Sonographer Credentialing to Intersocietal Accreditation Commission Echocardiography Case Study Image Quality.* Journal of the American Society of Echocardiography, 29(1), 43-48.

**Identifiers:**  
- DOI: 10.1016/j.echo.2015.09.002  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [19] — tier: primary

**Notes:** —

---

#### `aneja2011cardiologist` — [M20]

**Citation (canonical):**  
Aneja, S., Ross, J. S., Wang, Y., et al. (2011). *US Cardiologist Workforce From 1995 to 2007: Modest Growth, Continued Geographic Maldistribution, and Implications for Access to Care.* Health Affairs.

**Identifiers:**  
- DOI: 10.1377/hlthaff.2011.0255  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [20] — tier: supporting

**Notes:** —

---

#### `okrah2011echocardiogram` — [M21]

**Citation (canonical):**  
Okrah, K., Vaughan-Sarrazin, M., & Cram, P. (2011). *Echocardiogram Utilization Among Rural and Urban Veterans.* Journal of Rural Health.

**Identifiers:**  
- DOI: 10.1111/j.1748-0361.2011.00380.x  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [21] — tier: primary

**Notes:** —

---

#### `narang2021utility` — [M22]

**Citation (canonical):**  
Narang, A., Bae, R., Hong, H., Thomas, Y., Surette, S., Cadieu, C., Chaudhry, A., Martin, R. P., McCarthy, P. M., Rubenson, D. S., Goldstein, S., Little, S. H., Lang, R. M., Weissman, N. J., & Thomas, J. D. (2021). *Utility of a Deep-Learning Algorithm to Guide Novices to Acquire Echocardiograms for Limited Diagnostic Use.* JAMA Cardiology, 6(6), 624-632.

**Identifiers:**  
- DOI: 10.1001/jamacardio.2021.0185  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F1 [BG1] — tier: background  
- F6 [22] — tier: primary

**Notes:** Used as `[BGn]` background marker in F1 (assistive-acquisition adjacency); promoted to primary comparator in F6. Same paper, different tier per file context.

---

#### `jiang-h2025carotid` — [M26]

**Citation (canonical):**  
Jiang, H., Zhao, A., Yang, Q., Yi, X., Inoue, T., Yang, S., Wang, T., Li, X., Wang, L., Wang, B., Yan, Y., Lou, T., Lu, P., Xu, Z., Li, S., Zhao, X., Cui, P., & Wang, J. (2025). *Towards expert-level autonomous carotid ultrasonography with large-scale learning-based robotic system.* Nature Communications, 16, Article 7893.

**Identifiers:**  
- DOI: 10.1038/s41467-025-62865-w  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [5] — tier: primary  
- F3b [13] — tier: primary  
- F5 [18] — tier: supporting  
- F6 [20] — tier: primary

**Notes:** Cited in 4 files. First-initial appended to citekey (`jiang-h`) to disambiguate from `jiang-z` (PM23 and PM91, different first authors).

---

#### `lin2025standardization` — [M27]

**Citation (canonical):**  
Lin, X. X. et al. (2025). *Autonomous robotic ultrasound scanning system: a key to standardization and reproducibility.* Frontiers in Robotics and AI.

**Identifiers:**  
- DOI: 10.3389/frobt.2025.1527686  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [6] — tier: primary

**Notes:** —

---

#### `bi2026intercostal` — [M28]

**Citation (canonical):**  
Bi, Y., Qian, C., Zhang, Z., Navab, N., & Jiang, Z. (2026). *Autonomous path planning for intercostal robotic ultrasound imaging using reinforcement learning.* Scientific Reports, 16, Article 6356.

**Identifiers:**  
- DOI: 10.1038/s41598-026-37702-9  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [7] — tier: primary  
- F3a [10] — tier: supporting  
- F3b [19] — tier: supporting

**Notes:** —

---

#### `laurent2025echorobot` — [M30]

**Citation (canonical):**  
Laurent, E., Soemantoro, R., Jenner, K., Kardos, A., Tang, G., & Zhao, Y. (2025). *Echo-Robot: Semi-Autonomous Cardiac Ultrasound Image Acquisition Using AI and Robotics.* IEEE Transactions on Medical Robotics and Bionics, 7(3), 1307-1316.

**Identifiers:**  
- DOI: 10.1109/TMRB.2025.3590471  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [9] — tier: primary  
- F3a [1] — tier: primary  
- F3b [10] — tier: primary  
- F4 [4] — tier: primary  
- F5 [10] — tier: primary  
- F6 [6] — tier: primary

**Notes:** Most-cited paper in the project corpus (6 of 7 literature notes). Direct cardiac comparator; semi-autonomous, not fully autonomous.

---

#### `madani2018classification` — [M31]

**Citation (canonical):**  
Madani, A., Arnaout, R., Mofrad, M., & Arnaout, R. (2018). *Fast and accurate view classification of echocardiograms using deep learning.* npj Digital Medicine, 1, Article 6.

**Identifiers:**  
- DOI: 10.1038/s41746-017-0013-1  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [10] — tier: primary  
- F3b [14] — tier: supporting

**Notes:** F2-[10] originally cited only the Nature URL; explicit DOI added in Phase 2 cleanup.

---

#### `ouyang2020videobased` — [M32]

**Citation (canonical):**  
Ouyang, D. et al. (2020). *Video-based AI for beat-to-beat assessment of cardiac function.* Nature, 580, 252-256.

**Identifiers:**  
- DOI: 10.1038/s41586-020-2145-8  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [11] — tier: primary

**Notes:** F2-[11] originally cited only the Nature URL; explicit DOI added in Phase 2 cleanup.

---

#### `chen2021decision` — [M35]

**Citation (canonical):**  
Chen, L. et al. *Decision Transformer: Reinforcement Learning via Sequence Modeling.* NeurIPS Proceedings, 2021.

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://proceedings.neurips.cc/paper/2021/hash/7f489f642a0ddb10272b5c31057f0663-Abstract.html

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [14] — tier: background

**Notes:** NeurIPS 2021 conference proceedings. Background-tier cite per F2's source map (method-space context only).

---

#### `finocchi2017corobotic` — [M39]

**Citation (canonical):**  
Finocchi, R., Aalamifar, F., Fang, T. Y., Taylor, R. H., & Boctor, E. M. (2017). *Co-robotic ultrasound imaging: A cooperative force control approach.* In *Medical Imaging 2017: Image-Guided Procedures, Robotic Interventions, and Modeling*, Proceedings of SPIE, 10135, 1013510.

**Identifiers:**  
- DOI: 10.1117/12.2255271  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [18] — tier: primary

**Notes:** SPIE Medical Imaging conference proceedings.

---

#### `shida2023parasternal` — [M40]

**Citation (canonical):**  
Shida, Y., Kumagai, S., Tsumura, R., & Iwata, H. (2023). *Automated Image Acquisition of Parasternal Long-Axis View With Robotic Echocardiography.* IEEE Robotics and Automation Letters, 8(8), 5228-5235.

**Identifiers:**  
- DOI: 10.1109/LRA.2023.3292568  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3a [2] — tier: primary  
- F5 [14] — tier: primary  
- F6 [3] — tier: primary

**Notes:** F5-[14] originally cited DOI `10.1109/LRA.2023.3293319`, which actually resolves to a completely different paper (TMSTC* by Lu et al., IEEE RA-L 8(8) 5275-5282). Phase 2 verified canonical DOI via Crossref and corrected F5-[14] in place.

---

#### `soemantoro2023aipowered` — [M41]

**Citation (canonical):**  
Soemantoro, R., Kardos, A., Tang, G., & Zhao, Y. (2023). *An AI-powered navigation framework to achieve an automated acquisition of cardiac ultrasound images.* Scientific Reports, 13, Article 15008.

**Identifiers:**  
- DOI: 10.1038/s41598-023-42263-2  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3a [3] — tier: primary  
- F3b [8] — tier: primary  
- F5 [5] — tier: primary  
- F6 [2] — tier: primary

**Notes:** F3b-[8] originally cited wrong article number (16857) and a different author list (Reddy, Zolgharni — apparently cribbed from a related paper context); DOI was correct. Phase 2 verified canonical via Crossref (article 15008, authors Kardos/Tang/Zhao) and corrected F3b-[8] in place.

---

#### `tang2024posture` — [M42]

**Citation (canonical):**  
Tang, X., Wang, H., Luo, J., Jiang, J., Nian, F., Qi, L., Sang, L., & Gan, Z. (2024). *Autonomous ultrasound scanning robotic system based on human posture recognition and image servo control: an application for cardiac imaging.* Frontiers in Robotics and AI, 11, Article 1383732.

**Identifiers:**  
- DOI: 10.3389/frobt.2024.1383732  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3a [4] — tier: primary  
- F3b [9] — tier: primary  
- F4 [5] — tier: primary  
- F5 [11] — tier: supporting  
- F6 [5] — tier: primary

**Notes:** Cited in 5 files. Cardiac-imaging robotic system using posture recognition + image servo control.

---

#### `hao2025physician` — [M43]

**Citation (canonical):**  
Hao, M., Zhang, P., Hou, X., Gu, X., Zhou, X.-H., Hou, Z.-G., Chen, C., & Wang, S. (2025). *Towards Autonomous Cardiac Ultrasound Scanning: Combining Physician Expertise and Machine Intelligence.* IEEE Transactions on Medical Robotics and Bionics, 7(2), 782-792.

**Identifiers:**  
- DOI: 10.1109/TMRB.2025.3556539  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3a [5] — tier: primary

**Notes:** —

---

#### `hao2024visual` — [M46]

**Citation (canonical):**  
Hao, M., Guo, J., Liu, C., Chen, C., & Wang, S. (2024). *Development and preliminary testing of a prior knowledge-based visual navigation system for cardiac ultrasound scanning.* Biomedical Engineering Letters, 14(2), 307-316.

**Identifiers:**  
- DOI: 10.1007/s13534-023-00338-z  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3a [8] — tier: supporting

**Notes:** —

---

#### `hennersperger2017mribased` — [M50]

**Citation (canonical):**  
Hennersperger, C., Fuerst, B., Virga, S., Zettinig, O., Frisch, B., Neff, T., & Navab, N. (2017). *Towards MRI-Based Autonomous Robotic US Acquisitions: A First Feasibility Study.* IEEE Transactions on Medical Imaging, 36(2), 538-548.

**Identifiers:**  
- DOI: 10.1109/TMI.2016.2620723  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [4] — tier: primary  
- F5 [3] — tier: primary  
- F6 [16] — tier: primary

**Notes:** Minor DOI case variance across files (F5 had lowercase `tmi`); the canonical form per IEEE uses `TMI`.

---

#### `akbari2021force` — [M51]

**Citation (canonical):**  
Akbari, M., Carriere, J., Meyer, T., Sloboda, R., Husain, S., Usmani, N., & Tavakoli, M. (2021). *Robotic Ultrasound Scanning With Real-Time Image-Based Force Adjustment: Quick Response for Enabling Physical Distancing During the COVID-19 Pandemic.* Frontiers in Robotics and AI, 8, Article 645424.

**Identifiers:**  
- DOI: 10.3389/frobt.2021.645424  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [5] — tier: primary  
- F5 [7] — tier: primary  
- F6 [14] — tier: primary

**Notes:** F3b-[5] cites first author as "Akbari, M. A. M." with extra initials; F5 and F6 use shorter "M." form. Minor initials variance; no metadata fix required.

---

#### `ning2021autonomic` — [M52]

**Citation (canonical):**  
Ning, G.-Z., Zhang, X., & Liao, H. (2021). *Autonomic Robotic Ultrasound Imaging System Based on Reinforcement Learning.* IEEE Transactions on Biomedical Engineering, 68(9), 2787-2797.

**Identifiers:**  
- DOI: 10.1109/TBME.2021.3054413  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [6] — tier: supporting  
- F4 [7] — tier: supporting

**Notes:** Distinct from `ning2021forcecontrol` ([M91]) — different Ning 2021 paper.

---

#### `ning2023vascular` — [M53]

**Citation (canonical):**  
Ning, G., Liang, H., Zhang, X., & Liao, H. (2023). *Autonomous Robotic Ultrasound Vascular Imaging System With Decoupled Control Strategy for External-Vision-Free Environments.* IEEE Transactions on Biomedical Engineering, 70(11), 3166-3177.

**Identifiers:**  
- DOI: 10.1109/TBME.2023.3279114  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [7] — tier: primary

**Notes:** —

---

#### `su2024thyroid` — [M54]

**Citation (canonical):**  
Su, K., Liu, J., Ren, X., Huo, Y., Du, G., Zhao, W., Wang, X., Liang, B., Li, D., & Liu, P. X. (2024). *A fully autonomous robotic ultrasound system for thyroid scanning.* Nature Communications, 15, Article 4004.

**Identifiers:**  
- DOI: 10.1038/s41467-024-48421-y  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [12] — tier: primary  
- F5 [8] — tier: supporting  
- F6 [19] — tier: primary

**Notes:** F3b-[12] cites a truncated 4-author list ("Su, Liu, Ren, & Liu"); F5-[8] and F6-[19] have the full 10-author list. Minor variance; no canonical fix required (full list is the bibliographic canonical, abbreviation acceptable).

---

#### `li-x2025quality` — [M55]

**Citation (canonical):**  
Li, X., Liao, L., Wu, K., Meng, A. T., Jiang, Y., Zhu, Y., Cui, C., Xu, X., Shi, B., & Fei, H. (2025). *An automatic and real-time echocardiography quality scoring system based on deep learning to improve reproducible assessment of left ventricular ejection fraction.* Quantitative Imaging in Medicine and Surgery, 15(1), 770-785.

**Identifiers:**  
- DOI: 10.21037/qims-24-512  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F3b [16] — tier: supporting  
- F5 [19] — tier: primary

**Notes:** First-initial appended to citekey (`li-x`) to disambiguate from `li-k` and `li-j`.

---

#### `yue2025echoworld` — [M58]

**Citation (canonical):**  
Yue, Y., Wang, Y., Jiang, H., Liu, P., Song, S., & Huang, G. (2025). *EchoWorld: Learning Motion-Aware World Models for Echocardiography Probe Guidance.* In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2025).

**Identifiers:**  
- DOI: —  
- arXiv: 2504.13065  
- PMID: —  
- URL: https://openaccess.thecvf.com/content/CVPR2025/papers/Yue_EchoWorld_Learning_Motion-Aware_World_Models_for_Echocardiography_Probe_Guidance_CVPR_2025_paper.pdf

**Type:** peer-reviewed-primary

**Cited in:**  
- F4 [9] — tier: primary

**Notes:** CVPR 2025 conference proceedings paper with arXiv companion preprint at 2504.13065. Single work, multi-ID block per master plan §3.4.

---

#### `christensen2024visionlanguage` — [M62]

**Citation (canonical):**  
Christensen, M., Vukadinovic, M., Yuan, N., & Ouyang, D. (2024). *Vision-language foundation model for echocardiogram interpretation.* Nature Medicine, 30(5), 1481-1488.

**Identifiers:**  
- DOI: 10.1038/s41591-024-02959-y  
- arXiv: 2308.15670  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F4 [13] — tier: supporting  
- F4 [14] — tier: supporting

**Notes:** **A5 merge applied.** F4-[13] cited the arXiv preprint (title "Multimodal Foundation Models For Echocardiogram Interpretation", arXiv:2308.15670); F4-[14] cited the published Nature Medicine version (title "Vision-language foundation model for echocardiogram interpretation"). Same 4 authors, same EchoCLIP work-trajectory, preprint→journal flow. Single master entry per plan §3.4; both local cites in F4 point here. Literature note text unchanged.

---

#### `kim2025echofm` — [M63]

**Citation (canonical):**  
Kim, S., Jin, P., Song, S., Chen, C., Li, Y., Ren, H., Li, X., Liu, T., & Li, Q. (2025). *EchoFM: Foundation Model for Generalizable Echocardiogram Analysis.* IEEE Transactions on Medical Imaging, 44(10), 4049-4062.

**Identifiers:**  
- DOI: 10.1109/TMI.2025.3580713  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F4 [15] — tier: primary

**Notes:** —

---

#### `amadou2024simulation` — [M75]

**Citation (canonical):**  
Amadou, A. A., Pototzky, T., Bendahan, L., Saloux, E., Mertens, L., Cumen, A., Lalande, A., Bernard, O., & Jodoin, P. M. (2024). *Cardiac ultrasound simulation for autonomous ultrasound navigation.* Frontiers in Cardiovascular Medicine, 11, Article 1384421.

**Identifiers:**  
- DOI: 10.3389/fcvm.2024.1384421  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [4] — tier: supporting

**Notes:** —

---

#### `fang2017forceassisted` — [M76]

**Citation (canonical):**  
Fang, T. Y., Zhang, H. K., Finocchi, R., Taylor, R. H., & Boctor, E. M. (2017). *Force-assisted ultrasound imaging system through dual force sensing and admittance robot control.* International Journal of Computer Assisted Radiology and Surgery, 12(6), 983-991.

**Identifiers:**  
- DOI: 10.1007/s11548-017-1566-9  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [6] — tier: primary

**Notes:** —

---

#### `smith1994improvedphantom` — [M77]

**Citation (canonical):**  
Smith, S. W., Combs, M. P., Adams, D. B., & Kisslo, J. A. (1994). *Improved cardiac anthropomorphic phantom.* Journal of Ultrasound in Medicine, 13(8), 601-605.

**Identifiers:**  
- DOI: 10.7863/jum.1994.13.8.601  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [9] — tier: primary

**Notes:** Smith SW first author; companion to PM81 (Smith 1989 anthropomorphic phantom, same author).

---

#### `bolwin2018thorax` — [M78]

**Citation (canonical):**  
Bolwin, K., Czekalla, B., Frohwein, L. J., Büther, F., & Schäfers, K. P. (2018). *Anthropomorphic thorax phantom for cardio-respiratory motion simulation in tomographic imaging.* Physics in Medicine and Biology, 63(3), 035009.

**Identifiers:**  
- DOI: 10.1088/1361-6560/aaa201  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [12] — tier: primary

**Notes:** —

---

#### `smith1989anthropomorphic` — [M79]

**Citation (canonical):**  
Smith, S. W., & Rinaldi, J. E. (1989). *Anthropomorphic Cardiac Ultrasound Phantom.* IEEE Transactions on Biomedical Engineering, 36(10), 1055-1058.

**Identifiers:**  
- DOI: 10.1109/10.40807  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [13] — tier: supporting

**Notes:** Smith SW foundational phantom paper; companion to PM79 (Smith 1994 improved phantom).

---

#### `solvin2023teleoperated` — [M80]

**Citation (canonical):**  
Solvin, H., Sajadi, S. M. R., Lippert, M., Massey, R., Holmstrøm, H., Elle, O. J., Mathiassen, K., & Brun, H. (2023). *Feasibility of teleoperated robotic echocardiography – A pilot study.* WFUMB Ultrasound Open, 1(2), 100018.

**Identifiers:**  
- DOI: 10.1016/j.wfumbo.2023.100018  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [15] — tier: primary  
- F6 [9] — tier: primary

**Notes:** F6-[9] originally listed a truncated 5-author list (omitted Holmstrøm, Elle, Mathiassen); expanded in Phase 2 to canonical 8-author list per the literature note in F5.

---

#### `ulrich2021probecontact` — [M82]

**Citation (canonical):**  
Ulrich, C. M., & Struijk, L. N. S. A. (2021). *Probe contact forces during obstetric ultrasound scans: A design parameter for robot-assisted ultrasound.* International Journal of Industrial Ergonomics, 86, 103224.

**Identifiers:**  
- DOI: 10.1016/j.ergon.2021.103224  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F5 [21] — tier: supporting

**Notes:** —

---

#### `shida2025navigation` — [M84]

**Citation (canonical):**  
Shida, Y., Kumagai, S., & Iwata, H. (2025). *Robotic navigation with deep reinforcement learning in transthoracic echocardiography.* International Journal of Computer Assisted Radiology and Surgery, 20, 191-202.

**Identifiers:**  
- DOI: 10.1007/s11548-024-03275-z  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [4] — tier: primary

**Notes:** Shida Y; distinct from PM40 (Shida 2023 PLAX) and PM94 (Shida 2023 seated-style).

---

#### `arbeille2014teleoperated` — [M85]

**Citation (canonical):**  
Arbeille, P., Poisson, G., Vieyres, P., Ayoub, J., Porcher, M., & Boulay, J.-L. (2014). *Tele-operated echocardiography using a robotic arm and an internet connection.* Ultrasonics.

**Identifiers:**  
- DOI: 10.1016/j.ultras.2014.10.015  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [7] — tier: primary

**Notes:** —

---

#### `sharifi2017teleechography` — [M86]

**Citation (canonical):**  
Sharifi, M., Behzadipour, S., Salarieh, H., & Tavakoli, M. (2017). *Tele-echography of moving organs using an impedance-controlled telerobotic system.* Mechatronics.

**Identifiers:**  
- DOI: 10.1016/j.mechatronics.2017.05.006  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [8] — tier: primary

**Notes:** —

---

#### `chatelain2015visualservoing` — [M87]

**Citation (canonical):**  
Chatelain, P., Krupa, A., & Navab, N. (2015). *Optimization of ultrasound image quality via visual servoing.* In Proceedings of the IEEE International Conference on Robotics and Automation (ICRA), 5997-6002.

**Identifiers:**  
- DOI: 10.1109/ICRA.2015.7140040  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [10] — tier: primary

**Notes:** ICRA 2015 conference proceedings.

---

#### `chatelain2017confidencedriven` — [M88]

**Citation (canonical):**  
Chatelain, P., Krupa, A., & Navab, N. (2017). *Confidence-driven control of an ultrasound probe.* IEEE Transactions on Robotics, 33(6), 1410-1424.

**Identifiers:**  
- DOI: 10.1109/TRO.2017.2723618  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [11] — tier: primary

**Notes:** —

---

#### `jiang-z2020normal` — [M89]

**Citation (canonical):**  
Jiang, Z., Grimm, M., Zhou, M., Hu, Y., Esteban, J., & Navab, N. (2020). *Automatic normal positioning of robotic ultrasound probe based only on confidence map optimization and force measurement.* IEEE Robotics and Automation Letters, 5(2), 1342-1349.

**Identifiers:**  
- DOI: 10.1109/LRA.2020.2967682  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [12] — tier: primary

**Notes:** Jiang-Z first author; distinct from PM23 (Jiang-Z 2023 robotic review) and PM27/PM96/PM98 (different Jiang-H first authors).

---

#### `welleweerd2020breast` — [M90]

**Citation (canonical):**  
Welleweerd, M. K., de Groot, A. G., de Looijer, S. O. H., Siepel, F. J., & Stramigioli, S. (2020). *Automated robotic breast ultrasound acquisition using ultrasound feedback.* In Proceedings of the IEEE International Conference on Robotics and Automation (ICRA), 9946-9952.

**Identifiers:**  
- DOI: 10.1109/ICRA40945.2020.9196736  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [13] — tier: primary

**Notes:** ICRA 2020 conference proceedings.

---

#### `ning2021forcecontrol` — [M91]

**Citation (canonical):**  
Ning, G., Chen, J., Zhang, X., & Liao, H. (2021). *Force-guided autonomous robotic ultrasound scanning control method for soft uncertain environment.* International Journal of Computer Assisted Radiology and Surgery, 16(12), 2189-2199.

**Identifiers:**  
- DOI: 10.1007/s11548-021-02462-6  
- arXiv: —  
- PMID: 34373973  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F2 [3] — tier: primary  
- F6 [15] — tier: primary

**Notes:** **A4 merge applied.** F2-[3] originally cited only the PubMed URL (`pubmed.ncbi.nlm.nih.gov/34373973`), with stated venue "IEEE Transactions on Biomedical Engineering" and incomplete title "Force-guided autonomous robotic ultrasound scanning". Phase 2 verified PMID 34373973 maps to this IJCARS DOI; F2-[3] corrected in place to match F6-[15]'s canonical record (correct venue, full title, full author list, DOI). Distinct from PM52 (`ning2021autonomic`, a separate Ning 2021 paper in IEEE TBME).

---

#### `virga2016forcecompliant` — [M92]

**Citation (canonical):**  
Virga, S., Zettinig, O., Esposito, M., Pfister, K., Frisch, B., Neff, T., Navab, N., & Hennersperger, C. (2016). *Automatic force-compliant robotic ultrasound screening of abdominal aortic aneurysms.* In Proceedings of the IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), 508-513.

**Identifiers:**  
- DOI: 10.1109/IROS.2016.7759101  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [17] — tier: primary

**Notes:** IROS 2016 conference proceedings.

---

#### `huang2021imitation` — [M93]

**Citation (canonical):**  
Huang, Y., Xiao, W., Wang, C., Liu, H., Huang, R., & Sun, Z. (2021). *Towards fully autonomous ultrasound scanning robot with imitation learning based on clinical protocols.* IEEE Robotics and Automation Letters, 6(2), 3671-3678.

**Identifiers:**  
- DOI: 10.1109/LRA.2021.3064283  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [18] — tier: primary

**Notes:** —

---

#### `shida2023posture` — [M94]

**Citation (canonical):**  
Shida, Y., Sugawara, M., Tsumura, R., Chiba, H., Uejima, T., & Iwata, H. (2023). *Diagnostic posture control system for seated-style echocardiography robot.* International Journal of Computer Assisted Radiology and Surgery, 18(5), 887-897.

**Identifiers:**  
- DOI: 10.1007/s11548-022-02829-3  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [21] — tier: primary

**Notes:** Shida Y; distinct from PM40 (Shida 2023 PLAX) and PM84 (Shida 2025 DRL).

---

#### `moravi2023guidance` — [M95]

**Citation (canonical):**  
Mor-Avi, V., Khandheria, B., Klempfner, R., et al. (2023). *Real-Time Artificial Intelligence-Based Guidance of Echocardiographic Imaging by Novices: Image Quality and Suitability for Diagnostic Interpretation and Quantitative Analysis.* Circulation: Cardiovascular Imaging, 16(11), e015569.

**Identifiers:**  
- DOI: 10.1161/CIRCIMAGING.123.015569  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [23] — tier: primary

**Notes:** Hyphen in surname "Mor-Avi" collapsed to `moravi` in citekey per ASCII-fold rule.

---

#### `jiang-h2024cardiaccopilot` — [M96]

**Citation (canonical):**  
Jiang, H., Sun, Z., Jia, N., et al. (2024). *Cardiac Copilot: Automatic Probe Guidance for Echocardiography with World Model.* In Medical Image Computing and Computer-Assisted Intervention (MICCAI 2024).

**Identifiers:**  
- DOI: 10.1007/978-3-031-72378-0_18  
- arXiv: 2406.13165  
- PMID: —  
- URL: —

**Type:** peer-reviewed-primary

**Cited in:**  
- F6 [25] — tier: primary

**Notes:** MICCAI 2024 conference proceedings with arXiv companion at 2406.13165. Single work, multi-ID block per master plan §3.4. First-initial appended to citekey (`jiang-h`).

---

### Type: peer-reviewed-review

#### `lowry2022echocardiography` — [M1]

**Citation (canonical):**  
Lowry, M. T. H., & Gibson, P. H. (2022). *Echocardiography.* Medicine, 50(6), 357-362.

**Identifiers:**  
- DOI: 10.1016/j.mpmed.2022.03.008  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F1 [1] — tier: primary

**Notes:** Clinical review in the Medicine journal.

---

#### `zangiabadi2024musculoskeletal` — [M9]

**Citation (canonical):**  
Zangiabadi, Z., Makki, F., & Tahernejad, S. (2024). *Musculoskeletal disorders among sonographers: a systematic review and meta-analysis.* BMC Health Services Research, 24, 1233.

**Identifiers:**  
- DOI: 10.1186/s12913-024-11666-w  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F1 [9] — tier: primary

**Notes:** Systematic review + meta-analysis.

---

#### `constantinescu2018teleultrasonography` — [M16]

**Citation (canonical):**  
Constantinescu, E. C., Nicolau, C., & Saftoiu, A. (2018). *Recent Developments in Tele-Ultrasonography.* Current Health Sciences Journal, 44(2), 1.

**Identifiers:**  
- DOI: 10.12865/CHSJ.44.02.01  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F1 [16] — tier: supporting

**Notes:** —

---

#### `jiang-z2023robotic` — [M23]

**Citation (canonical):**  
Jiang, Z., Salcudean, S. E., & Navab, N. (2023). *Robotic ultrasound imaging: State-of-the-art and future perspectives.* Medical Image Analysis, 89, 102878.

**Identifiers:**  
- DOI: 10.1016/j.media.2023.102878  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F2 [1] — tier: primary  
- F3b [1] — tier: supporting  
- F5 [1] — tier: primary  
- F6 [1] — tier: primary

**Notes:** Volume number conflict across files resolved in Phase 2: canonical = vol 89 (verified via Crossref). F2 and F3b were already correct (89); F5 (88) and F6 (86) corrected in place. First-initial appended to citekey (`jiang-z`) to disambiguate from PM27/PM96/PM98 (Jiang-H authors).

---

#### `monsky2025telerobotic` — [M24]

**Citation (canonical):**  
Monsky, W. L., James, R. C., Krishnan, A. U., & Seslar, S. P. (2025). *Remote and Telerobotic Ultrasound Imaging.* Methodist DeBakey Cardiovascular Journal, 21(5), 60-70.

**Identifiers:**  
- DOI: 10.14797/mdcvj.1645  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F2 [2] — tier: primary  
- F4 [6] — tier: supporting

**Notes:** —

---

#### `munir2025survey` — [M48]

**Citation (canonical):**  
Munir, K., Al-Battal, A. F., Alsheghri, A., Becher, H., Noga, M., & Punithakumar, K. (2025). *A Survey of Autonomous Robotic Ultrasound Scanning Systems.* IEEE Access, 13, 103178-103197.

**Identifiers:**  
- DOI: 10.1109/ACCESS.2025.3574464  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F3b [2] — tier: supporting  
- F4 [2] — tier: supporting

**Notes:** —

---

#### `qin2026review` — [M49]

**Citation (canonical):**  
Qin, Y., Dang, L., Ren, F., Li, Z., Duan, L., Wang, H., & Han, J. (2026). *A Review and Perspective of Techniques for Autonomous Robotic Ultrasound Acquisitions.* Sensors, 26(7), 2081.

**Identifiers:**  
- DOI: 10.3390/s26072081  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F3b [3] — tier: supporting  
- F4 [3] — tier: supporting  
- F5 [2] — tier: primary

**Notes:** —

---

#### `han2026recognition` — [M56]

**Citation (canonical):**  
Han, Y., Wen, P., Liu, Z., Yi, R., Chen, Y., & Cao, S. (2026). *From Recognition to Action: Integrating Deep Learning and Robotic Control in Transthoracic Echocardiography.* Ultrasound in Medicine & Biology.

**Identifiers:**  
- DOI: 10.1016/j.ultrasmedbio.2025.12.007  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F4 [1] — tier: primary

**Notes:** Synthesis/review paper integrating DL perception with robotic control for TTE.

---

#### `solanocordero2025bmode` — [M70]

**Citation (canonical):**  
Solano-Cordero, C. M., Encina-Baranda, N., Pérez-Liva, M., & Herraiz, J. L. (2025). *Recent Advances in B-Mode Ultrasound Simulators.* Applied Sciences, 15(23), 12535.

**Identifiers:**  
- DOI: 10.3390/app152312535  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F4 [22] — tier: primary  
- F5 [BG2] — tier: background

**Notes:** **A1 merge applied.** F5-[BG2] originally cited wrong metadata for this paper — title "Current Development of B-Mode Ultrasound Simulators: A Scoping Review", vol 15(17), article 9554, DOI `10.3390/app15179554` — apparently a sibling work or earlier related Solano-Cordero record. Per user pre-decision, F5-[BG2] is the same paper as F4-[22]; Phase 2 replaced F5-[BG2] metadata in place to match the canonical F4-[22] record.

---

#### `illi2022translating` — [M83]

**Citation (canonical):**  
Illi, J., Bernhard, B., Nguyen, C., Pilgrim, T., Praz, F., Gloeckler, M., Windecker, S., Haeberlin, A., & Gräni, C. (2022). *Translating Imaging Into 3D Printed Cardiovascular Phantoms: A Systematic Review of Applications, Technologies, and Validation.* JACC: Basic to Translational Science, 7(10), 1050-1062.

**Identifiers:**  
- DOI: 10.1016/j.jacbts.2022.01.002  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** peer-reviewed-review

**Cited in:**  
- F5 [BG1] — tier: background

**Notes:** Background marker in F5 — cardiovascular phantom landscape, not specific to closed-loop TTE validation.

---

### Type: preprint

#### `li-k2021navigation` — [M25]

**Citation (canonical):**  
Li, K., Wang, J., Xu, Y., Qin, H., Liu, D., Liu, L., & Meng, M. Q.-H. (2021). *Autonomous Navigation of an Ultrasound Probe Towards Standard Scan Planes with Deep Reinforcement Learning.* arXiv:2103.00718.

**Identifiers:**  
- DOI: 10.48550/arXiv.2103.00718  
- arXiv: 2103.00718  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [4] — tier: supporting  
- F3b [17] — tier: supporting

**Notes:** Li-K first author; distinct from PM55 (Li-X) and PM69 (Li-J).

---

#### `cao2026anatomical` — [M29]

**Citation (canonical):**  
Cao, Z., Wu, Z., Wang, Y., Lin, P.-H., Zhang, L., Xie, Z., Zhao, H., & Ding, H. (2026). *Anatomical Prior-Driven Framework for Autonomous Robotic Cardiac Ultrasound Standard View Acquisition.* arXiv:2603.21134. Accepted for IEEE International Conference on Robotics and Automation (ICRA 2026).

**Identifiers:**  
- DOI: 10.48550/arXiv.2603.21134  
- arXiv: 2603.21134  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [8] — tier: supporting  
- F3b [18] — tier: supporting

**Notes:** Accepted at ICRA 2026; treat as preprint until published proceedings DOI is available.

---

#### `bi2024machine` — [M33]

**Citation (canonical):**  
Bi, Y., Jiang, Z., Duelmer, F., Huang, D., & Navab, N. (2024). *Machine Learning in Robotic Ultrasound Imaging: Challenges and Perspectives.* arXiv:2401.02376.

**Identifiers:**  
- DOI: 10.48550/arXiv.2401.02376  
- arXiv: 2401.02376  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [12] — tier: supporting

**Notes:** —

---

#### `muratore2021robot` — [M34]

**Citation (canonical):**  
Muratore, F. et al. *Robot Learning from Randomized Simulations: A Review.* arXiv preprint, 2021.

**Identifiers:**  
- DOI: —  
- arXiv: 2111.00956  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [13] — tier: background

**Notes:** —

---

#### `chi2023diffusion` — [M36]

**Citation (canonical):**  
Chi, C. et al. *Diffusion Policy: Visuomotor Policy Learning via Action Diffusion.* arXiv preprint, 2023.

**Identifiers:**  
- DOI: —  
- arXiv: 2303.04137  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [15] — tier: background

**Notes:** —

---

#### `brohan2023rt2` — [M37]

**Citation (canonical):**  
Brohan, A. et al. *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.* arXiv preprint, 2023.

**Identifiers:**  
- DOI: —  
- arXiv: 2307.15818  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F2 [16] — tier: background

**Notes:** —

---

#### `munim2026echojepa` — [M57]

**Citation (canonical):**  
Munim, A., Fallahpour, A., Szasz, T., Attarpour, A., Jiang, R., Sooriyakanthan, B., Sooriyakanthan, M., Whitney, H., Slivnick, J., Rubin, B., Tsang, W., & Wang, B. (2026). *EchoJEPA: A Latent Predictive Foundation Model for Echocardiography.* arXiv:2602.02603.

**Identifiers:**  
- DOI: 10.48550/arXiv.2602.02603  
- arXiv: 2602.02603  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [8] — tier: supporting

**Notes:** —

---

#### `wang-t2026ultrastar` — [M59]

**Citation (canonical):**  
Wang, T., Jiang, H., Li, C., Wang, D., Tang, Y., Sun, Z., Deng, Y., Song, S., & Huang, G. (2026). *UltraStar: Semantic-Aware Star Graph Modeling for Echocardiography Navigation.* arXiv:2603.01461.

**Identifiers:**  
- DOI: 10.48550/arXiv.2603.01461  
- arXiv: 2603.01461  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [10] — tier: supporting

**Notes:** Wang-T first author; distinct from PM68 (Wang-F).

---

#### `zhang2026sonoselect` — [M60]

**Citation (canonical):**  
Zhang, Y., Hou, Y., Li, L., Qin, Z., Liu, Y., & Yao, Y. (2026). *SonoSelect: Efficient Ultrasound Perception via Active Probe Exploration.* arXiv:2604.05933.

**Identifiers:**  
- DOI: 10.48550/arXiv.2604.05933  
- arXiv: 2604.05933  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [11] — tier: supporting

**Notes:** —

---

#### `li-k2026daiss` — [M61]

**Citation (canonical):**  
Li, K., Gao, J., & Wang, D. (2026). *DAISS: Phase-Aware Imitation Learning for Dual-Arm Robotic Ultrasound-Guided Interventions.* arXiv:2603.07663. Listed as accepted for ICLR 2026.

**Identifiers:**  
- DOI: 10.48550/arXiv.2603.07663  
- arXiv: 2603.07663  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [12] — tier: supporting

**Notes:** Li-K first author (distinct from Li-K 2021 navigation paper at PM25); ICLR 2026 accepted.

---

#### `osullivan2026marcus` — [M64]

**Citation (canonical):**  
O'Sullivan, J. W., Asadi, M., Elbe, L., Chaudhari, A., Nedaee, T., Haddad, F., Salerno, M., Fei-Fei, L., Adeli, E., Arnaout, R., & Ashley, E. A. (2026). *MARCUS: An Agentic, Multimodal Vision-Language Model for Cardiac Diagnosis and Management.* arXiv:2603.22179.

**Identifiers:**  
- DOI: 10.48550/arXiv.2603.22179  
- arXiv: 2603.22179  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [16] — tier: supporting

**Notes:** —

---

#### `sapkota2025visionlanguageaction` — [M65]

**Citation (canonical):**  
Sapkota, R., Cao, Y., Roumeliotis, K. I., & Karkee, M. (2025). *Vision-Language-Action Models: Concepts, Progress, Applications and Challenges.* arXiv:2505.04769.

**Identifiers:**  
- DOI: 10.48550/arXiv.2505.04769  
- arXiv: 2505.04769  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [17] — tier: supporting

**Notes:** User-flagged for potential keep/downgrade/drop decision during the proposal narrative pass (post-Phase-2). Currently kept as-is at supporting tier.

---

#### `bjorck2025gr00t` — [M66]

**Citation (canonical):**  
Bjorck, J., Castañeda, F., Cherniadev, N., Da, X., Ding, R., Fan, L. J., Fang, Y., Fox, D., Hu, F., Huang, S., Jang, J., Jiang, Z., Kautz, J., Kundalia, K., Lao, L., Li, Z., Lin, Z., Lin, K., Liu, G., Llontop, E., Magne, L., Mandlekar, A., Narayan, A., Nasiriany, S., Reed, S., Tan, Y. L., Wang, G., Wang, Z., Wang, J., Wang, Q., Xiang, J., Xie, Y., Xu, Y., Xu, Z., Ye, S., Yu, Z., Zhang, A., Zhang, H., Zhao, Y., Zheng, R., & Zhu, Y. (2025). *GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.* NVIDIA technical report / arXiv:2503.14734.

**Identifiers:**  
- DOI: 10.48550/arXiv.2503.14734  
- arXiv: 2503.14734  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [18] — tier: supporting

**Notes:** NVIDIA technical report released as arXiv preprint.

---

#### `xiang2025parallels` — [M67]

**Citation (canonical):**  
Xiang, T.-Y., Jin, A.-Q., Zhou, X.-H., Gui, M.-J., Xie, X.-L., Liu, S.-Q., Wang, S.-Y., Duan, S.-B., Xie, F.-C., Wang, W.-K., Wang, S.-C., Li, L.-Y., Tu, T., & Hou, Z.-G. (2025). *Parallels Between VLA Model Post-Training and Human Motor Learning: Progress, Challenges, and Trends.* arXiv:2506.20966.

**Identifiers:**  
- DOI: 10.48550/arXiv.2506.20966  
- arXiv: 2506.20966  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [19] — tier: supporting

**Notes:** —

---

#### `wang-f2026proprioceptively` — [M68]

**Citation (canonical):**  
Wang, F., Zhou, P., Qi, J., Lyu, S., Navarro-Alarcon, D., & Guo, G. (2026). *Think Proprioceptively: Embodied Visual Reasoning for VLA Manipulation.* arXiv:2602.06575.

**Identifiers:**  
- DOI: 10.48550/arXiv.2602.06575  
- arXiv: 2602.06575  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [20] — tier: supporting

**Notes:** Wang-F first author; distinct from PM60 (Wang-T).

---

#### `li-j2023style` — [M69]

**Citation (canonical):**  
Li, J., Uddin, M. M. E., Howe, R. D. J., & Fan, R. E. (2023). *Style Transfer Enabled Sim2Real Framework for Efficient Learning of Robotic Ultrasound Image Analysis Using Simulated Data.* arXiv:2305.09169.

**Identifiers:**  
- DOI: 10.48550/arXiv.2305.09169  
- arXiv: 2305.09169  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [21] — tier: supporting

**Notes:** Li-J first author; distinct from PM25/PM61 (Li-K) and PM55 (Li-X).

---

#### `duelmer2025ultraray` — [M71]

**Citation (canonical):**  
Duelmer, F., Azampour, M. F., & Navab, N. (2025). *UltraRay: Full-Path Ray Tracing for Enhancing Realism in Ultrasound Simulation.* arXiv:2501.05828. Companion record at MICCAI 2025.

**Identifiers:**  
- DOI: 10.48550/arXiv.2501.05828  
- arXiv: 2501.05828  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [23] — tier: supporting

**Notes:** MICCAI 2025 companion record.

---

#### `bertramo2025diffus` — [M72]

**Citation (canonical):**  
Bertramo, N., Duguey, G., & Gopalakrishnan, V. (2025). *DiffUS: Differentiable Ultrasound Rendering from Volumetric Imaging.* arXiv:2508.06768. Accepted for MICCAI ASMUS 2025.

**Identifiers:**  
- DOI: 10.48550/arXiv.2508.06768  
- arXiv: 2508.06768  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [24] — tier: supporting

**Notes:** MICCAI ASMUS 2025 accepted.

---

#### `urrea2026sparse` — [M73]

**Citation (canonical):**  
Urrea, S., Basarab, A., Liebgott, H., & Arguello, H. (2026). *End-to-end optimization of sparse ultrasound linear probes.* arXiv:2603.29014.

**Identifiers:**  
- DOI: 10.48550/arXiv.2603.29014  
- arXiv: 2603.29014  
- PMID: —  
- URL: —

**Type:** preprint

**Cited in:**  
- F4 [25] — tier: supporting

**Notes:** —

---

### Type: conference-abstract

#### `windram2025proofofconcept` — [M47]

**Citation (canonical):**  
Windram, J., Ahmed, A., Becher, H., Foster, B., Noega, M., Almajed, N., Boulanger, P., & Punithakumar, K. (2025). *Robotic acquisition of echocardiographic images, a proof of concept and safety study.* European Heart Journal – Cardiovascular Imaging, 26(Supplement_1), jeae333.014.

**Identifiers:**  
- DOI: 10.1093/ehjci/jeae333.014  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** conference-abstract

**Cited in:**  
- F3a [9] — tier: background  
- F3b [11] — tier: background  
- F5 [16] — tier: primary

**Notes:** Two Phase-2 fixes applied based on Oxford Academic publisher record: (1) F5-[16] originally had "Noga, M." — corrected to canonical "Noega, M.". (Phase 1 D6 had proposed the opposite direction; Phase 2 publisher verification reversed it — F3a-[9]'s "Noega" was already correct.) (2) F3b-[11] originally had pagination "i21-i22" — replaced with canonical article identifier "jeae333.014" and expanded the abbreviated "et al." author list.

---

#### `windram2026pilot` — [M81]

**Citation (canonical):**  
Windram, J., Ahmed, A., Becher, H., Foster, B., Noga, M., Almajed, N., Boulanger, P., & Punithakumar, K. (2026). *Robotic assisted echocardiography, a pilot clinical validation study.* European Heart Journal – Cardiovascular Imaging, 27(Supplement 1), jeaf367.005.

**Identifiers:**  
- DOI: 10.1093/ehjci/jeaf367.005  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** conference-abstract

**Cited in:**  
- F5 [17] — tier: primary

**Notes:** Distinct paper from PM47 (Windram 2025 proof of concept); this is the 2026 pilot clinical validation. Author "Noga, M." is retained as cited in F5-[17]; no publisher record verified for this 2026 abstract specifically. If the canonical author spelling is "Noega" (as confirmed for the 2025 paper, [M47]), this entry should be updated in a future hygiene pass.

---

### Type: standard-or-official

#### `bls2024diagnostic` — [M2]

**Citation (canonical):**  
U.S. Bureau of Labor Statistics. *Diagnostic Medical Sonographers.* Occupational Outlook Handbook (2024-2034 projections).

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://www.bls.gov/ooh/healthcare/diagnostic-medical-sonographers.htm

**Type:** standard-or-official

**Cited in:**  
- F1 [2] — tier: supporting

**Notes:** US gov labor statistics. Year is the projection-period label; the underlying page is updated periodically.

---

#### `bls2024cardiovascular` — [M3]

**Citation (canonical):**  
U.S. Bureau of Labor Statistics. *Cardiovascular Technologists and Technicians.* Occupational Outlook Handbook (2024-2034 projections).

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://www.bls.gov/ooh/healthcare/cardiovascular-technologists-and-technicians.htm

**Type:** standard-or-official

**Cited in:**  
- F1 [3] — tier: supporting

**Notes:** —

---

#### `asrt2023staffing` — [M4]

**Citation (canonical):**  
American Society of Radiologic Technologists. (2023). *Radiologic Sciences Workplace and Staffing Survey 2023.*

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://www.asrt.org/docs/default-source/research/staffing-surveys/radiologic-sciences-workplace-and-staffing-survey-2023.pdf

**Type:** standard-or-official

**Cited in:**  
- F1 [4] — tier: primary

**Notes:** Society staffing survey PDF.

---

#### `asrt2025staffing` — [M5]

**Citation (canonical):**  
American Society of Radiologic Technologists. (2025). *Radiologic Sciences Workplace and Staffing Survey 2025.*

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://www.asrt.org/docs/default-source/research/staffing-surveys/2025-radiologic-sciences-workplace-and-staffing-survey.pdf

**Type:** standard-or-official

**Cited in:**  
- F1 [5] — tier: primary

**Notes:** Society staffing survey PDF.

---

#### `picard2011ase` — [M13]

**Citation (canonical):**  
Picard, M. H., Adams, D., Bierig, S. M., et al. (2011). *American Society of Echocardiography recommendations for quality echocardiography laboratory operations.* Journal of the American Society of Echocardiography, 24(1), 1-10.

**Identifiers:**  
- DOI: 10.1016/j.echo.2010.11.006  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** standard-or-official

**Cited in:**  
- F1 [13] — tier: primary

**Notes:** ASE society recommendations.

---

#### `wharton2015minimum` — [M44]

**Citation (canonical):**  
Wharton, G., Steeds, R., Allen, J., Phillips, H., Jones, R., Kanagala, P., Lloyd, G., Masani, N., Mathew, T., Oxborough, D., Rana, B., Sandoval, J., Wheeler, R., O'Gallagher, K., & Sharma, V. (2015). *A minimum dataset for a standard adult transthoracic echocardiogram: a guideline protocol from the British Society of Echocardiography.* Echo Research & Practice, 2(1), G9-G24.

**Identifiers:**  
- DOI: 10.1530/ERP-14-0079  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** standard-or-official

**Cited in:**  
- F3a [6] — tier: supporting

**Notes:** BSE 2015 minimum dataset guideline.

---

#### `robinson2020practical` — [M45]

**Citation (canonical):**  
Robinson, S., Rana, B., Oxborough, D., Steeds, R., Monaghan, M., Stout, M., Pearce, K., Harkness, A., Ring, L., Paton, M., Akhtar, W., Bedair, R., Bhattacharyya, S., Collins, K., Oxley, C., Sandoval, J., Schofield, R., Siva, A., Parker, K., Willis, J., & Augustine, D. X. (2020). *A practical guideline for performing a comprehensive transthoracic echocardiogram in adults: the British Society of Echocardiography minimum dataset.* Echo Research & Practice, 7(4), G59-G93.

**Identifiers:**  
- DOI: 10.1530/ERP-20-0026  
- arXiv: —  
- PMID: —  
- URL: —

**Type:** standard-or-official

**Cited in:**  
- F3a [7] — tier: supporting  
- F5 [22] — tier: primary

**Notes:** BSE 2020 comprehensive TTE guideline. Two Phase-2 fixes applied based on Crossref/Springer canonical record: (1) F5-[22] originally had "Battacharyya, S." (D4 typo) — corrected to "Bhattacharyya, S.". (2) F3a-[7] originally had last author "Daniel, A. X." — corrected to canonical "Augustine, D. X." (the cardiologist is Daniel X. Augustine; surname is Augustine). Phase 1 D5 proposed verification only; Phase 2 confirmed F5-[22]'s last-author form was canonical and F3a-[7]'s was wrong.

---

### Type: vendor-or-web

#### `nvidia-isaacsim` — [M38]

**Citation (canonical):**  
*Isaac Sim - Robotics Simulation and Synthetic Data.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only.

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://developer.nvidia.com/isaac/sim

**Type:** vendor-or-web

**Cited in:**  
- F2 [17] — tier: background

**Notes:** No author or year (vendor doc). Year field left empty by convention; if `n.d.` is preferred elsewhere, apply consistently. Add accessed date in a future hygiene pass if needed.

---

#### `nvidia-isaachealthcare` — [M74]

**Citation (canonical):**  
*Isaac for Healthcare.* NVIDIA Developer documentation. Vendor documentation, retained for traceability only.

**Identifiers:**  
- DOI: —  
- arXiv: —  
- PMID: —  
- URL: https://developer.nvidia.com/isaac/healthcare

**Type:** vendor-or-web

**Cited in:**  
- F4 [BG1] — tier: background

**Notes:** No author or year. See PM38 note.

---

*End of master_sources.md. Companion files: `citation_todo.md` (audit log) and the archived `99_archive/phase1_citation_inventory_working.md` (Phase 1 working artifact).*

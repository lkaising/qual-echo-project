# Testing Workstream Design: Experimental Setup Across Aims 1–3

**File:** `testing_workstream_design.md`

**Role:** Resolves the *how* of producing the data each aim's endpoints require — acquisition substrate, image-quality signal source, hardware (real vs. stand-in), reference instrumentation, and human-subjects scope — as a single staged workstream, consistent across Aims 1–3. Endpoints themselves are authoritative in [`specific_aims.md`]; the staged-progression logic derives from [`staged_validation_models_for_closed_loop_tte_acquisition.md`]; hardware and methods evidence derive from [`architecture_corpus.md`] and [`methods_corpus.md`]. Prior systems are cited by author-year stem matching the corpus paper notes.

**This is not** a restatement of the aims, a hardware procurement spec, or a perception/controller design. It fixes the experimental apparatus, data, and references needed to make the locked measurements, and flags where a setup choice pressures an endpoint or where no feasible substrate exists.

---

## 0. Assumptions stated up front

These hold throughout unless a stage overrides them. Each is an inference labeled as such, grounded in the corpus.

1. **Image access is B-mode video frame-grab only** (HDMI/monitor or capture card); no clinical scanner in the corpus exposes RF/IQ software access ([M26] notes "GE does not provide direct software access"). The image-quality signal is therefore defined on 8-bit B-mode frames at every stage.
2. **The robot is a research collaborative arm (stand-in), not a clinical-grade robot.** No clinical robot appears in the corpus; every platform (UR3/5e/10e/16e, Elite EC612, Franka Panda) is a research cobot. The *same* platform is held fixed from the benchtop stage onward (see §D3).
3. **The probe is a real clinical transducer; the probe mount is a rigid custom 3D-printed holder (stand-in); coupling gel is applied manually.** No cardiac system in the corpus automates gel application ([M42] flags auto-gel as future work).
4. **Ground truth for view adequacy is blinded multi-rater consensus** against pre-specified, view-specific landmarks derived from standard echocardiographic practice (ASE comprehensive-exam guideline, ref [6] in `specific_aims.md`), with agreement statistics reported *per stage*. Single-observer rating (as in [M30]) is rejected as too weak for a reference standard.
5. **The TTE contact-force envelope is a study-specific engineering bound** determined on the project's own platform, not a universal safe force. Thyroid/carotid values ([M54] 2–4 N, 4.5 N hard-stop; [M97] 5 N; [M27] 2 N) are anatomy-specific anchors only; no TTE force envelope exists in the corpus.
6. **No human subjects in Aims 1–2.** The only human-subjects stage is Aim 3's exploratory volunteer feasibility, under a protocol inheriting [M80] (Helsinki consent, dual emergency stops, ethics approval, exclusion criteria, time-capped exam) and [M54] (continuous safety-staff monitoring, force hard-stop, gel-allergy screening, post-scan questionnaire, motion-termination criteria), with required sex/body-habitus diversity.

---

## A. Staged progression (the spine)

The validation chain is five stages of increasing realism — **archival/offline → benchtop → static TTE-relevant phantom → programmable motion phantom → exploratory healthy volunteers**. The design principle is that **one image-quality signal, defined prospectively, is carried unchanged through all five stages**; only the acoustic environment that produces the frames grows more realistic. The same blinded multi-rater adequacy rubric, the same pre-specified diagnostic-quality threshold, and the same force/repeatability measures apply identically at every stage. This makes each stage a more realistic test of the *same* acquisition claim rather than a new demonstration — the staging is architecturally necessary because, per the staged-validation note, no single environment captures all relevant TTE acquisition constraints.

### Stage × dimension matrix

| Dimension | **S1 Offline/archival** | **S2 Benchtop** | **S3 Static TTE phantom** | **S4 Motion phantom** | **S5 Exploratory volunteer** |
|---|---|---|---|---|---|
| **1. Substrate** | Archival B-mode clips across the 3 views; large mined corpora as precedent ([M58] >1M images/>200 scans; [M17] GE Vivid E95 recordings; [M57] archived clips). No robot. | Tissue-mimicking surfaces / simple gel phantoms + a controlled probe-perturbation rig; cardiac simulators available as targets ([M30] HeartWorks; [M98] Blue Phantom cardiac block). | Most TTE-relevant chest+heart phantom practically justifiable, with ≥ partial rib/intercostal constraint + a cardiac target supporting PLAX/PSAX/A4C geometry. | The Stage-3 phantom + programmable disturbance: respiratory motion first, then rib-interference / acoustic-window / coupling-loss as buildable. | Healthy adults, real chest wall and acoustic windows; supervised. |
| **2. Signal source** *(method-neutral)* | A runtime image-quality / view-adequacy estimator over B-mode frames → per-frame adequacy score/confidence ∈ [0,1], optionally aggregated over a temporal window. **No architecture commitment.** | **Same estimator**, now live on streamed frames; characterize frame-level vs. temporally-aggregated outputs at varied inference rates. | **Same estimator**, now operating against rib-shadow / intercostal-window structure for the first time. | **Same estimator** under injected, repeatable motion/disturbance profiles. | **Same estimator** on real anatomy and real coupling — the final, most demanding realization. |
| **3. Hardware** *(REAL / STAND-IN)* | **STAND-IN / none:** replay only; workstation GPU. No probe, no arm. | **REAL:** clinical probe; end-effector 6-axis F/T (ATI Gamma, res 0.025/0.05 N — [M80], [M97]; or Robotiq FT300/-S — [M91], [M27]). **STAND-IN:** cobot, rigid 3D-printed mount, manual gel; dual-host compute ([M97]). | **REAL:** clinical probe; clinical scanner (Philips EPIQ / GE Vivid / Telemed) via **B-mode frame-grab**; F/T as S2. **STAND-IN:** arm, mount, manual gel, phantom-as-chest; RGB-D (RealSense/Azure Kinect) for coarse init only; ultrasound-only fine control ([M30], [M40]). | **REAL:** probe, scanner (frame-grab), F/T. **STAND-IN:** arm (same platform), mount, manual gel, programmable motion rig. | **REAL across the board:** probe, scanner (frame-grab), F/T (or joint-torque), arm on real human contact. Only mount + gel remain stand-in. |
| **4. Reference instrumentation** | Blinded multi-rater adequacy labels + agreement stats ([M80] Cohen's κ; [M55] ICC 0.821; [M99] κ 0.62–0.64); ASE landmarks; offline physics-informed perturbations ([M57]) seed the graded coupling-loss curve. | Calibrated end-effector F/T as force ground truth; same blinded multi-rater adequacy; **graded** controlled coupling-loss without humans (probe lift-off / gel-film reduction / interposed air-gap), extending [M51]'s binary contact gate; [M54] force-vs-entropy methodology. | Blinded multi-rater consensus per view + pre-specified threshold; **attainment = threshold crossing AND sustained over a hold interval**; calibrated F/T; project-determined TTE force envelope. | Same multi-rater adequacy + threshold; F/T for force-safety; the programmable rig itself is the disturbance-severity reference (defines the severity axis). Gating via the respiratory rig, not breath-hold or ECG. | Same multi-rater adequacy + threshold (continuity preserved); calibrated F/T for safety; standard bedside echo as a stage-appropriate comparison reference ([M80]). Disturbance is *natural*, not programmed. |
| **5. IRB / human-subjects** | **none** (secondary use of de-identified archival clips) | **none** (phantom/benchtop only) | **none** (phantom only) | **none** (phantom only) | **REQUIRED** — full human-subjects protocol; scope in §B-Aim 3 |

### Per-stage gloss

- **S1 Offline.** Isolates the signal from all mechanics: pose, force, and contact are absent, so the only thing under test is whether the image-quality estimator is responsive, stable, and meaningful on real B-mode imagery. Everything here is replay; the "hardware" is a GPU.
- **S2 Benchtop.** Introduces *real* contact physics — a real probe, real force sensing — while keeping the body a stand-in (tissue-mimicking surface, not a thorax). This is where latency, frame-vs-aggregated stability, and the graded coupling-loss curve are characterized without any anatomical-window confound, and crucially without humans.
- **S3 Static TTE phantom.** First stage with transthoracic structure (ribs, intercostal windows). The arm and mount remain stand-ins, but the *task* becomes real: attaining the three views from randomized starts. This is the first place the continuity risk bites (see §A.1).
- **S4 Motion phantom.** Adds controlled, repeatable disturbance to the Stage-3 substrate. Maintenance and recovery — distinct from attainment — live here, and the programmable rig supplies the severity axis no human can supply on demand.
- **S5 Volunteers.** The only stage with real anatomy, real chest compliance, real acoustic-window variability, and comfort. Hardware is fully real; the human-subjects protocol activates. Claims are bounded to supervised exploratory feasibility.

### A.1 Signal continuity (the through-line)

A single runtime image-quality signal — a per-frame view-adequacy score in [0,1] over live B-mode frames, optionally aggregated over a temporal window — is **defined prospectively in Stage 1 and carried unchanged through every subsequent stage**; only the acoustic environment that produces the frames grows more realistic. The same blinded multi-rater adequacy rubric, the same pre-specified threshold, and the same force/repeatability measures are applied identically offline, on the benchtop, on the static phantom, on the motion phantom, and on volunteers. Aim 1 *characterizes* this signal (latency, stability, graded coupling-loss response); Aims 2 and 3 *consume* the identical signal as the control input for attainment and maintenance. Because the signal's semantics and the adequacy criteria are fixed before any stage runs, the staged chain reads as one continuous argument rather than a sequence of disconnected prototypes.

**Continuity risk + mitigation.** A signal characterized on benchtop tissue-mimicking surfaces may not stay stable or operationally meaningful once rib/intercostal shadowing (Stage 3) and respiratory/window motion (Stage 4) appear — the acoustic environment that defines "adequacy" changes underneath a fixed signal. *Mitigation:* treat re-confirmation of signal stability and adequacy-agreement at each new substrate as an explicit pass/fail gate before that stage's endpoints are trusted; report stability and multi-rater agreement *per stage* (not once), and pre-register the threshold so any re-tuning is visible rather than silent. If agreement collapses at the rib/motion transition, that is a *finding about the signal's operating envelope* (an Aim 1 result), not a license to redefine the endpoint post hoc.

---

## B. Per-aim mapping (the rationale layer)

Each recommendation traces to a specific endpoint in `specific_aims.md` and, where possible, to a prior system.

### Aim 1 — control-relevant image-quality signal — consumes **S1 (offline) + S2 (benchtop)**

| Endpoint (locked) | Recommended setup | Why it answers the endpoint (+ prior system) |
|---|---|---|
| **PRIMARY: end-to-end latency** | Dual-host benchtop (perception GPU + real-time control host); measure the composite sense→infer→actuate path with project-instrumented clocks; report a defined boundary. | The corpus has **no** composite end-to-end latency measurement and **no** inter-process clock sync (PTP/NTP) anywhere; [M56] (a review) only *decomposes* per-loop rates and rates perception-action synchronization at its **lowest maturity level**. [M97] shows the 100 Hz→1 kHz dual-host pattern. A composite, clock-defined latency measure is therefore a genuine unfilled contribution. |
| **PRIMARY: signal stability** | Same estimator over controlled pose sweeps, across cardiac/respiratory cycles, comparing frame-level vs. temporally-aggregated outputs at varied inference rates (3–30 Hz) against control rates (30–1000 Hz). | Temporal aggregation is the field's stability mechanism: [M30] averages 4 frames; [M40] confirms over >100 frames @50 Hz (~2 heartbeats); [M55] averages across the cardiac cycle with Kalman smoothing. Benchtop isolates stability from anatomy. |
| **PRIMARY: graded confidence decline during controlled loss of acoustic coupling** | Benchtop graded coupling-loss method **without humans**: controlled probe lift-off / gel-film reduction / interposed air-gap, producing a continuous decline curve. | A *graded* curve, not the binary contact gate of [M51] (correlation < 0.7 = no contact). [M54]'s force-vs-image-entropy study (entropy stabilizes > 2 N) and [M57]'s physics-informed perturbations supply the graded methodology. Achievable on a phantom/benchtop — argued explicitly in §D1. |
| **SECONDARY: agreement with offline expert-rated view adequacy** | Blinded multi-rater labels on the same archived/benchtop frames; report κ/ICC. | Establishes both methodology and a realistic ceiling: [M55] ICC 0.821, [M80] Cohen's κ, [M99] κ 0.62–0.64. |
| **OUTCOME** | A defined latency-and-stability operating envelope qualifying the signal as the control input for Aims 2–3. | Matches the staged-validation note's Aim-1 framing: establish a *control-relevant acquisition signal*, not clinical diagnostic quality. |

### Aim 2 — closed-loop attainment — consumes **S3 (static TTE phantom)**

| Endpoint | Recommended setup | Why it answers the endpoint (+ prior system) |
|---|---|---|
| **PRIMARY: attainment success rate** | Static TTE-relevant chest+heart phantom; randomized start offsets; repeated matched trials. | Phantoms are the literature's repeatable-trial mechanism: [M30] reports ~80% A4Ch attainment from bounded random starts on a cardiac simulator; [M42] does ROI localization on a cardiac model. |
| **PRIMARY: time-to-view** | Same; logged from trial start to sustained attainment. | Direct trial-based estimation under identical conditions (staged-validation note, static-phantom stage). |
| **PRIMARY: diagnostic-quality rate at attainment** | Blinded multi-rater consensus + pre-specified threshold; **attainment = crossing AND sustained over a hold interval**. | Prevents efficiency trading against quality (Aim 2 text); the prospective view-specific adequacy judgment is the staged-validation note's recommended operationalization, not "the robot found the heart." |
| **COMPARATORS: open-loop scripted / force-only (no image) / pose-only-with-image (no force regulation) / integrated loop** | **All four on one platform whose force/impedance is software-configurable on every contact axis.** | [M56] frames control as a dual objective (maximize view confidence while holding force in a safe band) — defining what each ablation removes. **[M30]'s UR16e `force_mode` is z-axis-only** (verified: "compliant only around the z-axis," with all-axis compliance flagged as future work) and **cannot express these ablations** → evidence forces a multi-axis-configurable platform (see Fork B). |
| **SECONDARY: trial-to-trial repeatability; contact-force variance; peak force** | Repeated starts; calibrated end-effector F/T (or Franka joint-torque). | Repeatability reported over repeated trials/starts, not a single best image (staged-validation note); [M27] provides the coefficient-of-variation reproducibility template; force variance/peak from [M97], [M54]. Envelope is project-set (none exists for TTE). |

### Aim 3 — maintenance, recovery, robustness — consumes **S4 (motion phantom) → S5 (volunteers)**

The literature is markedly stronger on view *attainment* than on view *maintenance* under ongoing disturbance (staged-validation note: [M30]/[M40]/[M42] address attainment or continuous scanning, not maintenance-and-recovery under respiratory/coupling perturbation). That asymmetry is part of the project's niche, so Aim 3's substrate must supply controlled, repeatable disturbance.

| Endpoint | Recommended setup | Why it answers the endpoint (+ prior system) |
|---|---|---|
| **PRIMARY: maintenance duration above threshold** | Programmable motion phantom; sustained-hold trials under a fixed disturbance profile; same multi-rater threshold. Re-measured on volunteers (per scope below). | Maintenance is a *hold* problem distinct from attainment (staged-validation note); programmable motion is the right substrate ([M97] respiratory rig as the axial seed). |
| **PRIMARY: perturbation recovery time** | Scripted, repeatable injected disturbances; time from quality threshold crossing-down to crossing-up, within a budget. Re-measured on volunteers (natural disturbances). | Identical disturbance profiles enable recovery-time estimation; [M42] orientation compensation under model-driven motion is the nearest precedent. |
| **PRIMARY: force-safety bounds (peak, variance, dwell in safe envelope)** | Calibrated F/T (or joint-torque) on phantom **and** volunteers; project-determined TTE envelope. | No TTE envelope exists; force safety reported as peak/mean/variance/time-outside-envelope (staged-validation note, citing the robotic-echo abstracts and probe-force literature). Phantom force data *feeds* the volunteer safety bound (§D3). |
| **SECONDARY: degradation with increasing disturbance severity** | Sweep respiratory amplitude/frequency (and, if built, rib/window/coupling severity) on the motion phantom; plot endpoint vs. severity. **Phantom-only.** | A degradation-vs-severity curve beats a binary disturbed/undisturbed contrast (staged-validation note); the programmable rig defines the severity axis — which humans cannot supply on demand. |
| **SECONDARY: endpoint consistency across stages** | Run the **same** definitions for the *core* endpoints (maintenance, recovery, force-safety) on motion phantom and volunteers; accept that volunteer realism/safety caps what is runnable. | This is where the signal-continuity spine pays off. It also pressures the endpoint (§D1) — volunteer disturbance is natural, not programmed, so "severity" is not directly controllable on humans. |

**Volunteer-stage scope (Stage 5).** On volunteers, run the *safe, meaningful* subset of Aim-3 primary endpoints — maintenance duration, recovery from natural breathing, and force-safety bounds — to support the cross-stage endpoint-consistency check, alongside the things no phantom can supply: real-anatomy contact feasibility, acoustic-window access, comfort/tolerability, and supervised safety. Degradation-with-severity stays phantom-only because severity is not controllable on humans. A small supervised cohort with required sex/body-habitus diversity is the target; framing is *exploratory feasibility under safety oversight*, with claims restricted to tested conditions. The protocol inherits [M80] and [M54] (Assumption 6). Note explicitly: **no autonomous-cardiac-volunteer precedent exists** — cardiac volunteer work to date is teleoperated ([M80]) or operator-driven via a stick controller ([M99], 32 volunteer datasets), and the only large diverse autonomous cohort is non-cardiac ([M26], 122 volunteers, both sexes, BMI 16.5–30.8).

---

## C. Tradeoffs at genuine forks

Only the points where a real decision exists are treated here. Everything else is bracketed as a method-neutral range (end of section).

**Fork A — Aim-3 motion phantom (the biggest fork; a corpus gap).**
*Considered:* (1) build a fully custom programmable disturbance phantom (respiratory + rib-interference + acoustic-window + coupling-loss); (2) adapt [M97]'s rack-and-pinion respiratory rig (axial 6–10 mm, 12–20 breaths/min) coupled to a cardiac phantom; (3) scope the disturbance set down to what is buildable.
*Chose:* a **hybrid** — start from the [M97] axial respiratory rig + the Stage-3 cardiac phantom, then incrementally add the disturbance dimensions the project can justify, scoping down honestly where it cannot.
*Because:* no multi-view cardiac motion phantom exists in the corpus ([M97]'s rig is axial-only and not multi-view), so a fully custom multi-disturbance phantom is the highest-feasibility-risk item in the plan, while a pure axial rig under-tests the rib-interference / acoustic-window / coupling-loss disturbances Aim 3 names explicitly. The deciding tradeoff is **disturbance-set realism vs. build feasibility** within a qualifying-exam scope; the residual gap is carried to §D2.

**Fork B — force-control topology / compliance (the Aim-2 ablation enabler; the top consistency item).**
*Considered:* (a) z-axis-only force mode ([M30], UR16e); (b) end-effector 6-axis F/T + active impedance/admittance on all contact axes (UR5e / Elite EC612); (c) Franka joint-torque + active impedance ([M26], [M27]); (d) passive mechanical compliance only.
*Chose:* a **multi-axis software-configurable force/impedance platform — (b) or (c) — bracketed as a feasible range, not committed to a brand.**
*Because:* the Aim-2 comparators (force-only vs. pose-only-without-force vs. integrated) are only separable if force/impedance is independently configurable per contact axis; the z-axis-only mode (a) and passive-only (d) cannot express the ablations (verified directly in [M30], which itself proposes moving to all-axis admittance). Franka (c) additionally carries the strongest volunteer-scale precedent ([M26]). Deciding tradeoff: **ablation expressiveness (forces multi-axis) vs. method-neutrality on vendor (bracket within the qualifying set).**

**Fork C — coupling-loss operationalization (the Aim-1 primary).**
*Considered:* (1) a binary contact gate ([M51], correlation 0.7); (2) a graded compression / lift-off / air-gap curve.
*Chose:* the **graded curve.**
*Because:* Aim 1's primary endpoint is *graded* confidence decline, which a binary gate cannot produce. Deciding tradeoff: **measurement fidelity vs. setup effort** — and the graded method is achievable without humans ([M54] entropy methodology, [M57] physics perturbations).

**Fork D — TTE phantom realism (the Aim-2 substrate).**
*Considered:* (1) a generic tissue/gel block; (2) a TTE-relevant chest+heart phantom with ≥ partial rib/intercostal constraint.
*Chose:* the **most TTE-relevant chest+heart phantom the project can practically justify.**
*Because:* a generic block cannot test the intercostal access and rib shadowing that define the transthoracic task and drive the signal-continuity risk. Deciding tradeoff: **external validity vs. availability** — no phantom is perfect, so accept partial realism and state the simplification (§D2).

**Bracketed as method-neutral (not forks).** *Perception model architecture* — the full range is left open (CNN classifier [M30] / detector confidence `shida` / continuous regressor [M17] / segmentation [M27] / quality score [M55]); method-neutrality is a hard constraint. *F/T topology* (end-effector 6-axis vs. Franka joint-torque) folds into Fork B; both satisfy the multi-axis requirement. *Gating/phase reference* — programmable respiratory rig is the default at Stages 3–4, natural breathing is the volunteer reality at Stage 5; ECG gating is unused in the robotic corpus and the cardiac cycle is handled by temporal aggregation. *Ground-truth multi-rater* — settled, not a fork: evidence forces multi-rater (Assumption 4). *Image access* — settled constraint, not a fork: B-mode frame-grab only; RF/IQ is unavailable at clinical scanners.

---

## D. Open questions, endpoint pressure, and risks

### D1. Endpoint-definition pressure (flagged, not silently reopened)

1. **Aim-1 graded coupling-loss** is the endpoint most likely to pressure toward realism — but it is achievable **without humans** via controlled probe lift-off, gel-film reduction, or an interposed air-gap on the benchtop/phantom, building a continuous decline curve ([M54], [M57]). Flagged and resolved in the same breath: it does *not* require volunteers.
2. **End-to-end latency definition + clock placement.** No prior composite latency measurement exists and no PTP/NTP synchronization is reported anywhere; [M56] only decomposes per-loop rates. "Where do the clocks sit?" pressures the *definition* of "end-to-end." Resolution: fix the measurement boundary prospectively (e.g., frame-acquisition timestamp → commanded actuation) and report the latency as a defined envelope, not an inherited number.
3. **Aim-3 "endpoint consistency across stages"** pressures toward running comparable endpoints on volunteers, but volunteer realism/safety caps what is runnable and disturbance severity is uncontrollable on humans. Resolution (consistent with the chosen volunteer scope): pre-declare a *core* endpoint set that is comparable phantom-vs-volunteer (maintenance duration, recovery time, force-safety) and a *phantom-only* set (degradation-vs-severity), so consistency is claimed only where it is honestly measurable.
4. **Mid-papillary PSAX adequacy rubric** has no consensus in the corpus, and robotic evidence is weakest for PSAX (PLAX and A4C dominate prior work). The project must define PSAX adequacy view-by-view from standard practice (papillary-muscle visualization, LV-cavity extent, leaflet/wall definition, rib-shadow assessment). This pressures the "diagnostic-quality" definition across all three aims and should be written explicitly rather than assumed.

### D2. Feasibility risks / corpus gaps

5. **No multi-view cardiac motion phantom exists** (only [M97]'s axial respiratory rig). This is the highest build risk in the plan; mitigated by the Fork-A staged/scope-down strategy, with the residual disturbance-coverage gap stated.
6. **No TTE force envelope exists.** Thyroid/carotid values do not transfer; the project determines its own envelope on its own platform and presents it as a study-specific engineering bound, not a universal TTE-safe force.
7. **No phantom reproduces all three windows + rib shadowing** at high fidelity (a field-wide limitation, not just this project's). Accept partial realism at Stage 3 and state the simplification.
8. **No autonomous-cardiac-volunteer precedent.** Cardiac volunteer work is teleoperated/operator-driven; autonomous-at-scale is non-cardiac. Stage 5 must be framed as exploratory supervised feasibility with bounded claims. The cardiac human-stage evidence that does exist beyond [M80] (the [M47] proof-of-concept and pilot-patient items, ~31 volunteers / 24 patients) lives only as **conference abstracts cross-referenced in the staged-validation note and not present in this folder**; cite them explicitly as early-stage abstracts and do not lean on them as mature validation.

### D3. Cross-aim consistency problems (most consequential)

- **Aim-2 ablation platform vs. Aim-1 latency envelope.** The multi-axis force/impedance platform Aim 2 *requires* (Fork B) is heavier in the control loop than a z-axis-only mode and changes the latency budget Aim 1 is supposed to characterize. *Resolution — the single most important commitment in this design:* fix the **same** arm + F/T topology + dual-host compute from Stage 2 onward, and characterize latency *with the multi-axis controller engaged*, not on a stripped-down configuration that is later swapped out.
- **Signal continuity vs. substrate realism jump (S2→S3→S4).** A signal validated on benchtop tissue may not survive the rib/motion transition (§A.1). This is simultaneously an Aim-1 result and an Aim-2/3 precondition. *Resolution:* the per-stage re-confirmation gate; Aim 2 must not assume the Aim-1 envelope transfers to a rib-shadowed phantom without re-checking.
- **Frame-grab caps every aim uniformly.** Because only B-mode frame-grab is available, the signal is the same impoverished input at every stage — which *protects* continuity (same input everywhere) but means Aim 1 cannot characterize an RF/IQ-based signal and Aims 2–3 cannot consume one. State as a shared constraint so no aim's endpoint silently assumes richer data.
- **Force envelope determined in phantom vs. volunteer safety bound.** The TTE envelope is determined on the project's own platform (no precedent), yet Aim 3's volunteer force-safety bound must be set *before* volunteers. *Resolution:* sequence it — the Stage-3/4 phantom force data *feeds* the Stage-5 safety envelope; present the volunteer bound as derived, not independently chosen.

### D4. Documented non-issues, diversity, and residual assumptions

- **The anticipated "missing staged-validation note" is not a gap.** `staged_validation_models_for_closed_loop_tte_acquisition.md` is present and is the basis for the entire spine in Part A; recorded here explicitly to convert the anticipated gap into a documented non-issue.
- **Sex/body-habitus diversity.** Prior cardiac volunteer cohorts were all-male ([M80], [M40], [M84]); the Stage-5 protocol must require sex and body-habitus diversity, which [M26] shows is feasible at scale (both sexes, BMI 16.5–30.8).
- **Residual assumptions** beyond §0: that an affordable chest+heart phantom with at least partial rib/intercostal structure can be sourced or fabricated (Fork D); that the [M97]-style respiratory rig can be coupled to that phantom (Fork A); and that a single fixed platform can carry the latency characterization *and* the four-arm ablation *and* the volunteer stage (§D3) — the keystone engineering bet of the workstream.

---

## E. Carry-forward

This design constrains the proposal's Research Strategy: Aim 1's methods section inherits the offline+benchtop substrate and the graded coupling-loss procedure; Aim 2's inherits the static TTE-phantom stage and the multi-axis-platform requirement that makes its comparators expressible; Aim 3's inherits the motion-phantom build (Fork A) and the bounded volunteer protocol. The locked endpoints remain as written in `specific_aims.md`; where this document flags endpoint pressure (§D1), it does so to be resolved in the methods text, not to reopen the aims. Cross-reference the staged-validation logic in `staged_validation_models_for_closed_loop_tte_acquisition.md` and the per-aim architecture/methods indices in `architecture_corpus.md` and `methods_corpus.md`.

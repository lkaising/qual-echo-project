# Aim 3 Approach — Locked Decisions

Aim 3 evaluates whether closed-loop perception-control integration improves view maintenance, perturbation recovery, and robustness, and stays within force-safety bounds, across staged validation: a programmable motion phantom first (Stage 4), then exploratory healthy-volunteer feasibility (Stage 5). It consumes the Aim 1 runtime adequacy signal and the Aim 2 integrated force-pose control scaffold. It is the final aim and hands nothing forward.

This document records every architectural decision the Aim 3 Approach subsection needs. It is the primary input to evidence consolidation. Operational values (threshold values, window and budget lengths, censoring models, disturbance amplitudes and frequencies, severity levels, force-envelope and cap values, effect-size thresholds and margins, estimators, sample sizes, statistical models, and figure panel layout) are out of scope here and are owed to evidence consolidation and methods drafting; they are listed at the close.

---

## 1. Scope and Inherited Commitments

### 1.1 Page and word target

Aim 3 targets **2.0 pages, approximately 1,000 words**. Expansion to approximately 2.25–2.5 pages is a later contingency only, invoked if staged-validation operationalization proves incompressible. Aim 3 is not pre-expanded. Aim 2 is not the default slack donor; any donor decision is a later page-budget reconciliation based on actual operationalization burden. Any Aim 3 figure must earn its compression cost rather than justifying a higher page count.

### 1.2 Staged-validation scope

**Stage 4 (programmable motion phantom)** is the controlled substrate. It carries maintenance, recovery, force-safety, and phantom-only degradation-with-severity. **Respiratory motion is the committed anchor disturbance.** Rib-interference, acoustic-window, and coupling-loss disturbances are the target set but are build-feasibility-bracketed, with an honest scope-down fallback if the build cannot reach them. The programmable rig defines the severity axis.

**Stage 5 (exploratory healthy-volunteer feasibility)** runs the safe, meaningful subset under supervision: maintenance, recovery from natural breathing, and force-safety, plus what no phantom supplies (real-anatomy contact feasibility, acoustic-window access, comfort and tolerability). Programmed degradation-with-severity stays Stage-4-only because severity is not controllable in volunteers. Volunteer-stage disturbance is natural breathing and natural acquisition variability under supervision, not programmed or swept.

### 1.3 Runtime-signal inheritance and per-stage re-confirmation

Aim 3 inherits whichever runtime-signal state survived Aim 2's static-phantom re-confirmation gate: the full operating range, a narrower-but-usable range, or the view-subset narrowing. It does not re-derive the Aim 1 to Aim 2 leg.

Aim 3 applies the per-stage re-confirmation gate independently at two transitions: static phantom to motion phantom, and motion phantom to volunteers. A failed gate routes only to the inherited Aim 1 fallback states (narrower-but-usable range, or signal withdrawal). There is no Aim-3-specific runtime-signal fallback flavor. A failed gate is an Aim 1 operating-envelope finding, not an Aim 3 endpoint redefinition. Aim 3 keeps its own failure-mode structure for Aim-3-specific risks (Section 3.5), but runtime-signal gate failure stays routed through the inherited Aim 1 fallback logic.

### 1.4 Inherited comparator identities

Aim 3 inherits the four comparator class identities unchanged from Aim 2: open-loop scripted scanning; force-only stabilization without image feedback; pose-only adjustment with image feedback but without force regulation; integrated closed-loop. These identities remain stable as the dynamic-disturbance extension is defined. Aim 3 does not redefine any inherited arm. Subset, table structure, and dynamic-stage implementation are in Section 3.

### 1.5 Inherited actuator and control-execution latency leg

Aim 3 inherits Aim 2's formed-signal-to-commanded-actuation latency leg, characterized on the same Stage-2-onward platform, as a precondition. It consumes the inherited robotic-loop latency context for dynamic-disturbance testing and does not reopen latency-boundary placement. The two-layer split stands: Aim 1 characterizes sensor-to-formed-signal latency, Aim 2 extends through formed-signal-to-commanded-actuation, Aim 3 consumes the inherited context. Aim 3 may report stage-specific latency contributions on the motion phantom and volunteers, including disturbance-handling contributions, without redefining the split or introducing a new leg.

### 1.6 Inherited force-control characterization

Aim 3 inherits Aim 2's force-control characterization posture. Aim 2's contact-force variance and peak logic remain stable in name and definition where Aim 3 references them; Aim 3 does not retroactively change Aim 2's force-control endpoints. Aim 3 extends the characterization into a formal force-safety endpoint where tissue exists (Section 2.4).

### 1.7 Phantom-to-volunteer force sequencing

Stage 5 volunteer force bounds are derived from Stage 3 and Stage 4 phantom force data and are presented as derived, not independently chosen. Aim 2's project-determined force cap is an input to deriving the volunteer safety envelope, not a universal TTE-safe value and not a generalized clinical or anatomical safety claim.

### 1.8 Conditional force-coupling handoff

Aim 2's failure mode FM-A1 (pose-only-with-image matching integrated closed-loop on static-phantom attainment) hands the force-coupling question forward to Aim 3's dynamic-disturbance setting. **Aim 3's structure is invariant to whether FM-A1 fires.** The integrated-closed-loop versus pose-only-with-image contrast is present as a dynamic-disturbance contrast regardless of Aim 2's outcome. FM-A1 changes the interpretive weight of that contrast, not Aim 3's structure: if FM-A1 fires, the Aim 3 dynamic contrast is the designated place the force-coupling question is decided; if it does not fire, the same contrast extends and confirms the force-coupling benefit into the dynamic regime. The handoff is therefore conditional in interpretation and unconditional in design posture. Aim 3 does not extend Aim 2's static-attainment claim into the disturbance regime; the Aim 3 force-coupling test is dynamic-disturbance-conditioned by construction.

### 1.9 Volunteer-stage feasibility boundary

Stage 5 is exploratory supervised healthy-volunteer feasibility, not clinical validation. The protocol inherits the established safety posture: continuous supervisory operator, hardware force hard-stop and cap, consent and ethics approval, exclusion criteria, time-capped exam, gel-allergy screening, motion-termination criteria, and post-scan comfort and tolerability assessment. Required sex and body-habitus diversity in a small supervised cohort. No autonomous-cardiac-volunteer precedent exists; framing is feasibility under safety oversight, and any early-stage cardiac human-subject items are cited as conference abstracts, not leaned on as mature validation.

Claims are bounded to tested views and tested conditions under oversight. Aim 3 makes no claim of clinical deployment, sonographer replacement, autonomous diagnosis or clinical decision-making, unsupervised autonomy, or all-patient or all-setting generalization.

---

## 2. Endpoints

### 2.1 Endpoint family structure

Aim 3 has **three primary endpoint families** (maintenance duration, perturbation recovery time, force-safety bounds), **two secondary families** (degradation with increasing disturbance severity, endpoint consistency across stages), and **volunteer-only feasibility observations** that are supporting context rather than formal endpoint families. The primary contrast across all comparative endpoints is integrated closed-loop versus pose-only-with-image; the four-arm scaffold supplies mechanistic ablation context and does not create a parallel co-primary set.

Two structural disciplines apply to every endpoint:

- **Circularity guard.** The inherited Aim 1 runtime adequacy signal is the online control proxy. The diagnostic-quality threshold is externally anchored to the blinded multi-rater BSE/ASE quality reference used across stages. The signal is not the adjudicating reference.
- **Survivorship guard.** Endpoints conditioned on a successful precursor (a view attained, a loss recovered) are reported with the precursor context retained in the denominator, so no arm appears to win by attaining or recovering rarely.

### 2.2 Maintenance duration above the diagnostic-quality threshold (primary)

The time a view is sustained above the diagnostic-quality threshold within a fixed observation window. The threshold is externally anchored to the blinded multi-rater quality reference; the runtime signal is the online proxy. Claim posture: superiority of integrated closed-loop over pose-only-with-image. Reported alongside attainment context so an arm cannot win by attaining rarely. Stage 4 measures maintenance under imposed repeatable disturbance; Stage 5 observes it under natural variation as a consistency and feasibility check.

### 2.3 Perturbation recovery time (primary)

The elapsed time from a quality-threshold crossing-down (a view-loss event) to crossing-up (reacquisition above the diagnostic-quality threshold), within a fixed recovery budget. Claim posture: superiority of integrated closed-loop over pose-only-with-image. Non-recovery events stay in the denominator and are reported as a recovery-success fraction alongside the recovery-time distribution. Stage 4 tests recovery from scripted, repeatable imposed loss; Stage 5 observes recovery opportunistically from natural disturbance, supporting the consistency and feasibility check rather than functioning as a controlled recovery experiment.

### 2.4 Force-safety bounds (primary)

Peak force, contact-force variance, and dwell within or outside the safe envelope are the load-bearing quantities; contact-force mean is reported descriptively as part of the inherited four-moment force profile. The four-moment reporting discipline is inherited from Aim 2, not a fresh invention. Primary posture: constraint satisfaction, meaning the maintenance and recovery gains must occur while the integrated loop remains within force-safety bounds. Cross-arm force comparison is supporting and descriptive: the integrated loop is shown not to be worse than less-integrated baselines on force behavior. This is not a force-superiority claim and not a formal force non-inferiority claim; no field TTE force envelope exists, so a formal force non-inferiority margin is premature. The safety floor, cap, and abort logic are identical across all arms by construction. The volunteer force envelope is derived from phantom force data (Section 1.7). Runs on both stages.

### 2.5 Degradation with increasing disturbance severity (secondary, phantom-only)

Defined over the maintenance and recovery primaries, not as a new primary endpoint. The metric is the slope or rate of endpoint decline against disturbance severity. Contrast: superiority, with the integrated closed-loop expected to degrade less (shallower decline) than pose-only-with-image. The anchor severity axis is respiratory amplitude and frequency; rib-interference, acoustic-window, and coupling-loss severity are build-feasibility-bracketed. Phantom-only, because severity is not controllable in volunteers. This endpoint is distinct from static cross-subject or cross-setting variability and from volunteer natural variation. Its conceptual backing is the dynamic-disturbance-severity prediction together with the maintenance-and-recovery endpoint definitions; static cross-condition variability is a different robustness dimension and is not its conceptual home.

### 2.6 Endpoint consistency across stages (secondary)

The same core endpoint definitions (maintenance duration, recovery time, force-safety) carry across Stage 4 and Stage 5 through the signal-continuity spine. Assessed descriptively as agreement in direction and rough magnitude under matched-as-possible conditions; not powered for equivalence or formal cross-stage confirmation. Degradation-with-severity is excluded because severity is not controllable in volunteers. Volunteer disturbance is acknowledged as natural rather than programmed. Bound to the exploratory-volunteer ceiling: this endpoint supports feasibility and continuity, not generalization or clinical validation.

### 2.7 Stage partition

- Core endpoints on both stages: maintenance duration, perturbation recovery time, force-safety bounds.
- Phantom-only (Stage 4) secondary: degradation with increasing disturbance severity.
- Cross-stage secondary: endpoint consistency across stages.
- Volunteer-only feasibility observations (supporting, not formal families): real-anatomy contact feasibility, acoustic-window access, comfort and tolerability, and related exploratory observations. These are not promoted to primary or secondary families.

### 2.8 Claim and statistical posture

- Maintenance duration: superiority.
- Perturbation recovery time: superiority.
- Force-safety bounds: constraint satisfaction plus descriptive cross-arm characterization. Stated as "within envelope and not worse than baselines, characterized descriptively," never as "non-inferior within margin."
- Degradation slope: superiority (shallower decline), phantom-only.
- Endpoint consistency: descriptive agreement, never "powered for equivalence."
- Primary contrast throughout: integrated closed-loop versus pose-only-with-image. Comparative claims are framed through effect sizes with confidence intervals rather than p-value-centered language. The four-arm scaffold gives mechanistic context (open-loop lower bound, force-only control-only isolation).

---

## 3. Comparators and Failure Modes

Aim 3's novelty lives on the dynamic-disturbance and severity axes, not on the comparator axis.

### 3.1 Comparator set on the motion phantom (Stage 4)

Stage 4 runs all four inherited arms under disturbance: open-loop scripted (lower bound), force-only stabilization (control-only isolation), pose-only-with-image (primary comparator and falsifier), integrated closed-loop (test condition). The primary contrast is integrated closed-loop versus pose-only-with-image; open-loop and force-only are supporting mechanistic ablation arms. The safety floor, hardware cap, and abort criteria are matched across all arms so attribution traces to the control law, not to unequal safety architecture.

### 3.2 Comparator subset in volunteers (Stage 5)

Stage 5 runs two arms only: integrated closed-loop and pose-only-with-image. Open-loop and force-only remain phantom-only. The two-arm subset carries the primary contrast across the stage boundary, supports the descriptive cross-stage consistency check, and instantiates the dynamic force-coupling contrast on real anatomy without exceeding the exploratory safety ceiling. The exclusion of open-loop and force-only follows from the exploratory-supervision and safety boundary. The volunteer pose-only arm is not a powered equivalence or non-inferiority test; Stage 5 stays descriptive and feasibility-supporting.

### 3.3 No new comparator variants

Aim 3 adds no new comparator arms. The interface permission to add maintenance- or disturbance-specific variants is declined for new-arm creation. The only legitimate subsetting is substrate-specific: four arms on Stage 4, integrated plus pose-only-with-image on Stage 5. The FM-A1 force-coupling question is absorbed by the existing integrated-versus-pose-only contrast under disturbance; no additional force-coupling arm is needed.

### 3.4 Comparator-condition table structure

The comparator-condition table reuses the four-row condition-by-control-channel structure established for Aim 2, with added stage-coverage and Aim-3 role annotations. The disturbance taxonomy is a separate axis and is not folded into the comparator table. The table distinguishes perception input as a control driver from passive logging and endpoint adjudication: in the perception-absent arms (open-loop, force-only), the runtime adequacy signal is absent as a control driver, but image data can still be logged and diagnostic quality is still adjudicated by the blinded multi-rater reference across all arms. Aim 3 role language is maintenance-, recovery-, and disturbance-facing, not the attainment-framed role language of Aim 2. Cell contents are owed to later phases.

### 3.5 Disturbance-condition structure

The disturbance taxonomy has a committed anchor (respiratory motion) and build-feasibility-bracketed additions (rib-interference, acoustic-window, coupling-loss). It serves two roles: a fixed imposed disturbance profile for maintenance and recovery measurement on the motion phantom, and a swept severity axis for degradation-with-severity (phantom-only). Volunteers are exposed to natural breathing and natural acquisition variability only, never programmed or swept severity. The bracketed additions are presented as target-but-build-feasibility-bracketed, never as guaranteed deliverables.

### 3.6 Failure-mode set

- **FM-1 (bounded methodological).** Aim 3 uses project-introduced maintenance, recovery, degradation, and force-safety endpoint definitions. Mitigated by the external BSE quality anchor and pre-registration, and reported transparently as project-introduced. Concise in the prose.
- **FM-2 (inherited-precondition pointer).** Runtime-signal gate failure is handled through the inherited Aim 1 fallback logic (narrower-but-usable range, or signal withdrawal), not through a new Aim 3 runtime-signal fallback. Rendered as a clause-level pointer, not a co-equal failure mode with a fresh fallback.
- **FM-3 (aim-invalidating, with fallback).** The motion-phantom disturbance build may not support the full disturbance taxonomy. Fallback: scope down to the respiratory-motion anchor; rib-interference, acoustic-window, and coupling-loss are reported as not-built rather than tested. Surviving argument: the core maintenance, recovery, force-safety, and degradation claims hold on the guaranteed respiratory axis, with narrower disturbance-stack coverage.
- **FM-4 (aim-invalidating, with fallback; the primary falsifier).** Pose-only-with-image may match integrated closed-loop on the maintenance and recovery contrast under dynamic disturbance. Fallback: a defensible negative or narrowed force-coupling-under-disturbance result, with image-driven pose adaptation sufficient for maintenance as well. Surviving argument: the negative finding reads as negative on its own terms; Aim 2's attainment-side result is not converted into an Aim 3 win.

The set satisfies the failure-mode architecture: at least one bounded methodological risk, at least one aim-invalidating risk with a fallback, and zero unrecoverable Aim-3-owned modes. FM-3 and FM-4 carry the main Potential Problems and Alternatives space.

### 3.7 Fallback flavors

Three fallback flavors plus two structural postures:

- **Flavors.** (1) Mitigation, where a risk is managed without changing the aim's core structure. (2) Alternative experiment or fallback implementation, where the planned implementation narrows to a feasible version that still tests a bounded version of the claim. (3) Scope narrowing, where the surviving result applies to a narrower disturbance set, view subset, or operating envelope.
- **Structural postures (not new flavors).** (i) Inherited runtime-signal routing: a runtime-signal gate failure routes to Aim 1 fallback states. (ii) Defensible negative finding: a negative result is the surviving-argument step in Potential Problems and Alternatives.

View-subset narrowing (PLAX plus A4C, if mid-papillary PSAX adds disproportionate difficulty) and runtime-signal fallback are inherited pass-throughs: Aim 3 carries them, it does not re-originate them. If FM-4 fires, the negative finding reads as negative; Aim 2's attainment-side result may remain intact, but Aim 3's own surviving claim is a bounded negative or narrowed force-coupling-under-disturbance result.

### 3.8 Falsification logic

The primary falsifier is pose-only-with-image matching integrated closed-loop on the maintenance and recovery contrast under dynamic disturbance, which would show that runtime force coupling adds no demonstrable maintenance-side benefit in the tested regime. The falsifying comparator (pose-only-with-image) is in the design at both stages. This is forced by the central-hypothesis robustness prediction, the inherited comparator identities, the primary contrast, and the conditional Aim 2 force-coupling handoff; it is built into the design rather than added afterward.

Force-safety and degradation-slope outcomes are narrowing conditions, not separate primary falsifiers. Force-safety is a primary endpoint family, but its posture is constraint satisfaction; if the integrated loop exceeds force-safety bounds while delivering gains, the "within force-safety bounds" clause narrows. Degradation is secondary and phantom-only; if the degradation slope does not differ from baselines, the robustness-under-severity claim narrows to the binary disturbed-versus-undisturbed result. The operational definition of "matches" is owed to later phases, and the circularity and survivorship guards (Section 2.1) ensure matching is not silently conditioned on attained or recovered trials only.

---

## 4. Architecture and Anchor

### 4.1 Five-move concept and reviewer-orientation paragraph

Aim 3 carries all five Approach moves: Rationale; Design and Methods; Expected Outcomes; Potential Problems and Alternatives; Rigor. The five-move structure is required.

A reviewer-orientation paragraph is adopted (approximately 50–90 words), justified by Aim 3's comparator, disturbance, stage, endpoint, and fallback density. It delivers a topic-level skim: the robustness claim, what is tested, the staged motion-phantom-to-volunteer design, the primary contrast, and the fallback posture. It does not carry the cross-aim cascade (that belongs at the aim's close) and makes no Innovation-style novelty claims.

Topic-level content per move:

- **Rationale.** Names the central-hypothesis second prediction (closing the loop yields greater robustness: maintain longer, recover faster, degrade less, within force-safety bounds); a one-clause barrier citation that prior cardiac work tests attainment rather than sustained maintenance and recovery under a jointly evaluated disturbance stack; the staged motion-phantom-to-volunteer vehicle and the Aim 1 and Aim 2 inheritance. Runs at the lower edge of its band because the orientation paragraph absorbs some framing.
- **Design and Methods.** The trial procedure under disturbance. Stage 4: four arms under the disturbance taxonomy crossed with the severity sweep, on the inherited platform, signal, and latency context, with per-stage re-confirmation gates. Stage 5: two arms under natural breathing, exploratory feasibility. The force-safety envelope is derived from phantom to volunteer.
- **Expected Outcomes.** The endpoints with success, negative, and ambiguous criteria; the primary contrast; the circularity and survivorship guards visible.
- **Potential Problems and Alternatives.** FM-3 and FM-4 carry the space; FM-2 is a clause-level pointer; FM-1 is concise. Fallback flavors and surviving arguments. Uses "zero unrecoverable Aim-3-owned modes," not a global no-unrecoverable-risk claim.
- **Rigor.** Trial counts (phantom trials in the dozens; a small supervised volunteer cohort with required sex and body-habitus diversity), replicates versus independent units, the pre-specified primary contrast, effect sizes with confidence intervals over p-values, what the small volunteer n supports and does not, and acquisition discipline (matched safety floor, abort criteria, blinded multi-rater rating, time-aligned logging).

Neither the orientation paragraph nor Expected Outcomes implies four primary endpoint families: there are three primary families, with degradation and consistency secondary and volunteer-only observations supporting.

### 4.2 Length-distribution bands

Aim 3 targets approximately 2.0 pages and approximately 1,000 words. The reviewer-orientation paragraph (approximately 50–90 words) and the closing through-line and handoff sentence (approximately 20–25 words) are carved out of the total, not added on top, leaving a five-move body of approximately 885–930 words. The bands below are shares of the five-move body, not the full target.

- Rationale: 10–15% (approximately 95–130 words); plan near the lower edge (approximately 90–100 words).
- Design and Methods: 35–45% (approximately 320–410 words); plan near the lower edge if the figure offloads comparator, stage, and disturbance structure.
- Expected Outcomes: 15–20% (approximately 140–180 words).
- Potential Problems and Alternatives: 20–25% (approximately 185–225 words); plan toward approximately 220 words because FM-3 and FM-4 both need visible space.
- Rigor: 5–10% (approximately 50–90 words); plan near the upper edge because Aim 3 must carry volunteer supervision, adjudication, abort criteria, diversity, and effect-size posture.

Design and Methods is the squeeze point; the figure lowers its prose burden. Potential Problems and Alternatives and Rigor are protected from over-compression.

### 4.3 Figure

Aim 3 carries one new figure: an experimental-design schematic organized as stage by arm-coverage by disturbance and severity. Comparator-control-channel internals are referenced to the Aim 2 four-condition comparator figure, not redrawn. The figure carries:

1. Stage-partitioned arm coverage: all four arms on the Stage 4 motion phantom; integrated closed-loop and pose-only-with-image only in Stage 5 volunteers.
2. The disturbance taxonomy as a separate axis.
3. The disturbance split: respiratory motion as the committed anchor; rib-interference, acoustic-window, and coupling-loss as build-feasibility-bracketed additions.
4. The two disturbance roles: fixed imposed profiles for maintenance and recovery, and swept severity for phantom-only degradation-with-severity.
5. The phantom-to-volunteer substrate progression.

No operational values appear on the figure. The figure pushes Aim 3 toward the lower prose band and does not justify pre-expanding the aim to 2.25–2.5 pages. Panel layout, cell content, caption text, and whether the comparator table appears as a panel or as minimal prose are figure-production decisions for later phases.

### 4.4 Anchor sentences

**Prediction.**
Aim 3 tests the prediction that the integrated closed-loop, compared against image-driven pose adaptation without force regulation, maintains diagnostic-quality views above threshold for longer, recovers them faster after imposed disturbance, and degrades less as disturbance severity increases, while remaining within force-safety bounds, first on a programmable motion phantom and then in exploratory healthy-volunteer feasibility.

**Falsifier.**
The prediction is falsified if image-driven pose adaptation without force regulation matches the integrated closed-loop on maintenance duration and recovery time under dynamic disturbance, an outcome that would show runtime force coupling adds no demonstrable maintenance-side benefit in the tested regime, leaving a bounded negative finding rather than a maintenance-side integration claim.

**Through-line.**
Aim 3 completes the proposal's arc by testing whether the runtime perception-control integration characterized as a control signal in Aim 1 and tested as the driver of view attainment in Aim 2 also delivers the harder capability the central hypothesis predicts, sustained diagnostic-quality acquisition under realistic disturbance, evaluated from a programmable motion phantom to exploratory healthy-volunteer feasibility without claiming clinical validation.

---

## Owed to later phases

The following are intentionally unresolved here and are owed to evidence consolidation and methods drafting:

- Diagnostic-quality threshold value; maintenance observation-window length; the fixed disturbance profile; sampling and time-alignment of the multi-rater rating; the maintenance reference duration; the maintenance estimator.
- Recovery budget value; loss-event trigger mechanics; the censoring-versus-exclusion-with-fraction model; failure coding; the reacquisition criterion.
- Force-safety envelope and cap values; the per-moment statistic; the enforcement mechanism; any severity-conditioned refinement.
- Disturbance amplitudes, frequencies, severity levels and step spacing; the slope or degradation estimator; the severity-sweep design.
- Effect-size thresholds, minimum meaningful differences, and the operational definition of "matches"; sample sizes; replicate and independent-unit structure; statistical models.
- Figure panel layout, visual decomposition, cell content, and caption text.
- A candidate labeling cleanup: the testing-workstream degradation row currently tags claim-bank 6D; the degradation-with-severity endpoint's conceptual home is the dynamic-disturbance-severity prediction plus the maintenance-and-recovery definitions, and the 6D (static cross-condition variability) tag should be reviewed rather than propagated.

# Proposal Finalization Specification
### Design-Lock and Analytical-Rigor Requirements for the Closed-Loop Robotic TTE Acquisition Proposal

## Purpose

This document specifies the design decisions, quantitative acceptance criteria, and analytical rules required to move the proposal from a provisional draft to an executable, defensible study plan. It is organized by priority: the items most likely to determine whether the proposal reads as executable and rigorous appear first.

Each entry states a **Specification** (the decision or artifact to produce), proposed **Defaults** where a concrete value or rule is recommended, and a brief **Rationale**. Default values are engineering starting points to be confirmed against final hardware, datasets, and institutional review; they are not validated constants.

The forty-five requirements fall into three groups: items 1 to 20 lock the executable study design, items 21 to 40 secure cross-aim coherence and analytical rigor, and items 41 to 45 cover final document production and narrative coherence.

---

## Status Tracking and Edit Scope

Each item carries a **Status** line that records finalization progress. It is a ledger, not a discussion: it states the current state and, when relevant, a terse record of what changed. The Specification, Defaults, and Rationale above it remain the stable spec; the Status line is the only mutable part.

**Edit scope.** The primary edit target is `04_proposal_development/outlines/proposal_working_draft.md`. The starting draft `proposal_starting_draft.md` stays frozen as the pre-finalization baseline. Two exceptions are permitted: the item 1 design-lock table artifact in `04_proposal_development/outlines/design_lock/`; and figure assets in `04_proposal_development/figures/`, if item 41 requires updates. No other files are edited as part of finalization.

**State.** Begin the Status line with one of: `Not started`, `In progress`, `Done`, `Deferred`, `N/A`. Append an absolute date once an item reaches `Done` or `Deferred` (for example, `Done, 2026-05-31`).

**Log.** Below the state, add at most a few bullets. Each leads with a verb (Changed, Added, Removed, Deferred), names where in the draft it landed, and gives a one-clause reason only when it is not obvious.

**Restraint.** Do not restate the Specification or Rationale, narrate the process, or speculate. Once an item is `Done`, stop appending; the entry records the final resolution, not the path to it.

---

## Tier 1. Executable Study Design (Items 1 to 20)

### 1. Design-lock table

**Specification.** Maintain a single authoritative table that locks every core design choice before prose editing begins. Columns: Item, Locked choice, Justification, Location in proposal. Rows cover model, dataset, controller, robot platform, phantom, target views, thresholds, trial counts, statistical margins, safety limits, and volunteer scope.

**Rationale.** Every downstream item depends on these locks. Until they are fixed, the proposal reads as provisional.

**Status.** In progress.
- Added skeleton at `design_lock/design_lock_table.md` (11 lock rows, four-column interface). Model (item 3), Dataset (item 23), Controller (item 5), Robot platform (item 11), Phantom (item 12), Target views (item 8), Trial counts (item 7), Statistical margins (items 26, 27), Safety limits (item 13), Thresholds (items 4, 14), and Volunteer scope (item 31) rows locked; all 11 lock rows filled. Final table consolidation deferred to Wave 8 per the action plan.

### 2. Replace deferred language with committed values

**Specification.** Locate every instance of deferred phrasing ("pre-specified," "defined later," "fixed before data collection," "decision rule," "operating point," "minimum meaningful difference," "non-inferiority margin," "search-window cap," "hold interval," "trial counts") and replace each with a stated value or an explicit decision rule.

**Rationale.** Deferred specification is the single largest reviewer risk; it makes a planned study read as an unplanned one.

**Status.** Not started.

### 3. Default image-quality model

**Specification.** State a concrete default estimator in Aim 1: whether it is pretrained, fine-tuned, or trained de novo; whether it operates on B-mode frames, clips, or temporal windows; its output form; whether it is view-specific or shared across views; and its training and validation data source.

**Rationale.** Aim 1 is foundational. An unspecified model leaves the entire control-signal premise unsupported.

**Status.** Done, 2026-05-31.
- Added the estimator definition to Aim 1 Design and methods (fine-tuned from a pretrained backbone, one shared view-conditioned model across the three views, per-frame B-mode adequacy score with optional temporal aggregation, architecture and vendor deferred); Model row locked in `design_lock/design_lock_table.md`.

### 4. Quantitative definition of "control-relevant"

**Specification.** State acceptance criteria under which the Aim 1 signal qualifies as a control input. Anchor the bandwidth requirement to respiratory motion (roughly 0.2 to 0.33 Hz, 3 to 5 s period), the committed disturbance.

**Defaults.**
- Latency: median sensor-to-formed-signal latency at or below 100 ms; 95th-percentile at or below 150 ms; effective update rate at or above 10 Hz. Stretch target of 30 to 50 ms only if within-cardiac-cycle tracking is later required.
- Stability: within-window median absolute deviation at or below 0.05 on a 0-to-1 normalized adequacy score over a 2 s held-constant window.
- Graded response: negative Spearman correlation of magnitude at or above 0.7 (p < 0.05) across at least four ordered coupling-degradation levels, or a significantly negative ordinal mixed-effects slope.
- Secondary expert agreement: Cohen's kappa at or above the [M99] precedent band (about 0.62 to 0.64) against expert view-adequacy; below this triggers the two-view (PLAX and A4C) narrowing.

**Rationale.** The central premise is that image quality becomes a control-relevant signal, which is only meaningful if "control-relevant" is measurable.

**Status.** Done, 2026-05-31.
- Added the control-relevance acceptance criteria to Aim 1 Design and methods, framed as boundaries on the latency-stability operating envelope (not a single operating point) and anchored to the committed respiratory disturbance; latency, update-rate, stability, and graded-response thresholds stated inline per Defaults.
- Secondary expert-agreement criterion adopts the existing Aim 1 Potential-problems kappa trigger at the [M99] precedent (~0.62-0.64), superseding the generic 0.60 default; no separate prose added.
- Partially filled the Thresholds (items 4, 14) row of `design_lock/design_lock_table.md` with the item-4 criteria; item-14 stopping values pending, complete the row in Wave 3.

### 5. Controller logic description

**Specification.** Describe what the integrated controller does in three to five sentences.

**Defaults.** The loop consumes the adequacy signal s(t) on 0 to 1. Below threshold, the controller performs bounded gradient-seeking pose adjustment that climbs s while force is held to a setpoint by impedance or admittance control inside the safe envelope. As s rises toward threshold, motion gain damps to limit overshoot. Force is modulated only within bounds: contact increases when s is low and force is below cap, and backs off as force approaches cap. Pose and force are adapted jointly under one objective weighting view-quality gain against a force-safety penalty, with a hard safety floor overriding both.

**Rationale.** The comparator structure is strong, but without this the integrated arm reads as a black box.

**Status.** Done, 2026-05-31.
- Added a compact controller clause to Aim 2 Design and methods: image-driven gradient-seeking pose, an impedance or admittance force loop modulating contact force by image quality within the cap, and the three ablations defined; full control law and ablation map locked in the Controller row of `design_lock/design_lock_table.md`.
- Compressed the Aim 2 Rationale coupling sentence to offset the addition.

### 6. Per-aim statistical decision rules

**Specification.** State the exact primary contrast and the success or failure interpretation for each aim.

**Defaults.**
- Aim 1: runtime signal versus strongest non-integrated baseline, reported as effect size with confidence intervals, plus monotonic-trend testing for graded response.
- Aim 2: integrated versus pose-only-with-image on attainment success rate (superiority), diagnostic-quality rate at attainment (non-inferiority), and time-to-view (supporting efficiency).
- Aim 3: integrated versus pose-only-with-image on maintenance duration and recovery time, degradation slope, and force-safety constraints.

**Rationale.** This converts the proposal from descriptive to testable and falsifiable.

**Status.** Not started.

### 7. Sample size and trial-count logic

**Specification.** Justify trial counts for each aim. State the chosen statistical posture explicitly, because a tightly powered non-inferiority test is not feasible at phantom-trial scale.

**Defaults.** Two-proportion superiority requires roughly 99 trials per arm to detect a move from 0.78 to 0.92, and roughly 60 per arm to detect 0.78 to 0.95 (alpha 0.05 two-sided, 80% power). A non-inferiority test on a quality rate near 0.90 requires roughly 141 per arm at a 10-percentage-point margin, falling to roughly 63 per arm at a 15-point margin (alpha 0.025 one-sided, 80% power). Choose one posture and state it: commit to roughly 100-plus trials per arm; or widen the non-inferiority margin to about 15 points with justification; or downgrade diagnostic-quality preservation to an estimation endpoint reported as a difference with a 95% confidence interval interpreted against a stated margin. A matched-start-pose design analyzed with a mixed-effects model recovers efficiency on the superiority contrast.

**Rationale.** Replication and power are predictable committee questions, and the non-inferiority feasibility issue must be resolved openly rather than implied away.

**Status.** Done, 2026-05-31.
- Added the statistical-posture and trial-count lock to the Trial counts row of `design_lock/design_lock_table.md`: power-oriented matched start-pose design for the attainment-superiority contrast; quality preservation as non-inferiority read from the 95% CI at a widened margin; volunteers exploratory and unpowered.
- Changed Aim 2 Design and methods: replaced the deferred trial-counts clause with ~50 matched start-pose blocks balanced across the three views (~200 arm-trials total); search-window cap and hold-interval left as item-14 stopping values.
- Added power-oriented matched-design framing to Aim 2 Rigor and per-arm phantom counts to Aim 3 Rigor.
- Deferred: margin value (item 26), attainment minimum meaningful difference (item 27), per-aim decision-rule confirmation (item 6).

### 8. Per-view diagnostic-quality criteria

**Specification.** Lock the core diagnostic-quality landmarks for each target view.

**Defaults.**

| View | Required landmarks and quality criteria |
|---|---|
| PLAX | LV, LA, mitral valve, and aortic valve and root visualized in the same plane; correct long-axis orientation; no LV foreshortening |
| Mid-papillary PSAX | Mid-papillary level; circular LV cavity; both papillary muscles visible; minimal foreshortening |
| A4C | LV, RV, LA, and RA visible; septum aligned; true non-foreshortened apex with LV at maximal long-axis length |

**Rationale.** Diagnostic quality cannot remain qualitative if it is the endpoint raters score; the named on-axis and foreshortening criteria are where rater agreement most often splits.

**Status.** Done, 2026-05-31.
- Locked the three-view subset (PLAX, mid-papillary PSAX, A4C; PLAX + A4C fallback) and the per-view diagnostic-quality landmark criteria in the Target views row of `design_lock/design_lock_table.md`; mid-papillary PSAX uses "circular (non-oblique) LV cavity" and "minimal off-axis obliquity" rather than the looser "minimal foreshortening" default.
- Added the enumerated per-view landmarks to Aim 2 Design and methods at the blinded multi-rater rating clause, anchored to BSE [M45] and ASE [M102]; Cohen's κ reporting retained.
- Scope held to the external diagnostic-quality reference; runtime signal (item 4), stopping threshold (item 14), attainment-success rule (item 15), and rater process/rubric format (item 25) left to those items.

### 9. Runtime signal versus diagnostic endpoint separation

**Specification.** State, in Aim 1 Expected Outcomes and in Aim 2 and Aim 3 Design and Methods, that the runtime adequacy signal controls the robot while a blinded expert diagnostic-quality rating determines whether an acquired view counts as diagnostically adequate. Because the runtime and diagnostic-quality vocabularies recur throughout the document, run a focused scope-compliance read of the Background's final two paragraphs and the Innovation closing sentence to confirm the bounded framing holds end to end, with no implied replacement, diagnosis, deployment, or clinical-outcome claim.

**Rationale.** This prevents circularity: the controller's own signal must never grade its own success. The scope-compliance read keeps the heavily used runtime and diagnostic-quality vocabulary inside the project's stated guardrails.

**Status.** Done, 2026-05-31.
- Confirmed the separation in Aim 3 Design and methods (runtime signal does not score diagnostic quality; external blinded multi-rater reference does; control proxy never grades its own target) and implemented it in Aim 2 via the blinded multi-rater BSE panel.
- Added a clause to Aim 1 Expected outcomes: in Aims 2 and 3 the runtime signal controls the robot while an independent blinded expert diagnostic-quality rating, not the signal, adjudicates view adequacy.
- Added an explicit separation sentence to Aim 2 Design and methods: the runtime adequacy signal drives the controller and stopping logic but does not adjudicate diagnostic quality; the blinded multi-rater expert rating does.
- Read Background final two paragraphs and Innovation closing sentence for scope compliance; bounded framing holds, no replacement, diagnosis, deployment, or outcome claim.
- No design-lock-table row: item 1's row set is fixed and holds no cross-cutting principle.

### 10. Operational definition of the four comparator arms

**Specification.** Define exactly what changes across arms.

**Defaults.**

| Arm | Image feedback | Pose adaptation | Force regulation | Safety floor and cap | Stopping criterion |
|---|---|---|---|---|---|
| Open-loop scripted | No | Pre-scripted path only | Passive or fixed compliance | Identical | Path completion or search-window cap |
| Force-only stabilization | No | None (holds start) | Active to fixed setpoint | Identical | Search-window cap or abort |
| Pose-only with image | Yes | Quality-driven | Passive or fixed compliance | Identical | Signal crosses and holds threshold, or cap |
| Integrated closed-loop | Yes | Quality-driven | Quality-modulated within envelope | Identical | Signal crosses and holds threshold, or cap |

Only the three middle columns vary across arms; safety floor, cap, and abort criteria are identical so differences trace to the control law.

**Rationale.** This is essential for attributing effects to integration rather than to unspecified "closed-loop control."

**Status.** Done, 2026-05-31.
- Confirmed the four conditions are operationally defined in Aim 2 Design and methods and Figure 1 and distinguishable under the locked item-5 controller; only image feedback, pose adaptation, and force regulation vary, with safety floor, cap, abort, and the search-window cap matched across arms.
- No design-lock-table row (item 1 row set is fixed); controller behavior recorded in the Controller (item 5) row. Figure 1 matches; optional force-cell sharpening deferred to item 41.

### 11. Robot platform

**Specification.** Name or describe the planned platform: collaborative-arm model or class, force and torque sensing, probe holder, degrees of freedom used, control interface, and update rate.

**Defaults.** A 6-DOF collaborative arm with wrist force and torque sensing is the field-standard vehicle. A reasonable default is a Universal Robots e-series arm (UR5e or UR3e), which carries built-in joint-torque-derived force estimation and is the most common platform in robotic ultrasound and echocardiography work; for higher-fidelity contact-force regulation, augment it with a dedicated 6-axis wrist force and torque sensor (for example OnRobot HEX, ATI, or Robotiq FT 300). A torque-sensing medical-grade arm (KUKA LBR Med) is the preferable alternative where human contact is anticipated. Control runs through ROS 2 and MoveIt 2; the arm's real-time interface (roughly 500 Hz on the UR e-series) far exceeds the perception loop's update rate, so the perception signal, not the arm, sets the loop bandwidth. The probe is held in a custom probe holder at the end effector.

**Rationale.** Platform identity is a primary feasibility question; the reviewer needs to know what class of system the work assumes.

**Status.** Done, 2026-05-31.
- Changed the platform sentence in Aim 2 Design and methods to a class-level collaborative manipulator with multi-axis software-configurable force/impedance or admittance control and wrist six-axis or joint-torque sensing, vendor deferred; Robot platform row locked in `design_lock/design_lock_table.md`.

### 12. Phantom

**Specification.** Name or describe the static TTE-relevant phantom: cardiac insert or imaging target, chest-wall layer, rib and intercostal constraint, acoustic-window geometry, and whether views are anatomically realistic or view-like approximations.

**Defaults.** Use an off-the-shelf adult transthoracic echo training phantom that presents chest-wall and rib context with standard PLAX, PSAX, and A4C acoustic windows (for example the CAE Blue Phantom cardiac echo model, or a comparable Kyoto Kagaku or CIRS echocardiography phantom). For the static stage, the commercial phantom is used as-is. For the dynamic stage, mount the same phantom on a programmable single-axis motion stage to impose the respiratory-displacement severity axis, and add rib-shadow, restricted-window, and coupling-loss disturbances as modular fixtures, rather than procuring a fully dynamic cardiac phantom. Commercial echo training phantoms produce realistic standard views, which supports the validity of the diagnostic-quality endpoints; state this realistic-view property explicitly.

**Rationale.** Phantom validity underpins both Aim 2 and Aim 3.

**Status.** Done, 2026-05-31.
- Changed the phantom references in Aim 2 (commercial adult TTE training phantom used as-is, realistic-view property stated) and Aim 3 (same phantom on a programmable single-axis motion stage; rib, window, and coupling disturbances as modular build-contingent fixtures); Phantom row locked in `design_lock/design_lock_table.md`.

### 13. Force-safety bounds

**Specification.** State proposed values or derivation logic for peak-force cap, acceptable force variance, dwell time inside the force envelope, abort threshold, and any volunteer-specific lower cap.

**Defaults.** Treat all values as engineering placeholders requiring clinical and institutional-review sign-off, not validated safe limits. Reported ultrasound probe contact forces commonly fall in the 5-to-20 N range by anatomy, and robotic systems frequently cap near 10 to 25 N while holding a setpoint of a few newtons. Derive the volunteer cap as the minimum of a conservative literature-anchored ceiling and the phantom 95th-percentile force plus a fixed margin, with the setpoint well below cap, a dwell limit, a hard abort at cap, and a verbal and force-based comfort stop. State explicitly that the obstetric force literature is a conservative derivation anchor only, since no validated transthoracic force envelope exists.

**Rationale.** A volunteer-facing robotic ultrasound proposal cannot proceed without an explicit, defensible safety envelope.

**Status.** Done, 2026-05-31.
- Locked the Safety limits row in `design_lock/design_lock_table.md`: derivation rule, phantom-stage placeholder setpoint/cap/abort, and the volunteer cap as min(literature ceiling, phantom 95th-percentile force + margin), all marked engineering placeholders pending clinical and IRB sign-off.
- Kept the prose rule-based; placeholder values held in the table only. The Aim 1, 2, and 3 force passages already carry the architecture (identical floor, cap, and abort across arms; volunteer envelope derived from phantom data; obstetric derivation anchor [M82]), so no working-draft edit was needed.
- Deferred: prose mirroring of the numeric values; downstream items 31 (volunteer cohort), 34 (unsafe-start exclusion), and the Aim 3 force-safety endpoint inherit this envelope when reached.

### 14. Aim 2 stopping criteria

**Specification.** Specify the runtime adequacy threshold, the hold interval the signal must sustain, the maximum search time or motion budget, and the safety-abort conditions. Fix these before data collection and apply them identically across arms.

**Rationale.** Stopping criteria directly determine attainment success, time-to-view, and fairness across arms.

**Status.** Done, 2026-05-31.
- Completed the Thresholds (items 4, 14) row of `design_lock/design_lock_table.md`: threshold s* as the Aim 1 curve-derived operating point (placeholder ~0.7), 2 s hold interval, 120 s search-window cap, safety-abort inherited from item 13.
- Changed Aim 2 Design and methods: folded s*, the 2 s hold, and the 120 s cap into the two-thresholds and trial-end clauses; abort referenced to the item-13 floor.
- Added that the threshold-and-hold attainment criterion is scored identically across all four arms on the logged signal.

### 15. Definition of attainment success

**Specification.** State whether attainment success requires both runtime-threshold crossing and hold and blinded diagnostic-quality confirmation, or whether the controller endpoint and the diagnostic endpoint are reported separately.

**Rationale.** This separates controller success from expert-confirmed diagnostic success and prevents conflation of the two.

**Status.** Done, 2026-05-31.
- Decision: report controller attainment and blinded diagnostic-quality confirmation as two separate endpoints, not a combined success.
- Added the explicit two-endpoint separation clause to Aim 2 Design and methods (at the runtime-signal-vs-panel separation sentence) and aligned the Aim 2 Specific Aims summary (threshold-and-hold defines controller attainment; expert criteria adjudicate diagnostic quality); Aim 2 Expected outcomes already reports the two contrasts separately.
- No design-lock-table row (item 1 row set fixed).

### 16. Definition of maintenance duration

**Specification.** Specify when timing starts, the threshold that must be sustained, whether brief drops are tolerated, how censored trials are handled, and whether maintenance is keyed to the runtime signal, expert-rated quality, or both.

**Rationale.** Maintenance duration is a primary Aim 3 endpoint and must be fully operationalized.

**Status.** Done, 2026-05-31.
- Changed Aim 3 Expected outcomes: maintenance timed from attainment onset on the runtime signal staying at or above s*; brief sub-threshold dips under ~0.5 s tolerated, a sustained drop ends the held state; right-censored at a fixed 60 s observation window; blinded panel confirms the maintained segment's quality.
- Keyed to the runtime signal for duration with independent expert confirmation (item-9 separation preserved); aligned the Aim 3 Specific Aims summary to read maintenance above the runtime adequacy threshold with blinded diagnostic-quality confirmation.

### 17. Definition of recovery time

**Specification.** Specify the recovery start point, the recovery endpoint, the rule when recovery never occurs, and whether non-recovered trials receive a maximum-time assignment or are analyzed separately.

**Rationale.** Recovery time cannot be interpreted without precise, unbiased boundaries.

**Status.** Done, 2026-05-31.
- Changed Aim 3 Expected outcomes: recovery clocked from imposed-loss onset to re-attainment (signal re-holding s* across the 2 s hold) within a ~20 to 30 s budget; non-recovered trials retained in the recovery-success fraction (no fixed-maximum-time imputation), recovery time summarized among recovered only.
- Recovery start fixed at the externally imposed-loss event so it is identical across arms.

### 18. Respiratory motion as the unmistakable Aim 3 core

**Specification.** Open Aim 3 Design and Methods with an explicit hierarchy: respiratory motion is the committed core disturbance; rib interference, acoustic-window restriction, and coupling loss are target additions contingent on build feasibility; healthy-volunteer testing is an exploratory extension.

**Rationale.** Aim 3 is ambitious; a clear hierarchy protects feasibility.

**Status.** Not started.

### 19. Respiratory severity levels

**Specification.** Define respiratory severity by rig displacement as the independent variable, reporting resulting image-quality degradation as the dependent measure.

**Defaults.** Low 5 mm, moderate 10 mm, and high 15 mm peak-to-peak at approximately 0.25 Hz (about 15 breaths per minute), plus an irregular-breathing condition with variable amplitude and rate.

**Rationale.** The disturbance test must be concrete rather than conceptual.

**Status.** Not started.

### 20. Operational definition of each disturbance

**Specification.** For each disturbance, state how it is physically produced and which severity variable is swept.

**Defaults.**

| Disturbance | Production method | Severity variable | Endpoint affected |
|---|---|---|---|
| Respiratory motion | Programmable rig | Amplitude and frequency | Maintenance and recovery |
| Rib interference | Rib-like acoustic shadow or access restriction | Shadow or access level | Attainment and maintenance |
| Acoustic-window limitation | Restricted probe search region | Window size and location | Success and time-to-view |
| Coupling loss | Gel reduction, lift-off, or air gap | Degradation level | Recovery and quality |

**Rationale.** This clarifies exactly what is built and tested.

**Status.** Not started.

---

## Tier 2. Cross-Aim Coherence and Analytical Rigor (Items 21 to 40)

### 21. Cross-aim dependency table

**Specification.** Tabulate what each aim inherits and the consequence of failure.

**Defaults.**

| Output from earlier aim | Used in later aim | Failure consequence |
|---|---|---|
| Aim 1 operating envelope | Aim 2 and Aim 3 controller input | Narrow or withdraw runtime-control claim |
| Aim 2 controller latency leg | Aim 3 maintenance and recovery | Inherit same platform timing |
| Aim 2 comparator arms | Aim 3 disturbance testing | Same control-law attribution |
| Aim 2 force behavior | Aim 3 volunteer safety bound | Derive conservative envelope |

**Rationale.** This makes the three aims read as one coherent system.

**Status.** Not started.

### 22. Harmonized fallback states

**Specification.** Verify that the Aim 1 two-view narrowing, the Aim 2 PSAX narrowing, the Aim 3 respiratory-only narrowing, the Aim 2-to-Aim 3 force-coupling handoff, and the Aim 3 pose-only-matches-integrated outcome do not conflict, and present them as one fallback map.

**Rationale.** A predictable question is what precisely happens to Aims 2 and 3 if Aim 1 narrows.

**Status.** Not started.

### 23. Dataset and labeling plan

**Specification.** State the archival clip source, approximate dataset size, whether clips are expert-labeled, the number of raters, the labeling categories, the labeling level (frame, window, or clip), and the disagreement-handling rule.

**Defaults.** Anchor training and validation on public, expert-annotated echocardiography datasets so the labels do not depend on de novo expert labeling. CAMUS provides per-recording cardiologist image-quality grades (good, medium, poor) on apical views, directly suited to an adequacy signal; TMED-2 provides view-type labels (PLAX, PSAX, A2C, A4C, other) plus a large unlabeled set for semi-supervised learning; Unity Imaging and EchoNet-Dynamic supply additional quality-scored and large-scale apical data. Inherit the labeling level, categories, rater counts, and disagreement-handling rule from each dataset's published protocol, so the signal is anchored to externally validated expert labels rather than to a single in-house rater. Endpoint diagnostic-quality rating of robot-acquired views is a separate requirement governed by the rater-workflow item and is not satisfied by these datasets.

**Rationale.** Aim 1 credibility rests on the data and the labels behind the signal.

**Status.** Done, 2026-05-31.
- Added the dataset and labeling plan to Aim 1 Design and methods (CAMUS primary quality-grade anchor; TMED-2 view labels plus unlabeled pool; EchoNet-Dynamic large-scale A4C; Unity Imaging PLAX and quality; published labels inherited); Dataset row locked in `design_lock/design_lock_table.md`.

### 24. Model training and evaluation split

**Specification.** State the train, validation, and test separation in one sentence: patient-level split where applicable, view-level balance, no leakage between training and evaluation clips, and a held-out test set for final signal characterization.

**Rationale.** This forecloses data leakage and strengthens machine-learning rigor.

**Status.** Done, 2026-05-31.
- Added the train, validation, and test split to Aim 1 Design and methods (patient- or recording-level, view balance where feasible, no training-to-evaluation leakage, held-out test set for final signal characterization).

### 25. Rater workflow

**Specification.** Specify the number of raters, their clinical expertise level, whether they view still frames or clips, whether images are de-identified and randomized, whether raters are blinded to arm assignment, and how disagreements are adjudicated.

**Rationale.** Blinded diagnostic-quality rating is the central protection against circularity.

**Status.** Not started.

### 26. Non-inferiority margin

**Specification.** Choose and justify the diagnostic-quality non-inferiority margin.

**Defaults.** A 10-percentage-point margin is conventional but sample-hungry (see item 7); a 15-point margin is defensible at phantom scale if justified by the efficiency gain it buys. State the margin and its justification once, in the analysis plan.

**Rationale.** A fixed margin forecloses post hoc reinterpretation of diagnostic-quality preservation.

**Status.** Done, 2026-05-31.
- Locked a 15-percentage-point diagnostic-quality non-inferiority margin, read from the lower bound of the 95% CI on the integrated-minus-pose-only quality-rate difference (preserved when the bound exceeds -0.15), as a CI-read guardrail rather than a separately powered non-inferiority test; Statistical margins row filled in `design_lock/design_lock_table.md`.
- Changed Aim 2 Expected outcomes and Rigor to state the 15-point margin; kept the diagnostic-quality-preservation language bounded to the widened guardrail (margin caps tolerable loss, does not establish equivalence).
- Inherits the item-7 posture (not reopened); downstream item 6 (decision rules) left open; item 44 (0.78 consolidation) completed 2026-05-31.

### 27. Minimum meaningful difference for attainment

**Specification.** Define the smallest attainment-success improvement that counts as meaningful: an absolute percentage-point gain, an odds ratio, a confidence-bound criterion, or an improvement over a field-anchored baseline.

**Defaults.** An absolute improvement clearing the field baseline near 0.78 by a stated margin (for example, a 10-point gain to roughly 0.88 or above) is a defensible anchor.

**Rationale.** Without this, Aim 2 success can be interpreted too flexibly.

**Status.** Done, 2026-05-31.
- Locked a +10-percentage-point minimum meaningful difference for attainment success, as a confidence-bound criterion on the integrated-minus-pose-only attainment difference (declared when the lower 95% CI bound exceeds +0.10); ~0.78 field baseline used as magnitude anchor only, ~0.88 explanatory, not a separate absolute endpoint; Statistical margins row filled in `design_lock/design_lock_table.md`.
- Changed Aim 2 Expected outcomes, Rigor, and Potential problems to state the +10-point threshold and keep 0.78 and 0.88 distinct from item 7's illustrative 0.78-to-0.92 / 0.78-to-0.95 and ~0.90 power scenarios.
- Downstream item 6 (decision rules) left open; item 44 (0.78 consolidation) completed 2026-05-31.

### 28. Failed-trial accounting

**Specification.** Define the disposition of trials that time out, reach the runtime threshold but fail expert rating, abort for force safety, lose quality after threshold crossing, or end with ambiguous target-view status.

**Rationale.** Explicit accounting forecloses hidden bias in success-rate and recovery analyses.

**Status.** Done, 2026-05-31.
- Added failed-trial accounting to Aim 2 Rigor (120 s cap timeout = attainment failure in denominator; threshold-met-but-rating-failed = attained but quality failure; force-safety aborts tabulated per arm) and Aim 3 Rigor (abort right-censors maintenance; non-recovered retained in the recovery-success fraction; ambiguous view status adjudicated under the rater workflow, conservatively a quality failure if unresolvable).
- Ambiguous-status adjudication inherits item 25 (rater workflow, pending).

### 29. Definition of imposed loss

**Specification.** Define the imposed-loss event in Aim 3: forced probe displacement, temporary coupling disruption, phantom motion outside the view, rib-shadow occlusion, or a drop below the diagnostic-quality threshold for a fixed interval.

**Rationale.** Recovery cannot be interpreted without a defined loss event.

**Status.** Done, 2026-05-31.
- Changed Aim 3 Design and methods: imposed-loss event for recovery is a programmed transient excursion of the committed single-axis motion stage, externally timed and calibrated to drop the runtime signal below s*; coupling disruption and rib-shadow occlusion retained as build-contingent secondary loss variants.
- Reuses the committed respiratory rig (no new hardware) and stays distinct from the continuous respiratory disturbance used for maintenance.

### 30. Explicit denominator logic

**Specification.** Formalize the rule that no arm can win by attaining or recovering rarely. Maintenance analyses condition on initial attainment and report attainment-conditioned denominators per arm; recovery analyses report both recovery time among recovered trials and recovery-success fraction within the fixed budget.

**Rationale.** This forecloses biased interpretation of maintenance and recovery.

**Status.** Done, 2026-05-31.
- Changed Aim 3 Expected outcomes: formalized per-arm denominators (maintenance conditioned on attainment and reported beside the attainment rate; recovery time among recovered only; recovery success as a fraction over all loss-subjected trials retaining non-recovered trials).

### 31. Volunteer cohort definition

**Specification.** State the approximate N, inclusion and exclusion criteria, the sex and body-habitus diversity goal, the views and arms tested, the monitoring and supervision plan, and the comfort or pain stopping rule.

**Defaults.** A small supervised cohort (on the order of 6 to 12) balanced for sex and spanning a range of body habitus, with qualified-personnel supervision throughout, is consistent with exploratory feasibility scope.

**Rationale.** Volunteer feasibility cannot remain vague if it stays in the proposal.

**Status.** Done, 2026-05-31.
- Locked the Volunteer scope (item 31) row in `design_lock/design_lock_table.md`: exploratory unpowered cohort of ~8 to 12, sex-balanced and habitus-spanning; standard healthy-adult inclusion and exclusion with the added requirement that participants can report discomfort and trigger the stop; PLAX and A4C core with opportunistic mid-papillary PSAX; integrated and pose-only arms only, open-loop and force-only phantom-only.
- Changed Aim 3 Design and methods: expanded the volunteer clause with cohort size, inclusion and exclusion, sex and habitus commitment, view subset, supervision, and operator-approved narrowed start poses; absorbed the volunteer force-envelope sentence and stated that no robot-commanded imposed loss is applied to volunteers.
- Changed Aim 3 Expected outcomes: bounded volunteer interpretation as descriptive direction-and-magnitude, with maintenance under natural breathing translatable and the imposed-loss recovery claim phantom-primary.
- Inherited the item-13 volunteer force cap, hard abort, and comfort, participant-held, and operator-abort stops by reference, not duplicating the numeric envelope; item 13 left unchanged.
- Constrains items 32, 33 (phantom-primary vs exploratory volunteer separation) and item 34 (volunteer start poses operator-approved and narrowed); those items left open.

### 32. Separation of phantom and volunteer claims

**Specification.** Open Aim 3 Expected Outcomes by stating that phantom experiments test the primary maintenance and recovery hypothesis, while volunteer experiments test feasibility, directionality, and safety-supervised real-anatomy translation.

**Rationale.** This forecloses overclaiming from exploratory human work.

**Status.** Not started.

### 33. Boundaries of volunteer feasibility

**Specification.** State that volunteer testing is not powered to establish generalizable performance and instead assesses whether the control behavior, safety envelope, and endpoint definitions remain usable on real anatomy.

**Rationale.** This protects the proposal from overinterpreting a small human-subject sample.

**Status.** Not started.

### 34. Randomized start-pose generation

**Specification.** State how start poses are generated: translation bounds, angular bounds, whether starts are view-specific, whether starts are matched across arms, and how unsafe or impossible starts are excluded.

**Rationale.** Start-pose discipline underpins fairness and repeatability in Aim 2.

**Status.** Not started.

### 35. Temporal aggregation sweep

**Specification.** List the aggregation windows tested so the latency-stability operating curve is reproducible.

**Defaults.** At 30 fps: frame-level (33 ms), 3-frame (100 ms), 5-frame (167 ms), 10-frame (333 ms), plus 0.5 s and 1 s windows. The latency-versus-stability plot across these defines the operating curve; the downstream controller selects the knee.

**Rationale.** A defined sweep is what makes the operating curve a result rather than an assertion.

**Status.** Not started.

### 36. Precise latency measurement

**Specification.** Specify the timestamp points and the cross-host clock synchronization method.

**Defaults.** Six points on the dual-host split: frame available at grabber, frame received by pipeline, preprocessing complete, inference complete, aggregation complete, controller-ready signal emitted. Synchronize hosts with IEEE 1588 PTP or a shared hardware trigger so cross-host timestamps are comparable.

**Rationale.** Latency is a primary Aim 1 endpoint; without stated synchronization the composite figure is not defensible.

**Status.** Not started.

### 37. Stability metric units

**Specification.** State the scale on which stability is measured (0-to-1 score, logits, or normalized adequacy score), the window length, the held-constant acquisition condition, and the number of windows sampled.

**Defaults.** Median absolute deviation on a 0-to-1 normalized score over a 2 s held-constant window, sampled across multiple windows per session.

**Rationale.** Stability must not read as qualitative.

**Status.** Not started.

### 38. Graded coupling-loss levels

**Specification.** Define the ordered coupling-degradation levels that support the monotonic-trend test.

**Defaults.** Five ordered levels: full gel contact, reduced gel film, partial lift-off (roughly half contact), fixed-millimeter air gap, and full decoupling.

**Rationale.** Ordered levels are what make the monotonic-trend test interpretable.

**Status.** Not started.

### 39. Sharpened central hypothesis

**Specification.** Revise the central hypothesis so its two predictions map directly onto Aims 2 and 3: Prediction 1 is reliable and efficient attainment without loss of diagnostic quality; Prediction 2 is longer maintenance, faster recovery, and less degradation under disturbance.

**Rationale.** This aligns the top-level claim with the aim structure.

**Status.** Done, 2026-05-31.
- Rewrote the central hypothesis so Prediction 1 maps to Aim 2 (improves attainment reliability and efficiency while preserving the diagnostic-quality rate relative to the strongest image-feedback comparator) and Prediction 2 maps to Aim 3 (improves maintenance duration, recovery time, and degradation under disturbance). Handled jointly with item 40.

### 40. Clarified "comparable to less-integrated baselines"

**Specification.** Replace the phrasing "diagnostic-quality acquisition rates comparable to less-integrated baselines" with a statement that the integrated loop improves attainment efficiency and reliability while preserving diagnostic-quality rate relative to the strongest image-feedback comparator. In the same scope-compliance pass, confirm the revised wording implies no replacement, diagnosis, deployment, or outcome claim.

**Rationale.** The current wording risks conflating superiority with non-inferiority.

**Status.** Done, 2026-05-31.
- Replaced "diagnostic-quality acquisition rates comparable to less-integrated baselines" with separated clauses: superiority on attainment reliability and efficiency, non-inferiority on preserving the diagnostic-quality rate, both against the strongest image-feedback comparator. Revised wording carries no replacement, diagnosis, deployment, or outcome claim. Handled jointly with item 39.

---

## Tier 3. Final Document Production and Narrative Coherence (Items 41 to 45)

### 41. Figure assets for the comparator and disturbance structures

**Specification.** Produce the two load-bearing figures and confirm their references resolve. Figure 1 renders Aim 2's four-condition comparator (item 10): one panel per arm showing what varies (image feedback, pose adaptation, force regulation) against the identical safety floor, cap, and stopping logic. Figure 2 renders Aim 3's stage and disturbance matrix (items 18 to 20): the respiratory-core-plus-contingent-additions hierarchy crossed with production method, severity variable, and affected endpoint. After rendering, confirm Aim 3's "(Figure 1)" back-reference still points to the intended figure.

**Rationale.** Both figures are load-bearing for the aims they support, and the content they depict is already locked in items 10 and 18 to 20; the remaining gap is the rendered asset and a resolved cross-reference.

**Status.** Not started.

### 42. De-duplicate the Approach aim restatements

**Specification.** The Specific Aims section already states all three aims, yet each Approach aim opens by restating its Specific Aim almost verbatim. Trim each Approach lead to a one-line pointer back to the Specific Aim rather than a full restatement.

**Rationale.** The Approach lead and its matching Specific Aims paragraph are the most redundant pair in the document; consolidating recovers space and removes a reviewer's sense of repetition.

**Status.** Done, 2026-05-31.
- Compressed each Approach aim opening (Aims 1, 2, 3) from a near-verbatim restatement to a one-sentence orientation pointing back to the Specific Aim and stating the local purpose; about 150 words recovered (228 to 78), with no citations, endpoints, or numeric anchors lost.

### 43. Reconcile Innovation against Background overlap

**Specification.** The Innovation section's three themes (signal characterization, external standard, maintenance and recovery) track the Background's three structural reasons closure has not been demonstrated, and both cite the same prior art (M17, M56, M98, M30). Ensure the two sections complement rather than echo each other: frame Background as the unmet gap and Innovation as the specific contribution, and avoid repeating the same citation chain in the same order.

**Rationale.** Background and Innovation reading as paraphrases of each other weakens both; the distinction between gap and contribution is what each section is meant to carry.

**Status.** Not started.

### 44. Consolidate the field-baseline attainment anchor

**Specification.** The roughly 0.78 A4C field-baseline figure recurs across Specific Aims framing, Aim 2 rationale, expected outcomes, and potential problems. State it once with full context (source and meaning) and refer back to it thereafter, using the value as locked in items 7 and 27 so the power calculation and the minimum-meaningful-difference anchor stay consistent with the prose.

**Rationale.** A single anchored statement reads as one benchmark rather than four loosely repeated numbers, and keeping it tied to items 7 and 27 prevents drift between the analysis plan and the narrative.

**Status.** Done, 2026-05-31.
- Stated the ~0.78 A4C field baseline once with full context in Aim 2 Rationale (Echo-Robot, 6x6 cm randomized-start zone, [M30]); replaced the repeats in Expected outcomes and Potential problems with "the field-baseline anchor" back-references. Locked distinctions preserved: +10 pp minimum meaningful difference on integrated-minus-pose-only attainment, ~0.78 as magnitude anchor only, ~0.88 illustrative, separate 15 pp diagnostic-quality margin.

### 45. Add an Approach lead-in bridge

**Specification.** The structure currently jumps from Innovation straight to Approach Aim 1 with no overarching Approach lead-in. Add a single bridging sentence that establishes the staged computational, phantom, then volunteer arc before Aim 1 begins.

**Rationale.** One orienting sentence lets the reader hold the whole arc before entering aim-level detail, at minimal cost to length.

**Status.** Not started.

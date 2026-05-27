# Aim 2 Phase 1 — Locked Decisions

This document is the locked Phase 1 deliverable for Aim 2. It states the architectural commitments the Aim 2 Approach subsection inherits, the endpoint set Aim 2 reports, the comparator structure and failure-mode set the aim builds against, the architectural shape of the prose, and the verbatim anchor sentences that scaffold the draft. Phase 2 reads this document as its primary input.

---

## 1. Scope and Inherited Commitments

### 1.1 Page target

Aim 2's working target is **2.0 pp / approximately 1,000 words**. Expansion to 2.5 pp is conditional, not pre-reserved; it activates only if a figure is selected (see §4.4) and/or Phase 2 shows that endpoint and comparator operationalization cannot be responsibly compressed. With an Aim 2 figure included, plan for approximately 700–800 words of text. Added slack is weighed against Aim 1's locked allocation and Aim 3's remaining burden.

### 1.2 Aim 1 inheritance — operating-range flavor

Aim 2 plans against the full (not fallback-narrowed) Aim 1 inheritance:

- **Three-view subset.** PLAX, mid-papillary PSAX, A4C.
- **Latency-and-stability operating range.** The full curve Aim 1 produces across the temporal-aggregation axis at varied inference rates; Aim 2 selects one operating point on this curve based on its control-loop requirements.
- **Graded confidence-decline behavior.** Graded, not binary, response to controlled acoustic-coupling loss.

This inheritance is subject to the per-stage re-confirmation gate on Aim 2's static TTE phantom substrate (§1.5). The narrower-but-usable and no-usable-range outcomes documented in Aim 1's Potential Problems and Alternatives are Aim 1 conditional pathways, not Aim 2 planning baselines.

### 1.3 Aim 1 inheritance — cyclic-handling consistency

Aim 2 consumes the same cyclic-handled formed signal represented in Aim 1's reported latency-stability curve.

- If phase-gating is used, the gating wait remains inside Aim 1's sensor-to-formed-signal envelope and carries into Aim 2's latency accounting.
- If a decomposition method is used, no gating-wait term is introduced.
- If a later Aim 2 method choice is inconsistent with Aim 1's curve, Aim 2 re-derives or reconfirms the latency contribution rather than silently inheriting it.

The specific cyclic-handling method (phase-gating vs. decomposition) is deferred to Phase 2.

### 1.4 Aim 1 inheritance — other locked interfaces

The following Aim 1 commitments carry into Aim 2 unchanged:

- **Runtime signal class.** The Aim 1 deep-learning view-adequacy estimator, defined by its output behavior (a frame-level or temporally aggregated scalar adequacy score over B-mode frames), not by a specific architecture, model, or vendor.
- **Endpoint canonical wording.** Aim 1's three endpoint names (sensor-to-formed-signal latency; signal stability; graded confidence decline during controlled loss of acoustic coupling) are the canonical wording Aim 2's references use. Aim 2 does not redefine them.
- **Latency-leg scope split.** Aim 1 measures the sensor-to-formed-signal (perception) leg only. Aim 2 measures the actuator/control-execution leg, on the same Stage-2-onward platform with the multi-axis controller engaged (§4.1, Move 2).
- **Dual-host platform pattern.** Aim 2 uses the same dual-host platform pattern Aim 1 establishes, carried from Stage 2 onward.
- **Independent-unit definitions for Aim-1-derived endpoint references.** Session for latency, windowed segment for stability, coupling-degradation level and traversal cell for graded confidence (Aim 2 inherits these unit definitions when its prose references Aim 1's endpoint values; Aim 2 defines its own units for its own endpoints — see §4.1, Move 5).

### 1.5 Per-stage signal re-confirmation gate

The Aim 1 operating range is inherited by Aim 2 as a precondition subject to per-stage re-confirmation on Aim 2's static TTE phantom substrate. Aim 2 re-confirms the operating range under its own substrate before consuming the signal at the selected operating point. If re-confirmation fails, the perception-driven Aim 2 arms collapse or narrow per the inherited Aim 1 fallback state (see §3.4, IC-2).

### 1.6 Scope guardrails — Aim-2-hard

Five guardrails carry elevated drift risk for Aim 2 and are enforced at the sentence level:

1. **Autonomy boundary.** Use "closed-loop acquisition under operator and safety oversight," "shared autonomy," "supervised closed-loop acquisition," or "perception-driven probe adjustment within bounded autonomy." Never "autonomous probe placement," "the system selects the view independently," or "automated scanning."
2. **Robotics / platform boundary.** The multi-axis force/impedance platform is named once as a research collaborative-arm experimental vehicle with multi-axis force/impedance configurability required for comparator isolation. Never "novel platform," "custom robotic system," or "our distinctive mechanical design." Multi-axis configurability is a comparator-isolation enabler (Fork B in the cross-aim experimental substrate reference), not a hardware contribution.
3. **View-coverage boundary.** Name PLAX, mid-papillary PSAX, and A4C explicitly when introducing the attainment task. Never "all standard views" or "comprehensive TTE exam."
4. **Endpoint boundary.** Keep "diagnostic-quality rate at attainment" acquisition-side, per-view, expert-anchored, and pre-specified before data collection. Never "diagnostic accuracy," "clinical confidence," or "improves diagnosis."
5. **Stage-bounded validation.** Confine Aim 2 claims to a static TTE-relevant phantom under bounded conditions. Do not foreshadow volunteer or clinical results inside Aim 2.

Workforce, patient/setting, and translational guardrails apply as baseline filters across the proposal but do not require Aim-2-specific enforcement.

### 1.7 Handoff to Aim 3

Aim 2 names three explicit forward-handoffs to Aim 3:

1. **Actuator/control-execution latency leg.** Aim 2 characterizes the leg from the formed runtime signal to commanded actuation on the multi-axis platform. Aim 3 inherits this characterization subject to per-stage re-confirmation.
2. **Force-control behavior characterization under closed-loop adaptation.** Aim 2 reports controller force behavior on the phantom; Aim 3 extends to the force-safety endpoint where tissue exists. Exact submetrics are §2.2 below, constrained by the claim-bank 9F force-reporting discipline.
3. **Four-condition comparator identities.** Open-loop scripted, force-only without image feedback, pose-only-with-image without force regulation, integrated closed-loop. Identities carry forward to Aim 3; Aim 3 is not required to run every condition unchanged in every volunteer-stage condition.

Platform/topology continuity, the per-stage signal re-confirmation gate, the B-mode frame-grab shared constraint, and phantom-to-volunteer force sequencing are project-level cross-aim commitments (cross-aim experimental substrate reference §D3 + §A.1) — Aim 2 references but does not re-establish them.

---

## 2. Endpoints

### 2.1 Primary endpoints

Three primary endpoints, all reported:

1. **Attainment success rate.** Fraction of trials reaching the per-view diagnostic-quality threshold within an allowed search window. **Carries the primary superiority contrast** (see §3.6).
2. **Time-to-view.** Elapsed time from trial start to sustained attainment. Reported as a supporting contrast (efficiency without hiding failures).
3. **Diagnostic-quality rate at attainment.** Per-view, BSE/ASE-anchored threshold crossing sustained over a hold interval. Reported under a **non-inferiority decision-rule structure** (§3.6, claim 6A).

**Actuator/control-execution leg of latency** is not a fourth primary endpoint. It is a required system-level closed-loop characterization extending Aim 1's sensor-to-formed-signal envelope on the same Stage-2-onward platform with the multi-axis controller engaged. It lives in methods/reporting (§4.1, Move 2) and in the Aim 3 handoff (§1.7).

### 2.2 Secondary endpoints and force-profile reporting discipline

Three formal secondary endpoints:

1. **Trial-to-trial repeatability** across repeated matched trials. ICC or coefficient-of-variation template; specific statistic at Phase 2.
2. **Contact-force variance** under closed-loop adaptation.
3. **Contact-force peak** under closed-loop adaptation.

**Required force-profile reporting discipline** accompanies the force secondaries but does not constitute additional formal endpoints:

- Contact-force mean.
- Dwell / time-in-or-outside-envelope.

Aim 2 reports force-control behavior under closed-loop phantom adaptation. Aim 3 owns the fuller force-safety endpoint where tissue and volunteers exist.

### 2.3 Diagnostic-quality operationalization sketch

Structural skeleton; numeric values at Phase 2.

- **Anchor.** Per-view diagnostic-quality criteria anchored to BSE/ASE practical-guide standards for what each view must show.
- **Rating.** Blinded multi-rater consensus against pre-specified, view-specific landmarks. Inter-rater agreement statistics reported per stage.
- **Attainment definition.** Threshold crossing AND sustained over a hold interval, not a single best frame.
- **Per-view differentiation.** PLAX, mid-papillary PSAX, and A4C may carry different expert-anchored criteria. PSAX adds within-window rotation and level-selection tolerance criteria that PLAX and A4C do not require.
- **Pre-specification discipline.** All criteria pre-specified before data collection.

Threshold values, hold-interval duration, rater count and agreement statistic, and PSAX-specific tolerance values are Phase 2 operationalization items.

### 2.4 Attainment trial-structure sketch

Structural skeleton; numeric values at Phase 2.

- **Substrate.** Stage-3 static TTE-relevant chest+heart phantom with at least partial rib/intercostal constraint.
- **Starts.** Randomized bounded start poses (Echo-Robot's 6 x 6 cm zone is precedent, not a locked value).
- **Repetition.** Repeated matched trials across views and across comparator arms; comparator matching is explicit (same starts applied to each arm).
- **Three trial-ending conditions:**
  1. Sustained attainment above the per-view diagnostic-quality threshold over the hold interval.
  2. Reaching the allowed search-window cap without sustained attainment.
  3. Pre-specified hardware / force / pose safety-envelope abort (abort/stopping rule, not an endpoint).

Phase 2 locks: trial counts, start-zone dimensions, orientation bounds, search-window cap value, hold-interval duration, abort handling protocol, statistical model.

---

## 3. Comparators and Failure Modes

### 3.1 Comparator/ablation set composition

Aim 2's comparator set and ablation set are one set with two analytic roles. The comparator role measures the integration claim; the ablation role isolates component contributions. All four conditions are internal variants of the same controller, on the same multi-axis software-configurable force/impedance platform, with the same hardware safety floor, on the same static TTE-relevant phantom substrate.

| Aim 2 condition | Canonical class | Role / isolation | Perception input | Adaptive control |
|---|---|---|---|---|
| Open-loop scripted scanning | Open-loop | Lower bound | Absent | None |
| Force-only stabilization without image feedback | Control-only | Force-alone isolation | Absent | Force adaptive; pose scripted |
| Pose-only adjustment with image feedback but without force regulation | Perception-informed partial control | Perception-driven pose isolation | Aim 1 runtime adequacy signal at the Aim 2-selected operating point | Pose adaptive; force scripted |
| Integrated closed-loop | Full integration | Both channels perception-driven | Aim 1 runtime adequacy signal at the Aim 2-selected operating point | Both pose and force adaptive |

"Runtime signal" anchors to the Aim 1 deep-learning view-adequacy estimator at the Aim 2-selected operating point on Aim 1's locked latency-stability curve. If Aim 1 lands in the no-usable-operating-range fallback, the perception-driven Aim 2 arms (pose-only-with-image and integrated closed-loop) collapse.

### 3.2 Pre-data primary-contrast comparator

**Pose-only-with-image** is the pre-data primary-contrast comparator for attainment success rate. Force-only and open-loop are pre-data named **supporting contrasts**; they are reported transparently alongside the primary contrast and are never elevated post hoc into the basis for the primary attainment claim.

Narrowed-claim language is bound to the static phantom substrate. If pose-only-with-image matches integrated closed-loop on attainment success rate, Aim 2 does not demonstrate the added force-coupling contribution for **phantom-stage attainment**; the narrowing does not silently absorb Aim 3's maintenance or disturbance-recovery territory. Comparator-difficulty risk is accepted as a feature of pre-data falsification discipline. The lock is conditional on the per-stage signal re-confirmation gate firing positively on the static phantom substrate.

### 3.3 Matched-condition discipline

Comparisons are matched across:

- Same platform, fixture, and three target views (PLAX, mid-papillary PSAX, A4C).
- Same bounded start poses.
- Same perception input where applicable, at the same Aim 2-selected operating point on Aim 1's latency-stability curve, subject to per-stage re-confirmation on the static phantom substrate.
- Same hardware-bounded safety floor, with identical force cap and abort criteria. Differences in active force regulation operate strictly within that envelope.
- Same operator role.
- Same trial duration cap / time budget.
- Same abort and timeout policy, distinct from the hardware safety floor.
- Same data-logging schema and time alignment to the runtime signal.
- Same blinded multi-rater rating protocol, including matched rater pool, blinding to arm assignment, and agreement statistic.
- Randomized run order within matched start-pose trial blocks, with block sequence counterbalanced across arms.

Phase 2 fills block sizes, randomization seed strategy, trial counts, and specific table cell values.

### 3.4 Failure-mode set

Three bounded methodological failures, one aim-invalidating failure with fallback, two inherited contingencies, zero unrecoverable failure modes. The one-unrecoverable rule is a ceiling, not a floor.

**Bounded methodological failures:**

- **FM-B1: Phantom realism gap.** No phantom reproduces all three windows + rib shadowing at high fidelity. State the Stage-3 simplification transparently. No post-hoc "exploratory regime" carve-out for severely shadowed cases.
- **FM-B2: Inter-trial repeatability variance.** Repeated matched trials may show higher variance than expected at the integration-effect scale. Report ICC/CV-style repeatability statistic; under high variance, primary contrast is reported with explicit per-trial heterogeneity modeling.
- **FM-B3: PSAX-specific control complexity.** Within-window rotation and level-selection difficulty for mid-papillary PSAX. In-aim scope narrowing is the PLAX + A4C two-view fallback, conditional on the Aim 1 two-view fallback not already firing.

**Aim-invalidating failure with fallback:**

- **FM-A1: Pose-only-with-image matches integrated closed-loop on attainment success rate.** The Aim 2 force-coupling contribution for phantom-stage attainment is not demonstrated. Fallback flavor: scope narrowing — aim narrows to image-driven pose adaptation as the phantom-stage attainment driver. Whether dynamic-disturbance conditions reveal a force-coupling contribution is the open question Aim 3 evaluates within its pre-existing scope; the Aim 2 → Aim 3 handoff carries the force-coupling open question forward, and Aim 3's Phase 1 decides how to absorb it.

**Inherited contingencies:**

- **IC-1: Multi-axis platform configurability.** Build-time inherited contingency from the Fork B platform lock in the cross-aim experimental substrate reference. Not a live Aim 2 failure mode; referenced briefly if at all.
- **IC-2: Aim 1 per-stage signal re-confirmation fails.** If the runtime signal fails the static-phantom re-confirmation gate, the perception-driven Aim 2 arms collapse or narrow per the inherited Aim 1 fallback state. Aim 2 follows whichever Aim 1 outcome activates downstream; no Aim-2-specific fallback flavor is introduced.

### 3.5 Fallback flavors

- **FM-A1: scope narrowing.** If pose-only-with-image matches integrated closed-loop on attainment success rate, the force-coupling regime is excluded from the Aim 2 integration claim for phantom-stage attainment. Surviving interpretation: image-driven pose adaptation accounts for the attainment benefit under static phantom conditions, while force-coupling remains unresolved for the dynamic-disturbance setting Aim 3 already evaluates.
- **IC-1: not a live Aim 2 fallback flavor.** Referenced as a build-time inherited contingency from the platform lock; never as an Aim 2 alternative experiment or aim-invalidating failure.
- **IC-2: inherited Aim 1 fallback.** Aim 2 follows whichever Aim 1 outcome activates downstream.

Aim 2 locks one fallback flavor per failure. (Aim 1's two surviving outcomes — narrower-but-usable / no-usable-range — sit over a single unified failure family at Aim 1's level; that is distinct from "two fallback flavors per failure.")

### 3.6 Falsification logic

**Primary contrast.** Integrated closed-loop versus pose-only-with-image on attainment success rate. Decision rule: the lower confidence bound for the integrated-minus-pose-only difference must exceed the pre-specified minimum meaningful difference. The magnitude of the minimum meaningful difference is set at Phase 2.

**Supporting contrast 1.** Integrated closed-loop versus force-only on attainment success rate. If integrated does not exceed force-only, the perception-input contribution is not demonstrated at the phantom stage. Reported transparently; not elevated post hoc.

**Supporting contrast 2.** Integrated closed-loop versus open-loop scripted scanning on attainment success rate. If integrated does not exceed open-loop, the Aim 2 integration claim collapses for the static phantom attainment task; the result remains interpretable as a defensible bounded engineering-scientific negative finding. This is not Aim 2's single unrecoverable failure mode.

**Claim 6A diagnostic-quality test — non-inferiority structure.** Diagnostic-quality rate at attainment is tested as non-inferior to matched baselines within a pre-specified meaningful decrement. Operationally, the lower confidence bound for the integrated-minus-comparator diagnostic-quality rate must remain above the negative non-inferiority margin. The margin value is set at Phase 2; the non-inferiority decision-rule structure is locked.

Pre-data discipline forbids post-hoc elevation of supporting contrasts into claim-carrying primary contrasts.

---

## 4. Architecture

### 4.1 Five-move topic-level concept

**Reviewer-orientation paragraph (precedes the five moves).** 50–100 words (50–70 words if the figure is included). Contains: (1) the prediction under test (attainment reliability from runtime perception-control coupling + diagnostic-quality non-inferiority at attainment); (2) what is tested (integrated closed-loop control against the four-condition comparator set on a Stage-3 static TTE-relevant phantom across PLAX, mid-papillary PSAX, A4C); (3) the fallback posture (FM-A1 narrows to image-driven pose adaptation as the phantom-stage attainment driver; force-coupling question handed forward conditionally to the dynamic-disturbance setting Aim 3 already evaluates). Excludes method minutiae, novelty claims, and cross-aim handoffs beyond the fallback posture. Uses project bounded vocabulary (runtime adequacy signal; research collaborative-arm experimental vehicle; closed-loop acquisition; operator and safety oversight).

**Move 1 — Rationale.** Phantom-stage attainment test of runtime perception-control coupling. Connects claim 6B (attainment reliability superiority vs. less-integrated baselines) and claim 6A (diagnostic-quality non-inferiority) to the four-condition comparator structure. "Comparability" may appear at the prediction/framing level only; the decision-rule label is non-inferiority throughout Moves 3 and 5. Names the canonical falsifier-comparator (pose-only-with-image) by reference to the primary contrast.

**Move 2 — Design and Methods.** The four-condition comparator structure is carried primarily by the figure (§4.4). Move 2 prose covers:
- Matched trial procedure on the static TTE-relevant phantom substrate.
- Three target views; per-view BSE/ASE-anchored, blinded-multi-rater, pre-specified diagnostic-quality criteria; attainment = threshold crossing sustained over a hold interval.
- Matched bounded start poses; three trial-ending conditions.
- Runtime adequacy signal inheritance from Aim 1 at the Aim 2-selected operating point on Aim 1's locked latency-stability curve, subject to per-stage re-confirmation.
- Cyclic-handling consistency rule (Aim 2 consumes the formed signal under the same cyclic-handling treatment as Aim 1's locked curve; specific method at Phase 2).
- Closed-loop extension of Aim 1's two-layer latency operationalization (actuator/control-execution leg on the multi-axis controller engaged on the same Stage-2-onward platform).
- Hardware-bounded safety floor; identical force cap and abort criteria across arms.

**Move 3 — Expected Outcomes.** Three primary endpoints (attainment success rate as primary superiority contrast; time-to-view as supporting contrast on efficiency; diagnostic-quality rate at attainment under non-inferiority decision-rule structure). Three formal secondary endpoints (trial-to-trial repeatability, contact-force variance, contact-force peak) plus required force-profile reporting discipline (mean, dwell/time-in-or-outside-envelope). The aim's outcome: evidence that runtime perception-control coupling drives reliable attainment of diagnostic-quality views without quality trade-off, on the static TTE phantom.

**Move 4 — Potential Problems and Alternatives.** Uses the labeled failure set (§3.4):
- FM-B1: phantom realism gap. State the simplification transparently. No exploratory carve-out.
- FM-B2: inter-trial repeatability variance.
- FM-B3: PSAX-specific control complexity. PLAX + A4C two-view fallback reasoning lives here in PP&A.
- FM-A1: pose-only-with-image matches integrated closed-loop on attainment success rate. Scope-narrowing fallback; force-coupling question handed forward conditionally to Aim 3.
- IC-1: brief reference to the Fork B build-time inherited contingency; not a live failure mode.
- IC-2: Aim 1 per-stage signal re-confirmation fails; perception-driven arms collapse or narrow per inherited Aim 1 fallback state.

**Move 5 — Rigor.** Pre-specified primary contrast (integrated vs. pose-only-with-image on attainment success rate); effect-size with 95% confidence intervals; pre-specified minimum meaningful difference and non-inferiority margin (values at Phase 2). Repeated matched trials with independent units defined. Candidate independent unit: matched start-pose block, with nested within-block repeats. Final independent-unit specification and statistical model defer to Phase 2. Randomized run order within matched start-pose blocks, with block sequence counterbalanced across arms. Acquisition discipline: blinded multi-rater rating protocol with matched rater pool; data-logging schema and time alignment to the runtime signal.

### 4.2 Soft length-distribution bands

| Move | 1,000-word baseline | 750-word with figure |
|---|---:|---:|
| Reviewer orientation | 5–8%, ~50–80 words | 5–8%, ~40–60 words |
| Move 1 — Rationale | ~10%, ~95–110 words | ~10%, ~70–80 words |
| Move 2 — Design and Methods | 38–42%, ~380–420 words | 38–42%, ~285–315 words |
| Move 3 — Expected Outcomes | 15–17%, ~150–170 words | 15–17%, ~115–125 words |
| Move 4 — PP&A | 22–24%, ~220–240 words | 22–24%, ~165–180 words |
| Move 5 — Rigor | 7–9%, ~70–85 words | 7–9%, ~50–65 words |

**Upper-edge contention rule.** Move 2, Move 4, and the reviewer-orientation paragraph cannot all sit at their upper edges simultaneously. When compression is required, only one of Move 2 or Move 4 sits at the upper edge; the other drops to mid-band. Move 1, Move 3, Move 5, and the orientation paragraph flex to absorb remaining variance.

These are soft bands, not hard caps. The 2.5-page expansion remains a conditional contingency on operationalization burden (§1.1), not a pre-reserved band here.

### 4.3 Independent-unit posture

Candidate independent unit: matched start-pose block, with nested within-block repeats. Final independent-unit specification and statistical model are Phase 2 items. The phrase "trial-start cell, with within-cell repeats nested" is not pre-committed as the final unit structure.

### 4.4 Figure

Aim 2 carries one experimental-design figure showing the four-condition comparator structure with matched-condition discipline. The figure replaces a dense comparator-structure prose block in Move 2 rather than supplementing it. With the figure included, Aim 2 prose targets approximately 700–800 words within the 2.0-page budget.

**Figure structure:**
- **Rows:** the four Aim 2 conditions from §3.1 (open-loop scripted, force-only, pose-only-with-image, integrated closed-loop).
- **Columns:** perception input; adaptive control channels (force, pose); role/isolation.
- **Matched-factor footnotes:** the ten matched factors locked in §3.3.
- **Target-view column or footnote:** all conditions apply across PLAX, mid-papillary PSAX, and A4C.
- **Caption:** names the PLAX + A4C two-view fallback as a matched-condition scope statement.

**Caption vs. PP&A separation.** The caption states the two-view fallback as a scope statement. The reasoning that PSAX-specific control complexity could trigger that fallback lives in PP&A under FM-B3 (§4.1, Move 4) — not in the caption.

**Figure routing.** A control-loop / system-concept figure does not live in Aim 2. Aim 2's figure slot is the experimental-design comparator figure. The fixture-and-disturbance figure family is reserved for Aim 3.

---

## 5. Anchor

Three verbatim anchor sentences. These are the prose scaffolding the Aim 2 draft is built around. They state the prediction, the falsifier, and the through-line.

### Anchor 1 — Prediction

Aim 2 tests the prediction that runtime perception-control coupling, defined as Aim 1's runtime adequacy signal driving both pose and force adaptation, yields higher attainment reliability than less-integrated baselines while maintaining diagnostic-quality rates non-inferior to matched baselines on a static TTE-relevant phantom across PLAX, mid-papillary PSAX, and A4C.

### Anchor 2 — Falsifier

The aim's primary contrast is integrated closed-loop versus pose-only-with-image on attainment success rate; if the lower confidence bound for the integrated-minus-pose-only difference fails to exceed a pre-specified minimum meaningful difference, the force-coupling contribution to phantom-stage attainment is not demonstrated, and the aim narrows to image-driven pose adaptation as the attainment driver while handing the force-coupling question forward to the dynamic-disturbance setting Aim 3 evaluates.

### Anchor 3 — Through-line (two sentences)

Aim 2 consumes Aim 1's runtime adequacy signal at the operating point Aim 2 selects on Aim 1's locked latency-stability curve, subject to per-stage re-confirmation on the static phantom substrate. The actuator/control-execution latency leg, closed-loop force-control behavior characterization, and four-condition comparator identities carry forward to Aim 3 for the maintenance-and-recovery extension.

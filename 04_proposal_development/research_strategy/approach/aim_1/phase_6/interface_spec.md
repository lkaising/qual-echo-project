# Aim 1 → Aim 2 Interface Spec

**File:** `04_proposal_development/research_strategy/approach/aim_1/phase_6/interface_spec.md`

**Role:** Structured handoff document the Aim 2 Phase 1 (Decision Lock) reads in. Names every commitment Aim 1 makes that Aim 2 inherits, what Aim 2 may vary, and the conditions on inheritance.

**Retrofit note:** This spec was produced after Aim 1's drafting completed under an earlier pipeline. There is no Aim 1 Phase 2 structured fragments doc to read cross-aim flags from. Each entry is grounded directly in the locked Aim 1 working draft (`aim_1/aim_1_working_draft.md`) instead, with cross-checks against `standing_docs/testing_workstream_design.md`. Future aims' interface specs will be produced by the standard Phase 6 procedure with Phase 2 cross-aim flags as the source.

---

## 1. Runtime signal class

**What is locked.** The signal under test is a deep-learning view-adequacy estimator class, defined by output behavior — a frame-level or temporally aggregated scalar adequacy score over B-mode frames — rather than by a specific architecture, model, or vendor. The estimator is the same across Aim 1's offline and benchtop substrates and is carried unchanged into Aim 2.

**What Aim 2 may vary.** Aim 2 does not substitute a different signal class. Aim 2 may select an operating point on Aim 1's joint latency-stability curve (see entry 5), which is a within-class choice.

**Source in Aim 1 draft.** Design and methods paragraph: "Aim 1 uses the same class of deep-learning view-adequacy estimator … defined by its output behavior … rather than by a specific architecture, model, or vendor." Closing sentence: "The runtime signal is carried unchanged into Aims 2 and 3."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Subject to per-stage re-confirmation (entry 10) under Aim 2's substrate.

---

## 2. Three-view target subset

**What is locked.** The estimator class applies to PLAX, mid-papillary PSAX, and A4C. Aim 2's attainment work is scoped to the same subset.

**What Aim 2 may vary.** If Aim 1's secondary view-adequacy agreement narrowing fires (κ below precedent of 0.62–0.64), the subset narrows to a defined two-view fallback: PLAX + A4C. Aim 2 inherits whichever subset Aim 1 lands on.

**Source in Aim 1 draft.** Rationale: "the project targets PLAX, mid-papillary PSAX, and A4C." Potential Problems and Alternatives: "a secondary narrowing applies … the claim narrows by view subset, such as the PLAX + A4C two-view fallback."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Aim 2's Phase 1 reads Aim 1's locked outcome to determine which subset to inherit.

---

## 3. Three endpoint definitions

**What is locked.** Aim 1 defines three endpoint measurements with canonical wording:
- Sensor-to-formed-signal latency
- Signal stability (windowed median absolute deviation across cardiac and respiratory cycles)
- Graded confidence decline during controlled loss of acoustic coupling

These definitions are the canonical wording for Aim 2's references to Aim 1's results.

**What Aim 2 may vary.** Aim 2 does not redefine these endpoints. Aim 2 may define its own endpoints (attainment success rate, time-to-view, diagnostic-quality rate, etc.) that reference Aim 1's endpoints by name without restating their definitions.

**Source in Aim 1 draft.** Design and methods: "Three endpoint measurements are defined: sensor-to-formed-signal latency, signal stability, and graded confidence decline." Signal stability defined later in the same paragraph as "the median absolute deviation within a held-constant acquisition window."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Endpoint canonical wording is verbatim; synonyms count as drift.

---

## 4. Latency-leg scope split

**What is locked.** Aim 1 stamps the sensor-to-formed-signal (perception) leg only — from frame-grabber output through preprocessing, inference, temporal aggregation, cyclic-handling wait, and output stamping. The actuator and control-execution leg is Aim 2's measurement responsibility.

**What Aim 2 may vary.** Aim 2 designs and reports the actuator/control-execution leg independently. The split is fixed; the downstream methodology is open.

**Source in Aim 1 draft.** Design and methods: "Aim 1 stamps the path from the frame-grabber output through preprocessing, inference, temporal aggregation, any cyclic-handling wait, and output stamping. The actuator/control-execution leg is measured downstream in Aim 2."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** None beyond the split definition.

---

## 5. Joint latency-stability operating range

**What is locked.** Aim 1's joint latency-stability operating range is reported as a curve across the temporal-aggregation axis at varied inference rates — not as a single operating point. The curve is the deliverable Aim 2 inherits.

**What Aim 2 may vary.** Aim 2 selects an operating point on the curve based on its control-loop requirements. The operating point is Aim 2's choice; the curve itself is locked.

**Source in Aim 1 draft.** Design and methods: "the joint latency-stability operating range is reported as a curve rather than at a single operating point. Aim 2 selects an operating point on this curve based on downstream control-loop requirements." Expected outcomes: "Aim 1 produces a defined latency-and-stability operating range, reported as a curve across the temporal-aggregation axis."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Subject to per-stage re-confirmation (entry 10) under Aim 2's substrate. Per the two-flavor fallback (entry 11), the inherited curve may be the full one, a narrower-but-usable one, or absent.

---

## 6. Graded-decline behavior

**What is locked.** The runtime signal's response to acoustic-coupling loss is graded rather than binary. Aim 1 characterizes this through controlled probe lift-off, gel-film reduction, and interposed air-gap on benchtop tissue-mimicking surfaces, sampling ordered coupling-degradation levels.

**What Aim 2 may vary.** Aim 2 inherits the graded-not-binary property as a precondition. Aim 2's perturbations differ in substrate (TTE-relevant phantom rather than benchtop) and the specific perturbations imposed; the graded-behavior property must still hold under Aim 2's substrate or the inheritance fails.

**Source in Aim 1 draft.** Design and methods: "Graded confidence decline is characterized through controlled probe lift-off, gel-film reduction, and interposed air-gap on benchtop tissue-mimicking surfaces, sampling ordered coupling-degradation levels to test whether the runtime signal shows a graded decline rather than a binary cliff."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Subject to per-stage re-confirmation (entry 10). If Aim 2's substrate produces binary-cliff behavior, the inheritance fails and Aim 1's fallback applies (entry 11).

---

## 7. Force-logging discipline (explicit non-handoff)

**What is locked.** In Aim 1, contact force is logged as a validity check on the endpoints, not as an endpoint itself. Adherence to a conservative pressure/force bound derived from broader probe-force literature ([M82]) is confirmed by the logging. The bound is a conservative derivation reference, not a TTE-specific force range.

**What Aim 2 may vary.** Aim 2 may define its own contact-force methodology. Aim 1 does not lock a specific force value or envelope that Aim 2 inherits.

**Source in Aim 1 draft.** Design and methods: "Contact force is logged across the benchtop studies as a validity check on the Aim 1 endpoints rather than as an endpoint itself … the bound is used only as a conservative derivation reference and not as a TTE-specific force range."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** This entry is included to make the non-handoff explicit. Phantom-to-volunteer force sequencing is an Aim 2 ↔ Aim 3 commitment, not an Aim 1 → Aim 2 handoff.

---

## 8. Dual-host benchtop platform pattern

**What is locked.** Aim 1's benchtop studies follow the perception/control split established in [M97], implemented as a dual-host platform. This platform pattern is the substrate from Stage 2 onward across the cross-aim experimental chain.

**What Aim 2 may vary.** Aim 2 uses the same platform pattern from its Stage 3 work forward — the dual-host topology is locked across aims. Aim 2 may vary platform-internal choices (specific hardware, sub-pipeline implementation) within the pattern.

**Source in Aim 1 draft.** Design and methods: "Sensor-to-formed-signal latency is timestamped on a dual-host benchtop following the perception/control split established in [M97]."

**Source Phase 2 fragment.** N/A — retrofit from locked draft. Cross-checked against `standing_docs/testing_workstream_design.md` §D3 (same-platform-from-Stage-2-onward commitment).

**Conditions on inheritance.** None beyond the platform pattern itself.

---

## 9. Independent-unit definitions for endpoints

**What is locked.** Aim 1's Rigor section defines independent units per endpoint:
- Session for latency
- Windowed segment for stability
- Coupling-degradation level and traversal cell for graded confidence

Within-session repeats are nested. These unit definitions are the canonical structure Aim 2 inherits when its prose references Aim 1's endpoint statistics.

**What Aim 2 may vary.** Aim 2 defines its own independent units for its own endpoints. When Aim 2's prose cites Aim 1's endpoint values or distributions, the unit definitions above apply.

**Source in Aim 1 draft.** Rigor paragraph: "independent units are session for latency, windowed segment for stability, and coupling-degradation level and traversal cell for graded confidence, with within-session repeats nested."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** None.

---

## 10. Per-stage re-confirmation gate

**What is locked.** Aim 1's operating range is inherited by Aim 2 as a precondition subject to per-stage re-confirmation. Aim 2 must re-confirm Aim 1's operating range under its own substrate (TTE-relevant phantom) before consuming the signal at the selected operating point.

**What Aim 2 may vary.** Aim 2 designs the re-confirmation procedure for its substrate. If re-confirmation fails, the inheritance does not survive and Aim 2 enters the fallback path (entry 11).

**Source in Aim 1 draft.** Closing sentence: "The runtime signal is carried unchanged into Aims 2 and 3, with the operating range inherited as a precondition subject to per-stage re-confirmation under the predefined Aim 1 to Aim 2 handoff." Potential Problems and Alternatives: "Aims 2 and 3 inherit subject to per-stage re-confirmation."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** This is itself the gating condition that applies to the operating-range and graded-behavior commitments (entries 5, 6).

---

## 11. Two-flavor fallback structure

**What is locked.** Aim 1's Potential Problems and Alternatives names two outcomes Aim 2 inherits from:

- **Flavor 1 — narrower-but-usable operating range.** A reduced range Aims 2 and 3 inherit subject to per-stage re-confirmation. View-subset narrowing (entry 2) may apply.
- **Flavor 2 — no usable operating range.** The runtime-control claim is withdrawn. Aim 2 cannot proceed as designed; offline and benchtop characterization survive as a defensible negative finding.

**What Aim 2 may vary.** Aim 2's Phase 1 reads Aim 1's locked outcome to determine which flavor (or the unrestricted operating range) it inherits, and designs its work accordingly.

**Source in Aim 1 draft.** Potential Problems and Alternatives: "Two outcomes follow: (1) a narrower-but-usable operating range, which Aims 2 and 3 inherit subject to per-stage re-confirmation; or (2) no usable operating range, in which case the runtime-control claim is withdrawn and offline and benchtop characterization survives as a defensible negative finding rather than the basis for a redefined endpoint."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** Aim 2's Phase 1 decisions on scope and endpoints depend on which flavor Aim 1 landed in. The retrofit assumes the full operating range survived (current locked draft does not declare a fallback outcome); if Aim 1 narrows after this retrofit, the spec must be updated.

---

## 12. Cyclic-handling discipline (open coordination point)

**What is locked.** Aim 1's latency-stamping path includes a "cyclic-handling wait" as one of its measured elements. The Aim 1 draft does not lock a specific cyclic-handling method (phase-gating, decomposition, or other); the method appears in the latency curve as one of its contributors.

**What Aim 2 may vary.** Aim 2 selects a cyclic-handling method consistent with the latency curve Aim 1 reports. Whatever method Aim 2 selects must be the method assumed in Aim 1's curve, or Aim 2 must re-derive the latency contribution under its chosen method.

**Source in Aim 1 draft.** Design and methods: "Aim 1 stamps the path from the frame-grabber output through preprocessing, inference, temporal aggregation, any cyclic-handling wait, and output stamping."

**Source Phase 2 fragment.** N/A — retrofit from locked draft.

**Conditions on inheritance.** This commitment is partly open. Aim 2's Phase 1 must surface the cyclic-handling method choice as a decision, and Aim 1's locked latency curve must be reconcilable with whatever Aim 2 picks. If Aim 2 picks a method inconsistent with Aim 1's curve, the curve does not transfer cleanly. Flag to user during Aim 2's Phase 1.

---

## Closing notes

This retrofit captures twelve commitments grounded in the locked Aim 1 working draft. Entry 12 (cyclic-handling) is marked as a coordination point rather than a firm lock, reflecting that the Aim 1 draft mentions cyclic-handling in the latency pipeline but does not commit to a specific method.

For Aim 2's Phase 1, the load-bearing inheritances are entries 1, 3, 5, 6, 10, and 11 — these define the signal, its endpoints, its operating range, its graded behavior, the gate Aim 2 must pass, and the fallback structure Aim 2 inherits from. Entries 2, 4, 8, and 9 carry the substrate and scope inheritances. Entries 7 and 12 are explicit non-handoff and partial-commitment notes respectively.

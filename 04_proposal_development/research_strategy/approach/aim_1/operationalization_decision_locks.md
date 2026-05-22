# Aim 1 — Operationalization Decision Locks

**File:** `04_proposal_development/research_strategy/approach/aim_1/operationalization_decision_locks.md`

**Role:** Single source of truth for the five Aim-1 endpoint/constraint decisions surfaced by the operationalization-readiness ledger. Each lock fixes *what is decided now*; testing methods, instrumentation, and specific numeric values are deliberately deferred to the testing-methodology workstream (see open questions at end). Downstream drafting (Aim-1 Approach, AGENT_BOOTSTRAP, claim-bank upkeep) is checked against this file.

**Companion to:** `operationalization_readiness_ledger.md` (the analysis that produced these). This file is the dated resolution the ledger anticipated folding back in.

**Status:** All five locked. **Date:** 2026-05-21.

**Convention:** "Characterization-only" = Aim 1 *measures/characterizes* the property; it does not claim a performance threshold has been met. "Deferred" = a real decision intentionally left to the testing-methodology workstream, not an omission.

---

## The five locks

### S1 — Signal-stability metric *(primary endpoint)*

- **Definition:** signal stability = **non-cyclic dispersion** of the normalized image-quality/view-adequacy signal under held-constant conditions (pose, coupling/window, view target, imaging settings, inference setting all fixed within a measurement).
- **Primary statistic:** median absolute deviation (MAD) of the scalar signal within predefined windows. **Secondary:** SD, frame-to-frame absolute change, longer-window drift/slope.
- **Cyclic handling:** stability is defined on the signal *after* the cardiac/respiratory-cycle-locked component is separated (so physiological motion isn't counted as noise). The **residual** dispersion is primary; the **periodic** component is reported alongside it (a cycle-tracking quality signal carries information). Separation method (phase-conditioning/gating vs. decomposition) is deferred.
- **Reporting:** stability is characterized **at each** coupling/window condition and **as a function of the temporal-aggregation setting**. Window length is tied to cardiac/respiratory periods and reported.
- **Scope:** characterization-only; no stability threshold is claimed met.
- **Boundary vs. G1:** S1 = dispersion at a *fixed* condition; G1 = trend across a *varied* condition.

### G1 — Graded confidence decline *(primary endpoint)*

- **Definition:** an **ordered negative relationship** between deliberately imposed, controlled coupling degradation (predefined, ordered levels) and the normalized signal. "Confidence" is substrate-agnostic = the normalized signal value, not a probabilistic confidence.
- **Test:** does increasing degradation produce a progressive drop in the **per-level signal value** (at the level scale, not frame-by-frame monotonicity)? The per-level value is the **central tendency** of the same windowed, cyclic-accounted signal S1 uses (G1 = location, S1 = spread).
- **Primary statistic:** rank-based monotonic trend across ordered levels (Spearman default; ordinal/mixed-effects slope where the design is nested). Rank-based because degradation also tends to raise dispersion.
- **Secondary (control-relevance descriptors):** false-high persistence (signal high relative to the *imposed* level — not a diagnostic-accuracy judgment) and gradual-decline-vs-cliff. A gradual, non-false-high signal supports safe handoff (12E); together with the primary trend these operationalize 4B's "behavior under degradation."
- **Scope:** characterization-only; **no** claim of automated coupling-loss detection, recovery, reacquisition, or closed-loop response (those are Aim-3 / 9E / future work). Induction mechanism and force-safety bound deferred to G2/F1.

### L1 — Latency budget *(primary endpoint)*

- **Definition:** latency expressed as a **control-derived envelope constraint**, not a fixed threshold. Budget derives from the **slow image-driven outer-loop** bandwidth (two-rate hierarchy, 10D), anchored to the most demanding view-drift/disturbance dynamics that loop must track across Aims 2–3. Outer-loop *structure* is referenced; specific rates are owed downstream (10D), so the lock binds the derivation principle, not a number.
- **Aim-1 measured quantity:** Aim 1 has no actuator, so it measures only the **sensor-to-formed-signal** leg; the actuator/control-execution leg of true sensor-to-actuator latency is measured in Aim 2.
- **From → to:** from the **frame-grabber output boundary** (frame-grabbed B-mode interface, 10C) to the **formed (aggregated) signal** — including preprocessing, inference, temporal aggregation, any latency from S1's cyclic handling (notably a phase-gating wait, if used), and output timestamping. Scanner-internal acquisition/beamforming upstream of the grab is a named, bounded, un-instrumented residual (estimable from vendor specs), excluded from the measured figure, not hidden.
- **Reporting:** component-wise decomposition **and** total sensor-to-formed-signal delay, with **central tendency plus a delay-variability/worst-case bound** (timing jitter), alongside effective update rate (reported separately — pipelining/windowing decouple rate from latency).
- **Scope:** characterization-only; "real-time" used only relative to the stated outer-loop budget (9C).

### F1 — Contact-force safety envelope *(inherited constraint, not an endpoint)*

- **Shape:** an inherited safety bound for all Aim-1 probe-substrate contact (held-constant S1/L1 measurements and G1/G2 degradation), robot-actuated, fixture-actuated, or manual. Not a measured Aim-1 result.
- **Quantities:** **peak contact pressure** is the biomechanically binding quantity; **peak normal force** is the enforceable proxy. The force cap is **derived from the pressure limit under a worst-case (most-concentrated) contact area** — the same tilted/edge geometry G2 induction can produce. Peak is **instantaneous, including contact/liftoff transients**, not quasi-static.
- **Cap derivation:** conservative **minimum** of {10B hardware-enforceable limit, biomechanical pressure/force references, robotic-US corpus precedent (10B/9F evidence), probe/phantom/equipment constraints}. Because it's a minimum, a provisional Aim-1 bound only tightens as 10B operationalizes — Aim 1 is never above the eventual cap and is not blocked on 10B. The specific number is inherited from 10B; the lock binds the principle.
- **Enforcement:** robot in loop → 10B stack (F/T or joint-torque sensing, hardware caps, e-stop, supervisory operator as a 7E shared-autonomy element). Manual/fixture → a **compensating procedural/passive mechanism** adequate to the same bound (inline force sensing, mechanical hard-stop, or displacement limit); specific mechanism deferred.
- **Logging:** Aim 1 logs force traces as a **validity condition** on S1/G1/L1 (representative-regime evidence), reporting bound adherence, not a measured endpoint.
- **Deferred:** mean/variance/dwell/time-integrated/comfort → force-*control behavior* to Aim 2, force-*safety endpoint* to Aim 3 (where tissue exists). Time-integrated *safety* is moot on a phantom; long-run phantom creep is a validity confound already caught by S1's drift diagnostic.
- **No claims:** human-subject safety validation, regulatory compliance, deployment readiness, automated coupling recovery, or force-control performance. Biomechanical standards (ISO/TS 15066, IEC 60601-2-37, echo probe-force literature) are derivation **references**, not compliance claims.

### M1 — Scoring-architecture non-commitment *(ratification, no measured result)*

- **What's settled:** the runtime signal **class** is the deep-learning view-adequacy class (9B class 1, per the locked aim text citing M17). Committing to the *class* is consistent with 7K, which forbids specific algorithms/architectures/vendors — **not** method classes. The class-vs-architecture line is the operative distinction.
- **What's protected (uncommitted):** the specific DL **architecture/model** within the class (7K, 1C, 4I, §11.B-11G, and the table (c) Platform-neutrality row — M1 is the perception-side counterpart to that hardware-side neutrality). The proposal **surveys** the three 9B classes for defensibility, but only the DL class is the runtime signal.
- **Other classes' roles:** expert-rated rubric (9A) = validation reference for secondary endpoint A1, and is *structurally* barred from the runtime slot (needs a human, can't run at control rates). Feature-engineered scalar = comparator/method-space context. A *standalone* rubric or feature-engineered runtime signal is foreclosed (would reopen the class); *augmenting* the DL signal with engineered features is a within-architecture choice, itself deferred.
- **Selection criterion:** the **S1/G1/L1 control-readiness envelope** — control-readiness, **not** perception accuracy. Selecting/ranking by classification accuracy is a forbidden rationale, because accuracy and control-readiness can diverge (an accurate model can be too slow → fails L1, or frame-jittery → fails S1). Accuracy (A1/9A) is explicitly secondary.
- **Selection timing:** made **at the Aim-1→Aim-2 handoff**, once the envelope is in hand — not within Aim-1 characterization (circular), not deferred into Aim-2 execution (which consumes the selected signal).
- **Out of M1's criterion:** practical constraints (data, licensing, reproducibility tooling, model size) — compute/size enters only via its L1 latency consequence; the rest live in the testing-methodology workstream.

---

## Cross-links (the connective tissue)

- **S1 ↔ L1 — one curve, two coordinates.** Temporal aggregation is the shared axis (inference rate a second lever): as aggregation grows, dispersion (S1) falls and delay (L1) rises. The locus of (latency, stability) points **is** the Aim-1 deliverable — the latency-and-stability operating envelope.
- **S1 ↔ G1 — spread vs. location.** Same windowed, cyclic-accounted signal; S1 reads its dispersion at a fixed condition, G1 reads its central tendency across varied conditions.
- **Cyclic inheritance.** G1 inherits S1's cyclic-accounted signal. L1 conditionally inherits S1's cyclic handling: if phase-gating is chosen, the gating wait counts inside sensor-to-formed-signal latency.
- **F1 ↔ G1 / S1.** F1 caps the upper force/pressure envelope; G1 may use *reduced* force as its degradation lever (the two meet at the interface). G2's most-concentrated induction geometry sets the worst-case contact area driving F1's force cap. Contact force is also a coupling determinant → it sits within S1's "held-constant conditions"; force-trace logging is a validity condition on S1/G1/L1.
- **M1 ↔ S1/G1/L1.** The four measured endpoints *are* M1's deferred architecture-selection criterion. M1 is a principled deferral, not a punt.

---

## Recurring carry-forwards

1. **No testing methods locked inside any endpoint.** Definitions only; substrate, hardware, instrumentation, protocols, and specific numeric values go to the testing-methodology workstream.
2. **Force-trace logging is a validity condition** on S1/G1/L1, not optional QC — the workstream must specify recording, time-alignment with signal data, and filtering of non-representative-regime samples.
3. **Cyclic-handling choice is preserved at the heavy step** and propagates: decomposition → no L1 latency term; phase-gating → gating wait counts in L1.
4. **Single vs. multiple candidate DL architectures** in Aim 1 is a testing-methodology decision; M1 only forbids committing one as *the answer* in the proposal.

---

## Claim-bank adds (running list — feed to claim-bank upkeep, out of scope here)

1. **Biomechanical force/pressure references** (surfaced this sequence, F1): ISO/TS 15066, IEC 60601-2-37, echo probe-force literature — framed as derivation references, not compliance claims (9A discipline). Anchors F1's biomechanical leg, currently uncited.
2. **Signal-stability endpoint entry** (ledger-surfaced): S1 is a primary endpoint with only a passing mention in 9B. Now has a definition to anchor.
3. **Graded-confidence-decline endpoint entry** (ledger-surfaced): G1 is a primary endpoint with no dedicated claim; anchor to 4B ("behavior under degradation") + 12E. Now has a definition to anchor.

---

## Downstream file consistency

- **Specific Aims** (`specific_aims/specific_aims.md`): no edit required — the locks *operationalize* existing aim language (latency / stability / graded decline / DL view-adequacy model). Confirmed consistent, including M1's class-level DL commitment.
- **Central hypothesis / project brief / scope_and_non_goals:** no edit required — locks honor architecture-neutrality (hypothesis line 53), endpoint boundary, and 7K. Force framing stays within scope (no regulatory/clinical claims).
- **Action:** cross-reference this file from the ledger and the Aim-1 AGENT_BOOTSTRAP (when authored); load it before the heavy drafting step as the resolved decide-now layer.

---

## Open questions → testing-methodology workstream

The next major piece of work. Grouped; nothing here reopens a lock.

**A. Cross-aim substrate & platform (the big, shared decisions — make once, holistically across Aims 1–3)**
- Offline data source(s) for the DL signal; benchtop rig and phantom selection.
- Signal-source model availability (which DL view-adequacy model(s) are actually run — single or comparative).
- Reference instrumentation: expert-rating protocol for A1; ground-truth coupling/degradation reference.
- IRB / healthy-volunteer scope (Aim 3) and how it bounds what Aim 1 must pre-establish.

**B. Per-endpoint methods**
- **S1:** cyclic-separation method (ECG vs. image-derived phase, bin width); window-length values; dispersion computation.
- **G1:** coupling-loss induction mechanism (gel reduction, liftoff, occlusion, simulated degradation); number/spacing of ordered levels; final trend estimator given the design.
- **L1:** timestamping instrumentation; frame-grabber-boundary capture; delay-variability/worst-case estimation; bounding the upstream scanner residual from vendor specs.
- **F1:** inline force-sensor / hard-stop / displacement-limit choice for manual staging; force-trace logging format and time-alignment; the specific biomechanical/corpus reference *values* feeding the conservative minimum.

**C. Envelope characterization design**
- How the aggregation axis (and inference-rate lever) is traversed so the S1/L1 envelope is *characterized as a curve/surface*, not sampled at one setting.
- Whether Aim 1 characterizes one DL architecture or compares several (ties to A and to M1).

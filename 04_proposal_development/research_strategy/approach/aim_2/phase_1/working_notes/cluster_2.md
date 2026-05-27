# Cluster 2 Working Notes — Endpoints

Per-cluster scratch material. Not part of the locked deliverable.

---

## 2A. Primary endpoints and actuator-leg latency

**Locked.** Three primary endpoints:
1. **Attainment success rate** — fraction of trials reaching the per-view diagnostic-quality threshold within an allowed search window.
2. **Time-to-view** — elapsed time from trial start to sustained attainment.
3. **Diagnostic-quality rate at attainment** — per-view, BSE/ASE-anchored threshold crossing sustained over a hold interval.

Actuator/control-execution latency is **not** a fourth primary endpoint. It is a required system-level closed-loop characterization extending Aim 1's sensor-to-formed-signal envelope on the **same Stage-2-onward platform with the multi-axis controller engaged**. It belongs in methods/reporting and in the Aim 3 handoff, not in the endpoint contrast against comparators.

---

## 2B. Secondary endpoints and force-profile reporting discipline

**Locked.** Three formal secondary endpoints plus required force-profile reporting discipline.

**Formal secondary endpoints (the canonical Specific Aims set):**
1. Trial-to-trial repeatability across repeated matched trials.
2. Contact-force variance under closed-loop adaptation.
3. Contact-force peak under closed-loop adaptation.

**Required force-profile reporting discipline (accompanies the force secondaries; not formal endpoints):**
- Contact-force mean.
- Dwell / time-in-or-outside-envelope.

Aim 2 reports force-control behavior under closed-loop phantom adaptation. Aim 3 owns the fuller force-safety endpoint where tissue/volunteers exist. The "three formal secondaries plus force-profile reporting discipline" structure resolves the Specific Aims vs. claim 9F tension.

---

## 2C. Diagnostic-quality operationalization sketch

**Locked.** Structure, not numeric values:
- BSE/ASE-anchored per-view criteria for PLAX, mid-papillary PSAX, A4C.
- Blinded multi-rater consensus against pre-specified, view-specific landmarks.
- Inter-rater agreement statistics reported per stage.
- Attainment requires threshold crossing sustained over a hold interval (not a single best frame).
- PSAX carries added level-selection and rotation-tolerance criteria that PLAX and A4C do not require.
- All criteria are **pre-specified before data collection** (not "pre-registered" unless the project intentionally commits to formal external preregistration).

Threshold values, hold-interval duration, rater-count and statistic choice, and PSAX-specific tolerances are Phase 2 items.

---

## 2D. Attainment trial-structure sketch

**Locked.** Structural skeleton:
- **Substrate.** Stage-3 static TTE-relevant chest+heart phantom with at least partial rib/intercostal constraint (Fork D locked criterion; specific phantom bracketed).
- **Starts.** Randomized bounded **start poses** (Echo-Robot's 6 x 6 cm zone is precedent, not a locked value).
- **Repetition.** Repeated matched trials across views and across comparator arms; comparator matching is explicit (same starts applied to each arm).
- **Three trial-ending conditions:**
  1. Sustained attainment above the per-view diagnostic-quality threshold over the hold interval.
  2. Reaching the allowed search-window cap without sustained attainment.
  3. Pre-specified hardware / force / pose safety-envelope abort (treated as an abort/stopping rule, not an endpoint).

Phase 2 locks: trial counts, start-zone dimensions, orientation bounds, search-window cap value, hold-interval duration, abort handling protocol, statistical model.

---

## 2E. Primary contrast endpoint

**Locked.** Attainment success rate carries Aim 2's one primary comparator contrast.
- **The contrast.** Integrated closed-loop control versus a pre-specified strongest component-only, less-integrated internal ablation on diagnostic-quality-thresholded attainment within the allowed search window.
- **Pre-data selection rule.** The "strongest" comparator must not be chosen post hoc. Cluster 3 must either name the comparator or lock a pre-data selection rule.
- **Supporting contrasts (the other two primary endpoints).** Time-to-view characterizes efficiency without hiding failures. Diagnostic-quality rate at attainment characterizes quality comparability / no quality trade-off (claim 6A).

---

## Carry-forward to Cluster 3

- Cluster 3 must lock the pre-data primary-contrast comparator (or the selection rule) per 2E.
- Cluster 3 must lock comparator-condition table structure and matched-condition discipline; cell contents at Phase 2.
- Cluster 3 must name failure modes covering the substrate (phantom realism), the comparator-isolation (multi-axis configurability), the inheritance (per-stage re-confirmation), and the primary-contrast collapse (pose-only matches integrated).

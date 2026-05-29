# Cluster 2 Working Notes — Endpoints

Scratch material for consolidation. Not a deliverable. Em-dashes allowed here.

Status: all seven decisions resolved at sketch level via the Cluster 2 decision-audit pass-back. Structure: **3 primary endpoint families + 2 secondary + volunteer-only feasibility observations (supporting, not formal families).** All operational values (thresholds, windows, budgets, censoring models, severity steps, estimators, envelope values, margins, sample sizes, statistical models) are explicitly **Phase 2** work.

---

## C2.1 — Maintenance duration above the diagnostic-quality threshold (PRIMARY)

- **Decided:** Primary endpoint family. Sketch definition: time a view is sustained above the diagnostic-quality threshold within a fixed observation window. Threshold is externally anchored to the same **blinded multi-rater BSE/ASE quality reference** used across stages; the inherited Aim 1 runtime signal is the **online control proxy, not the adjudicating reference**. Posture: **superiority** (integrated > pose-only-with-image). Reported alongside attainment context so no arm wins by attaining rarely. Stage 4 = imposed repeatable disturbance; Stage 5 = natural variation as consistency/feasibility check.
- **Reasoning:** Project-introduced maintenance endpoint (4F, 9E); circularity and survivorship are the two structural traps.
- **Carry-forward:** State the **circularity guard** (signal = proxy; multi-rater = reference) and the **survivorship guard** (across-all-trials denominator discipline). Defer threshold value, window length, disturbance profile, sampling/time-alignment, reference duration, estimator → Phase 2.

## C2.2 — Perturbation recovery time (PRIMARY)

- **Decided:** Primary endpoint family. Sketch definition: elapsed time from quality-threshold crossing-down to crossing-up within a fixed recovery budget. Posture: **superiority** (integrated recovers faster). **Non-recovery stays in the denominator**, reported as a recovery-success fraction alongside the time distribution. **Stage asymmetry:** Stage 4 tests recovery from scripted, repeatable imposed loss; Stage 5 observes recovery **opportunistically** from natural disturbance, supporting the consistency/feasibility check rather than functioning as a controlled recovery experiment.
- **Reasoning:** Second project-introduced maintenance-family endpoint (9E); severity/loss is only scriptable on the phantom.
- **Carry-forward:** Phrase the volunteer realization as opportunistic and consistency-supporting. Lock the non-recovery principle now (survivorship guard). Defer recovery-budget value, event-trigger mechanics, censoring-vs-exclusion-with-fraction model, failure coding, reacquisition criterion → Phase 2.

## C2.3 — Force-safety bounds (PRIMARY)

- **Decided:** Primary endpoint family. **Peak, variance, and dwell are the load-bearing quantities; mean is reported descriptively** as part of the inherited four-moment force profile. **Primary posture: constraint satisfaction** — maintenance/recovery gains must occur *while remaining within force-safety bounds*. **Cross-arm force comparison is supporting and descriptive** — not a force-superiority claim and not a formal non-inferiority claim. Safety floor/cap/abort logic identical across arms by construction. Volunteer envelope is **derived** from phantom force data; Aim 2's cap is an *input* to that derivation, not a universal TTE-safe value.
- **Reasoning:** Formalizes Aim 2's force-control characterization where tissue exists (C1.6, 9F); no field TTE envelope exists, so formal force non-inferiority is premature.
- **Carry-forward:** Four-moment reporting discipline is **inherited, not a fresh endpoint invention**. This **closes the Cluster 1 conditional: force-safety remains primary.** Defer envelope/cap/dwell values, per-moment statistic, enforcement mechanism, severity-conditioned refinement → Phase 2.

## C2.4 — Degradation with increasing disturbance severity (SECONDARY, phantom-only)

- **Decided:** Secondary, **phantom-only (Stage 4)**. Defined **over the maintenance and recovery primaries**, not as a new primary. Metric type: **slope/rate of endpoint decline vs. disturbance severity**. Contrast: **superiority** (integrated degrades less / shallower decline than pose-only-with-image). Anchor severity axis: **respiratory amplitude/frequency**; rib-interference, acoustic-window, coupling-loss remain target-but-build-feasibility-bracketed.
- **Conceptual backing:** **claim-bank 6C (dynamic-disturbance severity) + 9E** (computed over maintenance/recovery). **6D (static cross-subject/cross-setting variability) is scoped OUT** as a different robustness dimension. The testing-workstream degradation row's existing 6D tag is flagged as a **candidate labeling cleanup for Phase 2**; degradation-metric tooling may reuse 6D-related language, but the endpoint's conceptual home is 6C/9E.
- **Carry-forward:** Keep degradation-with-severity explicitly distinct from static cross-condition variability and from volunteer natural variation. Do not silently propagate the 6D label as the conceptual home. Defer severity-axis values, step spacing, slope estimator, sampling, condition-variation matrix → Phase 2.

## C2.5 — Endpoint consistency across stages (SECONDARY)

- **Decided:** Secondary, **descriptive**. **Not powered for equivalence or formal cross-stage confirmation.** Same core endpoint definitions (maintenance, recovery, force-safety) carry across Stage 4 and Stage 5 via the signal-continuity spine. Degradation-with-severity excluded (severity uncontrollable in volunteers). Comparison is **descriptive agreement in direction and rough magnitude** under matched-as-possible conditions; volunteer disturbance acknowledged as natural, not programmed.
- **Reasoning:** Pays off the signal-continuity spine (D1.3); small volunteer n forbids a powered test.
- **Carry-forward:** State "descriptive agreement" affirmatively. Do **not** smuggle a formal quantitative equivalence criterion through "rough magnitude." Bind to the Cluster 1 exploratory-volunteer ceiling — no generalization/clinical-validation overclaim.

## C2.6 — Stage partition

- **Decided:**
  - **Core endpoints — both stages:** maintenance duration, perturbation recovery time, force-safety bounds.
  - **Phantom-only (Stage 4) secondary:** degradation with increasing disturbance severity.
  - **Cross-stage secondary:** endpoint consistency across stages.
  - **Volunteer-only feasibility observations (supporting, not formal families):** real-anatomy contact feasibility, acoustic-window access, comfort/tolerability, and related exploratory observations.
- **Reasoning:** Inherited from Cluster 1 and the staged-validation spine (D1.3).
- **Carry-forward:** Do not promote volunteer-only observations into primary/secondary families — it would bloat the ~1,000-word budget and drift Stage 5 toward patient-experience/clinical-readiness/deployment claims.

## C2.7 — Claim/statistical posture per endpoint (sketch)

- **Decided posture map:**
  - Maintenance duration → superiority.
  - Perturbation recovery time → superiority.
  - Force-safety bounds → constraint satisfaction + descriptive cross-arm characterization.
  - Degradation slope → superiority (shallower decline), phantom-only.
  - Endpoint consistency → descriptive agreement, not a powered test.
  - **Primary contrast throughout: integrated closed-loop vs. pose-only-with-image.** Four-arm scaffold = mechanistic ablation context (open-loop lower bound; force-only control-only isolation; pose-only-with-image primary comparator; integrated test condition). Mirrors Aim 2's primary-contrast + supporting-contrasts template; **does not create a parallel co-primary set.** Comparative claims framed via effect sizes with confidence intervals over p-values.
- **Carry-forward (two wording guardrails, preserve in substance):**
  1. Force-safety must read as "within envelope / not worse than baselines, characterized descriptively," **never** "non-inferior within margin δ." No field TTE force envelope exists; a formal force non-inferiority margin is premature.
  2. Endpoint consistency must read as "descriptive agreement," **never** "powered for equivalence."
  - Defer effect-size thresholds, minimum meaningful differences, any non-inferiority margins, slope/degradation metric definitions, sample sizes, statistical models → Phase 2.

---

## Cross-cutting refinements (honor through consolidation and later clusters)

1. Endpoint family structure stable: 3 primary, 2 secondary, volunteer-only feasibility observations as supporting context.
2. Circularity discipline: runtime adequacy signal = online control proxy; blinded multi-rater adjudication = external diagnostic-quality reference.
3. Survivorship-bias discipline: maintenance reported with attainment context; recovery non-events visible via denominator retention + recovery-success reporting.
4. Stage asymmetry: Stage 4 = controlled programmable-disturbance substrate; Stage 5 = exploratory supervised volunteer feasibility under natural variation.
5. Degradation-with-severity is Stage-4-only; volunteers support consistency/feasibility under natural variation, not programmed degradation.
6. Force-safety = constraint satisfaction, not force superiority and not formal force non-inferiority.
7. Force-cap boundary: Aim 2's cap is an input to volunteer-envelope derivation, not a universal TTE-safe value.
8. C2.4 cross-reference cleanup: conceptual backing is 6C + 9E; 6D is static cross-condition variability and not the endpoint's conceptual home.
9. Defer all operational values and statistical mechanics → Phase 2.
10. Route comparator subset/variants and which-arms-run-which-endpoint-on-which-substrate → Cluster 3. Route figure and anchor-sentence handling of exploratory feasibility → Cluster 4.
11. Add no new endpoint families, comparator families, evidence, citations, or clinical/translation claims during consolidation.

## Pending Aim 2 revision compatibility (guardrails for later endpoint prose)

No endpoint-architecture conflict from the pending Aim 2 edits; the Aim 2 denominator concern *strengthens* Cluster 2 posture. Guardrails: (1) keep runtime signal as online proxy vs. multi-rater as external reference; (2) avoid denominators conditioned only on successful/attained cases when the claim is robustness across trials; (3) keep force-safety as constraint satisfaction + descriptive characterization, not formal force non-inferiority; (4) keep Stage 4 controlled vs. Stage 5 opportunistic; (5) pending Aim 2 edits are not permission to add new Aim 3 endpoint families, comparators, or statistical commitments.

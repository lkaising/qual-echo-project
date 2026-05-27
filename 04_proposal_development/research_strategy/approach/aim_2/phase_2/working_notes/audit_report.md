# Aim 2 Phase 2 — Within-Phase Audit Report

## Summary

Pass with one minor revision. Fragments hold up under spot-check fidelity, no quiet Phase 1 reopens, citation resolution is clean (including correct surfacing of the ASE 2019 [6] gap), no vocabulary-discipline violations. One small cross-aim-flag gap (Phase 1 §1.7 names the four-condition comparator identities as an explicit forward handoff; the four-conditions fragment does not carry a Cross-aim flag).

## Findings

### 1. Citation-to-source fidelity

All four named spot-checks verify cleanly against the named lit anchors.

- **DM5 (four-condition comparator structure, [M30] + [M51]).** F6 line 65 confirms Echo-Robot's "force regulation only along the manipulator's z-axis through UR16e force_mode constant-force compliance and is not coupled to the image-quality CNN; the authors explicitly note ... propose admittance control as future work." F7 §3.1 (line 49) confirms Akbari "three-feature SVM ... with a binary high/low quality output that gates the force-update rule." Both supports are explicit in the corpus and the fragment's caveat is faithful.
- **EO1 (~78% A4Ch attainment, [M30]).** F6 line 65 and the comparator table (line 191) both confirm "~78% A4Ch ... in 6 cm × 6 cm zone" with the HeartWorks single-body-model qualifier intact. F7 line 77 confirms "32 + 24 = 56 random starting positions on a HeartWorks cardiac simulator." The fragment's framing (~78% as field-level baseline against which the within-platform integrated-vs-pose-only contrast is positioned, NOT as a direct external benchmark) is precise.
- **EO5 (force secondaries, [M97] + [M30]).** F7 line 55 confirms An 2026's "5-N constant-force target with force RMSE of 0.332 N during respiratory motion." F7 line 97 confirms separately "Force RMSE is 0.33 N during stable scanning and 0.332 N during respiratory motion" and Echo-Robot z-axis-only compliance. Fragment caveat is accurate.
- **PP4 (FM-A1 with [M30]).** F6 line 65 and the comparator table both confirm z-axis-only force compliance decoupled from CNN. The fragment correctly frames Echo-Robot as the empirical motivation for FM-A1's pose-only-with-image risk under static phantom conditions.

### 2. Over-reach / under-utilization

No over-reach found. Three places where the fragment goes out of its way to constrain claim size — these are correct, not over-reaches.

- The [M55] (Li 2025) cite at line 44 (Move 2 quality-operationalization) and line 75 (runtime-signal inheritance) carries a caveat explicitly bounding the claim to multi-rater agreement-statistic methodology vs. continuous-quality-scoring class anchor, not as per-view PLAX/PSAX/A4C validation. Consistent with the M55 scope memory.
- The [M97] (An 2026) cite at line 68 (actuator/control-execution leg) explicitly notes [M97] establishes the dual-host perception/control split but characterizes prediction-side latency only, not the formed-signal-to-actuator leg as a measured envelope — fragment does not over-extend.
- The [M26]/[M27] cite for multi-axis impedance is correctly bounded to "anatomy-translated, not directly demonstrated for TTE."

No under-utilization apparent: where stronger sources exist (Echo-Robot for the four-condition comparator anchor, Lin 2025 for repeatability), they are used; where the cardiac robotic corpus has gaps (no composite sensor-to-actuator latency, no non-inferiority test against matched baselines, no joint force-pose-image coupling), the fragment surfaces the project-introduced status rather than reaching for thin alternatives.

### 3. Minimum-sufficiency

Phase 1 enumeration coverage: 26 fragments across 5 moves cover the Phase 1 inventory completely.

| Phase 1 item | Fragment(s) |
|---|---|
| 3 primary endpoints (attainment success rate; time-to-view; DQ rate at attainment) | Move 3 fragments 1, 2, 3 |
| 3 secondary endpoints (repeatability; force variance; force peak) | Move 3 fragments 4, 5 (force variance + peak combined under one fragment per §2.2 framing) |
| 4 comparator conditions | Move 2 fragment 5 |
| 3 bounded failures (FM-B1, B2, B3) | Move 4 fragments 1, 2, 3 |
| 1 aim-invalidating + fallback (FM-A1) | Move 4 fragment 4 |
| 2 inherited (IC-1, IC-2) | Move 4 fragments 5, 6 |
| 3 anchor sentences (prediction, falsifier, through-line) | Move 1 fragment 1 (prediction); Move 5 fragment 1 + Move 4 FM-A1 (falsifier); Move 2 latency-leg + runtime-signal + Move 3 force secondaries (through-line) |
| Cross-aim handoffs (3 explicit + 1 conditional) | Move 2 actuator-latency; Move 3 force secondaries; Move 4 FM-A1 conditional |

No decorative fragments. The non-load-bearing supporting fragments (Move 2 fragment 6 multi-axis platform precedent; Move 5 fragment 3 blinded rater protocol) are legitimate methods backing for the four-condition comparator and the rigor protocol — they are not decorative.

### 4. No quiet Phase 1 reopen

No silent rewrites detected.

- Endpoint canonical wording preserved. One minor cosmetic note: Move 1 fragment 1 (line 10) reads "diagnostic-quality **rates** at attainment are non-inferior" (plural); Phase 1 §2.1 uses singular "Diagnostic-quality rate at attainment." Phase 3 prose, not Phase 2 evidence, so cosmetic only.
- Pose-only-with-image correctly preserved as the pre-data primary-contrast comparator (Move 5 fragment 1; Move 4 FM-A1; Move 1 fragment 1). No comparator-framing weakening.
- Non-inferiority decision-rule structure preserved (Move 3 fragment 3; Move 5 fragment 1) — structure locked, margin value at Phase 2/Phase 3, exactly as Phase 1 §3.6 specifies.
- Failure-mode labels FM-B1, FM-B2, FM-B3, FM-A1, IC-1, IC-2 all match Phase 1.
- Scope guardrails — substrate ("static TTE-relevant phantom"), view-coverage (explicit PLAX, mid-papillary PSAX, A4C), endpoint boundary ("diagnostic-quality rate at attainment" not "diagnostic accuracy"), stage-bounded validation — all preserved.

### 5. Citation resolution

All [Mxx] handles in the document ([M26], [M27], [M30], [M40], [M44], [M45], [M51], [M55], [M56], [M78], [M80], [M84], [M97], [M98], [M99]) resolve through `master_sources.md`.

The ASE 2019 Mitchell guideline (cited as `[6]` in `specific_aims.md`) is correctly surfaced as an unresolved citation gap in the Move 2 fragment 2 caveat (line 39): "the ASE 2019 comprehensive-exam guideline cited as `[6]` in the Specific Aims page is not yet resolved to a master-sources `[Mxx]` handle — only the BSE pair is currently citable through master sources. Citation-resolution flag." This is the correct treatment.

### 6. Cross-aim flag completeness

Three explicit Phase 1 §1.7 forward-handoffs to Aim 3:

1. **Actuator/control-execution latency leg.** Flagged on Move 2 actuator-latency fragment (line 71). ✓
2. **Force-control behavior characterization.** Flagged on Move 3 force-secondaries fragment (line 118). ✓
3. **Four-condition comparator identities.** NOT flagged on the four-comparator-conditions fragment (lines 54–58). Phase 1 §1.7 (3) says "Identities carry forward to Aim 3." Minor gap — see Recommendations.

Plus the conditional Aim-3 handoff if FM-A1 fires: flagged on Move 4 FM-A1 fragment (line 147). ✓

Additionally, IC-2 carries a downstream-implication cross-aim flag (line 160) — supplementary but consistent with Phase 1 framing.

### 7. Vocabulary discipline

Zero "real time" / "real-time" occurrences in the fragments doc. "Runtime" is used throughout. ✓

Two "autonomous" occurrences (lines 108 and 169) both describe prior-art systems Aim 2 references (Lin 2025's autonomous robotic ultrasound study design as field-side anchor for repeatability), not the proposal itself. Autonomy-boundary guardrail not violated.

No "novel platform," "comprehensive TTE exam," "all standard views," "diagnostic accuracy," or "clinical confidence" violations. Stage-bounded validation language preserved (static phantom throughout, no volunteer/clinical foreshadowing in Aim 2 prose).

## Recommendations

One revision required, one cosmetic:

1. **(Required, minor)** Add a Cross-aim flag to the four-comparator-conditions fragment (lines 54–58) reflecting Phase 1 §1.7 (3): the four-condition comparator identities (open-loop scripted; force-only; pose-only-with-image; integrated closed-loop) carry forward to Aim 3, where Aim 3 inherits the identities but is not required to run every condition unchanged.

2. **(Cosmetic, optional)** Line 10 "diagnostic-quality rates at attainment are non-inferior to matched baselines" — consider singular "diagnostic-quality rate at attainment is non-inferior" to match the Phase 1 §2.1 / §1.6 endpoint-boundary canonical wording. Not load-bearing for Phase 3 composition.

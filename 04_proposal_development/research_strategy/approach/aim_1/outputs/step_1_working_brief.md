# Step 1 — Aim 1 Working Brief

**Purpose:** Fix the box Aim 1 must fit inside before any argument or prose is drafted. Reference card, not a draft. Operationalization belongs to Steps 3–4; prose belongs to Step 6.

---

**Aim 1 page target inside Approach:**
2.0 pp (~1,000 words), **assuming no figure**. *Revisit after Aim 2 Step 4:* if Aim 2's operationalization burden forces it to ~2.5 pp, slack comes out of Aim 1 or Aim 3 then — not pre-emptively now. Step 5 figure decision (per `standing_docs/pipeline_design.md` §3) trims prose if "yes."

**Approach share of Research Strategy:**
9 pp total → 2 pp B&S / 1 pp Innovation / 6 pp Approach. **Provisional aim split 2 / 2 / 2 — working assumption, not locked.** Live alternatives: 1.75 / 2.5 / 1.75 (heavy Aim 2 operationalization) or another asymmetric split (heavy Aim 3 staged-validation scope).

**Prediction Aim 1 tests:**
The runtime output of the deep-learning view-adequacy model — a per-frame score in [0,1] over live B-mode frames, optionally temporally aggregated — has a **definable latency-and-stability operating envelope**: bounded sensor-to-formed-signal latency; stability statistically separable from noise across cardiac and respiratory cycles at the chosen inference rate; **graded (not binary) confidence decline under controlled acoustic-coupling loss**. Within that envelope the signal is suitable as a control input for the Aim 2/3 closed loop; outside it, it is not.
*Falsifier:* if no such envelope exists — latency unbounded relative to control-rate need, stability indistinguishable from noise, or coupling-loss response binary not graded — the prediction fails. Per `standing_docs/testing_workstream_design.md` §A.1, such failure is itself an Aim 1 finding *about* the envelope, not a license to redefine the endpoint post hoc. Operationalizes the Aim 1 "expected outcome" sentence in `specific_aims.md`.

**Aim 1 → Aim 2 dependency contract (reference to Step 9 spec):**
Locked interface items — referenced, not enumerated here. Full enumeration is Step 9's job.
- `standing_docs/testing_workstream_design.md` **§A.1 — signal-continuity through-line.** Aim 1 *characterizes* the runtime signal; Aim 2 *consumes* the identical signal as the control input. Same signal, same multi-rater rubric, same pre-specified threshold, carried unchanged from Stage 1. `LOCKED INTERFACE`.
- `standing_docs/testing_workstream_design.md` **§D3 — same Stage-2-onward platform/topology.** Same arm + F/T topology + dual-host compute fixed from Stage 2; Aim 1's sensor-to-formed-signal envelope is measured on the platform Aim 2 then extends through the actuator leg. `LOCKED INTERFACE`.
- Secondary items for Step 9: latency-boundary placement (§D1 item 2 — Aim 1 = sensor-to-formed-signal; Aim 2 = extension through commanded actuation); per-stage signal-continuity re-confirmation gate (§D3 bullet 2).

**Aim 1 → Aim 3 dependency contract:**
Same signal continues into S4 (motion phantom) and S5 (volunteers) under the §A.1 continuity rule; Aim 3's maintenance / recovery endpoints consume the signal Aim 1 characterizes. Phantom-to-volunteer force sequencing (§D3 bullet 4) is an Aim-2 ↔ Aim-3 commitment, *not* an Aim 1 handoff — Aim 1's logged force traces are an internal validity condition on its own endpoints (§B Aim 1), not feeds into the Aim-3 force envelope. **Aim 1's fallback shapes Aim 3's fallback** per `standing_docs/understanding_the_approach_section.md` §14.G — Aim 3 references it rather than re-deriving.

**Scope guardrails applied to Approach:**
- **Acquisition-side endpoints only** — latency, stability, graded coupling-loss decline, agreement with offline expert rating. No diagnostic-quality-of-care, accuracy, or patient-outcome endpoints. (§14.D endpoint row; scope endpoint boundary.)
- **Shared / bounded autonomy only.** Aim 1 makes no autonomous-acquisition claim and does not measure actuator-leg performance; any platform/rig motion is used only to generate controlled signal-characterization conditions. Downstream is "closed-loop acquisition under operator and safety oversight." (§14.D autonomy row.)
- **Defined three-view subset — PLAX, mid-papillary PSAX, A4C.** No all-views or comprehensive-exam generalization. (§14.E; scope view-coverage boundary.)
- **No clinical-deployment, regulatory, productization, or end-to-end-clinical-workflow claims.** Staged feasibility, not translational. (§14.D validation + translational rows.)
- **Platform-as-vehicle, not contribution** (§14.F; scope robotics boundary).
- **Staged-validation language held distinct across S1–S5** — no collapse between offline, benchtop, phantom, motion-phantom, and volunteer stages.

**Vocabulary reminders (from §14 and `scope_and_non_goals.md`):**
Aim-1-specific rewrite moves to police at Step 6 / Step 7:
- "real-time" → "low-latency" or "runtime" (latency-as-envelope framing, not marketing).
- "validated for control" / "ready for control" → "characterized as suitable for control under the tested operating envelope" (validation-stage hygiene).
- Frame-rate or inference-rate as primary timing endpoint → "sensor-to-formed-signal latency" (§10 Drift 9).
- "robust signal" → endpoint-grounded: "stability across cardiac/respiratory cycles at inference rate R".
- Full §14.D table and `scope_and_non_goals.md` Claim-Bounding Discipline list are the operational vocabulary filter at Step 7.

**Standing-doc references:**
- `standing_docs/understanding_the_approach_section.md` §14, §14.D, §14.E, §14.F, §14.G; §10 **Drift 6** (autonomy scope creep) and §10 **Drift 12** (disappearing reader / vocabulary drift). *Note: when this brief was first authored, `step_1.md` and other step cards in this folder pointed to `§7` for drift modes; in the current standing doc, drift modes live in `§10` (§7 is "Border Discipline"). A step-spec maintenance edit on 2026-05-24 reconciled all 18 stale `§7` → `§10` references across `aim_1/steps/` (every step card, `README.md`, and `EVIDENCE_PROTOCOL.md`); this note is preserved as audit trail.*
- `standing_docs/testing_workstream_design.md` §A.1, §B Aim 1, §D1 items 1–2, §D3.
- `standing_docs/pipeline_design.md` §3, §4, §6.
- `04_proposal_development/specific_aims/specific_aims.md` Aim 1 paragraph.
- `01_project_baseline/project_brief.md`; `01_project_baseline/scope_and_non_goals.md` (eight scope boundaries + Claim-Bounding Discipline).

# Cluster 3 Working Notes — Comparators and Failure Modes

Scratch material for consolidation. Not a deliverable. Em-dashes allowed here.

Status: all eight decisions resolved via the Cluster 3 decision-audit pass-back. Inherited comparator identities held; Aim 3's novelty lives on the **dynamic-disturbance and severity axes**, not on new comparator arms. All operational values (trial counts, randomization, cohort size, amplitudes/frequencies, severity levels, windows, force thresholds, effect-size thresholds, margins, slope estimators, statistical models) → **Phase 2**.

---

## C3.1 — Comparator set on the motion phantom (Stage 4)

- **Decided:** Stage 4 runs **all four inherited arms** under disturbance: open-loop scripted (lower bound), force-only stabilization (control-only isolation), pose-only-with-image (primary comparator/falsifier), integrated closed-loop (test condition). Primary contrast: integrated vs. pose-only-with-image. Safety floor, hardware cap, abort criteria matched across all arms so attribution traces to the control law, not unequal safety architecture.
- **Reasoning:** Stage 4 is the human-free substrate where the full ablation is safely and feasibly expressible.
- **Carry-forward:** Keep C3.1 distinct from C3.2 — the subset latitude applies to the volunteer stage, not Stage 4. Do not re-derive identities (Cluster 1 closed that). Defer trial counts, randomization, severities, windows → Phase 2.

## C3.2 — Comparator subset in volunteers (Stage 5)

- **Decided:** Stage 5 runs **two arms only — integrated closed-loop and pose-only-with-image**. Open-loop and force-only stay phantom-only. The two-arm subset carries the primary contrast across the stage boundary, supports the descriptive cross-stage consistency check, and instantiates the dynamic force-coupling contrast on real anatomy without exceeding the exploratory safety ceiling.
- **Reasoning:** Small-n, safety-limited, natural-disturbance exploratory stage cannot bear four arms.
- **Carry-forward:** Frame the open-loop/force-only exclusion through the **existing exploratory-supervision and safety boundary**, not newly invented ethics claims. Do not turn the volunteer pose-only arm into a powered equivalence/non-inferiority test; Stage 5 stays descriptive and feasibility-supporting.

## C3.3 — No new comparator variants

- **Decided:** **No new comparator arms.** The Aim 2 interface permission to add variants is acknowledged and declined for new-arm creation. Aim 3's novelty is applying the inherited identities to dynamic disturbance and severity structure. The only legitimate subsetting is substrate-specific (four arms on Stage 4; integrated + pose-only-with-image on Stage 5).
- **Reasoning:** New arms would bloat the design and the budget and dilute volunteer n; the four identities already isolate the integration effect. The FM-A1 force-coupling question is absorbed by the existing integrated-vs-pose-only contrast under disturbance.
- **Carry-forward:** Do not conflate "no new arms" with "all four arms in volunteers." No additional force-coupling arm is needed.

## C3.4 — Comparator-condition table structure

- **Decided:** Reuse Aim 2's **four-row condition × control-channel** structure, adding Aim-3-specific **stage-coverage** and **role** annotations. The **disturbance taxonomy stays a separate axis**, not folded into the comparator table. The table must distinguish **perception input as a control driver** from **passive logging + endpoint adjudication**: in perception-absent arms (open-loop, force-only), the runtime adequacy signal is absent as a control driver, but image data can still be logged and diagnostic quality is still adjudicated by the blinded multi-rater reference across all arms.
- **Reasoning:** Identity continuity with Aim 2 + the pending-Aim-2 comparator-wording guardrail.
- **Carry-forward:** State explicitly that disturbance taxonomy is a separate axis; do not fold severity/disturbance class into the comparator table under word pressure. Do **not** copy Aim 2's attainment-framed role language verbatim — Aim 3 roles must be maintenance/recovery/disturbance-facing. Defer final cell contents → Phase 2.
- **Cluster 4 flag:** comparator table and disturbance-taxonomy artifact compete for figure space under the 2.0 pp / ~1,000-word budget. Cluster 4 decides figure economy and figure-vs-prose rendering.

## C3.5 — Disturbance-condition structure

- **Decided:** Taxonomy = **committed anchor: respiratory motion**; **build-feasibility-bracketed additions: rib-interference, acoustic-window, coupling-loss**. Two roles: (1) **fixed imposed profile** for maintenance/recovery on the motion phantom; (2) **swept severity** for degradation-with-severity, phantom-only. **Volunteers: natural breathing only** — no programmed or swept severity.
- **Reasoning:** Inherited from Cluster 1 (Fork A); severity is uncontrollable in humans.
- **Carry-forward:** Present rib/window/coupling as target-but-build-feasibility-bracketed, never guaranteed deliverables. Keep degradation-with-severity tied to **6C + 9E, not 6D**. Defer amplitudes, frequencies, severity levels, windows → Phase 2.

## C3.6 — Failure-mode set

- **Decided (four modes):**
  - **FM-1 (bounded methodological):** project-introduced maintenance/recovery/degradation/force-safety endpoint definitions requiring clear operationalization + transparent reporting. *Mitigation:* external BSE quality anchor + pre-registration. Concise in prose.
  - **FM-2 (inherited-precondition pointer):** runtime-signal gate failure handled through the **inherited Aim 1 fallback** logic, **not** a new Aim 3 runtime-signal fallback. Render as a **clause-level pointer**, not a co-equal mode with a fresh fallback. *(Highest-risk contradiction site — Cluster 1 locked "no Aim-3-specific runtime-signal fallback flavor.")*
  - **FM-3 (aim-invalidating, with fallback):** motion-phantom disturbance build may not support the full taxonomy → scope-down to the respiratory anchor; rib/window/coupling reported as not-built. *Surviving argument:* core claims survive on the respiratory axis with narrower disturbance-stack coverage. Earns main PP&A space.
  - **FM-4 (aim-invalidating, with fallback; the primary falsifier):** pose-only-with-image matches integrated on the maintenance/recovery contrast under dynamic disturbance → negative/narrowed force-coupling-under-disturbance result. Earns main PP&A space.
- **Architecture check:** ≥1 bounded methodological, ≥1 aim-invalidating with fallback, **zero unrecoverable Aim-3-owned modes**.
- **Carry-forward:** Use "zero unrecoverable **Aim-3-owned** modes," not "zero unrecoverable risks" globally — the keystone-platform risk is cross-aim and must not be erased by Aim 3 wording. FM-2 compresses to a clause-level pointer; FM-1 concise; FM-3 and FM-4 earn the main space.

## C3.7 — Fallback flavors

- **Decided:** Three craft-taxonomy flavors **plus** two structural postures (the postures are not new flavors):
  - **Flavors:** (1) mitigation; (2) alternative experiment / fallback implementation (narrow to a feasible version still testing a bounded claim); (3) scope narrowing (surviving result applies to a narrower disturbance set / view subset / operating envelope).
  - **Structural postures:** (i) inherited runtime-signal routing → Aim 1 fallback states; (ii) defensible negative finding as the surviving-argument step in PP&A.
- **Carry-forward:** Do not mint five peer flavors. View-subset narrowing (PLAX + A4C) and runtime-signal fallback are **inherited pass-throughs** — Aim 3 carries them, does not re-originate them. If FM-4 fires, the negative finding **reads as negative**: Aim 2's attainment-side result may stay intact, but Aim 3's own surviving claim is a bounded negative/narrowed force-coupling-under-disturbance result, not a borrowed consolation win.

## C3.8 — Falsification logic

- **Decided:** **Primary falsifier = pose-only-with-image matching integrated closed-loop on the maintenance/recovery contrast under dynamic disturbance.** Forced by the central-hypothesis robustness prediction, the inherited comparator identities, the primary contrast, and the conditional Aim 2 force-coupling handoff; built into the design, not added afterward. **Force-safety and degradation-slope outcomes are narrowing conditions / clause-level qualifiers, not separate primary falsifiers** (force-safety is a primary endpoint family but its posture is constraint satisfaction; degradation is secondary, phantom-only).
- **Carry-forward:** Use "**narrowing conditions**," not "secondary falsifiers," for force-safety and degradation-slope outcomes. Defer the operational definition of "matches" (effect-size threshold / margin / minimum meaningful difference) → Phase 2. Preserve circularity and survivorship guards so "matching" is not silently conditioned on attained/recovered trials only.

---

## Cross-cutting refinements (honor through consolidation and Cluster 4)

1. Inherited comparator identities preserved: open-loop, force-only, pose-only-with-image, integrated closed-loop.
2. Aim 3 novelty on the dynamic-disturbance and severity axes, not new arms.
3. Stage 4 = all four arms; Stage 5 = two arms (integrated + pose-only-with-image). Partition explicit.
4. Primary contrast: integrated vs. pose-only-with-image.
5. Four-arm scaffold = mechanistic ablation context, not a parallel co-primary set.
6. Disturbance taxonomy separate from comparator identity — two different axes.
7. Degradation-with-severity Stage-4-only; volunteers support consistency/feasibility under natural variation.
8. C2.4 cleanup preserved: degradation conceptually 6C + 9E; 6D (static cross-condition variability) not the conceptual home.
9. FM-2 = inherited Aim 1 routing, not a fresh Aim 3 fallback.
10. Three fallback flavors + two structural postures, not five peer flavors.
11. FM-4 as a real negative/narrowed result if it fires; not an Aim 2 consolation win.
12. Primary falsifier = maintenance/recovery contrast (force-safety stays primary but non-falsifying).
13. "Narrowing conditions," not "secondary falsifiers," for force-safety/degradation outcomes.
14. Defer all operational values and statistical mechanics → Phase 2.
15. Hand Cluster 4 the figure-economy question: comparator table vs. disturbance-taxonomy artifact under the tight budget.

## Pending Aim 2 revision compatibility (guardrails)

No comparator-architecture conflict from pending Aim 2 edits; identities unchanged. Main guardrail is wording: distinguish perception absent as a control driver from passive image logging + blinded endpoint adjudication. Also: keep integrated vs. pose-only-with-image as primary without assuming superiority in advance; keep open-loop/force-only as ablation arms; keep Stage 4 four-arm and Stage 5 two-arm; add no new arms or fallback classes because of pending Aim 2 edits.

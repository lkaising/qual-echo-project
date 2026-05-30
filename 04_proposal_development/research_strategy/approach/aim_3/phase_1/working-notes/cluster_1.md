# Cluster 1 Working Notes — Scope and Inherited Commitments

Scratch material for consolidation. Not a deliverable. Em-dashes allowed here (internal doc).

Status: all ten decisions resolved via the Cluster 1 decision-audit pass-back. Locked-at-scope, with carry-forward refinements recorded for consolidation and for later clusters.

---

## C1.1 — Aim 3 page/word target

- **Asked:** What page/word target does Aim 3 lock, given it is the heaviest aim (two stages, four endpoint families, comparator × disturbance structure)?
- **Decided:** Lock **2.0 pp / ~1,000 words**. Expansion to ~2.25–2.5 pp is a *later contingency only*, invoked if staged-validation operationalization proves incompressible. Do not pre-expand in Phase 1. **Aim 2 is not the default slack donor**; any donor decision is a later page-budget reconciliation based on actual operationalization burden.
- **Reasoning:** Default budget allocation; the 6 pp Approach ceiling forbids Aim 2 and Aim 3 both expanding, so the donor question is deferred until burden is known.
- **Carry-forward:** Record the 2.0 pp / ~1,000-word target. Add a brief note that any Aim 3 figure must earn its compression cost. Full figure strategy → Cluster 4.

## C1.2 — Motion-phantom / volunteer scope

- **Asked:** Which disturbances are in scope on Stage 4, and what runs at Stage 5?
- **Decided:** Stage 4 (motion phantom) is the controlled substrate for maintenance, recovery, force-safety, and phantom-only degradation-with-severity. **Respiratory motion is the committed anchor disturbance**; rib-interference, acoustic-window, and coupling-loss disturbances are **target-but-build-feasibility-bracketed** with an honest scope-down fallback. Stage 5 (volunteers) runs the safe, meaningful subset under supervised feasibility: natural breathing, real-anatomy/window/contact/comfort checks, cross-stage consistency, and force-safety. **Programmed degradation-with-severity stays Stage-4 / motion-phantom only.**
- **Reasoning:** Fork A hybrid; no multi-view cardiac motion phantom exists, so respiratory is the guaranteed anchor and the rest is build-dependent. Severity is uncontrollable in humans.
- **Carry-forward (classification lock):** Do **not** call degradation a volunteer endpoint or a primary endpoint family. **Aim 3 has three primary endpoint families (maintenance duration, recovery time, force-safety) plus secondary degradation/consistency logic** — unless Cluster 2 changes the classification. (This matches the canonical Specific Aims classification.)

## C1.3 — Runtime-signal inheritance / per-stage re-confirmation

- **Asked:** How does Aim 3 inherit the Aim 1 runtime signal, and how does the gate apply across two substrates?
- **Decided:** Aim 3 inherits whichever runtime-signal state survived **Aim 2's static-phantom gate** (full range, narrower-but-usable, or view-subset narrowing). It applies independent gates at **(1) static→motion-phantom** and **(2) motion-phantom→volunteer** transitions. Failed gates route only to **inherited Aim 1 fallback states** (narrower usable range, or signal withdrawal). **No Aim-3-specific runtime-signal fallback flavor.** A failed gate is an Aim 1 operating-envelope finding, not an Aim 3 endpoint redefinition.
- **Reasoning:** Cascade is Aim 1 → Aim 3 via Aim 2's outcome; §A.1 continuity risk is acute at the rib/motion and real-anatomy transitions.
- **Carry-forward:** Aim 3 **does** keep its own PP&A/fallback structure for *Aim-3-specific* risks (e.g., motion-phantom build risk), but runtime-signal gate failure stays routed through the inherited Aim 1 fallback logic.

## C1.4 — Inherited comparator identities

- **Asked:** Does Aim 3 inherit the four Aim 2 comparator identities unchanged?
- **Decided:** Yes — open-loop scripted; force-only stabilization without image feedback; pose-only with image but without force regulation; integrated closed-loop. Identities stay stable as the dynamic-disturbance extension is defined.
- **Reasoning:** Identity continuity is a project-level lock (Aim 2 interface entry 1; Fork B multi-axis platform).
- **Carry-forward:** Do not redesign identities in Cluster 1. Subset, variants, table, dynamic-stage implementation → **Cluster 3**.

## C1.5 — Inherited actuator/control-execution latency leg

- **Asked:** Does Aim 3 inherit Aim 2's latency leg without re-deriving it?
- **Decided:** Yes. Aim 3 consumes the inherited robotic-loop latency context for dynamic-disturbance testing and does **not** reopen latency-boundary placement. May report stage-specific contributions without redefining the leg-scope split.
- **Reasoning:** Two-layer latency operationalization is locked (Aim 1 sensor-to-formed-signal; Aim 2 formed-signal-to-actuation).
- **Carry-forward:** Keep the inheritance clean: Aim 1 → Aim 2 → Aim 3 consumes.

## C1.6 — Inherited force-control characterization

- **Asked:** Does Aim 3 inherit Aim 2's force-control posture while formalizing force-safety later?
- **Decided:** Yes. Aim 2's force variance and peak logic remain stable; Aim 3 does not retroactively change Aim 2's force-control endpoints. Aim 3 extends the characterization into a formal force-safety endpoint where tissue exists.
- **Reasoning:** Aim 2 interface entry 3; 9F splits force roles across aims.
- **Carry-forward:** Aim 3 force-safety endpoint formalization (definitions, severity thresholds, cap values, dwell/variance/peak handling) → **Cluster 2**.

## C1.7 — Phantom-to-volunteer force sequencing

- **Asked:** How is the Stage 5 volunteer force bound derived?
- **Decided:** Stage 5 volunteer force bounds are **derived from Stage 3/4 phantom force data**. Aim 2's cap is an *input* to deriving the volunteer safety envelope, **not a universal TTE-safe value**.
- **Reasoning:** No TTE force envelope exists; §D3 sequencing commitment.
- **Carry-forward:** Preserve force-cap discipline tightly. Do not let Aim 2's cap become a generalized clinical/anatomical safety claim.

## C1.8 — Conditional Aim 2 force-coupling handoff

- **Asked:** How does Aim 3 absorb the FM-A1 handoff, and is its design conditional on FM-A1 or invariant?
- **Decided:** **Aim 3's structure is invariant to whether FM-A1 fires.** The integrated-closed-loop vs. pose-only-with-image contrast is present as a dynamic-disturbance contrast regardless. FM-A1 changes the **interpretive weight** of that contrast, not Aim 3's structure.
- **Reasoning:** FM-A1's outcome is unknown at writing time; force regulation should matter most under disturbance (holding coupling under respiration, re-establishing contact after a loss), so the dynamic contrast is the natural home for the question either way.
- **Carry-forward:** State the handoff as **conditional in interpretation, unconditional in design posture**. Do **not** extend Aim 2 static-attainment claims into the dynamic-disturbance setting; the Aim 3 force-coupling test is dynamic-disturbance-conditioned by construction.

## C1.9 — Volunteer safety / supervision / diversity / claim boundary

- **Asked:** What protocol and claim boundary govern Stage 5?
- **Decided:** Stage 5 is **exploratory supervised healthy-volunteer feasibility, not clinical validation**. Inherits the [M80]/[M54] safety posture: continuous supervision, hardware force hard-stop/cap, consent/IRB/exclusion/time-cap, gel-allergy screening, motion-termination criteria, post-scan comfort/tolerability, and **required sex/body-habitus diversity**.
- **Reasoning:** Assumption 6; no autonomous-cardiac-volunteer precedent, so honest feasibility framing.
- **Carry-forward:** Claims bounded to tested views and tested conditions under oversight. No clinical deployment, sonographer replacement, autonomous diagnosis, unsupervised autonomy, or all-patient/all-setting generalization.

---

## Cross-cutting refinements (honor through consolidation and later clusters)

1. Stage partition stays clean: Stage 4 = controlled disturbance + degradation-with-severity; Stage 5 = supervised exploratory volunteer feasibility under natural variation.
2. Runtime-signal inheritance discipline: failed gates → inherited Aim 1 fallback; no new Aim-3 signal-specific fallback.
3. Inherited Aim 2 commitments each get their own explicit entry (comparator identities, actuator/control-execution latency leg, force-control characterization, phantom-to-volunteer force sequencing).
4. Force-cap language: Aim 2's cap is an input to volunteer-envelope derivation, not a universal TTE-safe value.
5. Do not reopen page budget, stage partition, inherited gates, comparator identities, latency-boundary placement, or volunteer claim boundaries.
6. Defer to proper clusters: endpoint definitions / severity thresholds / force cap values → Cluster 2; comparator subset/variants/table → Cluster 3; figure strategy → Cluster 4.
7. Do not add new endpoints, comparators, evidence, citations, or claims beyond what the audit approved.

## Pending Aim 2 revision compatibility (guardrails for later clusters)

Aim 2 has not yet been revised for its reviewer-suggestion assessment; those edits are pending, not locked. They do **not** change Aim 3's inherited comparator scaffold, latency inheritance, force-control posture, force sequencing, or conditional force-coupling handoff — so Cluster 1 locks those as written. Use the pending Aim 2 suggestions only as guardrails downstream:

1. **Cluster 3 comparator wording:** distinguish "perception absent as a control driver" from "the adequacy signal passively logged/adjudicated for scoring."
2. **Cluster 2 endpoint-definition warning (denominator discipline):** avoid denominator language in Aim 3 that conditions quality/maintenance only on successful cases when the intended claim is robustness across all trials.
3. Aim 2's static-phantom reframing supports Aim 3: Aim 2 isolates convergence and attributable control-law benefit under static conditions; Aim 3 tests maintenance/recovery/robustness under motion and volunteer natural variation.
4. Preserve the Aim 2 → Aim 3 handoffs (latency leg, force-control characterization, comparator identities) even if Aim 2 prose is later tightened.
5. Pending Aim 2 edits are not permission to reopen Cluster 1.

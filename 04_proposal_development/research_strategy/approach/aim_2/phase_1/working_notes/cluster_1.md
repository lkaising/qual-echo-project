# Cluster 1 Working Notes — Scope and Inherited Commitments

Per-cluster scratch material. Not part of the locked deliverable.

---

## 1A. Page target for Aim 2

**Locked.** 2.0 pp / ~1,000 words.

**Reasoning.** Mirrors Aim 1's locked allocation and the page-budget default. Aim 2 carries the load-bearing integration test (closed-loop attainment under the four-condition comparator structure), but its operationalization burden is not yet known. Expansion to 2.5 pp is conditional, not pre-reserved: it occurs only if Cluster 4 selects an Aim 2 figure and/or Phase 2 shows endpoint/comparator operationalization cannot be responsibly compressed. If a figure is selected within 2.0 pp, plan for ~700–800 words of text. Any added slack must be weighed against Aim 1's locked allocation and Aim 3's remaining burden.

---

## 1B. Aim 1 inheritance — operating-range flavor

**Locked.** Full (not fallback-narrowed) Aim 1 inheritance as Aim 2's planning baseline:
- Three-view subset: PLAX, mid-papillary PSAX, A4C
- Full latency-and-stability operating-range curve
- Graded-not-binary confidence-decline behavior

Inheritance remains subject to the per-stage re-confirmation gate on Aim 2's substrate. Narrower-but-usable and no-usable-range remain Aim 1 conditional fallback pathways, not Aim 2 Phase 1 baselines.

**Reasoning.** Aim 1's locked working draft does not declare a fallback outcome. The retrofit interface spec explicitly assumes the full operating range survived. If a fallback fires post-execution, the fix lands in the later phase (pipeline philosophy: later phase wins), not in Aim 2's Phase 1.

---

## 1C. Cyclic-handling coordination

**Locked.** Consistency rule, not implementation method.

- Aim 2 consumes the same cyclic-handled formed signal represented in Aim 1's reported latency-stability curve.
- If phase-gating is used, the gating wait remains inside Aim 1's sensor-to-formed-signal envelope and carries into Aim 2 latency accounting.
- If decomposition is used, no gating-wait term is introduced.
- If a later Aim 2 method choice is inconsistent with Aim 1's curve, Aim 2 must re-derive / reconfirm the latency contribution rather than silently inherit it.

**Reasoning.** Interface spec entry 12 flags cyclic-handling as the only partly-open commitment. The testing workstream design (§D5) defers method choice to heavy-step methods. Phase 1 commits to consistency, not to a method. This avoids reopening Aim 1.

---

## 1D. Aim-2-hard scope guardrails

**Locked.** Five guardrails carry elevated drift risk for Aim 2 and are enforced at the sentence level:

1. **Autonomy.** Use "closed-loop acquisition under operator and safety oversight," "shared autonomy," "supervised closed-loop acquisition," or "perception-driven probe adjustment within bounded autonomy." Never "autonomous probe placement," "the system selects the view independently," or "automated scanning."
2. **Robotics / platform.** The multi-axis force/impedance platform is named once as "a research collaborative-arm experimental vehicle with multi-axis force/impedance configurability required for comparator isolation." Never "novel platform," "custom robotic system," or "our distinctive mechanical design." The multi-axis requirement is a comparator-isolation enabler (per Fork B in the testing workstream design), not a hardware contribution.
3. **View coverage.** Name PLAX, mid-papillary PSAX, and A4C explicitly when introducing the attainment task. Never "all standard views" or "comprehensive TTE exam."
4. **Endpoint.** Keep diagnostic-quality rate at attainment acquisition-side, per-view, expert-anchored, and prospectively defined. Never "diagnostic accuracy," "clinical confidence," or "improves diagnosis."
5. **Stage-bounded validation.** Confine Aim 2 claims to a static TTE-relevant phantom under bounded conditions. Do not foreshadow volunteer or clinical results inside Aim 2.

Workforce, patient/setting, and translational guardrails continue to apply as baseline filters across the proposal but do not require Aim-2-specific enforcement.

---

## 1E. Handoff to Aim 3

**Locked.** Three explicit Aim 2 → Aim 3 forward-handoff categories:

1. **Actuator / control-execution latency leg.** Aim 2 characterizes the leg from formed runtime signal to commanded actuation on the multi-axis platform. Aim 3 inherits this characterization subject to per-stage re-confirmation.
2. **Force-control characterization under closed-loop adaptation.** Aim 2 reports controller force behavior; Aim 3 extends to the force-safety endpoint where tissue exists. Exact submetrics deferred to the Aim 2 endpoint workstream (Cluster 2) and constrained by claim-bank 9F force-reporting discipline.
3. **Four-condition comparator identities.** Open-loop scripted, force-only without image feedback, pose-only-with-image without force regulation, integrated closed-loop. Identities carry to Aim 3; Aim 3 is not required to run every condition unchanged in every volunteer-stage condition.

Platform/topology continuity, per-stage signal re-confirmation, B-mode frame-grab constraint, and phantom-to-volunteer force sequencing remain project-level commitments (testing workstream §D3 + §A.1) — referenced but not re-established in Aim 2's prose.

---

## Carry-forward to later clusters

- Cluster 2 owns Aim 2 force-control submetrics — do not over-lock in Cluster 1.
- 2.5 pp is conditional, not reserved.
- Use "full (not fallback-narrowed)" for Aim 1 inheritance, not "unrestricted."
- Aim 3 comparator-identity inheritance does not imply every condition runs unchanged in every volunteer-stage condition.

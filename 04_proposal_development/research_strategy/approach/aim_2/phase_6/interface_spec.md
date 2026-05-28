# Aim 2 → Aim 3 Interface Spec

**File:** `04_proposal_development/research_strategy/approach/aim_2/phase_6/interface_spec.md`

**Role:** Structured handoff document the Aim 3 Phase 1 (Decision Lock) reads in. Names every commitment Aim 2 makes that Aim 3 inherits, what Aim 3 may vary, and the conditions on inheritance. Project-level cross-aim commitments installed in `standing_docs/testing_workstream_design.md` §A.1 and §D3 — platform/topology continuity, the per-stage signal re-confirmation gate, the B-mode frame-grab shared constraint, phantom-to-volunteer force sequencing — are referenced here where they bear on Aim 2's specific handoffs but are not re-established by Aim 2.

---

## 1. Four-condition comparator identities

**What is locked.** Aim 2 fixes the canonical class identities of the four comparator conditions: open-loop scripted scanning; force-only stabilization without image feedback; pose-only adjustment with image feedback but without force regulation; integrated closed-loop. The conditions are internal variants of one controller on one multi-axis software-configurable force/impedance platform under a shared hardware-bounded safety floor. The integrated closed-loop arm is defined as runtime perception-control coupling in which Aim 1's runtime adequacy signal drives both pose and force adaptation. The pose-only-with-image arm is the canonical falsifier-comparator on the primary attainment contrast.

**What Aim 3 may vary.** Aim 3 inherits the four-condition identities for the maintenance-and-recovery extension and is not required to run every condition unchanged in every volunteer-stage condition. Aim 3 may choose a subset suited to its substrate and human-subjects scope (Stage 4 motion phantom and Stage 5 volunteers), and may add maintenance-specific or disturbance-specific variants beyond the four — provided that the inherited class identities, when run, remain the same canonical class identities Aim 2 ran. Aim 3 does not redefine what "pose-only-with-image" or "integrated closed-loop" mean.

**Source in this aim's draft.** Reviewer-orientation paragraph: "The primary contrast is integrated closed-loop versus pose-only-with-image; open-loop scripted and force-only conditions complete the four-condition scaffold as secondary mechanistic ablation comparators." Design and Methods: "multi-axis software-configurable force/impedance control implements the four-condition ablation as internal variants of one controller on one platform." Closing handoff sentence: "four-condition comparator identities carry forward to Aim 3 for the maintenance-and-recovery extension."

**Source Phase 2 fragment.** Move 2 — Design and Methods, four-condition comparator fragment (`Cross-aim flag` paragraph).

**Conditions on inheritance.** Aim 3 inherits the multi-axis platform requirement that makes the comparator identities expressible (project-level lock at Fork B in `standing_docs/testing_workstream_design.md`); the multi-axis platform is a precondition, not an Aim 3 design choice. Aim 3 must hold the hardware-bounded safety floor architecture matched across whichever conditions it runs so that differences across arms remain attributable to the control law.

---

## 2. Actuator/control-execution latency leg

**What is locked.** Aim 2 characterizes the actuator/control-execution leg of pipeline latency — from the formed Aim 1 runtime adequacy signal (the controller-ready output, not image formation) to commanded actuation — on the same Stage-2-onward multi-axis platform with the multi-axis controller engaged, on the dual-host platform pattern Aim 1 established. The leg extends Aim 1's sensor-to-formed-signal envelope; together the two legs operationalize pipeline latency as a defined two-layer envelope rather than a composite end-to-end figure.

**What Aim 3 may vary.** Aim 3 inherits the actuator/control-execution leg characterization on the same Stage-2-onward platform as a precondition rather than re-deriving it. Aim 3 may report stage-specific latency contributions on the motion phantom and on volunteers — including any added contributions specific to disturbance handling — without redefining the leg-scope split between Aim 1 (sensor-to-formed-signal) and Aim 2 (formed-signal-to-actuation). Aim 3 does not introduce a new latency leg outside this split.

**Source in this aim's draft.** Design and Methods: "The actuator/control-execution latency leg runs from the formed signal (the controller-ready runtime adequacy output, not image formation) to commanded actuation on the multi-axis controller. This leg extends Aim 1's sensor-to-formed-signal envelope on the dual-host platform [M97]." Closing handoff sentence: "The actuator/control-execution latency leg ... carry forward to Aim 3 for the maintenance-and-recovery extension."

**Source Phase 2 fragment.** Move 2 — Design and Methods, actuator-latency-leg fragment (`Cross-aim flag` paragraph).

**Conditions on inheritance.** Subject to per-stage re-confirmation under Aim 3's motion-phantom and volunteer substrates. The platform/topology continuity commitment (`standing_docs/testing_workstream_design.md` §D3: same arm + F/T topology + dual-host compute from Stage 2 onward) is the project-level lock that makes the inheritance well-defined; Aim 3 must hold that continuity to inherit the leg.

---

## 3. Closed-loop force-control behavior characterization

**What is locked.** Aim 2 reports closed-loop force-control behavior on the static TTE-relevant phantom under image-driven force-pose adaptation: contact-force variance and contact-force peak as formal secondary endpoints, with required force-profile reporting discipline (contact-force mean; dwell or time-in-or-outside-envelope) accompanying the secondaries but not constituting additional formal endpoints. The force cap and abort criteria defining the safety floor are project-determined on the project's platform (no TTE force envelope exists in the field corpus) and held identically across all four comparator arms.

**What Aim 3 may vary.** Aim 3 extends the force-control characterization to the force-safety endpoint where tissue exists. Aim 3 owns the fuller force-safety endpoint formulation on the motion phantom and on volunteers — peak/mean/variance/dwell-in-or-outside-envelope formalized as the force-safety endpoint rather than as a reporting-discipline accompaniment to attainment-side secondaries. Aim 3 may extend or refine the safety envelope under disturbance and may add stage-specific force secondaries; the canonical Aim 2 force secondaries (variance, peak) remain stable in name and definition where Aim 3 references them.

**Source in this aim's draft.** Expected Outcomes: "Secondary endpoints are trial-to-trial repeatability [M27], contact-force variance, and contact-force peak [M30], [M97]; contact-force mean and dwell within the safety envelope are reported descriptively, not as endpoints." Design and Methods: "A hardware-bounded safety floor with identical force cap and abort criteria holds across all four arms; active force regulation operates inside that envelope, so differences across arms trace to the control law, not the safety architecture [M80], [M98]." Closing handoff sentence: "closed-loop force-control behavior characterization ... carry forward to Aim 3."

**Source Phase 2 fragment.** Move 3 — Expected Outcomes, contact-force variance and peak fragment (`Cross-aim flag` paragraph).

**Conditions on inheritance.** The phantom-to-volunteer force sequencing commitment (`standing_docs/testing_workstream_design.md` §D3) governs how Aim 3's volunteer-stage force envelope is derived: the Stage-3 and Stage-4 phantom force data feed the Stage-5 safety envelope. Aim 3 presents the volunteer bound as derived from phantom force data, not independently chosen. The project-determined Aim 2 force cap is the input to that derivation, not a universal TTE-safe force value to be transferred unchanged.

---

## 4. Force-coupling open question (conditional handoff)

**What is locked.** Aim 2's aim-invalidating failure mode FM-A1 — pose-only-with-image matches integrated closed-loop on attainment success rate on the static phantom — carries a scope-narrowing fallback: Aim 2 narrows to image-driven pose adaptation as the phantom-stage attainment driver, and the force-coupling contribution to acquisition is handed forward conditionally as the open question for the dynamic-disturbance setting. The handoff is conditional on FM-A1 firing; if it does not fire, the force-coupling contribution is demonstrated within Aim 2 and no force-coupling open question transfers. The Aim 3 maintenance-and-recovery scope is not redefined by this handoff and is not silently absorbed by it.

**What Aim 3 may vary.** If FM-A1 fires, Aim 3's Phase 1 decides how to absorb the force-coupling test into its dynamic-disturbance comparator set — including how the force-coupling contrast is positioned within its existing comparator structure, what disturbance regimes the test runs under, and how the test is reported. Aim 3 does not extend Aim 2's static-phantom attainment claim into the disturbance regime; the force-coupling test in Aim 3 is dynamic-disturbance-conditioned by construction.

**Source in this aim's draft.** Reviewer-orientation paragraph: "If pose-only-with-image matches integration, the aim narrows to image-driven pose adaptation and hands the force-coupling question to Aim 3." Potential Problems and Alternatives: "If the lower confidence bound for the integrated-minus-pose-only difference fails to exceed a pre-specified minimum meaningful difference, the force-coupling contribution to phantom-stage attainment is not demonstrated, and the aim narrows to image-driven pose adaptation as the attainment driver while handing the force-coupling question forward to the dynamic-disturbance setting Aim 3 evaluates."

**Source Phase 2 fragment.** Move 4 — Potential Problems and Alternatives, FM-A1 fragment (`Cross-aim flag` paragraph).

**Conditions on inheritance.** Conditional on FM-A1 firing. If FM-A1 does not fire, the handoff does not activate and Aim 3 proceeds within its pre-existing scope. The fallback is one Aim 2 fallback flavor per failure (scope narrowing), not a license to expand Aim 2's claims into the disturbance regime.

---

## 5. Per-stage signal re-confirmation gate cascade

**What is locked.** The per-stage signal re-confirmation gate is a project-level cross-aim commitment installed at `standing_docs/testing_workstream_design.md` §A.1 and §D3. Aim 2 inherits the gate from Aim 1 and operationalizes it on the static TTE-relevant phantom substrate before its perception-driven arms (pose-only-with-image and integrated closed-loop) run; the gate fires positively or activates the inherited Aim 1 fallback state. Aim 2 makes the inheritance state on the static phantom substrate the input to Aim 3's substrate transitions, so that whichever Aim 1 outcome activates downstream is the state Aim 3 inherits.

**What Aim 3 may vary.** Aim 3 designs the re-confirmation procedure for its own substrates (Stage 4 motion phantom and Stage 5 volunteers) and applies the gate independently at each substrate transition. Aim 3 inherits whichever runtime-signal state survives Aim 2's static-phantom re-confirmation (full or narrower-but-usable operating range from Aim 1, narrowed as needed on Aim 2's substrate). If the gate fails at Aim 3's motion-phantom or volunteer transition, Aim 3 enters the inherited Aim 1 fallback path; no Aim-3-specific fallback flavor is introduced beyond that inheritance.

**Source in this aim's draft.** Design and Methods: "Aim 2 consumes the runtime adequacy signal at the selected operating point on Aim 1's latency-stability curve, within Aim 1's characterized operating range. Temporal aggregation and signal-stability handling are matched to Aim 1 and subject to per-stage re-confirmation on the phantom substrate before perception-driven arms run." Potential Problems and Alternatives: "Two inherited contingencies hold: ... failure of Aim 1 re-confirmation on the phantom substrate routes the perception-driven arms to the inherited Aim 1 fallback state."

**Source Phase 2 fragment.** Move 4 — Potential Problems and Alternatives, IC-2 fragment (`Cross-aim flag` paragraph).

**Conditions on inheritance.** Aim 3 reads Aim 2's locked re-confirmation outcome on the static phantom to determine which inherited operating state it carries into its own substrates. The cascade is Aim 1 → Aim 3 via Aim 2's substrate re-confirmation outcome; Aim 3 does not re-derive the cascade independently and is not bound by an Aim-2-specific fallback flavor at this gate.

---

## Closing notes

Five commitments are locked. Entries 1, 2, and 3 are the three explicit forward-handoffs named at Phase 1 §1.7; entry 4 carries the FM-A1 scope-narrowing fallback's conditional force-coupling handoff; entry 5 makes the per-stage re-confirmation gate cascade explicit at Aim 2 → Aim 3.

For Aim 3's Phase 1, the load-bearing inheritances are entries 1, 2, and 3 — these define the comparator-identity set Aim 3 extends, the actuator-latency leg Aim 3 carries through its substrates, and the force-control characterization Aim 3 extends to the force-safety endpoint. Entry 5 is the gating cascade Aim 3 must read to determine which Aim 1 runtime-signal state it inherits. Entry 4 is conditional and activates only if Aim 2's FM-A1 fires.

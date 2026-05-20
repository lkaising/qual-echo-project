# Thesis, Barrier, and Aims-Trace Packet

**Artifact:** Step 2 output of the Background and Significance pipeline. Locks the single argument B&S must prove and verifies that it leads directly into the central hypothesis and the three Specific Aims. Four planning sentences (guide §9 Exercises 1–4) plus a four-row conceptual trace from barrier through hypothesis to aim logic. Sourced from `01_project_baseline/project_brief.md`, `01_project_baseline/central_hypothesis.md`, `01_project_baseline/scope_and_non_goals.md`, `04_proposal_development/specific_aims/specific_aims.md`, the standing guide (§5, §6, §7 Drifts 3/4/5/6/7/11, §9, §11A, §11D, §11E), and the Step 1 working brief. Not a draft of B&S.

---

## Planning sentences (guide §9, Exercises 1–4)

| Element | Sentence |
|---|---|
| Funnel | Because reliable TTE acquisition remains operator-bound and constrains diagnostic access, persisting because real-time image-quality feedback has not been coupled with adaptive force-pose control as a runtime loop, and because current robotic ultrasound systems demonstrate these capabilities individually but not their integration, the field requires runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances. |
| Barrier | The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances. |
| Persistence | This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of probe pose, contact force, and acoustic coupling on a moving, compliant chest wall — a coupled perception-control problem in which component and partial-integration demonstrations exist, but not as the required low-latency, contact-aware TTE runtime loop under realistic transthoracic disturbances; latency, contact-state nonlinearity, and regime-dependent failure modes therefore remain unresolved across the existing component and partial-integration literatures — not because better image-quality models or faster robotic hardware are still missing. |
| Opportunity | Closing the runtime integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations — with implications for future supervised shared-autonomy bedside acquisition assistance, framed as enabling rather than substituting for that translational program. |

---

## Aims trace (barrier → hypothesis → aim logic)

| Link | Trace statement |
|---|---|
| B&S barrier to central hypothesis | The barrier names the unresolved field-level capability — runtime coupling of real-time image-quality feedback with adaptive force-pose control. The central hypothesis is the conditional that follows: closing this coupling will enable reliable closed-loop attainment and maintenance of selected standard TTE views at diagnostic quality, with greater robustness under realistic disturbances. |
| Central hypothesis to Aim 1 logic | The hypothesis presupposes that real-time image-quality assessment can function as a runtime control input, not only an offline measure. Aim 1 occupies this precondition: the hypothesis cannot be evaluated unless the perception side is shown to be control-relevant in its own right. |
| Central hypothesis to Aim 2 logic | The hypothesis's primary prediction is that runtime perception-control coupling enables reliable attainment of diagnostic-quality views. Aim 2 occupies this prediction: it is the level at which the integrated loop must hold for the hypothesis to be confirmed at all. |
| Central hypothesis to Aim 3 logic | The hypothesis's secondary prediction is that integration confers greater robustness — sustained view quality and recovery — under realistic transthoracic disturbances. Aim 3 occupies this prediction: robustness under disturbance is logically downstream of attainment, and tests the added value the hypothesis attributes to runtime coupling. |

---

## Drift and discipline checks honored

- **Drift 3** (no-one-has-done-this gap): the barrier is stated as a capability the field cannot deliver, not as a missing system.
- **Drift 4** (methods smuggle): no proposed sensors, controllers, models, or platforms appear in any sentence.
- **Drift 5** (aim spoiler): trace rows describe logical dependency (precondition / primary prediction / secondary prediction), not aim methods, comparators, or endpoints.
- **Drift 6** (innovation spoiler): no novelty, first-of-its-kind, or distinctiveness claims.
- **Drift 7** (scope drift): every sentence passes the eight scope guardrails from guide §11D and the Step 1 brief (no autonomy, replacement, all-views/all-patients, clinical-outcome, deployment-readiness, custom-hardware, or end-to-end-clinical-workflow language).
- **Drift 11** (two-barrier smear): one barrier — the runtime integration gap — named and protected throughout.
- **Substitution test** (guide §5, §6 Test 2): each string is specific to the barrier and generic to the solution; the three-view discipline (§11E) is held — no PLAX/PSAX/A4C enumeration in either table.

# Scope and Non-Goals

**File:** `01_project_baseline/scope_and_non_goals.md`

**Role:** Defines the project's scope boundaries, exclusions, and claim limits. Functions as a guardrail document for all downstream drafting.

---

## Purpose of This Document

This file defines what the qualifying exam project claims and does not claim. It establishes the boundaries that keep the proposal defensible and the scope matched to what a qualifier requires.

Every subsequent document—aims, research strategy, significance sections, oral defense preparation—should be consistent with the boundaries stated here. If a draft makes a claim that conflicts with this file, the claim should be revised or removed.

This is not a project summary (`project_brief.md`), a hypothesis statement (`central_hypothesis.md`), or a definitions glossary (`key_definitions.md`). Its sole job is scope posture: what is in, what is out, and how claims should be bounded.

---

## Scope Boundaries

The project is a bounded engineering-scientific investigation of closed-loop robotic TTE view acquisition. The following defines where the boundary lines sit—not what the project does in detail (see `project_brief.md`), but what it includes and excludes.

**Problem boundary.** The project addresses attainment and maintenance of a defined subset of standard TTE views using closed-loop robotic force-pose control guided by real-time image quality feedback. It does not address the full scope of echocardiographic practice, all standard views, or all acquisition scenarios.

**Autonomy boundary.** The project operates within shared or bounded autonomy: a closed perception-control loop under human oversight or supervisory input. It does not claim or pursue fully autonomous, unsupervised operation. Drafts must use language such as "closed-loop acquisition" or "shared autonomy" and must not use language implying independent clinical functioning. Do not conflate teleoperation with shared-autonomy or closed-loop acquisition claims.

**Workforce boundary.** The project is motivated by extending diagnostic access and reducing operator dependence under workforce constraints. It does not claim sonographer replacement.

**View-coverage boundary.** The project targets a defined subset of standard TTE views. It does not claim coverage of all views, comprehensive echocardiographic exams, or generalizability beyond the views and conditions actually tested.

**Patient and setting boundary.** Claims about performance apply only to the populations and conditions tested at each validation stage. The project does not make all-patients or all-settings claims.

**Endpoint boundary.** The project evaluates engineering-scientific acquisition endpoints: view quality, time-to-view, acquisition success rate, robustness to perturbation, and force-related control metrics. It does not measure downstream clinical outcomes as evaluable endpoints.

**Validation boundary.** The project follows staged validation—computational/benchtop, phantom, healthy volunteer—under controlled and progressively realistic conditions. It does not depend on clinical-environment testing, acutely ill patient populations, or institutional trial infrastructure for its core validation logic. Simulation, phantom, and volunteer stages are not interchangeable with clinical deployment and should not be described as such.

**Robotics boundary.** The primary contribution is the closed-loop perception-control integration, not the design or mechanical novelty of a robotic platform. The proposal should not read as "build a new robot."

**Translational boundary.** The project makes no deployment, regulatory, productization, or end-to-end clinical workflow claims.

---

## What Is Out of Scope

The following are outside the claims, validation logic, and baseline commitments of this qualifier proposal.

**Full autonomy or unsupervised operation.** The project does not propose a system that performs echocardiography without human involvement or makes independent clinical decisions.

**Sonographer replacement.** The project does not claim to replace expert sonographers or eliminate the sonographer role.

**Comprehensive view coverage.** The project does not claim to handle all standard views, all acquisition scenarios, all patient populations, or all clinical environments.

**Clinical outcome claims.** The project does not claim improvement in downstream patient outcomes as a directly measured endpoint.

**Diagnostic reasoning or clinical decision-making.** The project addresses acquisition control, not autonomous diagnosis. It does not frame the system as a diagnostic agent or clinical decision-maker.

**Clinical deployment or regulatory claims.** The project does not propose deployment in clinical environments, clinical trial design for regulatory purposes, or translational logistics.

**Custom robot hardware as primary contribution.** The primary contribution is closed-loop perception-control integration. Novel hardware design is not the central claim.

**End-to-end clinical workflow.** The project does not propose complete clinical workflow integration, clinical IT systems, staff training protocols, or a deployment-ready product.

**Named architectures, algorithms, or platforms as baseline commitments.** The scope posture does not depend on any specific algorithm, model architecture, or simulation platform. Methods choices are downstream of the scientific hypothesis, not part of the baseline scope definition.

---

## Claim-Bounding Discipline

When drafting any project document, the following principles apply:

- **Autonomy language.** Use "shared autonomy," "bounded autonomy," or "closed-loop acquisition." Do not use language implying independent, unsupervised, or fully autonomous clinical operation.
- **Workforce language.** Frame the motivation as extending access and reducing operator dependence. Do not imply replacement, elimination, or obsolescence of sonographers.
- **Coverage language.** Specify "a defined subset of standard TTE views." Do not imply all views, all patients, or all settings unless the claim is explicitly supported by validation at that scope.
- **Endpoint language.** Name acquisition-side engineering-scientific metrics. Do not claim downstream clinical outcomes as measured endpoints.
- **Validation language.** Describe staged, progressively realistic evaluation. Do not imply clinical deployment, acute-patient testing, or regulatory validation.
- **Contribution language.** Center the contribution on closed-loop perception-control integration. Do not foreground hardware novelty, named AI architectures, or speculative capability.

---

## Why These Boundaries Matter

**Defensibility.** A tightly scoped proposal with explicit, honest limits is easier to defend than one that overclaims. These boundaries pre-empt predictable challenges by making the answers part of the proposal's own framing.

**Drafting discipline.** Scope drift is the most common way a qualifier proposal weakens itself. This file provides a standing check: if a sentence implies something listed as out of scope, it should be rewritten.

**Intellectual honesty.** The project contributes to a larger field without claiming to solve it. Stating this clearly signals scientific maturity.

---

## Quick-Reference Drafting Checklist

Before finalizing any project document, confirm the draft does **not** imply:

- Fully autonomous or unsupervised echocardiographic operation
- Replacement of expert sonographers
- Coverage of all views, patients, or clinical settings
- Direct clinical outcome improvement as a measured endpoint
- Deployment in clinical environments or regulatory readiness
- Novel robot hardware as the central contribution
- Diagnostic reasoning or clinical decision-making by the system
- Dependence on named architectures or platforms
- End-to-end clinical workflow claims

If a draft implies any of the above, revise the language to stay within the established scope posture. This file is a standing reference—consult it regularly and update it only through a deliberate scope decision, not because a draft drifted.

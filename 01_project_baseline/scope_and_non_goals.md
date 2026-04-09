# Scope and Non-Goals

**File:** `01_project_baseline/scope_and_non_goals.md`

**Role:** Defines the project's scope boundaries, exclusions, and claim limits. Functions as a guardrail document for all downstream drafting.

---

## Purpose of This Document

This file defines what the qualifying exam project is and is not claiming. It establishes the boundaries that keep the proposal defensible, the claims honest, and the scope matched to what a qualifier requires.

Every subsequent document—aims, research strategy, significance sections, oral defense preparation—should be consistent with the boundaries stated here. If a draft makes a claim that conflicts with this file, the claim should be revised or removed.

This is not a project summary (`project_brief.md`), a hypothesis statement (`central_hypothesis.md`), or a definitions glossary (`key_definitions.md`). Its job is scope posture: what is in, what is out, and how claims should be bounded.

---

## Scope Boundaries

The project is a bounded engineering-scientific investigation of closed-loop robotic TTE view acquisition. The following defines its scope posture—not what the project does in detail (see `project_brief.md`), but where the boundary lines sit.

**Problem boundary.** The project addresses attainment and maintenance of a limited subset of standard TTE views using closed-loop robotic force-pose control guided by real-time image quality feedback. It does not address the full scope of echocardiographic practice.

**Autonomy boundary.** The project investigates shared or bounded autonomy—a closed perception-control loop that may include human oversight or supervisory input. It does not claim or pursue fully autonomous, unsupervised operation. Drafts should use language such as "closed-loop acquisition" or "shared autonomy" and avoid language implying independent clinical operation.

**Validation boundary.** The project follows a staged progression—computational/benchtop, phantom, healthy volunteer—under controlled and progressively realistic conditions. It does not depend on clinical-environment testing, acutely ill patient populations, or institutional trial infrastructure for its core validation logic.

**Endpoint boundary.** The project evaluates measurable intermediate acquisition outcomes: view quality, time-to-view, acquisition success rate, robustness to perturbation, force-related control metrics. These are engineering-scientific endpoints. The project does not measure downstream clinical outcomes as its primary evaluable endpoint.

---

## What Is Out of Scope

The following are outside the claims and validation logic of this qualifier proposal. Some may matter for eventual translation, but they are not what the project proposes, tests, or evaluates.

### Full autonomy or unsupervised operation

The project does not propose a system that performs echocardiography without human involvement or makes independent clinical decisions.

### Sonographer replacement

The project does not claim to replace expert sonographers. The motivation is extending access and reducing operator dependence under workforce constraints—not eliminating the sonographer role.

### Comprehensive coverage

The project targets a limited view subset. It does not claim to handle all standard views, all acquisition scenarios, all patient populations, or all clinical environments. Claims about generalizability should be limited to the populations and conditions actually tested at each validation stage.

### Clinical outcome claims

The project does not claim improvement in downstream patient outcomes as a directly measured endpoint. The chain from acquisition quality to clinical outcomes is real but indirect, and this project evaluates the acquisition step. Downstream benefit may appear as motivation but is not what the project measures.

### Clinical deployment or regulatory claims

The project does not propose deployment in clinical environments, clinical trial design for regulatory purposes, or translational logistics. Validation stays within the staged benchtop-phantom-volunteer framework.

### Custom robot hardware as primary contribution

Robotics is central because TTE acquisition is a physical interaction problem. However, the primary contribution is the closed-loop perception-control integration, not the design or mechanical novelty of a robotic platform. The proposal should not read as "build a new robot."

### End-to-end clinical workflow

The project investigates the acquisition control problem. It does not propose a complete clinical workflow, clinical IT integration, staff training protocols, or a deployment-ready product.

---

## Why These Boundaries Matter

**Committee defensibility.** A tightly scoped proposal with honest limits is easier to defend than one that overclaims. These boundaries pre-empt the most predictable committee challenges—"does this work on all patients?", "are you claiming this replaces sonographers?", "how do you know this improves outcomes?"—by making the answers part of the proposal's own framing.

**Drafting discipline.** Scope drift is the most common way a qualifier proposal weakens itself. When writing significance or approach sections, it is tempting to expand claims for impact. This file provides a standing check: if a sentence implies something listed above as out of scope, it should be rewritten.

**Intellectual honesty.** The project is a bounded investigation that contributes to a larger field without claiming to solve it. Stating this clearly is a sign of scientific maturity that committees recognize and reward.

---

## Quick Reference and Drafting Check

The project is **not** claiming or attempting:

- Fully autonomous or unsupervised echocardiographic operation
- Replacement of expert sonographers
- Coverage of all views, patients, or clinical settings
- Direct clinical outcome improvement as a measured endpoint
- Deployment in clinical environments
- Novel robot hardware as the central contribution
- Regulatory, translational, or end-to-end workflow claims

When drafting any project document, check claims against this list. If a draft implies any of the above, revise the language to stay within the established scope posture. This file is a standing reference—consult it regularly and update it only through a deliberate scope decision, not because a draft drifted.

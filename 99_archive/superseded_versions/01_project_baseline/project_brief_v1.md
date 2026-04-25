# Project Brief

**File:** `01_project_baseline/project_brief.md`

**Role:** Front-door overview of the qualifying exam project. Defines what the project is, why it exists, and how it is scoped.

---

## Project Overview

This qualifying exam project addresses the reliable robotic acquisition of diagnostic-quality transthoracic echocardiography (TTE) images. The core research direction is closed-loop robotic control for attaining and maintaining standard cardiac views under realistic acquisition constraints—respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling.

The project is motivated by a structural mismatch between rising demand for echocardiography and the capacity of the trained sonographer workforce, which creates persistent access bottlenecks for diagnostic cardiac imaging. It is scoped as a qualifying exam proposal: a demonstration of scientific reasoning and experimental design, not a translational development program.

---

## Why This Qualifier Topic

This topic is well suited to the qualifying exam because it has strong structural properties across the dimensions that matter most for a defensible proposal:

- **Significance is concrete and well supported.** The clinical motivation rests on documented workforce constraints, access disparities, and operator dependence in cardiac imaging—problems that are structural, not speculative.
- **The critical barrier is specific and engineering-scientific.** It is not a vague statement about robotic ultrasound being underdeveloped. It identifies a defined unsolved problem at the intersection of real-time perception and physical control.
- **Robotics is structurally necessary.** The physical manipulation problem cannot be removed without collapsing the project into a different kind of study.
- **The research direction supports testable aims.** The barrier converts into a focused research question with measurable endpoints.
- **Staged validation is feasible.** The project can be evaluated using accessible models without requiring clinical trials or proprietary platforms.
- **The topic is grounded in an established field while still targeting a clearly unresolved problem.** The project sits in a productive space between established foundations and open challenges.

---

## Core Problem and Clinical Motivation

Echocardiography is a frontline cardiac diagnostic tool with standardized acquisition requirements that reflect its high operator dependence. Acquiring diagnostic-quality TTE images requires a trained operator to navigate the probe between ribs, apply controlled contact forces across multiple degrees of freedom, and continuously adapt to patient respiration and cardiac motion while maintaining an acoustic window.

This operator dependence creates a bottleneck. Demand for echocardiography continues to grow, but the supply of qualified sonographers has not kept pace—a gap compounded by operator burnout and work-related musculoskeletal injury. The result is constrained diagnostic access, delayed imaging, and geographic disparities in care. Telemedicine can redistribute image interpretation, but the physical act of acquiring interpretable images remains the limiting step.

---

## The Critical Barrier

The central barrier targeted by this project is:

> **Robust closed-loop attainment and maintenance of diagnostic-quality standard TTE views under real acquisition constraints—including patient respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling requirements.**

This is a specific engineering-scientific problem, not a broad observation about field maturity. Current approaches lack robust integration between real-time image quality assessment and adaptive robotic force-pose control in the presence of physiological motion and patient variability. When the patient breathes or shifts, the probe can slip, orientation skews, and the acoustic window degrades. Translating real-time image confidence into reliable, multi-axis control corrections remains unresolved.

---

## Why Robotics Is Central

TTE acquisition is a physical interaction problem. The operator must position and orient a probe against a compliant, moving body surface while maintaining specific contact-force requirements and continuous acoustic impedance matching. Software alone—regardless of its image interpretation capability—cannot manipulate the transducer, adjust insonation angle, or regulate contact force. Removing the robotic element reduces the project to a computational image classification study, which is a fundamentally different contribution.

A closed-loop robotic framework couples real-time perception (image quality feedback) with physical actuation (probe pose and force control), creating an integrated systems problem that spans imaging, control theory, and biomechanical interaction.

Telerobotic and shared-autonomy approaches also provide a credible workflow model for extending expert-guided acquisition beyond the bedside, though robust closed-loop acquisition under real patient variability remains technically unresolved.

---

## Project Contribution

This project centers on closed-loop integration of real-time image quality feedback with adaptive robotic force-pose control to enable reliable acquisition of a defined set of standard TTE views under controlled and progressively realistic conditions.

The contribution is framed around the engineering-scientific barrier—closing the perception-control loop for diagnostic-quality view acquisition—not around building a clinical device.

---

## High-Level Validation Logic

The project follows a staged validation approach:

1. **Computational and benchtop modeling.** Initial development and evaluation of the control framework and image quality assessment components.
2. **Phantom validation.** Evaluation on controlled physical models that introduce relevant acquisition challenges (motion, anatomical structure, coupling variability).
3. **Healthy volunteer feasibility.** Assessment of system performance on human subjects, benchmarked against appropriate baselines using defined acquisition quality endpoints.

This progression moves from controlled to increasingly realistic conditions without requiring immediate clinical access.

---

## Scope Posture

The project targets a limited set of standard TTE views under bounded conditions. It investigates shared autonomy and closed-loop control, not full unsupervised operation, and does not claim to replace expert sonographers or directly improve clinical outcomes. Detailed scope boundaries and exclusions are documented in `scope_and_non_goals.md`.

---

## Document Role

This file is the project's front-door overview. It defines what the project is at a level sufficient for orientation, without doing the work of companion baseline documents (`central_hypothesis.md`, `key_definitions.md`, `scope_and_non_goals.md`) or downstream proposal materials.

It is intended as a durable reference, not a planning note or status update.

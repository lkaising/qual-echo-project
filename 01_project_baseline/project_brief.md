# Project Brief

**File:** `01_project_baseline/project_brief.md`

**Role:** Front-door overview of the qualifying exam project. Defines what the project is, why it exists, and how it is scoped.

---

## Project Overview

This qualifying exam project addresses the reliable robotic acquisition of diagnostic-quality transthoracic echocardiography (TTE) images. The core research direction is closed-loop robotic control for attaining and maintaining a defined subset of standard TTE views under realistic acquisition constraints: respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling.

The project is motivated by a structural mismatch between rising demand for echocardiography and the capacity of the trained sonographer workforce. It is scoped as a qualifying exam proposal: a demonstration of scientific reasoning and experimental design, not a translational development program.

---

## Core Problem and Clinical Motivation

Echocardiography is a frontline cardiac diagnostic tool whose utility depends heavily on operator skill. Acquiring diagnostic-quality TTE images requires a trained operator to navigate the probe between ribs, apply controlled contact forces across multiple degrees of freedom, and continuously adapt to patient respiration and cardiac motion while maintaining an acoustic window. This operator dependence creates a bottleneck: demand for echocardiography continues to grow, but the supply of qualified sonographers has not kept pace, compounded by operator burnout and work-related musculoskeletal injury. The result is constrained diagnostic access, delayed imaging, and geographic disparities in care. Telemedicine can redistribute image interpretation, but the physical act of acquiring interpretable images remains the limiting step.

---

## The Critical Barrier

The central barrier targeted by this project is robust closed-loop attainment and maintenance of diagnostic-quality acquisition of a defined subset of standard TTE views under real acquisition constraints, including patient respiratory motion, anatomical variability, rib interference, and dynamic acoustic coupling requirements.

The field of robotic ultrasound is not empty. Systems exist across a range of autonomy levels, anatomical targets, and validation settings, but existing work is fragmented: some systems address teleoperation, some automate isolated subtasks, and some demonstrate capability only in simulation or on simpler anatomies. Robust closed-loop TTE acquisition that integrates real-time image quality assessment with adaptive robotic force-pose control under the physiological disturbances characteristic of cardiac imaging remains unresolved.

---

## Why Robotics Is Central

TTE acquisition is a physical interaction problem. The target problem is view acquisition under contact, motion, and positioning constraints, not image interpretation alone. The operator must position and orient a probe against a compliant, moving body surface while simultaneously regulating contact force and maintaining acoustic impedance matching. Acoustic coupling is sensitive to force in a nonlinear way: insufficient pressure causes signal dropout, while excessive pressure introduces tissue deformation, patient discomfort, and rib shadowing artifacts. Safe and effective acquisition requires continuous, coordinated management of probe pose and contact state. Software alone cannot manipulate the transducer, adjust insonation angle, or regulate contact force. Removing the robotic element reduces the project to a computational image classification study, which is a fundamentally different contribution.

A closed-loop robotic framework couples real-time perception with physical actuation, creating an integrated systems problem that spans imaging, control theory, and biomechanical interaction. Teleoperation and closed-loop acquisition are different problem classes: teleoperation still depends on a human continuously driving the probe and does not address the closed-loop control problem this project targets. Shared autonomy, in which the system takes on defined acquisition subtasks under human oversight, represents the operational model for this work.

---

## Project Contribution

This project centers on closed-loop integration of real-time image quality feedback with adaptive robotic force-pose control to enable reliable acquisition of a defined subset of standard TTE views under controlled and progressively realistic conditions. The contribution is framed around the engineering-scientific barrier itself, not around building a clinical device.

The novelty is bounded and specific: reliable coupling of perception and physical control for diagnostic-quality view attainment and maintenance under the constraints that make cardiac ultrasound acquisition difficult.

---

## Qualifier Fit

This topic has strong structural properties for a qualifying exam proposal. The clinical motivation rests on documented, structural workforce and access constraints. The critical barrier is specific and engineering-scientific, sitting at the intersection of real-time perception and physical control. Robotics is structurally necessary to the contribution. The barrier converts into a focused research question with measurable endpoints. Staged validation is feasible using accessible models without requiring clinical trials. The topic sits in an established field while targeting a clearly unresolved problem.

---

## High-Level Validation Logic

The project follows a staged validation approach:

1. **Computational and benchtop modeling.** Initial development and evaluation in controlled environments where both robotic interaction and ultrasound sensing conditions can be specified.
2. **Phantom validation.** Evaluation on physical models that introduce relevant acquisition challenges: motion, anatomical structure, and coupling variability.
3. **Healthy volunteer feasibility.** Assessment of system performance on human subjects under defined acquisition quality criteria.

This progression moves from controlled to increasingly realistic conditions without requiring immediate clinical access.

---

## Scope Posture

The project targets a defined subset of standard TTE views under bounded conditions within a shared autonomy framework. Detailed scope boundaries and exclusions are documented in `scope_and_non_goals.md`.

---

## Document Role

This file is the project's front-door overview. It orients the reader on the project's identity and motivation without doing the work of companion baseline documents (`central_hypothesis.md`, `key_definitions.md`, `scope_and_non_goals.md`) or downstream proposal materials. It is intended as a durable reference, not a planning note or status update.

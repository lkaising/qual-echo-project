# Central Hypothesis

**File:** `01_project_baseline/central_hypothesis.md`

**Role:** States the project's central hypothesis and explains what it means, what it predicts, and how it connects to downstream work.

---

## Purpose of This Document

This file defines the central scientific hypothesis of the qualifying exam project. All downstream documents, including specific aims, research strategy, claim bank, significance framing, and oral defense preparation, should be traceable to the hypothesis stated here.

This is not a project summary (`project_brief.md`), a scope-boundary memo (`scope_and_non_goals.md`), or a definitions glossary (`key_definitions.md`). Its job is to state and unpack the hypothesis clearly enough to keep subsequent writing aligned.

---

## Central Hypothesis

Integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard transthoracic echocardiography (TTE) views, achieving diagnostic-quality acquisition at rates comparable to relevant matched baseline conditions while providing greater robustness under realistic acquisition constraints such as respiratory motion, anatomical variability, and rib interference.

---

## What the Hypothesis Means

**Perception signal.** The control loop depends on continuous, real-time assessment of whether the current probe state is producing a diagnostically useful view. This image-derived feedback is the perception input that drives control decisions online, not a post-hoc analysis applied after acquisition is complete.

**Control mechanism.** The robotic system adjusts probe pose and contact force in response to image-quality signals. "Adaptive" means the control policy modifies its behavior based on what the perception component reports, rather than executing a fixed trajectory or open-loop motion plan. Because TTE acquisition is a contact-rich interaction where the controller must simultaneously manage insonation geometry and safe tissue contact on a compliant, moving surface, this makes the acquisition problem a coupled perception-and-control problem rather than an image-analysis problem alone.

**Comparison logic.** The hypothesis makes two hierarchically ordered predictions. The primary claim is that the closed-loop system should acquire diagnostic-quality views at rates comparable to appropriate matched baselines specified by validation stage. The secondary claim is that closing the perception-control loop produces meaningfully greater robustness, specifically better view maintenance under perturbation and less performance degradation across variable conditions, than less-integrated approaches. The first addresses baseline equivalence in acquisition quality; the second addresses the added value of tight perception-control coupling under realistic disturbances.

**Bounded conditions.** The hypothesis applies to a limited set of standard TTE views, evaluated under progressively realistic conditions, within a shared-autonomy framework that assumes human oversight. It does not extend to all views, all patients, or unsupervised operation.

---

## What the Hypothesis Predicts

If the hypothesis is correct, the following should be observable under appropriate test conditions:

**Higher view-attainment reliability.** The closed-loop system should achieve predefined standard TTE views more consistently than less-integrated baseline conditions lacking image-quality-driven control.

**Better maintenance under perturbation.** Once a view is attained, the closed-loop system should sustain it more robustly in the presence of respiratory motion and other dynamic disturbances.

**Diagnostic quality comparable to baselines.** Images acquired by the closed-loop system should meet predefined diagnostic-quality criteria at rates comparable to relevant baselines.

**Less performance degradation across variability.** The system should show smaller drops in acquisition performance than baseline approaches when tested across a range of acquisition conditions.

These predictions are assessed through engineering-scientific acquisition metrics, not downstream clinical outcomes.

---

## Interpretive Guardrails

The hypothesis does not claim full autonomy, sonographer replacement, generalization across all views or patient populations, direct clinical outcome improvement, or deployment readiness. It defines what closed-loop integration should achieve, not which algorithms, architectures, or hardware platforms must be used. For the full claim-boundary logic, see `scope_and_non_goals.md`.

---

## Downstream Implications

The hypothesis informs downstream work in three areas: perception (real-time quality signaling), control integration (adaptive probe adjustment under contact-rich conditions), and staged evaluation against defined baselines.

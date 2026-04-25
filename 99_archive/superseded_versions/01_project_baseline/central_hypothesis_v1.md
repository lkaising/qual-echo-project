# Central Hypothesis

**File:** `01_project_baseline/central_hypothesis.md`

**Role:** States the project's central hypothesis and explains what it means, what it predicts, and how it connects to downstream work.

---

## Purpose of This Document

This file defines the central scientific hypothesis of the qualifying exam project. All downstream documents—specific aims, research strategy, claim bank, significance framing, oral defense preparation—should be traceable to the hypothesis stated here.

This is not a project summary (`project_brief.md`), a scope-boundary memo (`scope_and_non_goals.md`), or a definitions glossary (`key_definitions.md`). Its job is to state and unpack the hypothesis clearly enough to keep subsequent writing aligned.

---

## Central Hypothesis

Integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard transthoracic echocardiography (TTE) views, achieving diagnostic-quality acquisition at levels not worse than relevant baseline conditions while providing greater robustness under realistic acquisition constraints such as respiratory motion, anatomical variability, and rib interference.

---

## What the Hypothesis Means

**Perception signal.** The control loop depends on continuous, real-time assessment of whether the current probe state is producing a diagnostically useful view. This image-derived feedback is the perception input that drives control decisions—not post-hoc image analysis.

**Control mechanism.** The robotic system adjusts probe pose and contact force in response to image-quality signals. "Adaptive" means the control policy modifies its behavior based on what the perception component reports, rather than executing a fixed trajectory or open-loop motion plan.

**Comparison logic.** The hypothesis makes two related predictions. The primary claim is noninferiority: the closed-loop system should acquire diagnostic-quality views at rates not worse than appropriate baselines (which may include manual acquisition at defined skill levels or robotic acquisition without integrated image feedback, depending on the validation stage). The secondary claim is that closing the perception-control loop produces meaningfully greater robustness—better maintenance of views under perturbation and less performance degradation across variable acquisition conditions—than less-integrated approaches.

**Bounded conditions.** The hypothesis applies to a limited set of standard TTE views, evaluated under progressively realistic conditions, within a shared-autonomy framework that assumes human oversight. It does not extend to all views, all patients, or unsupervised operation.

---

## What the Hypothesis Predicts

If the hypothesis is correct, the following should be observable under appropriate test conditions:

**Higher view-attainment reliability.** The closed-loop system should achieve predefined standard TTE views more consistently than less-integrated baseline conditions lacking image-quality-driven control.

**Better maintenance under perturbation.** Once a view is attained, the closed-loop system should sustain it more robustly in the presence of respiratory motion and other dynamic disturbances.

**Diagnostic quality not worse than baselines.** Images acquired by the closed-loop system should meet predefined diagnostic-quality criteria at rates not worse than relevant baselines.

**Less performance degradation across variability.** The system should show smaller drops in acquisition performance than baseline approaches when tested across a range of acquisition conditions.

These predictions are assessed through engineering-scientific acquisition metrics—view success rate, image quality scores, maintenance duration, force regulation, time-to-view—not downstream clinical outcomes.

---

## Interpretive Guardrails

The hypothesis is bounded. It does not claim full autonomy, sonographer replacement, generalization across all views or patient populations, direct clinical outcome improvement, or deployment readiness. For the full claim-boundary logic, see `scope_and_non_goals.md`.

The hypothesis defines what the closed-loop integration should achieve, not which specific algorithms, architectures, or hardware platforms must be used. Implementation commitments belong in downstream methods documents.

---

## Downstream Implications

The hypothesis naturally decomposes into three areas of work: developing and validating the perception component that provides real-time quality signals, designing the control integration that translates those signals into adaptive probe adjustments, and staged evaluation of the closed-loop system against defined baselines under progressively realistic conditions. This structure helps keep project aims hypothesis-driven rather than task-driven.

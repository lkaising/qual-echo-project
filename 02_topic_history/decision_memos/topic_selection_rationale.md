# Topic Selection Rationale

**File:** `02_topic_history/decision_memos/topic_selection_rationale.md`

**Role:** Decision-history memo. Documents why the qualifying exam topic was chosen and how it compared to the main alternatives.

---

## Purpose of This Document

This memo preserves the reasoning behind the selection of the qualifying exam topic. It explains what drove the decision, why the chosen topic was the strongest qualifier fit, and why the main alternatives were not selected.

This is not an active project-defining file. The authoritative description of the project lives in `01_project_baseline/`. This file records the decision logic so it can be revisited later without reconstructing it from scratch.

---

## Decision Summary

The selected qualifying exam topic was closed-loop robotic acquisition of diagnostic-quality transthoracic echocardiography (TTE) views, motivated by sonographer workforce constraints and diagnostic imaging access gaps.

Three finalist topics were evaluated:

1. **Robotic echocardiography / cardiac ultrasound acquisition** — the selected topic.
2. **Shared-autonomy airway management / robotic endotracheal intubation** — a clinically compelling alternative with higher approval risk.
3. **Robotic-assisted bronchoscopy for peripheral lung lesions** — strongly motivated but carrying translational and commercial maturity risk.

The echo topic was selected because it most consistently provided the strongest combination of committee-defensible motivation, clean hypothesis structure, feasible validation logic, and lower approval risk relative to the other finalists.

---

## Why the Chosen Topic Was the Strongest Qualifier Fit

The echo topic scored highest across the dimensions that matter most for a defensible qualifying exam proposal. Several properties converged to make it the strongest of the finalists.

**Motivation is concrete and more committee-defensible than the alternatives.** The clinical significance rests on a documented structural mismatch: demand for echocardiography has grown faster than the supply of trained sonographers, with exam volume outpacing workforce growth and open positions outpacing graduate output. This is quantified, systemic, and not speculative. It provides the kind of hard motivation statement that survives faculty scrutiny without needing to rely on dramatic framing or niche clinical scenarios.

**The critical barrier is specific and engineering-scientific.** The unsolved problem is reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under real acquisition constraints—respiratory motion, anatomical variability, rib interference, dynamic acoustic coupling. This is not a vague "robotic ultrasound is underdeveloped" observation. It identifies a defined technical gap at the intersection of real-time perception and physical control, which is exactly the kind of barrier that converts cleanly into a testable hypothesis.

**Robotics is structurally necessary.** TTE acquisition is a physical interaction problem. The operator must position and orient a probe against a compliant, moving body surface while maintaining contact force and acoustic coupling. Removing the robotic element collapses the project into a computational image classification study—a fundamentally different contribution. This means the "why robotics?" question has a more natural and defensible answer than it does for the other finalists, rather than requiring elaborate justification.

**The topic supports a clean hypothesis-aims-validation chain.** The barrier converts directly into a central hypothesis about whether integrating real-time image-quality feedback into adaptive robotic force-pose control can achieve diagnostic-quality acquisition at levels not worse than relevant baselines. That hypothesis decomposes naturally into aims around perception, control integration, and staged evaluation. The chain from significance through barrier through hypothesis through aims reads as science, not product development.

**Staged validation is feasible and accessible.** The project can follow a computational/benchtop → phantom → healthy volunteer progression using accessible models. It does not require clinical trials, proprietary platforms, or institutional infrastructure that would be unrealistic for a qualifier. The committee can evaluate the experimental logic without questioning whether the student could actually execute it.

**The topic is clearly distinct from the dissertation direction.** Robotic cardiac ultrasound acquisition is technically and anatomically separated from the candidate's dissertation work on vascular access, avoiding overlap concerns that could complicate committee approval.

---

## Why the Main Alternatives Were Not Selected

### Shared-autonomy airway management / robotic endotracheal intubation

Emergency intubation is clinically important, with well-documented high adverse-event rates in ICU, ED, and prehospital settings. The clinical stakes are real and the problem is serious. This topic did not lose on significance; it lost because it required more aggressive narrowing to become committee-defensible, and even well-narrowed versions carried more vulnerability than the echo topic on several dimensions:

- **The "why robotics?" argument is more vulnerable.** Committees can reasonably ask why improved training, video laryngoscopy, capnography, or supraglottic airways are insufficient. Answering that question is possible with narrow, careful framing, but it requires more work and carries more residual attack surface than the echo topic's why-robotics logic.
- **The topic is more prone to drifting into device-building.** The natural instinct is to focus on the physical robot mechanism. Keeping the proposal centered on control algorithms, sensor integration, and quantitative evaluation rather than hardware design requires sustained discipline during writing—more so than for the echo topic, where the perception-control integration is the natural center of gravity.
- **Broader framing invites "cool robotics" skepticism.** If pitched too broadly, the proposal risks sounding like a technology demonstration rather than a hypothesis-driven investigation. The echo topic is more naturally resistant to this failure mode because its engineering-scientific barrier is tighter.

The airway topic remains a legitimate research direction. It was set aside because its approval risk profile was less favorable for a qualifying exam, not because the clinical problem is less important.

### Robotic-assisted bronchoscopy for peripheral lung lesions

Lung cancer burden and the increasing detection of peripheral nodules through CT screening provide strong clinical motivation. The core barrier—CT-to-body divergence and tool-in-lesion confirmation—is well established and technically interesting. This topic did not lose on motivation; it lost because its maturity, proprietary-platform dependence, and translational context made it harder to position as an independent qualifier proposal compared to the echo topic:

- **Commercial and translational maturity.** Robotic bronchoscopy is already a commercially active space with multiple platforms in clinical use. A committee could push back that the proposal looks like incremental product development or depends too heavily on proprietary platform logic—a vulnerability the echo topic largely avoids because autonomous cardiac view acquisition remains a research-stage problem.
- **Positioning difficulty.** Carving out a contribution that reads as independent scientific inquiry rather than commercial-ecosystem work is harder in a field with active industry players. The echo topic's research frontier is more naturally separable from existing commercial products.
- **Feasibility complexity.** The validation logic is more complicated to defend as a standalone qualifier project, given the dependence on clinical workflow constraints and platform-specific considerations that do not arise in the echo topic's staged benchtop-to-volunteer model.

Like the airway topic, bronchoscopy was set aside because its qualifier-specific risk profile was less favorable, not because the underlying research direction lacks merit.

---

## What Version of the Topic Won

The version that won the comparison was not "autonomous echocardiography" in a sweeping sense. It was a bounded, hypothesis-driven framing: closed-loop robotic acquisition of a limited subset of standard TTE views, under shared autonomy with human oversight, evaluated through engineering-scientific acquisition metrics across a staged benchtop-to-volunteer validation progression.

This narrowing was central to the selection decision. The echo topic's advantage over the alternatives depended on the bounded framing—without it, many of the same scope, feasibility, and "device-building" risks that weakened the other finalists would have applied here too. For the full standing description of project scope and boundaries, see `01_project_baseline/scope_and_non_goals.md`.

---

## Strategic Takeaways

Several meta-lessons from the topic-selection process are worth preserving independently of the specific comparison:

**The best qualifier topic is not necessarily the most important research problem.** Selection was driven by which topic produced the most defensible proposal under the Rutgers qualifier rubric, not by which clinical problem is most urgent or which engineering challenge is most interesting in the abstract.

**Approval risk is asymmetric.** The cost of a topic that triggers committee skepticism is high relative to the benefit of a marginally more exciting direction. When two topics are both scientifically legitimate, the one with less approval friction is the better qualifier bet.

**Narrow framing does real work.** The bounded version of the echo topic is what made it defensible. Broad framing would have introduced the same vulnerabilities that weakened the alternatives. This applies to any future proposal work: tightening scope is not a concession but a structural contributor to defensibility.

# Claim Bank

**File:** `04_proposal_development/claim_bank.md`

**Role:** Claim-indexed, source-attached drafting workbench for proposal sections (Specific Aims, Significance, Innovation, Approach) and oral-defense preparation. One row equals one claim. Sources cluster under the claim, not the other way around — this file is the inverse index of `05_bibliography/annotated_bibliography.md`.

**Status:** Active (rewrite dated 2026-05-18). Replaces the May-3 version, which predated the 99-source corpus and the F1–F8 literature reviews. §1–§3 are fully populated. §4–§12 are scaffolded (titles + table shells) pending downstream content-drafting chunks.

---

## How to Use This File

Scan the relevant section, pull claims that fit your current drafting target, attach the cited `[Mxx]` sources, and check the guardrail before reusing the prose. The maturity-and-support-status summary at the end gives a single-glance status board across sections.

For scope boundaries, hypothesis details, and project-level definitions, defer to the baseline trio (`01_project_baseline/project_brief.md`, `central_hypothesis.md`, `scope_and_non_goals.md`). This file extracts reusable claim material; those files are the authoritative references.

### Per-claim schema

Every claim entry uses the following fields:

```
### NA. <Claim title>

**Claim:** <one to two sentences, lift-ready prose>

**Priority:** Core | Secondary | Guardrail
**Readiness:** Ready now | Needs operationalization | Needs verification | Provisional
**Use in:** <aims | significance | innovation | approach | oral defense>
**Lit anchor:** <F-files, e.g., F1, F6 — or "Baseline">

**Evidence:**
- Primary: [Mxx], [Mxx]
- Supporting: [Mxx]
- Background: [Mxx]
(or "Baseline-defined: <doc>")

**Guardrail:** <phrasing discipline; what NOT to overclaim>
**Cross-claim:** <related claim IDs>
```

### Priority vocabulary

- **Core** — The proposal returns to this claim repeatedly; appears in multiple sections.
- **Secondary** — Supports or deepens a core claim; used once or twice.
- **Guardrail** — Not argued positively; used to bound scope or pre-empt objections.

### Readiness vocabulary

- **Ready now** — Lift-and-paste ready for proposal text.
- **Needs operationalization** — Project-defined metric, baseline, or endpoint still owed before proposal use.
- **Needs verification** — External record still owed (regulatory filing, primary source not in current corpus) before proposal use.
- **Provisional** — Reasonable inference, not yet validated against literature at all.

### Lit anchor rule

List every F-file that contains a citation supporting this claim. If the claim is baseline-defined, list "Baseline" with the doc name. Do not list F-files where the cited `[Mxx]` sources happen to appear for unrelated reasons.

### Supporting tables

Five inline tables carry per-instance detail that does not earn a standalone claim entry:

| Table | Section | Columns |
|---|---|---|
| (a) Comparator matrix | §5 | System / Sources `[Mxx]` / Anatomy / Autonomy class / What it demonstrated / What it did NOT close / Proposal use |
| (b) Stage table | §8 | Stage / Example models `[Mxx]` / What it captures / What it cannot capture / Best-supported endpoints / Role in this project |
| (c) Hardware-details | §10 | Decision / Candidate(s) / Rationale / Source `[Mxx]` |
| (d) Scope-boundary register | §11.A | ID / Boundary claim / Source / Cross-claim |
| (e) Forbidden-phrasings | §11.B | ID / Forbidden phrasing / Why dangerous / Preferred alternative / Cross-ref |

`[Mxx]` columns are plural-tolerant — list one or more sources separated by commas.

---

## 1. Core Project-Defining Claims

---

### 1A. Central hypothesis (summary form)

**Claim:** Integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard TTE views, achieving diagnostic-quality acquisition at rates comparable to matched baselines while providing greater robustness under realistic acquisition constraints (respiratory motion, anatomical variability, rib interference).

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Aims page (opening), approach framing, oral defense summary.

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md`.

**Guardrail:** This is the testable hypothesis, not a project description or system summary. State it as a hypothesis with predictions, not as a declaration of what the system will do. The canonical full statement lives in `central_hypothesis.md`; reuse the wording there for lift-ready prose.

**Cross-claim:** 1B, 1C, 6A–6E.

---

### 1B. Critical barrier / gap statement

**Claim:** Robust closed-loop attainment and maintenance of diagnostic-quality acquisition for a defined subset of standard TTE views — integrating real-time image-quality assessment with adaptive force-pose control under physiological motion, anatomical variability, and rib interference — remains unresolved. Existing robotic ultrasound systems address fragments of this problem (teleoperation, isolated subtasks, simpler anatomies, simulation-only validation) but do not close the integration.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Aims page (barrier statement), significance (gap framing), innovation.

**Lit anchor:** Baseline; F3b (gap synthesis), F6 (comparator synthesis).

**Evidence:** Baseline-defined: `project_brief.md`. Field-level non-closure substantiated in §4 (integration gap claims, 4C–4H) and §5 (comparator positioning).

**Guardrail:** State the barrier precisely. Generic phrasings ("improve robotic ultrasound," "advance closed-loop control") weaken the proposal. Frame existing systems as having addressed adjacent subproblems, not as universal dismissal. Do not imply no one has attempted closed-loop TTE — the field is non-empty (see 4A, §5).

**Cross-claim:** 1A, 1C, 4C–4H, §5 synthesis claims.

---

### 1C. Contribution framing: closed-loop perception-control integration, not hardware novelty

**Claim:** The primary contribution is the closed-loop integration of real-time image-quality feedback with adaptive robotic force-pose control — not a novel robot platform, not a deployment-ready system, and not a clinical device. The robotic platform is an experimental vehicle for the integration claim; the integration is the science.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Innovation, aims page, oral defense.

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `project_brief.md` (Project Contribution), `scope_and_non_goals.md` (Robotics boundary).

**Guardrail:** If any draft foregrounds hardware design, mechanical novelty, or system-build milestones, the framing has drifted. The platform-neutrality posture (see §10 hardware-details table) protects this framing. Do not describe the platform as "our robot" or "the proposed system" in a way that centers hardware identity.

**Cross-claim:** 1B, 7I (robotics boundary mirror in §11.A), 11C, 11G.

---

## 2. Significance and Motivation Claims

---

### 2A. Echocardiography is a frontline cardiac diagnostic modality

**Claim:** Echocardiography is a primary, widely deployed modality for cardiac structural and functional assessment, used across acute, ambulatory, and screening settings. Its diagnostic centrality is what makes constraints on acquisition capacity consequential for cardiac care delivery.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (opening framing), aims page (motivation set-up).

**Lit anchor:** F1.

**Evidence:**
- Primary: [M1], [M13]
- Supporting: [M12], [M19]

**Guardrail:** Frame as deployment scale and centrality, not superlatives ("most important," "gold standard"). The point is downstream: a frontline modality with an acquisition bottleneck is a structural problem worth addressing.

**Cross-claim:** 2B, 2C, 2F.

---

### 2B. Sonographer workforce capacity is structurally constrained

**Claim:** Demand for echocardiography has outpaced the trained sonographer workforce, with vacancy rates rising and training-program output lagging exam-volume growth. The mismatch is structural — not a transient labor-market fluctuation — and is compounded by the long pipeline time required to train credentialed sonographers.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (lead motivation), aims page.

**Lit anchor:** F1.

**Evidence:**
- Primary: [M2], [M4], [M5], [M6]
- Supporting: [M3]

**Guardrail:** Present as a structural mismatch backed by workforce data, not as a crisis narrative. Specific numerical figures (vacancy percentages, growth rate ratios) should be lifted directly from the cited sources, not paraphrased into stronger or rounded forms. The committee will probe for precision on any quantitative claim.

**Cross-claim:** 2C, 2D, 2E, 2F, 3D.

---

### 2C. TTE acquisition is highly operator-dependent

**Claim:** Diagnostic-quality TTE acquisition requires a trained operator to navigate the probe between ribs, regulate contact force across multiple degrees of freedom, and continuously adapt to patient respiration and cardiac motion while maintaining an acoustic window. The dependence on operator skill is documented across utilization, quality-assessment, and training literature.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance, innovation set-up, approach (problem framing).

**Lit anchor:** F1.

**Evidence:**
- Primary: [M1], [M12], [M13]
- Supporting: [M19]

**Guardrail:** The problem is supply and access under workforce constraints, not sonographer competence. Avoid comparative superlatives ("most operator-dependent imaging modality") unless explicitly cited. Operator dependence is a property of the acquisition task, not a critique of the workforce.

**Cross-claim:** 2A, 2B, 3A, 3D.

---

### 2D. Tele-echocardiography cannot remove the patient-side acquisition bottleneck

**Claim:** Tele-echocardiography redistributes image interpretation but does not eliminate the need for a skilled operator at the patient side. The physical act of acquiring interpretable images remains the limiting step that distance-bridging cannot solve on its own.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance (preempts "why not just use tele-interpretation?"), oral defense.

**Lit anchor:** F1.

**Evidence:**
- Primary: [M14], [M15], [M16]

**Guardrail:** Acknowledge tele-interpretation's value in interpretive access — the point is that it does not remove the acquisition bottleneck this proposal targets. Do not frame this as a deficiency of telemedicine; frame it as a scope clarification of where the limiting step actually sits.

**Cross-claim:** 2B, 2C, 3A.

---

### 2E. Sonographer musculoskeletal burden and burnout are tied to retention

**Claim:** Sonographers experience high rates of work-related musculoskeletal pain, injury, and burnout driven by sustained probe force application, awkward postures, and high exam volumes. These ergonomic burdens are documented contributors to attrition and workforce strain, linking the acquisition-mechanics problem directly to the workforce-capacity problem.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance (supporting paragraph), oral defense (when probed on motivation breadth).

**Lit anchor:** F1.

**Evidence:**
- Primary: [M7], [M8], [M9], [M11]
- Supporting: [M10], [M18]

**Guardrail:** Supporting motivation only. Do not lead with it or overweight relative to 2B (workforce mismatch). Specific prevalence figures should be lifted directly from cited sources without paraphrase that strengthens them.

**Cross-claim:** 2B, 2C.

---

### 2F. Geographic and institutional access disparities persist for cardiac imaging

**Claim:** Echocardiographic access varies substantially across geographic regions and institutional settings, with rural, underserved, and non-tertiary sites facing structural barriers tied to operator availability and credentialing capacity. The constraint is structural, not purely equipment availability.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance (one or two supporting sentences), oral defense.

**Lit anchor:** F1.

**Evidence:**
- Primary: [M20], [M21]

**Guardrail:** Keep brief and factual. Do not extend into health-policy claims, equity arguments, or disparities mechanisms the proposal cannot directly substantiate. The point is to confirm the problem has a geographic dimension, not to argue policy.

**Cross-claim:** 2B, 3D.

---

## 3. Why Robotics Is Necessary

---

### 3A. Physical interaction counterfactual: robotics is structurally necessary

**Claim:** TTE acquisition is a physical-interaction problem requiring probe positioning, force regulation, and acoustic impedance matching against a compliant, moving body surface. Software alone cannot manipulate the transducer, adjust insonation angle, or regulate contact force; removing the robotic element reduces the project to image classification — a fundamentally different contribution that does not address the integrated acquisition problem.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance, innovation, oral defense ("why do you need a robot?").

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `project_brief.md` (Why Robotics Is Central).

**Guardrail:** The claim is that robotics is structurally necessary for *this contribution* — i.e., for closed-loop integration between perception and physical control. It is not a general claim that robotics is inherently superior to expert human operation, and not a claim that prior teleoperation systems were inadequate as engineering. Distinguish "robotics is necessary for this scientific question" from "robotics should replace operators."

**Cross-claim:** 1C, 2C, 11C, 11G.

---

### 3B. Telerobotic / robot-assisted echo precedent demonstrates feasibility

**Claim:** Telerobotic probe-control platforms have established clinical precedent in ultrasound, with multiple published systems demonstrating robot-mediated probe manipulation for remote acquisition. This precedent shows that robotic probe control for ultrasound is a recognized and feasible engineering approach — not a speculative concept — and grounds the project's robotic framing in an existing field.

**Priority:** Secondary. **Readiness:** Ready now (softened phrasing). Specific regulatory claims (e.g., FDA 510(k) clearance status of named systems) → Needs verification before any proposal use.

**Use in:** Significance or innovation (brief plausibility reference), oral defense.

**Lit anchor:** F5, F6; F2.

**Evidence:**
- Primary: [M85], [M80], [M81]
- Supporting: [M24], [M86]

**Guardrail:** Establishes plausibility, not that the integration problem is solved. Robotic probe control is feasible; the open question (per 1B, §4 gap claims) is reliable closed-loop quality-driven acquisition under realistic disturbances. Do not assert FDA clearance, 510(k) status, or specific regulatory pathway details unless verified against primary regulatory records. The softened phrasing above is corpus-supported and avoids that exposure.

**Cross-claim:** 3C, 4A, 5C, 11K.

---

### 3C. Autonomous acquisition is an active but not clinically mature frontier

**Claim:** Autonomous and semi-autonomous robotic ultrasound acquisition is an area of active research with multiple recent prototypes across anatomical targets and autonomy levels, but the field has not produced systems with broad clinical validation for TTE. The literature supports a positioning of "open frontier with promising but incomplete prior work" rather than "no one has tried this" or "the problem is solved."

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (field-maturity summary), innovation, oral defense (preempts "isn't this already done?").

**Lit anchor:** F2, F4.

**Evidence:**
- Primary: [M23], [M48], [M49], [M56]

**Guardrail:** Do not overclaim novelty by dismissing existing work; the corpus contains substantial robotic-ultrasound literature and three relevant cardiac systems (Echo-Robot, Shida PLAX, Tang) plus several adjacent systems (see §5 comparator matrix). Do not understate the field by implying maturity equivalent to non-cardiac autonomous systems either — non-cardiac shows stronger integrated-autonomy human-subject validation than cardiac (folded into 5D). Frame as an active but cardiac-incomplete frontier.

**Cross-claim:** 3B, 4A, 4B, 5A, 5D.

---

### 3D. Acquisition-side robotic assistance aligns with access-extension framing, not replacement

**Claim:** Robotic assistance at the acquisition step is positioned as extending diagnostic access and reducing operator dependence under workforce constraints — augmenting rather than replacing trained sonographers. The framing aligns the project's contribution with documented access and workforce problems (2B, 2F) without claiming workforce substitution.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (positive framing), innovation, oral defense (mirror of 7F workforce boundary).

**Lit anchor:** F1.

**Evidence:**
- Primary: [M1], [M17]

**Guardrail:** Use "extend access," "reduce variability," "augment," or "complement." Do not use "replace," "eliminate operator dependence," or "automate the sonographer role." Workforce-substitution phrasings draw predictable committee pushback regardless of how the underlying claim is supported. 3D is the positive framing; 7F (in §11.A) is the negative guardrail of the same boundary — both stay because they serve different proposal sections.

**Cross-claim:** 2B, 2F, 7F, 11B.

---

## 4. Field Positioning and the Integration Gap

This section combines field-level positioning (4A, 4B), six integration-gap sub-claims under the project's central intellectual spine (4C–4H), and one method-space adjacency claim (4I). The integration gap is the proposal's defensible niche — the unresolved residue after acknowledging adjacent prior art.

---

### 4A. Robotic ultrasound is an established multi-class field, but cardiac robotic + AI-guided acquisition remains active adjacent research, not clinically mature

**Claim:** Robotic ultrasound is an established research field spanning teleoperation, semi-autonomous and image-guided control, force-guided contact, and supervised-autonomous acquisition across multiple anatomies. Cardiac robotic acquisition and AI-guided cardiac scanning are active within that field but remain adjacent research without broad clinical validation. The field is non-empty; the project sits within it, not outside it.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (field-positioning), innovation, oral defense ("isn't this already done?").

**Lit anchor:** F2, F3b, F4.

**Evidence:**
- Primary: [M23], [M48], [M49]
- Supporting: [M24], [M33], [M56]

**Guardrail:** Do not claim "first robotic ultrasound," "first cardiac robot," or "no one has tried this" — the corpus contains multiple cardiac-targeted systems (see §5 matrix) and substantial non-cardiac autonomy precedent (5D). Conversely, do not overstate cardiac maturity — non-cardiac autonomy shows stronger integrated human-subject validation than cardiac. Frame as "established field, cardiac-incomplete frontier."

**Cross-claim:** 1B, 3C, 5A, 5D, 11I.

---

### 4B. Echocardiographic perception substrate is mature offline; latency/stability under acquisition-time conditions remains unproven

**Claim:** Deep-learning echocardiographic view classification, real-time view-quality scoring, and operator-guidance signals have advanced to the point that perception output is a credible candidate for control input. What has not been characterized is the latency, stability, and uncertainty behavior of these signals under acquisition-time conditions where they must drive safe contact-aware adaptation. Strong offline analytic accuracy is not equivalent to a usable control feedback signal.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance, innovation, approach (perception design rationale), oral defense.

**Lit anchor:** F3b, F4.

**Evidence:**
- Primary: [M55], [M17], [M31]
- Supporting: [M12]

**Guardrail:** Do not present offline view-classification or quality-scoring accuracy as proof that the closed-loop control problem is solved. The unresolved step is control-time usability — latency budget, signal stability across views, behavior under degradation — not perception-side analytic strength.

**Cross-claim:** 4C, 9B, 9C.

---

### 4C. Integration gap — latency-aware perception for control

**Claim:** Perception latency, update rate, and uncertainty are rarely treated as explicit control-design variables for robotic TTE acquisition. Prior systems demonstrate that a view-quality score or class can be produced; few prove that the signal is timely and stable enough to drive safe contact-aware runtime adaptation under the bandwidth that cardiac and respiratory motion impose on the feedback loop.

**Priority:** Core. **Readiness:** Needs operationalization (project-side latency budget and characterization protocol owed).

**Use in:** Innovation (gap component), aims (problem statement), approach (perception-control design).

**Lit anchor:** F3b, F4.

**Evidence:**
- Primary: [M55], [M17]
- Supporting: [M12]

**Guardrail:** Frame as a control-design dimension prior systems have not characterized, not as a deficiency of perception models themselves. The perception substrate exists (4B); the gap is its integration as a usable control signal under bandwidth constraints.

**Cross-claim:** 4B, 4D, 9C.

---

### 4D. Integration gap — runtime image-quality–driven force-pose coupling in cardiac TTE

**Claim:** Few if any prior cardiac/TTE systems jointly use runtime image-quality feedback to drive both pose adjustment and contact-force adaptation for a defined subset of standard TTE views. Tang integrates image-servo orientation with axial admittance compensation but emphasizes ROI localization and window optimization rather than diagnostic-view endpoints. Echo-Robot couples image-quality scoring to orientation refinement, but its z-axis-only constant-force compliance is explicitly decoupled from the image-quality CNN, and the authors identify admittance control as future work.

**Priority:** Core. **Readiness:** Ready now (gap framing); project-side controller specification is operationalization downstream.

**Use in:** Innovation (core gap), aims (barrier statement), oral defense ("isn't this what Echo-Robot / Tang already do?").

**Lit anchor:** F3b, F6.

**Evidence:**
- Primary: [M30], [M42]
- Supporting: [M51], [M52], [M84], [M87], [M88]

**Guardrail:** Be specific about what each prior system actually integrates. Do not strawman Tang or Echo-Robot. Echo-Robot's explicit statement that admittance control is "future work" and that single-axis compliance can cause patient discomfort is the corpus-supported anchor for this claim — cite it precisely. Do not generalize to "no one has coupled force and pose"; they have, just not driven from image-quality feedback for selected TTE views.

**Cross-claim:** 4E, 4F, 5B, 10B, 10D.

---

### 4E. Integration gap — contact-aware joint adaptation of image, pose, and force

**Claim:** Even in the strongest prior systems, force, image-search, and pose-optimization are decomposed across separate subsystems rather than jointly adapted from a single image-quality signal. Ning's vascular system uses a decoupled image-orientation + force-posture strategy; Akbari adjusts force while lateral position is held fixed; non-cardiac thyroid/carotid systems fuse vision and force more tightly but operate in anatomies with broader acoustic windows and less obstruction than TTE. A transthoracic cardiac controller that jointly adapts normal force, lateral translation, axial rotation, and angular orientation in response to ongoing image-quality degradation is not demonstrated with strong evidence.

**Priority:** Core. **Readiness:** Needs operationalization.

**Use in:** Innovation, approach (controller design rationale), oral defense.

**Lit anchor:** F3b, F6.

**Evidence:**
- Primary: [M30], [M42], [M53]
- Supporting: [M51], [M89]

**Guardrail:** This is a TTE-specific integration claim. Do not extend to "no one has done force-pose-image integration" — non-cardiac systems have (5D). The gap is TTE-specific because of intercostal access, rib shadowing, narrow acoustic windows, and combined cardiac/respiratory motion. State the anatomy condition explicitly when making the claim.

**Cross-claim:** 4D, 5D, 10B.

---

### 4F. Integration gap — view attainment vs. sustained maintenance under disturbance

**Claim:** Prior cardiac/TTE work concentrates on finding a target view, detecting that a good frame has been reached, or short-horizon optimization along a search path — not on sustaining a clinically acceptable view over time while chest wall, heart, and respiration perturb it. Reported endpoints emphasize search efficiency, success rate, or one-shot attainment; sustained quality stability, perturbation recovery latency, and maintenance duration are rarely measured. Echo-Robot's published method is, by its own design, a single-acquisition pipeline that converges on a view and ends.

**Priority:** Core. **Readiness:** Needs operationalization (project-side maintenance and recovery metric definitions owed; see 9E).

**Use in:** Innovation, aims (Aim 2 framing), approach (perturbation experiments), oral defense.

**Lit anchor:** F3b, F4, F6.

**Evidence:**
- Primary: [M30], [M40], [M42]

**Guardrail:** Attainment-vs-maintenance is the project's structural distinction. Keep the two terms separable throughout drafting — do not collapse "view-attainment success rate" and "view-maintenance duration" into a single "scan success" metric, which would erase the gap. Frame Echo-Robot's single-acquisition design as a fair description of its published scope, not a weakness of the system.

**Cross-claim:** 4G, 5B, 6B, 6C, 9D, 9E.

---

### 4G. Integration gap — realistic TTE disturbance stack rarely jointly evaluated

**Claim:** Respiratory motion, rib interference, lung interference, dynamic acoustic coupling drift, and recovery after view loss are the disturbances that make TTE acquisition difficult — but they are rarely jointly evaluated in the closest cardiac/TTE prior art. Shida 2025 addresses rib- and lung-induced local optima as a search problem; An+Ko 2026 addresses respiratory compensation; Bi 2026 addresses intercostal path planning under ribs in simulation. No accessible cardiac/TTE prior system tests a coordinated bundle of these disturbances under transthoracic conditions with a consistent endpoint set.

**Priority:** Core. **Readiness:** Ready now (gap framing); project-side perturbation protocol is operationalization downstream.

**Use in:** Innovation, approach (perturbation design), oral defense.

**Lit anchor:** F3b, F7, F8.

**Evidence:**
- Primary: [M30], [M40], [M97]
- Supporting: [M28]

**Guardrail:** Acknowledge prior systems that address individual disturbances (Shida 2025 ribs/lungs; An+Ko respiration; Bi intercostal planning). The gap is the *joint* evaluation of the disturbance stack under transthoracic conditions, not the absence of any disturbance work. Do not claim "no one has addressed respiration in robotic echo."

**Cross-claim:** 4F, 8E, 9E, 10E.

---

### 4H. Integration gap — endpoint heterogeneity prevents standardized cross-system comparison

**Claim:** Closed-loop cardiac robotic systems report fragmented endpoints — registration accuracy, force tracking, search efficiency, localization success rate, view-classification confidence, image-quality score, comfort, repeatability — but no consistent benchmark set spans the staged validation chain (simulation → phantom → volunteer) the project plans to use. Cross-system comparison is structurally limited by this measurement heterogeneity, not by an absence of measurement.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (endpoint design rationale), innovation, oral defense ("how will you compare to prior systems?").

**Lit anchor:** F3b, F5.

**Evidence:**
- Primary: [M49], [M30], [M40]

**Guardrail:** This is a measurement-side gap, not a critique of individual papers. Each prior system measured what its scope allowed. The proposal's response is internal baselines on matched endpoints under matched conditions, not external benchmark forcing across systems with different scope.

**Cross-claim:** 5A, 9A, 9D, 9E, 9F.

---

### 4I. Learned probe guidance / world models as adjacent method space (not project commitments)

**Claim:** Learned probe-guidance models, ultrasound world models, and vision-language-action systems for robotic acquisition are emerging as an adjacent method space for runtime acquisition guidance. They are present in the literature as explicit method commitments in some recent systems and as a research direction in others. The proposal acknowledges this method space as context but does not adopt any specific learned-guidance architecture as a project commitment — the contribution is integration-claim-driven and remains algorithm- and platform-agnostic.

**Priority:** Guardrail. **Readiness:** Ready now.

**Use in:** Innovation (method-space framing), approach (boundary on what's not a project commitment), oral defense (preempts "should you use a world model?").

**Lit anchor:** F4.

**Evidence:**
- Primary: [M58]
- Supporting: [M59], [M60], [M61]

**Guardrail:** Do not commit the project to any specific learned-guidance architecture, world-model framework, or VLA system. The platform-neutrality posture (1C, §10 hardware-details "Platform-neutrality" row) extends to perception architectures. Cite this method space to demonstrate awareness, not to declare a methods commitment.

**Cross-claim:** 1C, 7K, 11G.

---

## 5. Comparator Positioning

Five synthesis-class claims position the proposal relative to prior systems, and one inline comparator matrix (a) gives per-system detail for the 13 named systems most likely to come up in committee discussion. The standalone claims earn their own entries because each carries a distinct guardrail and a distinct proposal use; the matrix carries the per-system specifics that would over-inflate the section as separate claim entries.

---

### 5A. Cardiac robotic precedent is fragmented across PLAX-only, navigation-only, and force-only systems

**Claim:** The cardiac robotic acquisition literature exists but is fragmented across substantively different system designs — a simulation-stage view-navigation framework (Soemantoro), a PLAX-specific robotic acquisition pipeline (Shida 2023), a DRL-based heart-component search system (Shida 2025), a force-pose-image cardiac scanning robot (Tang), a posture-managed seated-access system (Shida posture), a semi-autonomous TTE local-search pipeline from manual initialization (Echo-Robot), and adjacent robot-arm-assisted feasibility work (Windram, Alquwaynim). No single system covers the integration target — runtime image-quality-driven force-pose adaptation for selected standard TTE views with explicit maintenance and recovery endpoints.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (field-positioning paragraph), innovation (gap synthesis), oral defense (frames the matrix).

**Lit anchor:** F3b, F6.

**Evidence:**
- Primary: [M30], [M40], [M41], [M42]
- Supporting: [M84], [M94], [M29], [M43], [M46], [M47], [M81]

**Guardrail:** "Fragmented" describes scope coverage of the integration target, not the rigor of individual systems within their scope. Each cited system advances a real subproblem. Always pair the fragmentation claim with the comparator matrix entries — do not let it stand alone as a global dismissal.

**Cross-claim:** 4F, 5B, 5D, 5E.

---

### 5B. Echo-Robot `[M30]` anchor: most complete cardiac demonstration; what it did and what it did not close

**Claim:** Echo-Robot is the most complete cardiac robotic acquisition system in the current peer-reviewed corpus and the comparator a well-prepared committee member is most likely to cite. It demonstrates a UR16e collaborative manipulator with ultrasound-only sensing, an image-quality CNN and apical-view CNN, spiral position search, and stepwise orientation refinement for A4Ch and A2Ch on a cardiac simulator (~78% A4Ch diagnostic-quality rate in a 6×6 cm starting zone). It does *not* close: joint image-quality-driven force-pose adaptation (force is z-axis-only constant-force compliance, decoupled from the image-quality CNN), sustained view maintenance under perturbation (single-acquisition pipeline by published design), or human-subject validation (HeartWorks phantom, single body model). The authors themselves identify patient motion as unaddressed and propose admittance control as future work.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance, innovation (dedicated anchor-comparator paragraph), oral defense (dedicated answer to "what about Echo-Robot?").

**Lit anchor:** F3b, F6.

**Evidence:**
- Primary: [M30]

**Guardrail:** Cite Echo-Robot precisely, not as a strawman. The "what it did + what it did not close" framing is the corpus-supported position drawn from the authors' own published limitations. Do not soften "did not close" — the limits are explicit in the paper. Do not exaggerate either: the system is meaningfully cardiac-targeted and produces real ~78% A4Ch attainment in its tested zone. Treat as the most important named anchor in the comparator set.

**Cross-claim:** 4D, 4F, 4G, 5A.

---

### 5C. Teleoperation cluster: robot-mediated remote acquisition ≠ closed-loop acquisition

**Claim:** Teleoperated and telerobotic ultrasound systems (Arbeille tele-echocardiography, Sharifi impedance-controlled moving-organ tele-echography, Solvin teleoperated robotic echo pilot) demonstrate robot-mediated remote acquisition under continuous human control. They solve a workflow / access problem, not a closed-loop acquisition problem. The human remains the online perception-action controller; the robot redistributes that controller spatially.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance (preempts "you could just teleoperate"), innovation (boundary), oral defense.

**Lit anchor:** F6.

**Evidence:**
- Primary: [M85], [M80], [M86]

**Guardrail:** Position teleoperation respectfully as solving a different problem class, not as failed autonomy. Do not present lower image quality in teleoperated studies as evidence that robot-mediated echo is ineffective — that misreads the comparator. The 5C distinction is "human-in-the-loop spatial redistribution ≠ closed-loop perception-control integration."

**Cross-claim:** 3B, 11J.

---

### 5D. Non-cardiac autonomous cluster: anatomy-specific autonomy raises the bar without solving TTE

**Claim:** Non-cardiac autonomous robotic ultrasound systems (Su thyroid, Jiang carotid, Hennersperger MRI-guided, Virga aortic, Huang carotid imitation-learning, Welleweerd breast acquisition, Ning soft-tissue force) demonstrate that anatomy-specific autonomy with real-time image-driven, force-aware adaptation can reach high performance and human-subject reproducibility. They target anatomies with materially different access geometry, broader acoustic windows, lower respiratory and cardiac motion contributions, and less rib occlusion than TTE. Treating these as evidence that TTE acquisition has been solved is a category error; treating them as background feasibility evidence and method analogue is the defensible interpretation. Non-cardiac autonomy raises the integration bar for cardiac without solving it.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (preempts "didn't Su / Jiang solve this?"), innovation (sharpens TTE-specific gap), oral defense (mandatory answer).

**Lit anchor:** F3b, F6.

**Evidence:**
- Primary: [M26], [M54]
- Supporting: [M50], [M90], [M91], [M92], [M93]

**Guardrail:** Acknowledge non-cardiac autonomy as strong integration evidence in easier anatomies. Do not dismiss as "different problem" without naming the specific anatomical and acoustic asymmetry — intercostal access, rib shadowing, narrow acoustic windows, combined cardiac and respiratory motion. Naming the asymmetry is the answer: it concedes the integration class is tractable while preserving the TTE-specific gap.

**Cross-claim:** 3C, 4E, 4F, 5A, 11J.

---

### 5E. AI-guided human-operator cluster: real-time feedback improves human scanning ≠ embodied robotic acquisition

**Claim:** Real-time AI-guidance systems for echocardiography (Narang novice guidance, Mor-Avi diagnostic-suitability guidance, Sabo experienced-operator standardization, Cardiac Copilot world-model probe guidance) demonstrate that runtime acquisition-side feedback materially improves human scanning across novice and experienced operator levels. They are strong evidence for the value of runtime acquisition feedback. They leave physical execution to a person and therefore do not constitute embodied robotic acquisition under contact, force, and execution constraints.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Significance, innovation (positions where the perception signal has been shown to add value for humans), oral defense.

**Lit anchor:** F6.

**Evidence:**
- Primary: [M22], [M17], [M95], [M96]

**Guardrail:** Treat AI-guidance systems as strong comparators for any claim about runtime acquisition feedback — they prove the value of the signal class. Distinguish "disembodied guidance to a human" from "embodied control by a robot" on first mention. Do not present AI-guided systems as robotic systems and do not present them as solving the closed-loop acquisition problem.

**Cross-claim:** 4B, 11J.

---

### Comparator matrix (a)

| System | Sources `[Mxx]` | Anatomy | Autonomy class | What it demonstrated | What it did NOT close | Proposal use |
|---|---|---|---|---|---|---|
| Echo-Robot | [M30] | TTE; A4Ch primary, A2Ch by rotation | Semi-autonomous (manual init + spiral search + stepwise orientation refinement) | UR16e + ultrasound-only sensing + image-quality CNN + apical-view CNN; ~78% A4Ch diagnostic-quality rate in 6×6 cm starting zone on cardiac simulator | Joint image-quality-driven force-pose adaptation (force = z-axis constant-force only, decoupled from CNN); view maintenance and perturbation recovery (single-acquisition pipeline by design); human-subject validation (phantom only); patient motion (authors flag as unaddressed) | Anchor comparator — dedicated paragraph in significance and oral defense; closest named TTE system |
| Shida 2023 PLAX | [M40] | TTE / PLAX | Semi-autonomous to supervised autonomous robotic acquisition | One of the few named robotic TTE standard-view acquisition systems; PLAX acquisition pipeline with reported per-cohort success | Selected-view-set scope; sustained view maintenance and recovery; full force-pose-image joint adaptation; broad cohort generalization | Cited to prevent "first robotic PLAX" overreach; PLAX precedent for §7 view-subset (7B) |
| Tang 2024 cardiac scanning robot | [M42] | Cardiac imaging region | Supervised autonomous | Physical cardiac robot integrating image-servo orientation with axial admittance compensation; posture recognition + body-surface point-cloud path planning; validated on human and cardiac models | Defined selected-TTE-view diagnostic-quality endpoints; explicit view maintenance and perturbation recovery; image-quality-driven force adaptation (force is admittance-compensated, not image-driven) | Cited to prevent "no one has cardiac force-pose-image integration" overreach; closest direct comparator alongside Echo-Robot |
| Shida 2025 DRL TTE navigation | [M84] | TTE / heart-component search | Supervised autonomous (DRL) | DRL navigation reduces time cost and avoids local optima from ribs, lungs, fat; ethics-approved human-participant study with optimal-solution rate, confidence loss, inspection time as endpoints | Selected-view diagnostic-quality attainment with full image-quality scoring; sustained maintenance; joint force-pose adaptation | Cited to prevent "no one has addressed rib/lung optima in robotic TTE search" overreach; supports 4G disturbance-stack framing |
| Soemantoro 2023 AI navigation | [M41] | Cardiac standard views (PLAX, PSAX, A4Ch, A2Ch, A3Ch) | Simulation-stage autonomous navigation framework | Explicit cardiac standard-view navigation framework with image-quality grading, probe localization, search algorithm; model accuracies and search-area behavior on HeartWorks simulator | Physical robot embodiment; force / contact realism; volunteer or phantom evaluation; rib / coupling / respiration disturbance handling | Cited to prevent "no one has formulated standard-view cardiac navigation logic" overreach; logic-level direct comparator only |
| Hao 2025 physician + ML | [M43] | Cardiac ultrasound scanning | Semi-autonomous (physician expertise + machine intelligence hybrid) | Hybrid attainment-oriented cardiac US scanning combining physician inputs with ML | Autonomous closed-loop perception-control integration; selected TTE diagnostic-view endpoints; maintenance under disturbance | Cited as adjacent hybrid attainment work; positions the project's autonomy class against physician-in-loop hybrids |
| Hao 2024 visual navigation | [M46] | Cardiac ultrasound | Preliminary visual navigation (operator-driven) | Prior-knowledge-based visual navigation system for cardiac US scanning; preliminary testing reported | Robotic embodied acquisition (operator drives probe); diagnostic-quality endpoint set; integration with force control | Cited as early visual-navigation precedent for cardiac US; weight as preliminary record |
| Shida 2023 seated-style posture | [M94] | TTE access via seated patient configuration | Semi-autonomous (posture-management bounded autonomy) | Bounded autonomy for cardiac acquisition setup; posture-controlled seated cardiac access with body-burden indicators | Runtime view-quality control; selected diagnostic-view attainment; closed-loop acquisition during scanning (focuses on access/setup) | Cited in posture/access subdomain; not a runtime view-quality controller; distinct from Shida 2023 PLAX and Shida 2025 DRL |
| Cao 2026 anatomical-prior | [M29] | Cardiac standard views | Autonomous cardiac view acquisition framework | Anatomical-prior-driven framework for cardiac standard-view acquisition; simulation and phantom validation | Human TTE evaluation; sustained view maintenance; consistent endpoint set across staged validation | Cited as emerging cardiac autonomy work; weight as preprint / accepted record |
| Windram 2025 PoC / 2026 pilot | [M47], [M81] | Cardiac echo (parasternal + apical) | Robot-arm-assisted, human-in-the-loop | Proof-of-concept (31 volunteers) and pilot human-subject evaluation of robot-arm-assisted echo; mostly diagnostic-quality images, low-force acquisition, with continuing sonographer probe control | Closed-loop autonomy (sonographer continues to manipulate probe remotely in real time); image-quality-driven force-pose adaptation; sustained maintenance under autonomous control | Cited as robot-assisted human-subject feasibility evidence; conference abstract + pilot record — weight cautiously |
| An+Ko 2026 respiratory | [M97] | TTE cardiac scanning | Supervised autonomous (cardiac robotic-US system) | Patient posture identification + respiratory motion compensation via deep learning; cardiac robotic-US system targeting the respiratory disturbance | Joint diagnostic-view attainment + maintenance + force-pose integration as one closed loop; broader TTE disturbance bundle; selected-view endpoint set | Cited in disturbance-stack discussion (4G); direct comparator for respiratory subproblem |
| Zakeri 2026 DRL visual-servo | [M98] | Cardiac echo | Supervised autonomous (DRL visual-servoing) | DRL-based ultrasound visual-servoing scheme for autonomous robotic echo; simulation and phantom validation | Human-subject validation; force-pose joint adaptation under contact realism; sustained view maintenance and recovery | Cited as recent DRL visual-servo precedent; sim+phantom scope only |
| Alquwaynim 2026 fusion-echo | [M99] | TTE LV multi-apical | Robot-arm-assisted (operator-controlled probe) | Robotic-arm-assisted multi-apical-view 3-D fusion echocardiography for enhanced LV assessment | Autonomous robotic acquisition (operator controls probe); image-quality-driven closed loop; selected-view attainment endpoint set | Cited in fusion / robot-assisted subdomain; positions the project's autonomy class above operator-controlled robot-arm work |

---

## 6. Hypothesis-Aligned Predictions

*(Scaffold only — schema-based entries to be filled in subsequent chunks. 6C/6D merge decision deferred to drafting.)*

- 6A — Primary performance prediction: diagnostic-quality views at rates comparable to matched baselines
- 6B — Higher view-attainment reliability vs. less-integrated baselines
- 6C — Better view maintenance under perturbation
- 6D — Less performance degradation across variable acquisition conditions
- 6E — Perception-control integration is the scientific core (not perception alone, not control alone)

---

## 7. View-Subset Claims

*(Scaffold only — schema-based entries to be filled in subsequent chunks. Scope-boundary entries live in §11.A.)*

- 7A — Target view subset: PLAX + mid-papillary PSAX + A4C (with PLAX + A4C fallback)
- 7B — PLAX and A4C precedent: well-supported as cardiac robotic acquisition targets
- 7C — Mid-papillary PSAX adds within-window rotation / level-selection control problem
- 7D — Rib / intercostal acoustic access motivates contact-aware control for parasternal acquisition

---

## 8. Validation-Strategy Claims

*(Scaffold only — schema-based entries and stage-table body to be filled in subsequent chunks.)*

- 8A — Staged validation logic: simulation → benchtop → cardiac phantom → motion phantom → healthy-volunteer feasibility
- 8B — No single model captures all relevant TTE constraints simultaneously

### Stage table (b)

| Stage | Example models `[Mxx]` | What it captures | What it cannot capture | Best-supported endpoints | Role in this project |
|---|---|---|---|---|---|
| Simulation | [M70], [M71], [M72], [M75] | | | | |
| Benchtop / contact-force | [M76], [M82] | | | | |
| Cardiac phantom | [M77], [M79], [M83] | | | | |
| Motion / disturbance phantom | [M78] | | | | |
| Healthy-volunteer feasibility | [M47], [M80], [M81] | | | | |

---

## 9. Measurement and Endpoint Claims

*(Scaffold only — schema-based entries to be filled in subsequent chunks.)*

**Section preamble notes (to be expanded during content drafting):**
- Engineering-scientific endpoint frame — view quality, time-to-view, success rate, maintenance duration, force metrics — is the section-level umbrella, not a standalone claim. Anchored to `scope_and_non_goals.md` (Endpoint boundary).
- Repeatability and reproducibility methods (ICC, Bland-Altman, paired analyses) are section-level methodology and attach to individual endpoint guardrails where applicable. Precedent: [M27], [M40], [M80].

**Standalone titles:**

- 9A — Diagnostic-quality operationalization via BSE/ASE clinical guidelines
- 9B — Image-quality scoring methods (DL view-classifier confidence, expert-rated rubrics, feature-engineered scalar)
- 9C — Latency operationalization (per-frame inference, end-to-end sensor-to-actuator)
- 9D — Attainment endpoints: view-attainment success rate + time-to-view
- 9E — Maintenance & recovery endpoints: view-maintenance duration + perturbation recovery time
- 9F — Contact-force metrics: peak, mean, variance, safety bounds

---

## 10. Hardware and Architecture-Bracket Claims

*(Scaffold only — schema-based entries and hardware-details body to be filled in subsequent chunks.)*

- 10A — Platform bracket: six- or seven-DOF collaborative arm (UR family or Franka), end-effector mass < 1 kg
- 10B — Force/torque sensing + safety architecture: end-effector six-axis F/T or joint-torque + hardware-bounded force caps + E-stops + continuous supervisory operator
- 10C — Ultrasound interface: clinical phased-array cardiac scanner via frame-grabbed B-mode (no RF/IQ access required)
- 10D — Control architecture: two-rate hierarchy (fast force/impedance loop + slower image-driven adjustment loop)
- 10E — Respiratory motion handling: prediction or compensation required; precedent on simulator only

### Hardware-details table (c)

| Decision | Candidate(s) | Rationale | Source `[Mxx]` |
|---|---|---|---|
| Compute substrate | workstation-class GPU | | [M30], [M55], [M97] |
| External sensing | optional; RGB-D for initialization (non-cardiac more common) | | [M42], [M97]; supp [M54], [M27] |
| Gel / coupling management | manual at this stage | gap call-out: no automated cardiac precedent | (no precedent) |
| Platform-neutrality | no commitment to specific products / vendors / algorithms | | Baseline; F8 corpus synthesis |

---

## 11. Guardrail Registers

These two registers are non-counted in active-title totals. Both are reference structures intended for drafting-time lookup.

### §11.A Scope-boundary register (d)

*(Scaffold only — boundary-claim text to be filled in subsequent chunks. Source column populated; cross-claim column populated.)*

| ID | Boundary claim | Source | Cross-claim |
|---|---|---|---|
| 7E | | `scope_and_non_goals.md` (Autonomy boundary) | 11A |
| 7F | | `scope_and_non_goals.md` (Workforce boundary) | 3D, 11B |
| 7G | | `scope_and_non_goals.md` (Endpoint boundary) | 11D |
| 7H | | `scope_and_non_goals.md` (Patient and setting boundary) | 11E |
| 7I | | `scope_and_non_goals.md` (Robotics boundary) | 1C, 11C, 11G |
| 7J | | `scope_and_non_goals.md` (Translational boundary) | 11H |
| 7K | | `scope_and_non_goals.md` (Architecture-commitment boundary) | 10E (hardware-details, Platform-neutrality row) |

### §11.B Forbidden-phrasings table (e)

*(Scaffold only — body cells to be filled in subsequent chunks. IDs and cross-refs populated.)*

| ID | Forbidden phrasing | Why dangerous | Preferred alternative | Cross-ref |
|---|---|---|---|---|
| 11A | | | | 7E |
| 11B | | | | 7F, 3D |
| 11C | | | | 1C, 7I |
| 11D | | | | 7G |
| 11E | | | | 7A, 7H |
| 11F | | | | 1B |
| 11G | | | | 1C, 7I, 10E (table c) |
| 11H | | | | 7J, 8A |
| 11I | | | | 4A |
| 11J | | | | §5 |
| 11K | | | | 3B |

---

## 12. Framing Principles and Committee Strategy

*(Scaffold only — schema-based entries to be filled in subsequent chunks. Non-counted in active-title totals. Framing principles are drafting heuristics, not source-attached claims; they live here for one-stop drafting / oral-defense lookup.)*

- 12A — Defensible motivation over impressive technology
- 12B — One crisp barrier, not diffuse ambition
- 12C — Science (hypothesis testing), not product development
- 12D — Distinctness from dissertation work
- 12E — Graceful degradation as a generalizability defense (oral-defense tactic)

---

## Maturity and Support-Status Summary

*(To be synthesized after Step 4 content drafting completes across §1–§12. Single-glance status board mapping each claim ID to its Priority × Readiness × Use-in row.)*

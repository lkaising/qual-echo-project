# Claim Bank

**File:** `04_proposal_development/claim_bank.md`

**Role:** Claim-indexed, source-attached drafting workbench for proposal sections (Specific Aims, Significance, Innovation, Approach) and oral-defense preparation. One row equals one claim. Sources cluster under the claim, not the other way around.

**Status:** Active (Aim-1 endpoint-operationalization assimilation pass dated 2026-05-22). 51 claim entries populated across §1–§10, with five inline supporting tables, §11 guardrail registers (5 non-counted boundary entries), §12 framing principles (5 non-counted drafting heuristics), and the maturity-status summary in place. Supersedes the May-3 / May-18 versions, which predated the 99-source corpus, the F1–F8 literature reviews, and the Aim-1 endpoint operationalization.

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

**Cross-claim:** 4C, 9B, 9C, 9G, 9H.

---

### 4C. Integration gap — latency-aware perception for control

**Claim:** Perception latency, update rate, and uncertainty are rarely treated as explicit control-design variables for robotic TTE acquisition. Prior systems demonstrate that a view-quality score or class can be produced; few prove that the signal is timely and stable enough to drive safe contact-aware runtime adaptation under the bandwidth that cardiac and respiratory motion impose on the feedback loop.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Innovation (gap component), aims (problem statement), approach (perception-control design).

**Lit anchor:** F3b, F4.

**Evidence:**
- Primary: [M55], [M17]
- Supporting: [M12]
- Provenance: project-defined Aim-1 latency-scope resolution; see 9C. Primary `[M55]` / `[M17]` anchor the positive-existence half of the Claim ("Prior systems demonstrate that a view-quality score or class can be produced"); the corpus-wide-negative half ("rarely treated as explicit control-design variables for robotic TTE") is synthesis-level per `03_literature/03_core_research_gap/closed_loop_tte_core_research_gap.md` §4.1 and `03_literature/07_methods_extraction/methods_corpus.md` §3.2 — not anchorable to a single `[Mxx]`. Downstream drafters citing §4C in prose must anchor the chosen `[Mxx]` to the positive-existence half and let the corpus-wide-negative half ride the synthesis without inline cite (L16 resolution, 2026-05-25).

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

**Cross-claim:** 4F, 8A (stage table motion-phantom row), 9E, 10E.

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
- Supporting: [M25], [M59], [M60], [M61]

**Guardrail:** Do not commit the project to any specific learned-guidance architecture, world-model framework, or VLA system. The platform-neutrality posture (1C, §10 hardware-details "Platform-neutrality" row) extends to perception architectures. Cite this method space to demonstrate awareness, not to declare a methods commitment.

**Cross-claim:** 1C, 7K, 11G.

---

## 5. Comparator Positioning

Five synthesis-class claims position the proposal relative to prior systems, and one inline comparator matrix (a) gives per-system detail for the 13 named systems most likely to come up in committee discussion. The standalone claims earn their own entries because each carries a distinct guardrail and a distinct proposal use; the matrix carries the per-system specifics that would over-inflate the section as separate claim entries.

---

### 5A. Cardiac robotic precedent is fragmented across PLAX-only, navigation-only, and force-only systems

**Claim:** The cardiac robotic acquisition literature exists but is fragmented across substantively different system designs — a simulation-stage view-navigation framework (Soemantoro), a PLAX-specific robotic acquisition pipeline (Shida 2023), a DRL-based heart-component search system (Shida 2025), a force-pose-image cardiac scanning robot (Tang), a posture-managed seated-access system (Shida posture), a semi-autonomous TTE local-search pipeline from manual initialization (Echo-Robot), a DRL ultrasound visual-servoing scheme that closes a learned image signal onto a force/position loop on a phantom (Zakeri), and adjacent robot-arm-assisted feasibility work (Windram, Alquwaynim). No single system covers the integration target — runtime image-quality-driven force-pose adaptation for selected standard TTE views with explicit maintenance and recovery endpoints. The one system that does close the loop end-to-end, Zakeri's DRL visual-servoing scheme, is not fragmented but narrow: a black-box policy servoing to a sonographer-defined feature target on a static phantom, without a characterized graded quality signal evaluated against independent diagnostic-quality endpoints, dynamic-disturbance testing, or real anatomy. The open gap is therefore characterization and independent-endpoint evaluation under realistic disturbance, not integration-existence.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance (field-positioning paragraph), innovation (gap synthesis), oral defense (frames the matrix).

**Lit anchor:** F3a, F3b, F5, F6.

**Evidence:**
- Primary: [M30], [M40], [M41], [M42]
- Supporting: [M84], [M94], [M29], [M43], [M46], [M47], [M81]

**Guardrail:** "Fragmented" describes scope coverage of the integration target, not the rigor of individual systems within their scope. Each cited system advances a real subproblem. Always pair the fragmentation claim with the comparator matrix entries — do not let it stand alone as a global dismissal. Pair it specifically with the Zakeri exception: at least one cardiac system (Zakeri [M98]) closes the loop end-to-end, so the claim is characterization and independent-endpoint evaluation under realistic disturbance, not non-integration.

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
| Zakeri 2026 DRL visual-servo | [M98] | Cardiac echo; PSAX, PLAX, SC, A4C | Supervised autonomous (DRL visual servoing; operator deadman + dual e-stops) | End-to-end closed-loop DRL visual servoing: a learned image-feature vector drives a hybrid force/position controller to reach target cardiac views autonomously, converging faster and more accurately than a remote sonographer on a phantom | Independent diagnostic-quality endpoint (success is convergence to a sonographer-defined feature target, not an independently rated view); runtime quality-driven joint force-pose adaptation (force is normal-axis to a per-view feature-keyed setpoint); sustained view maintenance and recovery; real anatomy and motion (static phantom + GenAI-sim; patient motion future work); latency/stability/coupling-loss characterization | Closest end-to-end closed-loop cardiac comparator; name the single concession in B&S; do not call its force decoupled (reserve that for Echo-Robot); differentiate on the independent diagnostic-quality endpoint, not supervision level |
| Alquwaynim 2026 fusion-echo | [M99] | TTE LV multi-apical | Robot-arm-assisted (operator-controlled probe) | Robotic-arm-assisted multi-apical-view 3-D fusion echocardiography for enhanced LV assessment | Autonomous robotic acquisition (operator controls probe); image-quality-driven closed loop; selected-view attainment endpoint set | Cited in fusion / robot-assisted subdomain; positions the project's autonomy class above operator-controlled robot-arm work |

---

## 6. Hypothesis-Aligned Predictions

Five testable predictions derived from the central hypothesis (1A). All are baseline-defined (`central_hypothesis.md`); 6E is also cross-anchored to `project_brief.md`. 6C and 6D were flagged for possible merge during compression planning but are retained separately here — they address different robustness dimensions (dynamic disturbance vs. condition variability) and may serve different aim paragraphs. Final merge decision deferred to specific-aims drafting.

---

### 6A. Primary performance prediction — diagnostic-quality views at rates comparable to matched baselines

**Claim:** The closed-loop system should attain and maintain diagnostic-quality TTE views for the defined target subset at rates comparable to relevant matched baseline conditions specified per validation stage (e.g., manual acquisition at a defined skill level, or open-loop robotic acquisition).

**Priority:** Core. **Readiness:** Needs operationalization (per-stage baseline definition + matched-condition protocol owed).

**Use in:** Aims page (Aim 2 primary success criterion), approach (success criteria), oral defense.

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md` (Comparison logic, primary claim).

**Guardrail:** "Matched baselines" must be defined per stage — phantom-stage baseline ≠ volunteer-stage baseline. State the comparison protocol explicitly. Do not present "comparable to baseline" as equivalent to "better than baseline"; the primary prediction is equivalence in acquisition quality, not superiority. Superiority claims belong to 6B–6D.

**Cross-claim:** 1A, 6B, 6C, 6D, 9A, 9D.

---

### 6B. Higher view-attainment reliability vs. less-integrated baselines

**Claim:** The closed-loop system should attain predefined standard TTE views more consistently than less-integrated baseline conditions lacking image-quality-driven control (e.g., open-loop scripted scanning, image-only pose adjustment without force coupling, force-only stabilization without image feedback).

**Priority:** Core. **Readiness:** Needs operationalization (less-integrated baseline variants must be specified for ablation experiments).

**Use in:** Aims page (Aim 2 attainment endpoint), approach (ablation experiments), oral defense.

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md` (predictions: Higher view-attainment reliability).

**Guardrail:** "Less-integrated baselines" must be defined as ablation variants of the same controller, not as different prior systems. External-comparator comparisons run into the endpoint-heterogeneity problem (4H). The reliability comparison is internal-ablation, measured via 9D attainment endpoints.

**Cross-claim:** 1A, 4D, 4F, 6A, 9D.

---

### 6C. Better view maintenance under perturbation

**Claim:** Once a diagnostic-quality view is attained, the closed-loop system should sustain it more robustly than less-integrated baselines in the presence of respiratory motion, cardiac motion, and other dynamic disturbances imposed under controlled severity.

**Priority:** Core. **Readiness:** Needs operationalization (perturbation protocol + maintenance threshold owed; tied to 9E maintenance-and-recovery endpoints).

**Use in:** Aims page (Aim 2 maintenance endpoint), approach (perturbation experiments on motion phantom + volunteer), oral defense.

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md` (predictions: Better maintenance under perturbation).

**Guardrail:** Maintenance is the project's structural distinction from attainment-only prior work (per 4F). Keep "maintenance under perturbation" separable from "attainment" in both metric reporting (9D vs. 9E) and prose. Do not let "maintenance" drift into "longer scan" — it is sustained quality above threshold, not duration of contact.

**Cross-claim:** 1A, 4F, 4G, 6D, 9E.

---

### 6D. Less performance degradation across variable acquisition conditions

**Claim:** The closed-loop system should show smaller drops in acquisition performance than less-integrated baselines when tested across a range of acquisition conditions — patient anatomical variability, body habitus, probe-tissue coupling variation, and scanner-setting variation.

**Priority:** Secondary. **Readiness:** Needs operationalization (condition-variation matrix + degradation metric definition owed).

**Use in:** Approach (cross-subject and cross-condition experiments on volunteer stage), oral defense ("how does it generalize?").

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md` (predictions: Less performance degradation across variability).

**Guardrail:** "Variable conditions" is different from "dynamic perturbations" (6C). 6D covers static cross-subject and cross-setting variability; 6C covers dynamic disturbance under perturbation. Keep separate during drafting; if drafting reveals they collapse into one paragraph, the merge can happen at that point. Generalization claims must respect 7H patient-and-setting boundary — claims apply to tested conditions only.

**Cross-claim:** 1A, 6C, 7H, 9D, 9E.

---

### 6E. Perception-control integration is the scientific core (not perception alone, not control alone)

**Claim:** The scientific contribution centers on the integration between the perception component (real-time image-quality assessment) and the control component (adaptive force-pose adjustment). The value is in the coupling — what happens when they are connected in a closed loop — not in either component evaluated in isolation.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Innovation (centerpiece), aims (Aim 1 framing), oral defense ("what's the scientific contribution?").

**Lit anchor:** Baseline.

**Evidence:** Baseline-defined: `central_hypothesis.md` (Control mechanism + Comparison logic); `project_brief.md` (Project Contribution).

**Guardrail:** This does not imply either component is trivial. It means the proposal's distinctive claim is about what the closed loop does, not what perception or control does alone. Pair with 1C (contribution framing) when innovation is articulated. Do not let the framing drift into "we built a perception model" or "we built a controller" — both are method-space, not contribution.

**Cross-claim:** 1A, 1C, 4D, 4E.

---

## 7. View-Subset Claims

Four positive view-subset claims defining what the project targets. Scope-boundary claims (7E–7K), formerly co-located with view-subset claims, live in §11.A register.

---

### 7A. Target view subset — PLAX + mid-papillary PSAX + A4C (with PLAX + A4C fallback)

**Claim:** The project targets a defined subset of standard TTE views — parasternal long-axis (PLAX), mid-papillary parasternal short-axis (PSAX), and apical four-chamber (A4C), with a PLAX + A4C two-view fallback if the PSAX target proves to add disproportionate difficulty at a given validation stage. The subset is anchored to BSE/ASE minimum-dataset standards (per 9A) and to the views with the strongest cardiac robotic acquisition precedent (per 7B).

**Priority:** Core. **Readiness:** Ready now (subset committed); per-stage fallback criteria are operationalization downstream.

**Use in:** Aims page (Aim scope), approach (target definition), oral defense ("which views?").

**Lit anchor:** F3a; Baseline.

**Evidence:**
- Primary: [M44], [M45]
- Baseline-defined: `scope_and_non_goals.md` (View-coverage boundary).

**Guardrail:** Name the target views explicitly in aims-facing documents — leaving them abstract invites the committee to assume all views (per 11E). State the fallback condition explicitly: "PLAX + A4C if PSAX evaluation at a given stage requires disproportionate development effort relative to the integration question being tested." Do not present the subset as comprehensive cardiac coverage.

**Cross-claim:** 7B, 7C, 7H, 9A, 11E.

---

### 7B. PLAX and A4C precedent — well-supported as cardiac robotic acquisition targets

**Claim:** PLAX and A4C are the cardiac standard views with the strongest robotic acquisition precedent in the current corpus. Shida 2023 targets PLAX as one of the few named robotic TTE standard-view acquisition systems; Echo-Robot targets A4Ch (with A2Ch derived by rotation) as its primary acquisition endpoint. Choosing PLAX and A4C as anchor views in the subset aligns the project's target with the prior-art coverage and makes matched-comparison ablation defensible.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (target-selection rationale), oral defense ("why these views?").

**Lit anchor:** F3a.

**Evidence:**
- Primary: [M30], [M40]

**Guardrail:** Precedent does not mean "solved" — Shida 2023 and Echo-Robot demonstrate attainment in their tested scope but do not close the integration target (per 5A, 5B). Cite as evidence of target plausibility, not as evidence the integration is done.

**Cross-claim:** 5A, 5B, 7A.

---

### 7C. Mid-papillary PSAX adds within-window rotation / level-selection control problem

**Claim:** Including mid-papillary PSAX in the subset adds a control problem absent from PLAX and A4C alone: within-window rotation around the long axis combined with level selection along the chamber. Achieving mid-papillary PSAX requires the controller to do more than reach an acoustic window — it must also adjust rotation and translation along the window to a specific cardiac level. This makes PSAX a more demanding integration test for the closed-loop controller.

**Priority:** Secondary. **Readiness:** Needs operationalization (PSAX-specific success criteria — level-selection tolerance, rotation tolerance — owed).

**Use in:** Approach (target-selection rationale, controller-design rationale), oral defense.

**Lit anchor:** F3a.

**Evidence:**
- Primary: [M44], [M45]
- Supporting: [M46]

**Guardrail:** If the PSAX target is dropped under the 7A fallback at a given stage, do not retain PSAX-derived integration claims for that stage. The within-window rotation / level-selection challenge motivates inclusion of PSAX but does not require PSAX to remain in scope at every stage.

**Cross-claim:** 7A, 7B, 9A.

---

### 7D. Rib / intercostal acoustic access motivates contact-aware control for parasternal acquisition

**Claim:** Parasternal acquisition (PLAX and PSAX) is constrained by intercostal acoustic access — the window must be threaded between ribs while maintaining acoustic coupling. This is exactly the contact-and-window-management problem that motivates the project's contact-aware control framing (4E), and it is the same problem space that Bi 2026 addresses for intercostal path planning in simulation and Shida 2023 addresses for PLAX-specific robotic acquisition.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (controller-design rationale for parasternal targets), innovation (links view subset to integration claim 4E), oral defense.

**Lit anchor:** F3a.

**Evidence:**
- Primary: [M28], [M40]

**Guardrail:** The intercostal-access claim applies to parasternal views (PLAX, PSAX) specifically. A4C apical-window access is different (positioned over the cardiac apex rather than between ribs). Do not generalize "rib interference" across the full subset; A4C has its own acoustic-access constraints (apical foreshortening, intercostal-but-lower-thoracic positioning) that differ from parasternal.

**Cross-claim:** 4E, 4G, 7A, 7B.

---

## 8. Validation-Strategy Claims

Two synthesis claims (8A staged-validation logic + 8B no single model captures all TTE constraints) plus an inline stage table (b) that carries per-stage detail. The stage table replaces what would otherwise be five separate per-stage claim entries (old 8B–8F).

---

### 8A. Staged validation logic — simulation → benchtop → cardiac phantom → motion phantom → healthy-volunteer feasibility

**Claim:** The project follows a staged validation progression — computational/simulation → benchtop / contact-force → cardiac phantom → motion / disturbance phantom → healthy-volunteer feasibility — moving from controlled to progressively realistic conditions without requiring clinical-trial infrastructure. Each stage tests a distinct slice of the realism dimensions (algorithm logic, force/contact behavior, anatomical access, motion / disturbance handling, in-vivo coupling and cross-subject variability) and feeds the next; no individual stage stands in for clinical validation.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (validation logic), aims (Aim 3 framing), oral defense ("how do you validate without a clinical trial?").

**Lit anchor:** F5; Baseline.

**Evidence:**
- Primary: [M49], [M23]
- Supporting: [M70], [M77], [M80]
- Baseline-defined: `project_brief.md` (High-Level Validation Logic), `scope_and_non_goals.md` (Validation boundary).

**Guardrail:** Realism dimensions distribute across the chain — there is no shortcut to clinical validity through any single stage. Each stage must have its own per-stage success criteria and defined comparator baselines (see 4H endpoint-heterogeneity claim for why this matters). Do not describe simulation, phantom, or volunteer feasibility as interchangeable with clinical deployment (see 11H). Do not present staged validation as a substitute for clinical trials.

**Cross-claim:** 4G, 4H, 8B, 9A, 9D, 9E, 11H.

---

### 8B. No single model captures all relevant TTE constraints simultaneously

**Claim:** No single validation model — simulator, benchtop rig, cardiac phantom, motion phantom, or healthy volunteer — captures all relevant TTE acquisition constraints at once. Cardiac phantoms reproduce anatomy and acoustic windows but not respiratory or cardiac motion variability. Motion phantoms reproduce disturbance dynamics but lack realistic acoustic coupling. Volunteer studies capture in-vivo coupling but cannot impose controlled perturbation severity. The staged chain exists because no individual stage substitutes for the others.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (justifies multi-stage chain rather than single-model validation), oral defense ("why not just go straight to a phantom or volunteer study?").

**Lit anchor:** F5.

**Evidence:**
- Primary: [M77], [M78], [M83]

**Guardrail:** Cite as the structural reason the chain has multiple stages, not as a critique of any individual model. Each model captures something the others cannot. The point is complementarity, not deficiency. Pair this claim with 8A in any drafting context where the validation chain is introduced.

**Cross-claim:** 8A, 4G.

---

### Stage table (b)

| Stage | Example models `[Mxx]` | What it captures | What it cannot capture | Best-supported endpoints | Role in this project |
|---|---|---|---|---|---|
| Simulation | [M70], [M71], [M72], [M75] | Algorithm logic, perception-control ablations, latency characterization, controller-structure exploration, planned disturbance injection | Realistic contact mechanics, true acoustic coupling, real anatomical variability, patient-side compliance | Latency-sensitivity ablations, controller-structure outcomes, search-policy behavior | Pre-hardware controller development; Aim 1 latency and ablation work |
| Benchtop / contact-force | [M76], [M82] | Force regulation behavior, contact safety, image-quality response to controlled contact, F/T sensor characterization | Anatomical variability, cardiac motion, respiratory motion, real acoustic windows | Force regulation accuracy, force-safety thresholds, contact stability under matched conditions | Force/impedance loop characterization; safety-stack validation (cross-ref 10B) |
| Cardiac phantom | [M77], [M79], [M83] | Repeatable view-attainment testing on realistic cardiac anatomy with stable acoustic properties; cross-trial reproducibility | Respiratory motion, cardiac motion variability, patient-to-patient anatomical variation, real coupling drift | View-attainment success rate, time-to-view, repeatability under matched conditions | Attainment endpoint testing (9D); reproducibility baseline |
| Motion / disturbance phantom | [M78] | Maintenance under controlled perturbation severity, perturbation recovery behavior, repeatable disturbance imposition | Real respiratory + cardiac coupling, real anatomical variability, real coupling-loss dynamics | View-maintenance duration, perturbation recovery time | Maintenance & recovery endpoint testing (9E); 4G disturbance-stack evidence |
| Healthy-volunteer feasibility | [M47], [M80], [M81] | Real-anatomy contact, true coupling dynamics, safety and comfort under supervised conditions, cross-subject variability | Acutely ill / pathological cardiac conditions, clinical-environment workflow, broad demographic generalization | Cross-subject diagnostic-quality attainment, comfort, in-vivo force safety | Final-stage feasibility under supervised oversight; integration validation on real anatomy. Non-cardiac human-subject precedent for across-subject methodology: [M26], [M54] |

---

## 9. Measurement and Endpoint Claims

Eight standalone endpoint claims (9A–9H) plus two preamble notes that carry section-level commitments (engineering-scientific endpoint frame; repeatability / reproducibility methods). The attainment-vs-maintenance distinction (4F) is preserved as two separate entries — 9D (attainment endpoints) and 9E (maintenance & recovery endpoints) — because their operationalization, evidence base, and project-side definitions are materially different. 9G and 9H are the two project-introduced Aim-1 primary endpoints (signal stability; graded confidence decline).

### Section preamble notes

**Engineering-scientific endpoint frame** (umbrella, not a standalone claim). The project evaluates acquisition-side engineering metrics — view quality, time-to-view, success rate, maintenance duration, perturbation recovery, contact-force safety — not downstream clinical outcomes. Anchored to `scope_and_non_goals.md` (Endpoint boundary) and mirrored in §11.A boundary 7G. The 9A–9F entries below operationalize the components of this frame.

**Repeatability and reproducibility methods** (section-level methodology). The project applies standard reproducibility methodology — intra-class correlation coefficients (ICC), Bland-Altman analyses, paired comparisons across repeated trials and subjects — to whichever endpoint claims its experimental design foregrounds. Precedent: [M27] (Lin 2025 standardization), [M40] (Shida PLAX), [M80] (Solvin teleoperated pilot). Methodology attaches to individual endpoint claims' guardrails rather than earning a standalone entry.

---

### 9A. Diagnostic-quality operationalization via BSE/ASE clinical guidelines

**Claim:** "Diagnostic quality" for the target subset of standard TTE views is operationalized against established clinical guidelines from the British Society of Echocardiography (BSE) and American Society of Echocardiography (ASE) — including the BSE minimum dataset for standard adult TTE and practical-guide standards for what each view must show. This gives the project a defensible, externally anchored quality reference rather than an ad-hoc threshold.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (metric definition), aims (success criteria), oral defense ("how do you define diagnostic quality?").

**Lit anchor:** F3a, F5.

**Evidence:**
- Primary: [M44], [M45]

**Guardrail:** Acknowledge subjective dimensions and the role of expert rating in operationalizing guidelines. Do not pretend the metric is trivially objective. Use BSE/ASE-derived criteria as the reference and report inter-rater protocols when expert rating is used. Do not frame the standards as deployed clinical criteria — they are reference criteria for the project's evaluation, not a clinical-deployment claim (see 7J).

**Cross-claim:** 7A, 9B.

---

### 9B. Runtime image-quality signal class — deep-learning view adequacy (class locked; architecture deferred)

**Claim:** The runtime image-quality signal is class-level locked as a deep-learning view-adequacy signal: a per-frame adequacy score on B-mode frames, optionally aggregated over a temporal window. Expert-rated rubrics remain validation references and feature-engineered scalar metrics remain comparator / augmentation / method-space context, but neither is the standalone runtime signal class. The specific architecture, model, and vendor remain uncommitted.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (perception architecture), innovation (what signal drives control), oral defense.

**Lit anchor:** F7.

**Evidence:**
- Primary: [M12], [M55]
- Supporting: [M17], [M30]
- Provenance: project-defined runtime signal-class resolution.

**Guardrail:** The class is locked; the specific architecture, model, or vendor is not (1C platform-neutrality, 4I method-space neutrality, 7K). Justify selection by control-readiness across the Aim-1 endpoints: signal stability, graded degradation response, and latency (9G / 9H / 9C), **not** by perception accuracy alone. Expert rubrics are validation references (per 9A); engineered scalars are comparator / method-space context.

**Cross-claim:** 4B, 4C, 9A, 9C, 9G, 9H.

---

### 9C. Latency operationalization — two linked layers across Aim 1 and Aim 2

**Claim:** Latency is operationalized in two linked layers. Aim 1 measures **sensor-to-formed-signal** latency; Aim 2 extends this to **sensor-to-actuator / control-execution** latency once the runtime signal is embedded in the robotic loop. Latency is treated as a control-derived envelope constraint, not an arbitrary fixed threshold.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (controller design + Aim 1 ablations), innovation, oral defense.

**Lit anchor:** F4, F7, F8.

**Evidence:**
- Primary: [M55], [M97]
- Provenance: project-defined Aim-1 latency-scope resolution.

**Guardrail:** Aim-1 measurement runs from the frame-grabber output boundary to the formed (aggregated) runtime signal — including preprocessing, inference, temporal aggregation, any cyclic-handling wait (if phase-gating is used), and output timestamping. Scanner-internal acquisition / beamforming upstream of the frame grabber is a named, bounded residual (estimable from vendor specs), not hidden inside the Aim-1 figure. Report component-wise decomposition **and** total delay, with central tendency plus a worst-case / jitter bound; report effective update rate **separately** (pipelining / windowing decouple rate from latency). Tie the envelope to expected cardiac / respiratory loop bandwidth (per 4C), not ad-hoc. Do not claim "real-time" without specifying the envelope that defines it.

**Cross-claim:** 4B, 4C, 9B, 9G.

---

### 9D. Attainment endpoints — view-attainment success rate + time-to-view

**Claim:** Attainment performance is operationalized through two paired endpoints: view-attainment success rate (the fraction of trials reaching a defined diagnostic-quality threshold within an allowed search window) and time-to-view (the elapsed time from controller start to attainment). Both have prior-art precedent in the cardiac robotic literature (Echo-Robot, Shida PLAX, Tang) and operationalize the attainment half of the project's central attainment-vs-maintenance distinction (4F).

**Priority:** Core. **Readiness:** Needs operationalization (project-side success-threshold definition, allowed-search-window definition, and stopping criteria owed).

**Use in:** Approach (Aim 2 endpoints), aims (success criteria), oral defense.

**Lit anchor:** F7.

**Evidence:**
- Primary: [M30], [M40], [M42]

**Guardrail:** Define success threshold and allowed-search-window explicitly per stage (cardiac phantom, motion phantom, healthy volunteer differ). Report both endpoints; do not collapse them into a single "scan success" metric, which would erase the attainment-vs-maintenance distinction (4F) by also conflating attainment with maintenance. Match prior-system endpoints under matched conditions where comparison is made (per 4H endpoint-heterogeneity discipline).

**Cross-claim:** 4F, 6A, 6B, 9E.

---

### 9E. Maintenance & recovery endpoints — view-maintenance duration + perturbation recovery time

**Claim:** Maintenance performance is operationalized through two paired endpoints: view-maintenance duration (the elapsed time a diagnostic-quality view is sustained above a defined quality threshold under ongoing disturbance) and perturbation recovery time (the elapsed time to reacquire a diagnostic-quality view after an imposed loss event). Both endpoints are project-defined — there is no consensus precedent in the cardiac robotic corpus, because the closest comparators (Echo-Robot, Shida PLAX, Tang) are designed for attainment rather than maintenance (per 4F). The project's introduction of these endpoints is itself part of its contribution to comparator-positioning measurement (per 4H).

**Priority:** Core. **Readiness:** Needs operationalization (definitions are project-introduced; threshold values, disturbance protocols, and reacquisition criteria all owed).

**Use in:** Approach (Aim 2 endpoints; motion-phantom design), aims, oral defense (explicitly project-introduced endpoint pair).

**Lit anchor:** F5, F7.

**Evidence:**
- Primary: project-defined (no consensus precedent).
- Gap motivation: 4F (attainment vs maintenance), 4G (disturbance stack), 5B (Echo-Robot single-acquisition design).
- Disturbance-handling precedent (partial): [M97], [M84], [M78].

**Guardrail:** Flag explicitly in proposal text that these endpoint definitions are project-introduced, not lifts from a field-standard benchmark — this is a defensible position because the closest cardiac comparators do not measure maintenance, but it must be stated honestly rather than implied as established methodology. Tie the maintenance threshold to the diagnostic-quality operationalization (9A) so the two endpoints share a quality reference. Tie disturbance protocols to the motion-phantom stage (8 stage table, row 4).

**Cross-claim:** 4F, 4G, 5B, 6C, 6D, 9D.

---

### 9F. Contact-force metrics — peak, mean, variance, safety bounds

**Claim:** Contact-force performance is operationalized through peak force, mean force, variance, and hardware-bounded safety caps, with the role of each split across aims. Aim 1 inherits a conservative force / pressure bound — peak contact pressure is the biomechanically binding quantity, peak normal force the enforceable proxy — and logs force as a validity condition on the Aim-1 endpoints (9C / 9G / 9H), not as a measured Aim-1 result. Aim 2 measures force-control behavior (mean / variance / dwell under closed-loop adaptation). Aim 3 measures the force-safety endpoint (peak / variance / time-outside-envelope) where tissue exists. The hardware-bounded safety cap is the floor; controller force regulation operates within it, not at it.

**Priority:** Secondary. **Readiness:** Needs operationalization (Aim-1 cap value, Aim-2 force-control endpoint definition, and Aim-3 force-safety endpoint definition still owed).

**Use in:** Approach (Aim 1 validity reporting + Aim 2/3 force endpoints), oral defense (force-safety questions).

**Lit anchor:** F5, F7, F8.

**Evidence:**
- Primary: [M82], [M51]
- Supporting: [M91]
- Derivation references (Aim-1 inherited force-safety bound, not compliance): [M100] (ISO/TS 15066 biomechanical pressure/force limits), [M101] (IEC 60601-2-37 ultrasound-equipment safety), [M82] (broader probe-force literature, obstetric anatomy — retained as a derivation reference for conservative-bound inheritance, not TTE-specific).
- Provenance: project-defined Aim-1 force-bound / validity-condition resolution.

**Guardrail:** When force-control behavior or the force-safety endpoint is reported (Aim 2 / Aim 3), report all four moments together — peak, mean, variance, and time-outside-envelope discipline — and do not report only peak or only mean (each alone misrepresents force behavior under closed-loop adaptation). Distinguish controller-set force targets from hardware-enforced safety bounds in any reporting. The biomechanical standards [M100], [M101] anchor the Aim-1 force-safety-bound *derivation* only — cite them as derivation references, never as compliance, clearance, or deployment claims (mirrors 9A's reference-criteria discipline).

**Cross-claim:** 4E, 8A (benchtop stage row), 10B, 9C, 9G, 9H.

---

### 9G. Signal-stability endpoint — non-cyclic dispersion of the runtime quality signal under held-constant conditions

**Claim:** Signal stability is the non-cyclic dispersion of the normalized runtime image-quality / view-adequacy signal under held-constant acquisition conditions. Aim 1 characterizes this dispersion across temporal-aggregation settings; residual (non-cyclic) variability is the primary stability quantity, with cyclic / periodic behavior reported separately.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (Aim-1 primary endpoint), aims (primary endpoint), oral defense.

**Lit anchor:** F7.

**Evidence:**
- Primary: project-defined (no consensus precedent).
- Signal-substrate precedent (DL view-adequacy): [M12], [M55], [M17], [M30].
- Provenance: project-defined Aim-1 signal-stability endpoint definition.

**Guardrail:** Characterization-only — phrase as a *measured* signal property, **not** a performance claim, and do not imply a stability threshold has been met (Aim 1 *measures* it). Report the residual (non-cyclic) dispersion as primary with the periodic component alongside; do not collapse them. Stability is a control-readiness property, not a perception-accuracy metric (per 4C). Primary statistic: MAD within predefined windows; secondary: SD, frame-to-frame change, drift / slope; window length tied to cardiac / respiratory periods.

**Cross-claim:** 4B, 4C, 9B, 9C, 9H, 9E, 12E.

---

### 9H. Graded-confidence-decline endpoint — ordered negative response of the quality signal to controlled coupling degradation

**Claim:** Graded confidence decline is the ordered decrease of the normalized runtime signal across deliberately imposed, ordered levels of coupling degradation. Aim 1 characterizes whether the signal degrades progressively rather than staying falsely high or collapsing only after severe degradation, supporting the safe-handoff narrative (12E).

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (Aim-1 primary endpoint), aims (primary endpoint), oral defense (graceful-degradation narrative).

**Lit anchor:** F5, F7.

**Evidence:**
- Primary: project-defined (no consensus precedent).
- Graded coupling-loss precedent: [M54] (force-vs-image-entropy methodology), [M57] (physics-informed perturbations), extending [M51]'s binary contact gate.
- Provenance: project-defined Aim-1 graded-degradation endpoint definition.

**Guardrail:** Characterization-only — **no** claim of automated coupling-loss detection, recovery, reacquisition, or closed-loop response (those belong to Aim 3 / 9E / future work). Supports the safe-handoff narrative (12E) but does not prove closed-loop coupling recovery. Keep the coupling-loss induction at benchtop / offline scope (controlled probe lift-off, gel-film reduction, interposed air-gap); the realistic disturbance stack — respiration, rib interference — is Aim 2/3. Primary statistic: rank-based monotonic trend across ordered levels; supporting descriptors: false-high persistence and gradual-decline-vs-cliff.

**Cross-claim:** 4B, 9G, 9E, 12E.

---

## 10. Hardware and Architecture-Bracket Claims

Five standalone hardware claims (10A–10E) plus an inline hardware-details table (c) that carries four secondary decisions (compute substrate, external sensing, gel / coupling management, platform-neutrality) without inflating each into a separate claim entry. The hardware section is bracketed at the class level (DOF / mass / sensing topology / control structure) rather than at the named-product level — see 1C contribution framing and the table (c) Platform-neutrality row.

---

### 10A. Platform bracket — six- or seven-DOF collaborative arm, end-effector mass < 1 kg

**Claim:** The project adopts a six- or seven-DOF collaborative manipulator (UR family, Franka-class, or equivalent), end-effector mass under approximately 1 kg, as the platform bracket. This matches the architecture used by the closest cardiac robotic comparators (Echo-Robot UR16e, Tang cardiac scanning robot, Shida PLAX), supports the safety-stack requirements (10B), and admits multiple specific products without committing to one.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (platform description), oral defense (hardware questions).

**Lit anchor:** F8.

**Evidence:**
- Primary: [M30], [M40], [M42]
- Supporting: [M84]

**Guardrail:** Describe class properties (DOF, mass, payload, safety features), not a specific named product. The platform-neutrality posture (1C, table c Platform-neutrality row) means the project does not commit to a particular vendor. Do not present platform choice as innovation (per 11G).

**Cross-claim:** 1C, 7K, 10B, 11C, 11G.

---

### 10B. Force / torque sensing + safety architecture

**Claim:** The platform integrates end-effector six-axis force / torque sensing (or joint-torque sensing) for runtime contact regulation, combined with hardware-bounded force caps, hardware emergency-stops, and a continuous supervisory operator. Precedent in the corpus: Echo-Robot uses UR16e `force_mode` constant-force compliance on z-axis; Tang uses axial admittance compensation; Ning's force-guided scanning controller and Akbari's image-informed force-adjustment system use F/T sensing for force-regulated robotic ultrasound. Safety-stack precedent includes Solvin's teleoperated robotic echo pilot's continuous-supervisory-operator model.

**Priority:** Core. **Readiness:** Needs operationalization (specific cap values, sensor topology choice, and supervisory-operator protocol owed).

**Use in:** Approach (controller + safety design), oral defense (force-safety questions).

**Lit anchor:** F5, F8.

**Evidence:**
- Primary: [M30], [M51], [M91]
- Supporting: [M39], [M76]
- Safety architecture: [M80]; supp [M97]

**Guardrail:** Hardware-bounded safety cap is the floor; closed-loop force regulation operates within it, not at it. Do not conflate force regulation (closed-loop controller behavior) with force-cap enforcement (hardware safety bound) — they are different system elements with different validation requirements. Continuous supervisory operator is a safety architecture element, not an autonomy degradation (per 7E shared-autonomy boundary).

**Cross-claim:** 4D, 4E, 7E, 9F, 10A.

---

### 10C. Ultrasound interface — clinical phased-array scanner via frame-grabbed B-mode

**Claim:** The system interfaces with a clinical phased-array cardiac scanner via frame-grabbed B-mode video (no RF / IQ access required). This matches the architecture used by the closest cardiac robotic comparators — Echo-Robot, Shida PLAX, Tang, and the Solvin teleoperated pilot all use frame-grabbed B-mode without requiring scanner-internal access — and removes a key vendor-specific barrier to platform-agnostic implementation.

**Priority:** Secondary. **Readiness:** Ready now.

**Use in:** Approach (US interface description), innovation (frame-grab as feasibility enabler).

**Lit anchor:** F8.

**Evidence:**
- Primary: [M30], [M40], [M42], [M80]

**Guardrail:** Do not present frame-grab interfacing as project innovation — it is a corpus-standard pattern. Do present it as a feasibility enabler: scanner-internal access (RF, IQ, raw beamforming) is vendor-specific and would constrain platform neutrality. Acknowledge the trade-off: frame-grab loses access to raw signal data, but preserves cross-scanner portability.

**Cross-claim:** 1C, 7K, 10A, 11G.

---

### 10D. Control architecture — two-rate hierarchy (fast force/impedance loop + slower image-driven adjustment loop)

**Claim:** The controller uses a two-rate hierarchical architecture: a fast inner loop for force / impedance regulation (operating at the F/T sensor bandwidth) and a slower outer loop for image-driven pose adjustment (operating at the perception-update rate, per 4C). This mirrors the rate separation in Echo-Robot, Tang, and An+Ko respiratory-compensation systems, and decouples the safety-critical force loop from the image-quality-driven pose loop while preserving their integration via a shared image-quality signal (the integration claim in 4D, 4E).

**Priority:** Core. **Readiness:** Needs operationalization (specific loop rates, controller structures, and signal-sharing protocol owed).

**Use in:** Approach (controller design), innovation (mechanism by which the integration claim 4D + 4E is realized).

**Lit anchor:** F8.

**Evidence:**
- Primary: [M30], [M42], [M97]
- Supporting: [M91]

**Guardrail:** The two-rate decomposition does not violate the project's integration claim (4D, 4E) — the integration is in how the two loops share a common image-quality signal, not in collapsing them into a single rate. State the rate separation as a control-engineering practice, not as an integration concession. Do not describe the two loops as independent.

**Cross-claim:** 4C, 4D, 4E, 9C, 10B.

---

### 10E. Respiratory motion handling — prediction or compensation required; precedent on simulator only

**Claim:** Respiratory motion handling is a known requirement for closed-loop TTE acquisition and can be approached via either prediction (model-based or learned) or compensation (impedance-mediated, admittance-mediated). Precedent in the cardiac robotic corpus exists at simulator level (An+Ko 2026 respiratory compensation with deep-learning posture identification) and via motion-phantom validation (bolwin thorax phantom in F5); no comparator system demonstrates respiratory handling validated on healthy volunteers under closed-loop control.

**Priority:** Secondary. **Readiness:** Needs operationalization (specific prediction-or-compensation strategy + validation protocol owed).

**Use in:** Approach (perturbation experiments + motion-phantom design), oral defense (respiratory motion question).

**Lit anchor:** F5, F7, F8.

**Evidence:**
- Primary: [M97]
- Supporting: [M78]

**Guardrail:** Acknowledge that respiratory handling precedent is thin in cardiac robotic literature — most comparators do not address it as a controller-design problem. The project's contribution is its integration with the rest of the disturbance stack (4G), not respiratory compensation in isolation. Do not present respiratory handling as a standalone problem disconnected from the broader disturbance stack.

**Cross-claim:** 4G, 8A, 9E.

---

### Hardware-details table (c)

| Decision | Candidate(s) | Rationale | Source `[Mxx]` |
|---|---|---|---|
| Compute substrate | workstation-class GPU | Real-time DL perception (view classification, quality scoring) requires GPU inference. Workstation-class compute matches the precedent pattern across Echo-Robot, Li 2025 real-time quality scoring, and An+Ko respiratory work without committing to a specific vendor or GPU family. | [M30], [M55], [M97] |
| External sensing | optional; RGB-D for initialization (non-cardiac more common) | Cardiac systems use external sensing primarily for initialization (Tang body-surface point cloud, An+Ko posture identification), not for closed-loop control during scanning. Non-cardiac systems use RGB-D more pervasively (Su thyroid, Lin standardization). External sensing is bracketed as optional rather than required. | [M42], [M97]; supp [M54], [M27] |
| Gel / coupling management | manual at this stage | No automated cardiac precedent — gap call-out. The cardiac robotic corpus does not include automated gel application or coupling-loss detection / recovery. Manual coupling at this stage is honest scope; automated coupling is a future-work pointer, not a project commitment. | (no precedent) |
| Platform-neutrality | no commitment to specific products / vendors / algorithms | Per 1C contribution framing and 7K architecture-commitment boundary, the project does not commit to specific products, vendors, model architectures, or simulation platforms. Hardware decisions are bracketed at the class level (DOF / mass / sensing topology / loop structure) rather than at the named-product level. | Baseline; F8 corpus synthesis |

---

## 11. Guardrail Registers

These two registers are non-counted in active-title totals. Both are reference structures intended for drafting-time lookup. The scope-boundary register (d) sets positive scope limits drawn from `scope_and_non_goals.md`; the forbidden-phrasings table (e) pairs dangerous phrasings with safer alternatives keyed to those boundaries.

### §11.A Scope-boundary register (d)

All entries are baseline-defined; the authoritative document is `scope_and_non_goals.md`. Boundary IDs continue from §7 (7E–7K).

| ID | Boundary claim | Source | Cross-claim |
|---|---|---|---|
| 7E | Autonomy boundary: shared / bounded autonomy under human oversight (closed perception-control loop with supervisory or oversight input). Not fully autonomous, unsupervised clinical operation. | `scope_and_non_goals.md` (Autonomy boundary) | 10B, 11A |
| 7F | Workforce boundary: extending diagnostic access and reducing operator dependence under workforce constraints. Not sonographer replacement or elimination of the sonographer role. | `scope_and_non_goals.md` (Workforce boundary) | 3D, 11B |
| 7G | Endpoint boundary: engineering-scientific acquisition metrics (view quality, time-to-view, success rate, robustness, force-related control). Not downstream clinical outcomes as evaluable endpoints. | `scope_and_non_goals.md` (Endpoint boundary) | §9 preamble, 11D |
| 7H | Patient and setting boundary: claims apply only to populations and conditions tested at each validation stage. No all-patients or all-settings claims. | `scope_and_non_goals.md` (Patient and setting boundary) | 7A, 8A, 11E |
| 7I | Robotics boundary: primary contribution is closed-loop perception-control integration. Not novel robot hardware design as the central claim. Mirror of 1C from the negative-guardrail side. | `scope_and_non_goals.md` (Robotics boundary) | 1C, 11C, 11G |
| 7J | Translational boundary: no deployment, regulatory, productization, or end-to-end clinical workflow claims. | `scope_and_non_goals.md` (Translational boundary) | 8A, 11H |
| 7K | Architecture-commitment boundary: no commitment to specific algorithms, model architectures, vendors, or simulation platforms. Methods choices are downstream of the scientific hypothesis. | `scope_and_non_goals.md` (Architecture-commitment boundary) | 4I, 10A, 10C, table (c) Platform-neutrality row |

### §11.B Forbidden-phrasings table (e)

Eleven phrasings to avoid in proposal text, with corpus-supported preferred alternatives. Each row is cross-referenced to the scope boundary (7E–7K), positive claim (1C, 1B, 3B, etc.), or comparator class (§5) it protects.

| ID | Forbidden phrasing | Why dangerous | Preferred alternative | Cross-ref |
|---|---|---|---|---|
| 11A | "Fully autonomous echocardiography" | Triggers scope, feasibility, and ethical objections; misrepresents the autonomy class the project pursues. | "Closed-loop acquisition under shared autonomy" / "bounded-autonomy acquisition under human oversight." | 7E |
| 11B | "Replace sonographers" / "eliminate operator dependence" | Workforce-politics pushback; misframes the access-extension motivation. | "Extend diagnostic access," "reduce acquisition variability," "augment / complement operator capacity." | 3D, 7F |
| 11C | "Build a robot" / hardware-first framing | Triggers the "gadget-building" failure mode; centers hardware where the science is integration. | Center the closed-loop perception-control integration as the contribution; describe the platform matter-of-factly. | 1C, 7I |
| 11D | "Improve patient outcomes" (as a measured endpoint) | No outcomes data exists in this project's scope; conflates motivation with success criterion. | "Improve acquisition reliability and diagnostic quality" (acquisition-side endpoints per §9). | 7G, §9 preamble |
| 11E | "All views / all patients / all settings" | Overclaims scope beyond what staged validation tests. | "A defined subset of standard TTE views" (per 7A); claims apply only to tested conditions (per 7H). | 7A, 7H |
| 11F | "Solve the echocardiography access problem" | Not credible at qualifier scope; reads as solutionism rather than bounded contribution. | "Address a specific technical barrier in the acquisition bottleneck" (per 1B). | 1B |
| 11G | "Novel robot" / "our robotic platform" (as innovation) | Implies hardware is the contribution; conflicts with 1C and 7I. | Describe platform matter-of-factly at class level; center innovation on the integration claim. | 1C, 7I, 10A, table (c) Platform-neutrality row |
| 11H | "Clinically ready" / "deployment-ready" | Misrepresents staged validation as translational; conflicts with 7J. | "Validated under progressively realistic conditions" (per 8A); explicitly stage-bounded. | 7J, 8A |
| 11I | "First robotic ultrasound" / "first robotic echo" / "first cardiac robot" | Strawman novelty claim; the field is established (4A) and the comparator set contains multiple cardiac systems (§5). | "Bounded integration within an established field" / "addresses an unresolved integration in an active subfield." | 4A, 5A |
| 11J | "Solved by [X system]" (or its mirror "no one has done [X]") | Misreads comparator coverage; flattens what each system actually demonstrated vs. what it did not close. | "Addresses subproblem X; does not close integration Y" (per the comparator matrix's What demonstrated / What NOT closed columns). | §5, 5A, 5B |
| 11K | Regulatory / FDA-specific claims without primary records (e.g., "FDA-cleared system," "510(k)-cleared platform") | Unverified high-risk regulatory phrasing; the current corpus does not include primary regulatory records for named systems. | Soften to "telerobotic probe-control platforms have established clinical precedent" (per 3B softened phrasing); or attach `Readiness: Needs verification` and resolve before proposal use. | 3B |

---

## 12. Framing Principles and Committee Strategy

Five drafting heuristics, non-counted in active-title totals. These are committee-strategy principles, not source-attached claims with `[Mxx]` evidence — they live in the claim bank for one-stop drafting and oral-defense lookup. Authoritative source documents are `00_admin/committee_rubric.md` and `00_admin/rutgers_qual_rules.md`.

---

### 12A. Defensible motivation over impressive technology

**Principle:** A proposal grounded in a well-documented, quantifiable need is harder for a committee to attack than one leading with technical novelty. Lead with motivation (§2 significance claims), not with technique. The proposal's first paragraph should answer "why does this matter?" before "what will you build?"

**Use in:** Aims-page opening, significance opening, oral defense (opening framing).

**Lit anchor:** Baseline (`00_admin/committee_rubric.md`).

---

### 12B. One crisp barrier, not diffuse ambition

**Principle:** Proposals organized around a single well-defined barrier score better than those addressing multiple loosely connected problems. Every section should trace back to the barrier in 1B. If a paragraph cannot be tied to the barrier, it likely doesn't belong in this proposal.

**Use in:** Structural discipline across all proposal sections; oral defense (when probed on scope).

**Lit anchor:** Baseline (`00_admin/committee_rubric.md`, anchored to 1B).

---

### 12C. Science (hypothesis testing), not product development

**Principle:** Aims test hypotheses, not construction milestones. The committee's distinguishing question is "what is the hypothesis?" not "what will you build?" Frame aims around predictions (6A–6E) and tests, not around system-build deliverables.

**Use in:** Aims framing, approach structure, oral defense ("what is your hypothesis?").

**Lit anchor:** Baseline (`00_admin/committee_rubric.md`, anchored to 1A and 6A–6E).

---

### 12D. Distinctness from dissertation work

**Principle:** The qualifying exam project must be conceptually distinct from the dissertation. The claim bank's bounded scope (closed-loop runtime integration under realistic TTE constraints, evaluated via acquisition-side engineering endpoints) is the right level — broader claims drift toward dissertation-scope topics, narrower claims undermine qualifier rigor. Maintain the bounded-integration framing.

**Use in:** Structural discipline; oral defense (when distinctness is probed).

**Lit anchor:** Baseline (`00_admin/rutgers_qual_rules.md`).

---

### 12E. Graceful degradation as a generalizability defense (oral-defense tactic)

**Principle:** When probed on generalization beyond tested conditions (other views, sicker patients, different scanners, harder anatomies), respond by describing how the system would degrade gracefully — fall back to less aggressive control, signal lower confidence to the supervisory operator, hand off to manual mode — rather than claim it would still work. Graceful degradation is a defensible answer; claimed generalization is not.

**Use in:** Oral defense (generalization questions); approach (controller-design discussion of confidence handling).

**Lit anchor:** Baseline (`00_admin/committee_rubric.md`).

---

## Maturity and Support-Status Summary

Single-glance status board across the 51 active claims. §11.A scope-boundary register and §11.B forbidden-phrasings table are non-counted reference structures; §12 framing principles are non-counted drafting heuristics. Composition: **33 Core, 17 Secondary, 1 Guardrail.** Readiness composition: **37 Ready now, 13 Needs operationalization, 1 split (3B: Ready now for softened phrasing / Needs verification for FDA-specifics).**

| ID | Priority | Readiness |
|---|---|---|
| 1A | Core | Ready now |
| 1B | Core | Ready now |
| 1C | Core | Ready now |
| 2A | Core | Ready now |
| 2B | Core | Ready now |
| 2C | Core | Ready now |
| 2D | Secondary | Ready now |
| 2E | Secondary | Ready now |
| 2F | Secondary | Ready now |
| 3A | Core | Ready now |
| 3B | Secondary | Ready now (softened) / Needs verification (FDA-specifics) |
| 3C | Core | Ready now |
| 3D | Core | Ready now |
| 4A | Core | Ready now |
| 4B | Secondary | Ready now |
| 4C | Core | Ready now |
| 4D | Core | Ready now |
| 4E | Core | Needs operationalization |
| 4F | Core | Needs operationalization |
| 4G | Core | Ready now |
| 4H | Secondary | Ready now |
| 4I | Guardrail | Ready now |
| 5A | Core | Ready now |
| 5B | Core | Ready now |
| 5C | Secondary | Ready now |
| 5D | Core | Ready now |
| 5E | Secondary | Ready now |
| 6A | Core | Needs operationalization |
| 6B | Core | Needs operationalization |
| 6C | Core | Needs operationalization |
| 6D | Secondary | Needs operationalization |
| 6E | Core | Ready now |
| 7A | Core | Ready now |
| 7B | Secondary | Ready now |
| 7C | Secondary | Needs operationalization |
| 7D | Secondary | Ready now |
| 8A | Core | Ready now |
| 8B | Secondary | Ready now |
| 9A | Core | Ready now |
| 9B | Core | Ready now |
| 9C | Core | Ready now |
| 9D | Core | Needs operationalization |
| 9E | Core | Needs operationalization |
| 9F | Secondary | Needs operationalization |
| 9G | Core | Ready now |
| 9H | Core | Ready now |
| 10A | Secondary | Ready now |
| 10B | Core | Needs operationalization |
| 10C | Secondary | Ready now |
| 10D | Core | Needs operationalization |
| 10E | Secondary | Needs operationalization |

**Use-in deployment** (full per-entry rows live in the individual claim entries above; this summary reports priority and readiness only, since use-in is the column most likely to drift during specific-aims drafting).

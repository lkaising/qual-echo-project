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

*(Scaffold only — schema-based entries to be filled in subsequent chunks.)*

- 4A — Robotic ultrasound is an established multi-class field, but cardiac robotic + AI-guided acquisition remains active adjacent research, not clinically mature
- 4B — Echocardiographic perception substrate is mature offline; latency/stability under acquisition-time conditions remains unproven
- 4C — Integration gap: latency-aware perception for control
- 4D — Integration gap: runtime image-quality–driven force-pose coupling in cardiac TTE
- 4E — Integration gap: contact-aware joint adaptation of image, pose, and force
- 4F — Integration gap: view attainment vs. sustained maintenance under disturbance
- 4G — Integration gap: realistic TTE disturbance stack (rib/lung/respiration/coupling) rarely jointly evaluated
- 4H — Integration gap: endpoint heterogeneity prevents standardized cross-system comparison
- 4I — Learned probe guidance / world models as adjacent method space (not project commitments)

---

## 5. Comparator Positioning

*(Scaffold only — schema-based entries and matrix body to be filled in subsequent chunks.)*

- 5A — Cardiac robotic precedent is fragmented across PLAX-only, navigation-only, and force-only systems
- 5B — Echo-Robot `[M30]` anchor: most complete cardiac demonstration; what it did and did not close
- 5C — Teleoperation cluster: robot-mediated remote acquisition ≠ closed-loop acquisition
- 5D — Non-cardiac autonomous cluster: anatomy-specific autonomy raises the bar without solving TTE
- 5E — AI-guided human-operator cluster: real-time feedback improves human scanning ≠ embodied robotic acquisition

### Comparator matrix (a)

| System | Sources `[Mxx]` | Anatomy | Autonomy class | What it demonstrated | What it did NOT close | Proposal use |
|---|---|---|---|---|---|---|
| Echo-Robot | [M30] | | | | | |
| Shida 2023 PLAX | [M40] | | | | | |
| Tang 2024 cardiac scanning robot | [M42] | | | | | |
| Shida 2025 DRL TTE navigation | [M84] | | | | | |
| Soemantoro 2023 AI navigation | [M41] | | | | | |
| Hao 2025 physician+ML | [M43] | | | | | |
| Hao 2024 visual navigation | [M46] | | | | | |
| Shida 2023 posture | [M94] | | | | | |
| Cao 2026 anatomical-prior | [M29] | | | | | |
| Windram 2025 PoC / 2026 pilot | [M47], [M81] | | | | | |
| An+Ko 2026 respiratory | [M97] | | | | | |
| Zakeri 2026 DRL visual-servo | [M98] | | | | | |
| Alquwaynim 2026 fusion-echo | [M99] | | | | | |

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

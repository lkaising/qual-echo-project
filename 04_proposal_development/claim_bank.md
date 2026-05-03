# Claim Bank

**File:** `04_proposal_development/claim_bank.md`

**Role:** Internal reusable bank of proposal claims for drafting the specific aims page, significance, innovation, approach, and oral defense preparation.

---

## How to Use This File

Scan the relevant category, pull claims that fit your current drafting target, and check the annotations before reusing.

**Priority levels** indicate how central a claim is to the proposal:

- **Core** — The proposal will return to this claim repeatedly. It should appear in multiple sections.
- **Secondary** — Supports or deepens a core claim. Used once or twice, typically in significance or approach.
- **Guardrail** — Not argued positively; used to bound scope or pre-empt objections.

**Readiness levels** indicate draft-readiness:

- **Ready now** — Substance is solid for early drafting. Formal citations still needed during bibliography work.
- **Usable, verify later** — Strategically sound, but relies on specific facts or statistics that should be confirmed against primary literature before near-final text.
- **Provisional** — Reasonable inference from project framing but not yet directly validated against literature. Flag for later support.

**Support path** indicates what kind of future work a claim still needs before it is proposal-ready. This is not provenance tracking—it answers the forward-looking question of what remains to be done, not where the claim originally came from.

For scope boundaries, hypothesis details, and project-level definitions, defer to the baseline documents (`central_hypothesis.md`, `project_brief.md`, `scope_and_non_goals.md`). This file extracts reusable claim material; those files are the authoritative references.

Update this file as literature verification strengthens, narrows, or retires individual claims. This file is not intended to preserve the provenance of early exploratory drafting materials.

---

## 1. Core Project-Defining Claims

---

### 1A. Central hypothesis (summary form)

**Claim:** Integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of diagnostic-quality standard TTE views at rates comparable to relevant matched baselines, with greater robustness under realistic acquisition constraints.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Aims page (opening), approach framing, oral defense summary.

**Guardrail:** This is the testable hypothesis, not a project description. See `central_hypothesis.md` for the canonical full statement.

**Support path:** Baseline-defined claim. Formal citation not needed—this is the project's own hypothesis.

---

### 1B. Critical barrier (gap statement)

**Claim:** Reliable attainment of diagnostic-quality standard TTE views without on-site expertise remains unsolved. Current approaches lack robust closed-loop integration between real-time image-quality assessment and adaptive force-pose control under physiological motion and patient variability.

**Priority:** Core. **Readiness:** Ready now (barrier framing); usable, verify later (characterization of specific existing systems' limitations).

**Use in:** Aims page (barrier statement), significance (gap), innovation.

**Guardrail:** State precisely—generic phrasing like "improve robotic ultrasound" weakens the proposal. Frame existing limitations as a recurring gap, not a universal dismissal. See `project_brief.md` for the canonical barrier statement.

**Support path:** Barrier framing is baseline-defined. Characterization of specific prior systems' limitations needs primary literature confirmation.

---

### 1C. Contribution framing

**Claim:** The primary contribution is the closed-loop perception-control integration—not novel robot hardware, a deployment-ready system, or a clinical device. The platform is an experimental vehicle.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Innovation, aims page, oral defense.

**Guardrail:** If any draft foregrounds hardware design, mechanical novelty, or system-build milestones, the framing has drifted. See scope exclusions in `scope_and_non_goals.md`.

**Support path:** Baseline-defined claim. No external evidence needed—this is an internal framing commitment.

---

## 2. Significance and Motivation Claims

---

### 2A. Workforce–demand mismatch

**Claim:** Growth in ultrasound utilization has outpaced growth in the sonographer workforce. Exam volumes and open positions have risen faster than training program output, creating a structural bottleneck.

**Priority:** Core. **Readiness:** Usable, verify later. The claim references U.S. exams rising ~55% (2011–2021) vs. workforce growth of ~44%, with open positions outpacing graduates. Specific figures need primary-source confirmation.

**Use in:** Significance (lead motivation), aims page.

**Guardrail:** Present as evidence of a structural problem, not a crisis narrative. The committee will probe for precision.

**Support path:** Needs primary literature support. Specific statistics must be verified and cited before near-final proposal use.

---

### 2B. Access bottleneck—acquisition, not interpretation

**Claim:** Telemedicine can redistribute image interpretation, but the physical act of acquiring interpretable images remains the limiting step. Remote interpretation alone does not solve the access problem.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance, aims page, oral defense ("why not just use tele-interpretation?").

**Guardrail:** Acknowledge tele-interpretation's value; the point is that it does not remove the need for a physically skilled operator at the patient side.

**Support path:** Later literature citation still needed for proposal use, but the logical structure is sound and baseline-consistent.

---

### 2C. Operator dependence

**Claim:** Echocardiography is highly operator-dependent. Acquiring diagnostic-quality images requires navigating the probe between ribs, applying controlled forces across multiple degrees of freedom, and continuously adapting to patient respiration and cardiac motion while maintaining an acoustic window.

**Priority:** Core. **Readiness:** Ready now. Avoid comparative superlatives ("most operator-dependent") unless explicitly verified.

**Use in:** Significance, innovation setup.

**Guardrail:** The problem is supply and access, not sonographer competence.

**Support path:** Later literature citation still needed. Avoid unverified comparative claims.

---

### 2D. Operator strain and musculoskeletal injury

**Claim:** Sonographers experience high rates of work-related musculoskeletal pain and injury from sustained probe force and posture demands. This links workforce constraints to engineering design parameters.

**Priority:** Secondary. **Readiness:** Usable, verify later. Prevalence figures need primary-source confirmation.

**Use in:** Significance (supporting paragraph).

**Guardrail:** Supporting motivation only. Do not lead with it or overweight relative to workforce mismatch.

**Support path:** Needs primary literature support. Prevalence figures must be verified before proposal use.

---

### 2E. Geographic and demographic access disparities

**Claim:** Expert acquisition requirements restrict echocardiographic access in remote and underserved settings. The problem is structural and geographic, not purely equipment availability.

**Priority:** Secondary. **Readiness:** Usable, verify later. Strategic logic is well supported; specific geographic data should be confirmed.

**Use in:** Significance (one or two supporting sentences).

**Guardrail:** Keep brief and factual. Do not extend into health-policy claims the proposal cannot support.

**Support path:** Needs primary literature support. Geographic data should be verified before proposal use.

---

## 3. Why Robotics Is Necessary

---

### 3A. Physical interaction problem / counterfactual test

**Claim:** TTE acquisition is a physical interaction problem requiring probe positioning, force regulation, and acoustic impedance matching against a compliant, moving body surface. Software alone cannot manipulate the transducer, adjust insonation angle, or regulate contact force. Removing the robotic element reduces the project to a computational image-classification study—a fundamentally different contribution that loses the integrative BME identity.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Significance, innovation, oral defense ("why do you need a robot?").

**Guardrail:** The claim is that robotics is structurally necessary for this contribution, not that robotics is inherently superior to expert human operation.

**Support path:** Baseline-defined claim. The counterfactual argument is structural; no external citation needed for the logic itself.

---

### 3B. Telerobotic workflow precedent

**Claim:** Telerobotic probe-control platforms have established clinical precedent, including at least one FDA-cleared remote ultrasound probe manipulation system. This demonstrates that robotic probe control for ultrasound is a recognized, feasible approach—not a speculative concept.

**Priority:** Secondary. **Readiness:** Provisional. References the MELODY system and FDA 510(k) documentation. Regulatory statements are high-risk and must be verified against primary regulatory records before any use in proposal text.

**Use in:** Significance or innovation (brief plausibility reference), oral defense.

**Guardrail:** Establishes plausibility, not that the problem is solved. Robotic probe control is feasible; the open question is reliable closed-loop quality-driven acquisition.

**Support path:** High-priority verification needed. Regulatory details must be confirmed against primary FDA records before any proposal use.

---

### 3C. Active but not clinically mature frontier

**Claim:** Autonomous or semi-autonomous echocardiographic view acquisition is an area of active research with multiple recent prototypes but limited broad clinical validation. The field is mature enough to support a rigorous proposal and open enough that a genuine contribution is possible.

**Priority:** Secondary. **Readiness:** Usable, verify later. The strategic positioning is well supported, but specific claims about the maturity level of individual systems should be verified during literature work.

**Use in:** Significance (field-maturity summary), innovation.

**Guardrail:** Do not overclaim novelty ("no one has tried this") or dismiss existing work. Frame as "open frontier with promising but incomplete prior work."

**Support path:** Needs literature confirmation. System-specific maturity claims require verification during literature review.

---

## 4. Hypothesis-Aligned Claims

---

### 4A. Primary performance prediction

**Claim:** The closed-loop system should achieve diagnostic-quality views at rates comparable to relevant matched baseline conditions.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Aims page, approach (success criteria).

**Guardrail:** Use consistent comparison language throughout. Define the baseline per validation stage (e.g., manual acquisition at a defined skill level, or open-loop robotic acquisition). See `central_hypothesis.md` for the canonical comparison logic.

**Support path:** Baseline-defined claim. Derives directly from the central hypothesis; no external evidence needed for the claim itself.

---

### 4B. Robustness under perturbation

**Claim:** Closing the perception-control loop should produce greater robustness—better maintenance of acquired views under perturbation and less performance degradation across variable acquisition conditions—compared to less-integrated approaches.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Aims page, approach (perturbation experiments).

**Guardrail:** "Robustness" must be operationalized with specific metrics (e.g., maintenance duration under imposed perturbation, performance variance across conditions). Do not leave as a qualitative claim.

**Support path:** Baseline-defined claim. Needs methods-level operationalization during approach drafting (metric definitions, perturbation protocols).

---

### 4C. Perception-control integration is the scientific core

**Claim:** The scientific contribution centers on the integration between the perception component (real-time image-quality assessment) and the control component (adaptive force-pose adjustment). The value is in the coupling, not in either component alone.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Innovation, aims page.

**Guardrail:** This does not mean either component is trivial. It means the proposal's distinctive claim is about what happens when they are connected in a closed loop.

**Support path:** Baseline-defined claim. No external evidence needed—this is the project's own scientific framing.

---

## 5. Validation and Endpoint Claims

---

### 5A. Staged validation logic

**Claim:** The project follows a staged progression—computational/benchtop, phantom, healthy volunteer—moving from controlled to progressively realistic conditions without requiring clinical trial infrastructure.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach, aims page, oral defense.

**Guardrail:** Each stage must have its own success criteria and defined baselines. The committee will want to know what each stage tests and what constitutes passing.

**Support path:** Baseline-defined claim. Needs methods-level operationalization during approach drafting (per-stage criteria, baselines, pass/fail definitions).

---

### 5B. Engineering-scientific endpoints are appropriate

**Claim:** The project evaluates measurable acquisition outcomes—e.g., view quality scores, time-to-view, acquisition success rate, maintenance duration under perturbation, force regulation metrics—rather than downstream clinical outcomes. These are candidate engineering-scientific endpoints appropriate for the project's stage and scope; the specific metric set will be finalized during methods development.

**Priority:** Core. **Readiness:** Ready now.

**Use in:** Approach (endpoints), aims page, oral defense.

**Guardrail:** Acknowledge the chain from acquisition quality to clinical benefit, but the project measures the acquisition step. Clinical outcomes may appear in motivation but not as success criteria. See endpoint boundary in `scope_and_non_goals.md`.

**Support path:** Baseline-defined claim. Specific metric choices need methods-level development and literature grounding during approach drafting.

---

### 5C. Diagnostic quality is definable

**Claim:** "Diagnostic quality" for standard TTE views can be operationalized using criteria from clinical echocardiography guidelines, providing a meaningful and assessable benchmark.

**Priority:** Secondary. **Readiness:** Provisional. Specific operationalization (scoring rubrics, guideline references, inter-rater protocols) needs development during methods drafting.

**Use in:** Approach (metrics definition), oral defense.

**Guardrail:** Acknowledge subjective dimensions and explain how the project handles them. Do not pretend the metric is trivially objective.

**Support path:** Needs both literature support and methods-level operationalization. Scoring rubrics, guideline references, and inter-rater protocols must be developed during approach drafting.

---

## 6. Scope-Boundary Claims

These claims function primarily as guardrails. They are not argued positively but used to bound scope and pre-empt committee objections. For the canonical scope posture, see `scope_and_non_goals.md`.

---

### 6A. Limited view subset

**Claim:** The project targets a defined subset of standard TTE views, not the full echocardiographic exam.

**Priority:** Guardrail. **Readiness:** Ready now (as scope statement). Specific views to be named during aims development.

**Use in:** Aims page, approach, oral defense.

**Guardrail:** Name the target views explicitly in aims-facing documents. Leaving them abstract invites the committee to assume all views.

**Support path:** Guardrail claim; functions as a scope boundary. Specific view subset to be named in aims-facing documents.

---

### 6B. Shared autonomy, not full autonomy

**Claim:** The project investigates shared or bounded autonomy with human oversight. It does not propose fully autonomous, unsupervised operation.

**Priority:** Guardrail. **Readiness:** Ready now.

**Use in:** Aims page, approach, innovation, oral defense.

**Guardrail:** Use "closed-loop acquisition" or "shared autonomy" consistently. See `scope_and_non_goals.md` autonomy boundary.

**Support path:** Guardrail claim; functions as a scope boundary rather than an external factual claim.

---

### 6C. Not sonographer replacement

**Claim:** The motivation is extending access and reducing operator dependence under workforce constraints—not eliminating the sonographer role.

**Priority:** Guardrail. **Readiness:** Ready now.

**Use in:** Significance (explicit caveat), oral defense.

**Guardrail:** Frame as "augmenting," "extending," or "complementing." If any sentence could be read as replacement, rewrite.

**Support path:** Guardrail claim; functions as a scope boundary rather than an external factual claim.

---

### 6D. No clinical outcome or deployment claims

**Claim:** The project does not measure downstream clinical outcomes as a primary endpoint, and does not propose clinical deployment, regulatory submission, or translational workflow design.

**Priority:** Guardrail. **Readiness:** Ready now.

**Use in:** Approach (endpoint caveats), oral defense.

**Guardrail:** Clinical benefit may appear in motivation but not as a success criterion. If asked about translation, answer: "That is downstream of what this proposal evaluates." See `scope_and_non_goals.md`.

**Support path:** Guardrail claim; functions as a scope boundary rather than an external factual claim.

---

## 7. Claims to Avoid

Dangerous phrasings that should not appear in the proposal. Each creates a predictable attack surface.

| Phrasing | Why dangerous | Say instead |
|---|---|---|
| "Fully autonomous echocardiography" | Triggers scope, feasibility, and ethical objections | "Closed-loop acquisition under shared autonomy" |
| "Replace sonographers" / "eliminate operator dependence" | Invites ethics/workforce-politics pushback | "Extend diagnostic access," "reduce acquisition variability" |
| "Build a robot" / hardware-first framing | Triggers "gadget-building" failure mode | Center the perception-control integration as the contribution |
| "Improve patient outcomes" (as measured endpoint) | No outcomes data to support it | "Improve acquisition reliability and diagnostic quality" |
| "All views / all patients / all settings" | Overclaims scope | "A defined subset of standard TTE views" |
| "Solve the echocardiography access problem" | Not credible as a bounded qualifier contribution | "Address a specific technical barrier in the acquisition bottleneck" |
| "Novel robot" / "our robotic platform" (as innovation) | Implies hardware design is the contribution | Describe platform matter-of-factly; center on closed-loop integration |
| "Clinically ready" / "deployment-ready" | Project is staged validation, not a translational program | "Validated under progressively realistic conditions" |

---

## 8. Framing Principles and Committee Strategy Notes

These are not reusable proposal claims in the same sense as the entries above. They are strategic heuristics drawn from rubric analysis and project reasoning that should influence how claims are deployed.

---

### 8A. Defensible motivation over impressive technology

A proposal grounded in a well-documented, quantifiable need is harder for a committee to attack than one leading with technical novelty. Lead with motivation, not technique.

Consistent with `committee_rubric.md`.

---

### 8B. One crisp barrier, not diffuse ambition

Proposals organized around a single well-defined barrier score better than those addressing multiple loosely connected problems. Every section should trace back to the barrier in §1B.

Consistent with `committee_rubric.md`.

---

### 8C. Science, not product development

Aims test hypotheses, not construction milestones. The committee's distinguishing question is "what is the hypothesis?" not "what will you build?" Frame accordingly.

Consistent with `committee_rubric.md`.

---

### 8D. Distinctness from dissertation

The qualifier demonstrates breadth of independent scientific reasoning. Be prepared to articulate how the qualifier topic differs in problem domain, methods, or scientific question from active dissertation work.

Consistent with `rutgers_qual_rules.md`.

---

### 8E. Graceful degradation as a generalizability defense

If the committee challenges generalizability (e.g., obese patients, atypical anatomy), pivot to the system's capacity to detect confidence drops and flag for human intervention—rather than claiming universal success. This only works if the proposal already acknowledges bounded scope.

**Note:** This is an oral-defense tactic, not a source-grounded reusable claim. Specific control-theoretic details supporting graceful degradation will need development during approach drafting.

---

## 9. Maturity and Support-Status Summary

Quick-reference overview. For detailed readiness and support-path notes, see individual entries above.

| Claim category | Priority | Readiness | Support path summary |
|---|---|---|---|
| Hypothesis / barrier / contribution (§1) | Core | Ready now | Baseline-defined; no external evidence needed for the claims themselves |
| Workforce–demand mismatch (§2A) | Core | Usable, verify later | Needs primary literature; specific statistics must be verified |
| Acquisition bottleneck (§2B) | Core | Ready now | Later literature citation needed |
| Operator dependence (§2C) | Core | Ready now | Later literature citation needed; avoid unverified comparative claims |
| Operator strain/injury (§2D) | Secondary | Usable, verify later | Needs primary literature; prevalence figures must be verified |
| Geographic disparities (§2E) | Secondary | Usable, verify later | Needs primary literature; geographic data must be verified |
| Physical interaction / counterfactual (§3A) | Core | Ready now | Baseline-defined; structural argument |
| Telerobotic precedent (§3B) | Secondary | Provisional | High-priority verification; regulatory details must be confirmed against primary records |
| Active frontier (§3C) | Secondary | Usable, verify later | Needs literature confirmation; system-specific maturity claims require verification |
| Hypothesis predictions (§4A–B) | Core | Ready now | Baseline-defined; 4B needs methods-level operationalization |
| Perception-control integration (§4C) | Core | Ready now | Baseline-defined |
| Staged validation (§5A) | Core | Ready now | Baseline-defined; needs methods-level operationalization |
| Engineering-scientific endpoints (§5B) | Core | Ready now | Baseline-defined; metric choices need methods-level development |
| Diagnostic quality operationalization (§5C) | Secondary | Provisional | Needs both literature support and methods-level operationalization |
| Scope-boundary claims (§6) | Guardrail | Ready now | Guardrail claims; function as scope boundaries |
| Claims to avoid (§7) | Guardrail | Ready now | Standing reference |

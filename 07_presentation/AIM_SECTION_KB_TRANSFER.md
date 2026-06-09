# Aim Section KB Transfer

Purpose: preserve the cross-aim planning decisions made while outlining Section 06 so Sections 07 and 08 do not become fresh starts. Use this before drafting the Aim 2 and Aim 3 outline/plan documents.

This document is a planning guide, not a scientific source. For claims, endpoints, methods, and citations, defer to:

- `04_proposal_development/outlines/final_proposal_reviewer_citations.md`
- `07_presentation/PROJECT_BRIEF.md`
- `07_presentation/ADVISOR_FEEDBACK.md`
- `07_presentation/outlines/06_outline.md`

## Citation Governance

When drafting Aim 2 or Aim 3 outlines and slides, any claim, phrase, or factual framing that depends on a cited claim in `04_proposal_development/outlines/final_proposal_reviewer_citations.md` must carry the existing proposal reference number(s) to the slide where that claim appears. Use the proposal citation numbers exactly as given; do not invent new references or silently generalize citation-bearing proposal claims into uncited slide text.

If the citation-bearing version is too detailed for a clean main-slide citation, either simplify the visible slide language to framing already established by prior slides, or flag the detailed cited version for speaker notes, backup, or a later Aim slide.

## Binding Architecture Decision

Aim 1, Aim 2, and Aim 3 should all use the same six main slide titles in the same order. The main titles are fixed. Differentiation comes from subtitles, slide thesis, visuals, and content.

The fixed aim-section formula is:

1. **What This Aim Tests**
2. **Why This Test Is Necessary**
3. **Experimental System**
4. **Study Design and Comparators**
5. **Endpoints and Decision Rules**
6. **Expected Outcomes and Fallback Logic**

Each aim section may have its own section divider before these six content slides. The six-slide formula applies to the content slides, not necessarily to the divider.

The reason for this decision is practical and rhetorical:

- It reduces start-up cost when drafting Sections 07 and 08.
- It gives the committee a pattern they can learn during Aim 1.
- It keeps each aim framed as a test with an interpretation rule, not as a build sequence.
- It prevents the later aims from drifting into unstructured methods dumps.

## Narrative Rhythm

All aim sections should follow the same reasoning arc:

> Question -> necessity -> system -> comparison -> decision rule -> interpretation

This rhythm is more important than identical visual design. The committee should feel the same intellectual structure each time, but the slide layouts may differ.

## Fixed Slide Jobs

### 1. What This Aim Tests

Contains:

- Formal aim statement.
- Core engineering or scientific question.
- What the aim is and is not intended to establish.
- One clear dependency this aim tests for the downstream proposal.

Avoid:

- Detailed methods.
- Full endpoint lists.
- Defensive scope explanations.
- Backup-style sub-hypothesis expansions.

The subtitle should be phrased as the aim-specific question.

### 2. Why This Test Is Necessary

Contains:

- Rationale.
- Hidden risk or unresolved assumption.
- Why the previous section or previous aim is insufficient.
- The reason this aim must be performed before the broader claim can be accepted.

Avoid:

- Turning this into background literature review.
- Repeating the field-wide gap already covered in Background and Innovation.
- Previewing all contingencies.

The subtitle should name the unresolved assumption in plain language.

### 3. Experimental System

Contains:

- Substrate, hardware, signal, controller, phantom, disturbance platform, or workflow needed to understand the experiment.
- Inputs and outputs.
- What is fixed versus what is under test.
- Any inherited element from the prior aim.

Avoid:

- Full comparator logic.
- Statistical tests.
- Long protocol detail.
- Dataset or architecture detail unless essential to understand the system.

This is usually one of the visual-heavier slides.

### 4. Study Design and Comparators

Contains:

- Arms, matched conditions, starts, randomization, disturbance conditions, or staged design.
- Which contrast isolates the aim's central claim.
- Controls and baseline arms.
- What each comparator can and cannot answer.

Avoid:

- Detailed endpoint thresholds.
- Full statistical machinery.
- Overloading with expected outcomes.

This slide should answer: "How does this design attribute the result?"

### 5. Endpoints and Decision Rules

Contains:

- Primary endpoint or primary endpoint family.
- Supporting endpoints and guardrails.
- Benchmarks of success.
- Statistical or interpretation rules at the level needed for an oral proposal.
- How failures, timeouts, aborts, or missing quality are counted.

Do include statistical logic here, but keep it at the outline level. The main deck should not read like a statistics textbook, but each aim needs to show that the result will be judged by a pre-specified rule.

Avoid:

- Full model specification unless it is conceptually necessary.
- Numeric overload.
- Backup-level independent-unit detail unless the slide would otherwise be ambiguous.

This slide is the rigor slide for each aim.

### 6. Expected Outcomes and Fallback Logic

Contains:

- Expected result.
- What a positive result means.
- What a partial or negative result means.
- Pre-committed fallback or narrowing logic.
- Transition to the next section or overall conclusion.

Avoid:

- Catastrophe framing.
- Excessive failure branches.
- New methods.
- Re-litigating already stated scope.

This slide should make the aim feel scientifically useful regardless of outcome.

## Cross-Aim Title And Subtitle Rule

The main titles stay exactly the same across aims. Use subtitles for differentiation.

Good subtitle pattern:

- Aim 1: "Can the runtime score function as a control signal, not just a classifier?"
- Aim 2: "Can the qualified signal guide bounded diagnostic-view attainment?"
- Aim 3: "Can integrated force-pose control maintain and recover views under disturbance?"

The subtitle may be a question, a thesis fragment, or a concise aim-specific claim. It should not become a second main title.

## Aim 1 As Template

Aim 1 established the template:

- Treat the aim as a test of a prerequisite assumption.
- Keep the formal aim and central question on Slide 1.
- Use Slide 2 to expose the hidden risk.
- Use Slide 3 for the system.
- Use Slide 4 for design/comparator logic.
- Use Slide 5 for endpoints, validity checks, and statistical or interpretation rules.
- Use Slide 6 for pass/narrow/stop logic and the handoff.

Transfer the architecture, not the exact visual density. Aim 1 has signal-definition and endpoint-framework slides as the visual-heavy pair. Aim 2 and Aim 3 may have different visual-heavy slides.

## Cross-Aim Claim Discipline

### Keep The Runtime Signal Separate From Diagnostic Quality

Across all aims:

- The runtime signal drives controller action and stopping logic.
- Independent blinded readers judge diagnostic adequacy.
- Scalar-high but quality-low cases are failures or guardrail violations, not successes.

Do not let any aim imply that the score grades its own success.

### Preserve The Dependency Chain

Aim 1 qualifies the signal.

Aim 2 tests the first closed-loop consequence under static controlled conditions.

Aim 3 tests whether that capability persists under disturbance and increasing realism.

Each aim should inherit only what the prior aim has earned. If an assumption is inherited, name the gate or re-confirmation briefly.

### Keep Scope Honest But Not Defensive

The capture-basin/local-refinement issue is important, but it should not dominate every aim.

- Background and Innovation should not foreground the capture-basin defense.
- Aim 1 produces the local pose-response envelope and capture basin.
- Aim 2 introduces and defends the bounded near-view-start assumption in the main deck.
- Aim 3 states that maintenance and recovery are tested within the attained-view/capture-basin regime.
- Deep "80 percent versus 20 percent" defense belongs in backup and rehearsal.

### Keep Force In The Correct Aim

Aim 1:

- Force is logged as a validity condition.
- Force is not an active control variable or endpoint.

Aim 2:

- Force becomes the integration variable for static attainment.
- The primary contrast is integrated control versus pose-only image feedback.

Aim 3:

- Force-pose integration carries the main disturbance, maintenance, and recovery claim.

### Keep Statistics Visible But Compressed

Advisor feedback says to push statistical detail to backup, not to omit rigor.

Main-deck aim outlines should include:

- Pre-specified primary contrast.
- Primary endpoint.
- Success or decision rule.
- Confidence interval, model family, or statistical test only as much as needed to show rigor.
- Failed-trial accounting.

Backup should hold:

- Full model details.
- Independent-unit definitions.
- Sensitivity analyses.
- Threshold sweeps.
- Numeric thresholds and exact decision rules when too dense for the main path.

## Aim 2 Planning Transfer

Section 07 should use the same six content titles.

### Aim 2: What This Aim Tests

Likely subtitle:

*Can the qualified signal guide bounded diagnostic-view attainment?*

Core job:

- State the Aim 2 formal aim.
- Ask whether the Aim 1 signal can guide local attainment.
- Ask whether adaptive force coupling adds a static-attainment benefit over pose-only image feedback.
- Clarify that Aim 2 tests static attainment, not disturbance robustness or global chest search.

Must include:

- Inherits qualified Aim 1 signal.
- Focuses on selected TTE views.
- Separates controller attainment from diagnostic quality.

### Aim 2: Why This Test Is Necessary

Likely subtitle:

*A qualified signal does not yet prove closed-loop acquisition.*

Core job:

- Explain why Aim 1 signal qualification is necessary but insufficient.
- Introduce the claim that diagnostic-quality acquisition requires co-regulation of pose and contact force.
- Explain why a static phantom gives attribution before dynamic disturbance is added.
- Name the force-coupling question without overpromising.

Hidden risk:

- The signal may be control-ready but still fail to produce reliable attainment.
- Pose-only image feedback may match integrated control, meaning force coupling adds no static benefit.
- High runtime score may not correspond to blinded diagnostic adequacy.

### Aim 2: Experimental System

Likely subtitle:

*A static TTE phantom tests bounded image-guided force-pose attainment.*

Core job:

- Show the static adult TTE training phantom and robot/probe setup.
- Show matched randomized start poses inside the Aim 1 capture basin.
- Explain scripted movement to local search region, not global window-finding.
- Show how the controller consumes the temporally aggregated Aim 1 signal and force/wrench information.
- Name that the actuator/control-execution latency leg is measured here, complementing Aim 1's sensor-to-signal latency.

Must include:

- Starts are bounded and matched.
- The same hardware and safety limits apply across arms.
- Active force regulation happens only within the safety envelope.

### Aim 2: Study Design and Comparators

Likely subtitle:

*Four matched arms isolate the added value of adaptive force coupling.*

Core job:

- Present the four arms:
  - Integrated image-guided pose + adaptive force control.
  - Pose-only image feedback.
  - Force-only stabilization.
  - Open-loop scripted scanning.
- Make integrated versus pose-only the primary contrast.
- Explain that both image-feedback arms share pose refinement; only the integrated arm allows image-quality-modulated force.
- Explain matched start-pose blocks and balanced views.
- Keep no-image arms as floor/reference arms, not the central claim.

Must include:

- Runtime signal drives control and stopping only in perception arms.
- Signal is logged for all arms as common yardstick.

### Aim 2: Endpoints and Decision Rules

Likely subtitle:

*Attainment succeeds only if speed and signal crossing preserve diagnostic quality.*

Core job:

- Define primary endpoint: attainment success rate.
- Define supporting endpoint: time-to-view.
- Define diagnostic-quality guardrail: blinded adequacy at attainment.
- Include contact-force behavior and repeatability as secondary/safety descriptors.
- State the primary decision rule: integrated-minus-pose-only effect must clear the pre-specified minimum meaningful difference.
- State failed-trial accounting: timeouts and force-safety aborts remain in the denominator.

Must include:

- Controller attainment and diagnostic quality are separate.
- Sustained threshold crossing, not a single best frame.
- Blinded readers and view-specific criteria.

Backup:

- Exact threshold `s*` sensitivity.
- Minimum meaningful difference details.
- Matched-block statistical model.
- Power/independent-unit detail.

### Aim 2: Expected Outcomes and Fallback Logic

Likely subtitle:

*Aim 2 establishes a force-coupling benefit, narrows to pose refinement, or exposes proxy failure.*

Core job:

- Expected positive result: integrated control improves static attainment over pose-only while preserving diagnostic quality.
- If pose-only matches integrated: no demonstrated static force-coupling benefit; narrow claim to image-guided pose refinement and pass force-coupling question to Aim 3.
- If runtime signal crosses threshold but blinded quality fails: control-proxy failure.
- If signal re-confirmation fails on phantom: inherited Aim 1 fallback.
- Transition to Aim 3: attainment alone does not prove maintenance or recovery under disturbance.

## Aim 3 Planning Transfer

Section 08 should use the same six content titles.

### Aim 3: What This Aim Tests

Likely subtitle:

*Can integrated force-pose control maintain and recover diagnostic-quality views under disturbance?*

Core job:

- State the Aim 3 formal aim.
- Ask whether integrated control improves maintenance, recovery, and degradation under disturbance relative to pose-only image feedback.
- Clarify that Aim 3 tests the main robustness/integration claim.
- Frame volunteer work as staged feasibility, not clinical validation.

Must include:

- Aim 3 begins after a view is attained.
- Primary claim is maintenance and recovery, not first acquisition.

### Aim 3: Why This Test Is Necessary

Likely subtitle:

*Static attainment does not prove robustness once the acoustic window moves.*

Core job:

- Explain why reaching a view is insufficient.
- Distinguish holding a fixed pose from tracking a moving acoustic window.
- Explain why respiration, coupling drift, and imposed loss make force-pose integration more demanding.
- Name prior work's limitation: reaching views and stopping, with maintenance/recovery under disturbance left open.

Hidden risk:

- Integrated control may attain views but fail to hold or recover them.
- Pose-only image feedback may match integrated control under disturbance.
- The signal operating point may shift once the window moves.

### Aim 3: Experimental System

Likely subtitle:

*A motion phantom and exploratory volunteer stage test increasing realism.*

Core job:

- Show the programmable motion phantom.
- Identify committed core disturbance: respiratory motion.
- Include severity sweep, irregular breathing, and imposed-loss event for recovery.
- Mention optional rib-like shadowing, restricted-window geometry, and coupling-loss modules only if reproducible.
- Show exploratory healthy-volunteer stage separately and boundedly.

Must include:

- Volunteer stage is descriptive/exploratory.
- Operator places probe near window before handoff.
- No robot-imposed loss in volunteers.
- Natural breathing only in volunteers.
- No claim of clinical validation.

### Aim 3: Study Design and Comparators

Likely subtitle:

*Disturbance trials compare integrated control against pose-only feedback.*

Core job:

- Explain phantom trials begin from attained in-basin views.
- Apply controlled disturbance while maintenance/recovery are logged.
- All four Aim 2 arms can run on phantom under disturbance.
- Primary contrast remains integrated versus pose-only image feedback.
- Open-loop and force-only arms are floor references.
- Volunteers use only integrated and pose-only arms.

Must include:

- Same safety floor, force cap, and abort criteria across arms.
- Aim 1 operating point and capture basin are re-validated under respiratory motion before Aim 3 and volunteer use.
- Runtime signal still does not judge diagnostic quality.

### Aim 3: Endpoints and Decision Rules

Likely subtitle:

*Maintenance duration and recovery are judged with diagnostic-quality and safety guardrails.*

Core job:

- Define lead primary endpoint: maintenance duration above threshold with blinded diagnostic-quality confirmation.
- Define supporting recovery endpoints: recovery success and recovery time.
- Include severity-dependent degradation.
- Include force-safety behavior as within-bounds constraint.
- State time-to-event interpretation at a high level.
- State that trials preserve denominators and non-recoveries are retained.

Must include:

- Maintenance cannot reward holding a bad view.
- Scalar-high, quality-low segments count as failures.
- Volunteer analysis is descriptive and participant-level.

Backup:

- Kaplan-Meier/shared-frailty model.
- Restricted mean survival time.
- Censoring rules.
- Recovery endpoint details.
- Safety/comfort details.

### Aim 3: Expected Outcomes and Fallback Logic

Likely subtitle:

*Aim 3 supports disturbance-tolerant integration or narrows the robustness claim.*

Core job:

- Expected positive result: integrated arm maintains longer, recovers faster, and degrades less as disturbance severity increases.
- Low-severity match with divergence at higher severity is consistent with the hypothesis.
- Pose-only match means no demonstrated force-coupling advantage under tested disturbance.
- If optional modules fail reproducibility, report them as unbuilt and keep the respiratory core claim.
- If the signal fails re-confirmation, follow inherited Aim 1 fallback.
- Volunteer results remain feasibility/descriptive even if favorable.

## Visual Transfer Rules

Do not force identical layouts across aims. Force identical slide jobs.

Recommended likely visual-heavy slides:

Aim 1:

- Experimental System: signal definition.
- Endpoints and Decision Rules: four-property framework.

Aim 2:

- Experimental System: phantom/robot/local-search workflow.
- Study Design and Comparators: four-arm comparator design.
- Endpoints and Decision Rules may also be visually strong if needed.

Aim 3:

- Experimental System: motion phantom plus staged volunteer pathway.
- Endpoints and Decision Rules: maintenance/recovery timeline or time-to-event schematic.
- Study Design and Comparators may also be visually strong if needed.

Avoid:

- Redrawing the full closed-loop concept figure in every aim.
- Turning every aim into a giant table.
- Using dense statistics tables on the main path.
- Repeating the non-replacement disclaimer.

## Backup Placement

Likely backups to preserve or prepare:

- Threshold sensitivity sweep.
- Observability / active-sensing explanation.
- Signal-validity disentanglement.
- Scalar sufficiency and what information is lost.
- Capture basin and "local refinement versus acquisition" response.
- Derivative-free versus gradient/RL controller choice.
- View rationale, especially why PSAX.
- Detailed statistical models and independent units.
- Volunteer safety and representativeness.
- Wrong-window/local-optimum failure case.

Backup should support Q&A, not carry the main narrative.

## Planning Checklist For Sections 07 And 08

Before locking each future outline, check:

- Are the six fixed main titles used exactly?
- Does each slide have one committee-facing job?
- Does the subtitle differentiate the aim without replacing the main title?
- Is the rationale slide exposing a hidden risk, not repeating background?
- Is the system slide explaining the substrate/workflow before comparators?
- Is the comparator slide isolating attribution?
- Does the endpoint slide include statistical or interpretation rules?
- Are diagnostic-quality judgments separated from runtime-signal success?
- Are failed trials, aborts, non-recoveries, or quality failures counted honestly?
- Are detailed statistics, numeric thresholds, and sensitivity analyses in backup?
- Is capture-basin scope stated where needed without becoming defensive?
- Does the fallback slide explain what each outcome means scientifically?
- Does the transition preserve the dependency chain into the next aim or conclusion?

## Working Principle

The aim sections should feel consistent without feeling copied. The audience should recognize the same reasoning framework three times:

1. What claim is being tested?
2. Why does that test matter now?
3. What system makes the test possible?
4. What comparison isolates the claim?
5. What rule decides the outcome?
6. What does each outcome mean?

That is the transferable structure. The subtitles and visuals carry the aim-specific life.

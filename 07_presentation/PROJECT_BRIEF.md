# Project Brief

## Deck purpose

Develop a formal approximately 40-minute qualifying examination presentation based on the written doctoral research proposal.

The deck should present the project as a committee-facing scientific and engineering argument rather than as a direct summary of the proposal. Its recurring logic should be:

**problem → gap → innovation → testable hypothesis → specific aims → experimental approach → expected outcomes and contingencies → impact**

The presentation should explain why the proposed work is significant, what remains unresolved in the current field, how each aim tests a defined part of the central hypothesis, and what can be concluded under both positive and negative outcomes.

## Audience

The primary audience is the qualifying examination committee and other faculty attendees.

The presentation should assume general familiarity with biomedical engineering research, experimental design, ultrasound, and control concepts, but it should not assume detailed familiarity with:

- Robotic transthoracic echocardiography
- Runtime image-quality scoring
- Force-pose control
- The specific prior systems discussed in the proposal
- The proposed experimental comparisons and decision rules

Technical concepts should therefore be explained clearly before methodological detail is introduced. The deck should remain rigorous enough for committee evaluation without requiring the audience to have read the written proposal immediately beforehand.

## Desired slide count

Do not set a fixed slide count during the initial planning stage.

The deck should be developed as a **40-minute presentation**, with the number of slides determined by the amount of visual and explanatory content required for each section. Section timing and narrative clarity should guide slide development rather than a predetermined slide target.

Aim for a rehearsed main-deck duration of approximately **37–38 minutes** to preserve a small timing buffer.

Detailed statistical, protocol, safety, and implementation material should be placed in supplementary slides when it is not essential to understanding the primary scientific argument.

## Core message

Existing robotic ultrasound, image-quality assessment, and force-control capabilities demonstrate important individual components of robotic TTE acquisition. However, it remains unclear whether a characterized image-derived signal can drive an integrated force-pose controller that attains, maintains, and recovers independently judged diagnostic-quality TTE views under realistic disturbance.

The proposed work addresses this gap sequentially:

1. **Aim 1:** Determine whether the image-derived feedback signal is sufficiently timely, stable, graded, and pose-informative for runtime control.
2. **Aim 2:** Determine whether that signal can guide bounded attainment of selected diagnostic-quality TTE views and whether adaptive force coupling improves static attainment.
3. **Aim 3:** Determine whether integrated force-pose control improves view maintenance and recovery under respiratory and other controlled disturbances.

The intended contribution is not a deployable autonomous echocardiography system. It is an acquisition-side foundation for future supervised shared-autonomy studies: a characterized runtime signal, an externally judged controller, and a measured account of controller behavior under disturbance.

## Required content

The main deck should follow the formal structure below. The section blocks are intentionally not assigned a fixed number of slides at this stage.

For each section, slide development should identify:

- The one main idea of each slide
- The audience takeaway
- The most effective supporting visual
- The source material from the proposal
- Whether detailed material belongs in the main deck or supplementary section

### 1. Title slide

**Main purpose**

Introduce the project and presenter.

**Required information**

- Final approved project title
- Presenter name
- PhD advisor or advisors
- Department and institution
- Qualifying examination term and date

**Opening delivery**

Use the title slide to provide a brief one-sentence orientation to the project before beginning the formal background.

State the central contribution in one sentence, for example: "This work tests whether a characterized image-quality signal can serve as a real-time control signal for robotic echocardiographic acquisition." Reuse this same line on the Specific Aims slide, since it doubles as a plain-language statement of the hypothesis (advisor feedback F1 #1; see `ADVISOR_FEEDBACK.md`).

**Unresolved items**

The final approved title, advisor listing, and examination date should be inserted only after they are confirmed.

---

### 2. Outline / Table of Contents

**Main idea**

Provide a clear roadmap for the presentation.

**Audience takeaway**

The committee should immediately understand the organization of the talk and how the three aims fit within the larger argument.

**Recommended section labels**

1. Background & Significance
2. Innovation
3. Central Hypothesis and Specific Aims
4. Aim 1: Runtime Signal Qualification
5. Aim 2: Diagnostic-View Attainment
6. Aim 3: Maintenance and Recovery
7. Overall Impact and Future Directions

Do not list every methodological subsection on the outline slide.

---

### 3. Background & Significance

**Approximate speaking time**

Approximately 8–10 minutes, subject to rehearsal.

**Narrative function**

Build a funnel from the broad clinical need to the precise engineering gap.

#### 3.1 Clinical importance of TTE

**Main idea**

Transthoracic echocardiography is a frontline cardiac-imaging modality used across acute and routine care.

**Audience takeaway**

The acquisition of diagnostic-quality TTE views is clinically important and remains necessary even as interpretation tools improve.

**Likely visual direction**

A simple clinical-context or workflow visual showing bedside TTE acquisition and its role in cardiac imaging.

**Proposal source**

Specific Aims opening; Background & Significance opening.

#### 3.2 Acquisition as an active control problem

**Main idea**

High-quality TTE acquisition requires continuous operator regulation of probe pose, contact force, acoustic coupling, and acoustic-window access on a moving and compliant chest wall.

**Audience takeaway**

The challenge is not merely positioning an ultrasound probe once; it is continuously managing a coupled perception-and-control task.

**Likely visual direction**

A probe–chest-wall schematic identifying pose, force, acoustic coupling, ribs, respiratory motion, and cardiac motion.

**Proposal source**

Specific Aims opening; Background & Significance paragraph 1.

#### 3.3 Workforce and access significance

**Main idea**

Operator dependence becomes an access bottleneck under sonographer shortages, elevated vacancies, and work-related strain.

**Audience takeaway**

Acquisition-side assistance could expand access and support trained sonographers without implying replacement.

**Likely visual direction**

A restrained workforce/access graphic using only proposal-supported statistics.

**Proposal source**

Specific Aims opening; Background & Significance paragraph 1; cited workforce sources.

#### 3.4 Current state of the field

**Main idea**

The field has demonstrated important capabilities, but they are distributed across different systems and evaluation settings.

**Organize prior work by capability**

- Robot-mediated probe manipulation
- Runtime AI guidance
- Image-driven pose control
- Force-aware robotic ultrasound
- Cardiac robotic-view acquisition
- Respiratory-motion compensation

**Audience takeaway**

The proposed project does not begin from an empty field; it addresses an unresolved integration and evaluation problem.

**Likely visual direction**

A capability matrix showing which prior research classes demonstrate manipulation, image feedback, force control, attainment, independent diagnostic evaluation, maintenance, and disturbance recovery.

**Proposal source**

Background & Significance paragraphs 2–5; selected prior-art references.

#### 3.5 Unresolved gap

**Main idea**

Existing systems do not jointly establish that:

1. The driving image signal is control-ready.
2. The acquired view satisfies an independent diagnostic standard.
3. The integrated system can maintain or recover the view under realistic transthoracic disturbance.

**Audience takeaway**

The missing contribution is not component invention alone, but characterized, externally evaluated, disturbance-tested runtime integration.

**Likely visual direction**

A three-part gap diagram that transitions directly into the Innovation section.

**Proposal source**

Background & Significance gap language; opening of Innovation.

---

### 4. Innovation

**Approximate speaking time**

Approximately 2–3 minutes, subject to rehearsal.

**Narrative function**

Explain what the project does differently rather than repeating the literature review.

#### Innovation 1: Image quality as a characterized control signal

The project evaluates the image-derived signal according to properties required for control:

- Latency
- Stability
- Graded response to coupling degradation
- Local pose-response structure

#### Innovation 2: External diagnostic-quality evaluation

The runtime signal drives the controller, while independent blinded readers judge whether the acquired view is diagnostically adequate.

This separation prevents the controller from defining and grading its own success.

#### Innovation 3: Maintenance and recovery as measured outcomes

The project moves beyond view attainment by directly measuring:

- Maintenance duration
- Recovery success
- Recovery time
- Performance degradation as disturbance severity increases

**Audience takeaway**

The novelty lies in the qualified signal, the external diagnostic standard, and the disturbance-tested maintenance claim.

**Likely visual direction**

A concise three-part innovation framework tied directly to Aims 1–3.

**Proposal source**

Innovation section; central-contribution language from Specific Aims.

---

### 5. Central Hypothesis and Specific Aims Overview

**Approximate speaking time**

Approximately 2–3 minutes, subject to rehearsal.

**Section role**

Keep this section as a tight hinge between Innovation and the per-aim deep dives:

1. Section divider
2. Central hypothesis
3. Specific aims as sequenced tests

The section should convert the Innovation section into a formal scientific argument: the loop is now a hypothesis, and the aims are the sequence of tests. It should not expand the proposal, defend the view set, preview detailed methods, or introduce backup-style contingency logic.

**Central hypothesis**

The main hypothesis slide should answer one question directly: "What is the central hypothesis?"

Use one clean, recitable sentence that preserves the written proposal's two linked mechanisms:

1. A characterized image-quality signal guides bounded pose refinement to attain the selected views.
2. Adaptive force-pose regulation improves view maintenance and recovery under disturbance, relative to pose-only image feedback.

Main-slide wording (shipped on Slide 13):

> Within a closed-loop robotic architecture, a characterized image-quality signal can guide bounded pose refinement to attain selected diagnostic-quality TTE views from controlled near-view starts, while adaptive force-pose regulation improves view maintenance and recovery under disturbance relative to pose-only image feedback.

This refines the earlier draft wording on two faithful points: "characterized" (not "validated"), matching the written proposal's own central hypothesis, the preceding slides, and the Slide 12 divider's "qualify the signal," and avoiding any implication that Aim 1's result is already established; and the restored "maintenance and recovery … relative to pose-only image feedback," since recovery and the comparator are both in the written central hypothesis and the divider already promises "hold and recover." The advisor's "validated" four-sub-hypothesis framing stays in the backup slide. "Controlled near-view starts" remains in the sentence as honest scope, but the capture-basin defense is not explained here.

**Presentation format (confirmed)**

Present the central hypothesis as one sentence with light cobalt emphasis on exactly the two coupled control variables, "characterized image-quality signal" and "adaptive force-pose regulation"; everything else, including the "controlled near-view starts" scope, stays in neutral ink. Keep the advisor's alternate framing, a single central statement plus four sub-hypotheses mapped one-to-one to the three aims, as spoken elaboration and as a backup slide, since the committee is expected to probe the scientific-hypothesis framing directly. See the decisions log in `ADVISOR_FEEDBACK.md` and Feedback 2 Q14.

Do not include a standalone objective block, central contribution banner, view rationale, detailed capture-basin defense, full sub-hypothesis list, or formal signal notation on the main hypothesis slide.

**Aim sequence**

Treat the aims as tests of the hypothesis, not just as build phases:

- **Aim 1 tests:** whether the image-quality signal is timely, stable, graded, and locally pose-informative enough for runtime control.
- **Aim 2 tests:** whether that signal supports bounded diagnostic-view attainment and whether adaptive force improves static attainment over pose-only feedback.
- **Aim 3 tests:** whether integrated force-pose control improves maintenance and recovery under disturbance over pose-only feedback.

Use "Aim tests" language rather than "Aim hypotheses" on the main slide, so the slide does not look like a second hypothesis framework.

Include only one high-level negative-result line if needed: each aim narrows where the claim holds.

**Audience takeaway**

The committee should leave Section 05 with the scientific spine of the proposal: one central hypothesis, then three ordered tests that determine where that hypothesis holds.

**Likely visual direction**

Use mostly text with restrained structure. Slide 13 is text-forward: one large hypothesis sentence, hand-broken into lines that expose the two mechanisms, with cobalt on just the two control-variable phrases. Slide 14 should use a clean three-column or horizontal reading structure for Aim 1 -> Aim 2 -> Aim 3 as tests. Do not redraw the closed-loop concept figure or add view anatomy graphics here.

**Proposal source**

Specific Aims objective, central hypothesis, rationale, aim summaries, and central-contribution paragraph; advisor scientific-hypothesis framing in `ADVISOR_FEEDBACK.md` Q14/Q15; updated Section 05 planning in `99_archive/raw_dumps/6-8/05_outline.md`.

---

### 6. Per-aim deep dives

Each aim should use a consistent committee-facing internal structure:

1. Aim statement
2. Scientific or engineering question
3. Rationale
4. Experimental system and approach
5. Comparator or study design
6. Primary endpoints and benchmarks of success
7. Expected results
8. Potential problems and alternatives
9. Statistical analysis or interpretation rules
10. Transition to the next aim

This template should provide consistency without forcing all aims into the same number of slides or the same methodological depth.

---

### 6.1 Aim 1: Runtime Signal Qualification

**Approximate speaking time**

Approximately 6–7 minutes, subject to rehearsal.

**Aim statement**

Establish a control-relevant image-quality feedback signal and pose-response envelope for runtime TTE acquisition.

**Central question**

Can the image-derived score function as a reliable runtime control signal rather than only as an offline classifier or operator-guidance output?

**Core signal concept**

The runtime scalar combines:

- Confidence that the target view is present
- Estimated adequacy of that target view

The signal should remain low when the image is the wrong view, when the correct view is inadequate, or when acoustic coupling deteriorates.

**Primary characterization properties**

- Sensor-to-formed-signal latency and update rate
- Stability under held conditions
- Graded response to controlled coupling loss
- Local response to bounded pose offsets

**Experimental components**

- Offline evaluation using annotated echocardiographic datasets
- Benchtop latency and stability testing
- Controlled coupling-degradation experiments
- Controlled pose-offset experiments
- Comparisons against simpler baseline signals

**Expected output**

Aim 1 should produce:

- A selected runtime operating point
- A control-eligible operating envelope
- A bounded capture basin for local refinement
- A decision about the appropriate downstream controller form

**Major contingencies**

- Weak agreement with expert adequacy ratings may narrow the target-view subset.
- Weak local pose-response structure may require a bounded scripted sweep rather than continuous-ascent language.
- No usable pose-response range would withdraw the image-guided runtime-control claim rather than allowing Aim 2 to inherit an unsupported assumption.

**Audience takeaway**

Aim 1 explicitly tests the signal properties that later controller experiments would otherwise assume.

**Likely visuals**

- Signal-definition diagram
- Offline/benchtop characterization workflow
- Four-property control-readiness framework
- Decision-gate or fallback diagram

**Proposal source**

Aim 1 in Specific Aims; full Aim 1 Approach section.

---

### 6.2 Aim 2: Diagnostic-View Attainment

**Approximate speaking time**

Approximately 7–8 minutes, subject to rehearsal.

**Aim statement**

Test whether bounded image-guided force-pose control can reliably and efficiently attain selected diagnostic-quality TTE views.

**Central question**

Can the Aim 1 signal guide local view attainment, and does adaptive force coupling provide an additional static-attainment benefit?

**Experimental system**

- Static adult TTE training phantom
- Matched randomized start poses
- Starts restricted to the Aim 1 capture basin
- Scripted movement to the local search region
- Bounded local refinement rather than whole-chest autonomous search

**Scope framing (capture basin)**

The near-view-start assumption and the bounded capture basin are introduced and defended here, not in Background or Impact. This is where the committee's "local refinement versus true acquisition" concern is addressed in the main deck, kept matter-of-fact rather than defensive (advisor feedback F2 Q8, Q11, Q13; see the decisions log in `ADVISOR_FEEDBACK.md`).

**Comparator arms**

1. Integrated image-guided pose and adaptive force control
2. Pose-only image feedback
3. Force-only stabilization
4. Open-loop scripted scanning

**Primary comparison**

Integrated control versus pose-only image feedback.

This contrast isolates the added contribution of adaptive force coupling.

**Success definitions**

Keep two forms of success separate:

- **Controller attainment:** the runtime signal crosses and sustains the specified threshold.
- **Diagnostic quality:** blinded readers judge whether the acquired view meets view-specific adequacy criteria.

**Primary outcomes**

- Attainment success rate
- Time-to-view
- Diagnostic-quality rate at attainment
- Contact-force behavior
- Repeatability

**Interpretation framework**

- Integrated control outperforming pose-only would support a static force-coupling benefit.
- Similar performance would support image-guided pose refinement but not an additional static force benefit.
- High runtime scores with poor blinded quality would indicate failure of the control proxy.
- Timeouts, failed trials, and safety aborts remain in the analysis.

**Audience takeaway**

Aim 2 tests bounded attainment while separating controller-defined success from independently judged diagnostic quality.

**Likely visuals**

- Phantom and robot experimental schematic
- Four-arm comparator matrix
- Bounded local-search workflow
- Separate controller-attainment and diagnostic-quality pathways
- Primary-endpoint and interpretation diagram

**Proposal source**

Aim 2 in Specific Aims; full Aim 2 Approach section.

---

### 6.3 Aim 3: Maintenance and Recovery

**Approximate speaking time**

Approximately 8–9 minutes, subject to rehearsal.

**Aim statement**

Evaluate whether integrated closed-loop control improves view maintenance, perturbation recovery, and robustness across staged validation.

**Central question**

After a view has been attained, does adaptive force-pose integration preserve and recover it better than pose-only image feedback under disturbance?

**Distinction from Aim 2**

Aim 2 asks whether the system can attain a view.

Aim 3 asks whether the system can:

- Track a moving acoustic window
- Preserve acoustic coupling
- Maintain diagnostic quality
- Recover after imposed loss

**Scope framing (capture basin)**

Maintenance and recovery are evaluated within the bounded capture basin around an attained view. As in Aim 2, the local-refinement scope is stated plainly here rather than foregrounded earlier in the talk, and the deep capture-basin defense is reserved for this section and the rehearse-hard backup slide (advisor feedback F2 Q8, Q11, Q13).

**Primary phantom experiment**

The committed core disturbance is programmable respiratory motion with:

- Multiple displacement severities
- A representative respiratory frequency
- An irregular-breathing condition
- A discrete imposed-loss event for recovery testing

Optional disturbance modules may include rib-like shadowing, restricted-window geometry, and controlled coupling loss only if they can be implemented reproducibly. They should not be presented as committed results or capabilities before they are built and validated.

**Primary comparison**

Integrated force-pose control versus pose-only image feedback.

**Main endpoints**

- Maintenance duration
- Recovery success
- Recovery time
- Change in performance with increasing disturbance severity
- Force-safety behavior

**Volunteer feasibility stage**

Frame the volunteer stage explicitly as exploratory:

- Healthy adult volunteers
- Supervising operator places the probe near the acoustic window
- Robot performs bounded fine refinement and maintenance
- Integrated and pose-only arms
- Natural breathing
- No robot-imposed loss
- No claim of clinical validation

**Interpretation framework**

- Better maintenance or recovery would support the primary integration claim.
- Similar performance would indicate no demonstrated force-coupling advantage under the tested conditions.
- Runtime-signal success without blinded diagnostic quality would be counted as failure.
- Optional disturbances that cannot be implemented reproducibly should be reported as unbuilt rather than used to support a partial claim.

**Audience takeaway**

Aim 3 tests the main integration claim under disturbance while keeping the volunteer stage appropriately bounded.

**Likely visuals**

- Motion-phantom experimental schematic
- Maintenance-versus-recovery timeline
- Disturbance-severity framework
- Integrated versus pose-only control-loop comparison
- Staged phantom-to-volunteer validation diagram
- Time-to-event outcome schematic

**Proposal source**

Aim 3 in Specific Aims; full Aim 3 Approach section.

---

### 7. Overall Impact, Future Directions, and Timeline

**Approximate speaking time**

Approximately 2–3 minutes, subject to rehearsal.

#### Expected contribution

The project is intended to establish:

- A characterized runtime image-quality control signal
- A bounded image-guided acquisition strategy
- An independently judged view-attainment capability
- A measured account of maintenance and recovery under disturbance
- An acquisition-side foundation for future shared-autonomy studies

#### Bounded claims

The presentation should state clearly that the project does not claim:

- Autonomous diagnosis
- Sonographer replacement
- Full clinical deployment
- Whole-chest autonomous search
- Patient-outcome improvement
- Broad clinical validation

#### Future directions

Potential next stages may include:

- Broader echocardiographic view subsets
- Global surface and acoustic-window search
- More realistic disturbance combinations
- Patient-population studies
- Expanded clinical feasibility testing
- Integration with teleoperation or shared-control workflows

These should be presented as future directions, not as outcomes of the current proposal.

#### Timeline

A concise project-sequencing view may remain in the main deck to demonstrate feasibility:

1. Signal development and characterization
2. Controller integration
3. Static attainment experiments
4. Motion-phantom maintenance and recovery
5. Exploratory volunteer feasibility
6. Integrated analysis and reporting

The detailed 36-month Gantt chart should be available in the supplementary section.

**Audience takeaway**

The project is deliberately staged, bounded, and informative under both positive and negative outcomes.

**Proposal source**

Final Specific Aims paragraph; final Innovation paragraph; Proposed Timeline; cross-aim handoff and fallback language.

---

### 8. Conclusion / Impact

**Approximate speaking time**

Approximately 1 minute.

**Main idea**

Return to the central engineering problem and contribution.

**Closing takeaway**

The project does not seek to produce a deployable autonomous echocardiography system. It seeks to establish the acquisition-side foundation required to study one responsibly: a characterized image signal, an externally judged force-pose controller, and a measured understanding of how that controller behaves under disturbance.

**Closing language (advisor-provided)**

Use the advisor's concluding paragraph as the spine of the verbal close, lightly trimmed for speaking. Preserved verbatim in `ADVISOR_FEEDBACK.md`:

> Successful completion of this work will establish a rigorous foundation for closed-loop robotic echocardiographic acquisition by demonstrating that image-derived feedback can function not merely as a classification output, but as a control-relevant signal capable of guiding adaptive force-pose regulation in real time. By integrating perception, contact mechanics, and robotic control into a disturbance-tolerant acquisition framework, this project addresses a critical bottleneck in cardiac imaging: the dependence on highly specialized operators for reliable image acquisition. Beyond the immediate goal of maintaining diagnostic-quality PLAX, PSAX, and A4C views, the proposed system provides a generalizable framework for future autonomous and shared-autonomy ultrasound platforms. Ultimately, this work may enable expansion to larger view sets, more complex clinical environments, remote and resource-limited settings, and a new generation of intelligent imaging systems that improve access to high-quality cardiovascular diagnostics worldwide.

(Advisor feedback F1 #10 and the concluding paragraph.)

**Likely visual direction**

A simplified return to the system-level aims or contribution diagram, now annotated with the expected outputs of the project.

**Proposal source**

Central-contribution paragraph from Specific Aims; conclusion of Innovation; Aim 3 conclusion.

---

### 9. Closing slides

Include:

- Thank You
- Acknowledgements
- Selected References

Names, institutional affiliations, funding acknowledgements, and collaborator roles should be added only after confirmation.

---

### 10. Supplementary / backup slides

Prepare backup slides for anticipated committee questions. Candidate topics include:

- Detailed 36-month Gantt chart
- Aim-specific statistical models
- Power or sample-size rationale
- Runtime signal architecture
- Dataset descriptions and split strategy
- Controller pseudocode or flowchart
- Detailed comparator-arm definitions
- Force-safety bounds and abort rules
- Expert-review rubric
- View-specific diagnostic criteria
- Capture-basin definition
- Latency-budget breakdown
- Maintenance and recovery endpoint definitions
- Censoring and time-to-event analysis
- Volunteer inclusion and safety procedures
- Detailed fallback and decision rules
- Prior-system comparison table
- Optional disturbance modules and their validation requirements
- Four sub-hypotheses mapped to the three aims (for the scientific-hypothesis question; ADVISOR_FEEDBACK.md Q14)
- Observability and active-sensing rationale: why a scalar signal is usable despite being non-injective, and how local structure is recovered through probe perturbations (Q12)
- Threshold sensitivity: how attainment and maintenance metrics behave under small changes in the operating threshold (Q3)
- Derivative-free control justification: why derivative-free local search rather than gradient-based methods or reinforcement learning (Q4)
- Signal-validity disentanglement: how a controller failure is distinguished from a signal-coverage failure if controlled views are judged inadequate (Q9)
- Converge-to-wrong-window example: a concrete local-optimum case and the defenses against it (Q13)

High-priority backups (rehearse hardest): the capture-basin definition and the converge-to-wrong-window example are the committee's main pressure point (Feedback 2 Q8, Q11, Q13). Per the decisions log in `ADVISOR_FEEDBACK.md`, the deep defense of the capture-basin scope is delivered here and in the Aim 2 and Aim 3 framing, not foregrounded in Background or Impact.

Backup content should support answers to likely questions without overloading the main scientific narrative.

## Source files

### Primary proposal source

- `final_proposal_internal_citations.md`
  - Specific Aims
  - Background & Significance
  - Innovation
  - Aim 1 Approach
  - Aim 2 Approach
  - Aim 3 Approach
  - Proposed Timeline
  - Internal citation list and references

### Structural precedent

The organization of the deck is informed by four prior qualifying-examination presentations reviewed by the presenter. Those files were not included with this brief, so no file paths, slide contents, or design details from them should be assumed beyond the structural summary already provided:

- Title
- Outline
- Background & Significance
- Innovation
- Hypothesis and Specific Aims
- Per-aim deep dives
- Conclusion / Impact / Future Directions
- Closing slides
- Supplementary slides

If those example presentations are later added to the project assets, they may be used to validate section ordering, pacing, and committee-facing depth. Their specific wording or visuals should not be copied without review.

## Design preferences

### Confirmed presentation principles

- Use a clear, professional academic presentation style.
- Prioritize visual explanation over dense paragraph text.
- Use diagrams, workflows, comparator matrices, timelines, and endpoint schematics where they improve understanding.
- Keep the distinction between runtime signal success and blinded diagnostic quality visually explicit.
- Organize prior work by capability and limitation rather than presenting a paper-by-paper literature review.
- Use consistent internal organization across the three aim sections.
- Keep scope limitations and fallback rules visible rather than hiding them in narration.
- Avoid overstating autonomy, clinical readiness, or diagnostic capability.
- Name each core concept ("image-derived feedback," "force-pose control," "closed-loop control") deliberately and avoid repeating the same phrases across slides; lean on the anchor diagram instead (advisor feedback F1 #3).
- State the bounded claims (not autonomous diagnosis, not sonographer replacement) once, clearly, then focus on what the system does, rather than relitigating the disclaimer throughout the talk (advisor feedback F1 #9).
- Avoid a rigid template that prevents individual slides from using the layout best suited to their content.
- Keep detailed protocol and statistical material in backup unless it is necessary to understand the primary test.

### To be confirmed before final slide production

- Whether the main deck includes a concise timeline slide or leaves the timeline entirely in backup

Do not silently infer these choices from unrelated documents or example decks.

## Output

Final deliverable:

- `dist/output.pptx`

Temporary QA outputs:

- `dist/output.pdf`
- `qa/slide-*.jpg`

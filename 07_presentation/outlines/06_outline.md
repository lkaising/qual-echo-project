# 06 Aim 1: Runtime Signal Qualification - Outline

**Section 06 Design Decision**

Adopt **divider + 6 content slides**: **7 slides total**, beginning with slide 15 and ending with slide 21.

This section establishes the reusable architecture for Aim 1, Aim 2, and Aim 3. The **main titles are fixed across all three aim sections**; subtitles carry the aim-specific differentiation.

Fixed six-slide formula:

1. **What This Aim Tests**
2. **Why This Test Is Necessary**
3. **Experimental System**
4. **Study Design and Comparators**
5. **Endpoints and Decision Rules**
6. **Expected Outcomes and Fallback Logic**

Target speaking time: **6 to 7 minutes**.

Narrative rhythm:

> Question -> necessity -> system -> comparison -> decision rule -> interpretation

Aim 1 should read as a qualification experiment, not a methods dump. The committee should see that the image-quality signal is treated as a sensor to be proven before any controller consumes it.

## Citation Governance

Any slide claim, phrase, or factual framing that depends on a cited claim in `04_proposal_development/outlines/final_proposal_reviewer_citations.md` must carry the existing proposal reference number(s) onto the corresponding slide. Use the proposal citation numbers exactly as written; do not invent new references or turn citation-bearing proposal claims into uncited slide language.

If a cited claim is too detailed to cite cleanly on the main slide, simplify the slide language to uncited framing already established earlier in the deck, or move the citation-bearing version into speaker notes, backup, or a later Aim slide.

**Visual Strategy**

Use **2 visual-heavy slides** and **4 lighter structured slides**.

Visual-heavy:
- `06-03`: signal definition and experimental substrates
- `06-05`: four-property endpoint and decision-rule framework

Structured/light:
- `06-01`: aim and question
- `06-02`: rationale and hidden risk
- `06-04`: study design and comparators
- `06-06`: outcomes and fallback gate

Do **not** redraw the closed-loop figure. Slide 10 already owns the loop.

---

## Continuity With The Existing Deck

- **Slide 10** already introduces the loop and `s(t)`. Section 06 opens the score node and defines the scalar formally.
- **Slide 11** already names the four properties: latency, stability, graded coupling response, and local pose structure. Section 06 operationalizes them.
- **Slide 14** already states the Aim 1 test at a high level. Section 06 deepens it into the experiment.
- **Slide 15** already has a strong divider line. Keep it short and clean.

---

## 06-00 - Section Divider

**Slide 15: Aim 1: Runtime Signal Qualification**

**Job:**
Mark the pivot from the hypothesis/aim overview into the first experimental test.

**Recommended divider line:**
An offline classifier is not yet a control signal: this aim qualifies the score as timely, stable, graded, and pose-informative.

**Visual:**
Divider styling consistent with prior dividers.

**Takeaway:**
Before the loop can trust the signal, the signal has to earn it.

---

## 06-01 - What This Aim Tests

**Slide 16 main title:**
**What This Aim Tests**

**Subtitle:**
*Can the runtime score function as a control signal, not just a classifier?*

**Point:**
Aim 1 tests whether the image-derived score has the properties needed for runtime control.

**Slide job:**
State the formal aim and the core engineering/scientific question.

**Main content scope:**
- Formal Aim 1 statement.
- Central question.
- “Sensor, not label” stance.
- Clarify that Aim 1 is not testing autonomous diagnosis, global chest search, or controller performance.

**Visual:**
Text-forward. Optional small contrast motif: offline label / operator display -> runtime control input.

**Takeaway:**
Aim 1 tests the property every later experiment would otherwise assume.

---

## 06-02 - Why This Test Is Necessary

**Slide 17 main title:**
**Why This Test Is Necessary**

**Subtitle:**
*A correct offline label may still be unusable for control.*

**Point:**
A score can classify views correctly and still be too slow, noisy, binary, or locally flat to guide a controller.

**Slide job:**
Make the hidden control-theory risk explicit before introducing the experimental system.

**Main content scope:**
- Offline view adequacy is not the same as runtime control readiness.
- A controller needs bounded latency, stable behavior, graded coupling response, and local pose structure.
- The flat-then-cliff score-field risk belongs here.

**Visual:**
Light structured visual: “good classifier” versus “usable control signal,” or a simple flat-then-cliff sketch.

**Takeaway:**
Aim 1 exists because reaching or labeling a view does not prove the signal can guide refinement.

---

## 06-03 - Experimental System

**Slide 18 main title:**
**Experimental System**

**Subtitle:**
*A shared estimator turns B-mode frames into a right-view-and-adequate scalar.*

**Point:**
The runtime score is high only when the frame is both the intended target view and an adequate instance of that view.

**Slide job:**
Define the signal and show where it is characterized without becoming a network-architecture or dataset slide.

**Main content scope:**
- `s = P(target view in frame) × target-view adequacy`
- Low-score cases: wrong view, inadequate target view, acoustic coupling loss.
- One shared estimator across PLAX, PSAX, and A4C.
- Offline archival replay and benchtop live characterization as complementary substrates.
- Contact force is logged in Aim 1 as a validity condition, not an endpoint or active control variable.

**Visual:**
Visual-heavy signal-definition diagram: B-mode frame -> identity confidence and target-conditioned adequacy -> scalar score, with compact low-score cases.

**Takeaway:**
The score answers “right view and good enough?” in one number the controller can use.

**Backup:**
Architecture, datasets, split strategy, scalar sufficiency, and information loss.

---

## 06-04 - Study Design and Comparators

**Slide 19 main title:**
**Study Design and Comparators**

**Subtitle:**
*Bench and replay tests compare the runtime score against simpler signals.*

**Point:**
The signal earns its role by being tested against simpler non-integrated alternatives across the properties each can support.

**Slide job:**
Show the comparison logic and the offline/benchtop division of labor.

**Main content scope:**
- Runtime signal under test.
- Binary contact gate.
- Offline-classifier-only output.
- Feature-engineered image-entropy scalar.
- Benchtop tests: latency, held-condition stability, coupling degradation, pose offsets.
- Offline replay: physiological stability, expert adequacy agreement, off-target rejection.
- Rule: the runtime-control claim fails only if a simpler baseline matches the signal on every relevant property it can support; a single-property match narrows the claim.

**Visual:**
Compact matrix: properties by signal/baseline, using check / partial / not-applicable logic.

**Takeaway:**
The runtime signal is not assumed superior; it is tested against the strongest simpler alternatives.

**Backup:**
Comparator definitions, full datasets, statistical machinery, signal-validity disentanglement.

---

## 06-05 - Endpoints and Decision Rules

**Slide 20 main title:**
**Endpoints and Decision Rules**

**Subtitle:**
*Four measurable properties define the control-eligible operating envelope.*

**Point:**
“Control-ready” means four measurable sensor behaviors plus explicit validity checks and pre-specified interpretation rules.

**Slide job:**
Make the qualification gate into Aim 2 explicit.

**Main content scope:**
- Primary endpoints: latency, stability, graded coupling response, local pose-response.
- Secondary validity checks: expert-rated adequacy agreement and off-target view rejection.
- Pre-specified statistical or interpretation rules determine whether each property clears the bar.
- The primary contrast is the runtime signal against the strongest simpler non-integrated baseline.
- These rules define the control-eligible operating envelope.
- Aim 1 selects the temporal-aggregation operating point; fastest frame-level output is not assumed best.

**Visual:**
Visual-heavy four-property framework. Each row should show property, measured behavior, and what it decides. Keep numeric thresholds and specific test names in backup unless absolutely needed.

**Takeaway:**
Aim 1 produces the operating envelope inside which the score is allowed to drive control.

**Backup:**
Numeric thresholds, latency budget, coupling levels, pose-offset protocol, independent units, effect sizes, confidence intervals, trend estimators, Cohen’s kappa, off-target discrimination.

---

## 06-06 - Expected Outcomes and Fallback Logic

**Slide 21 main title:**
**Expected Outcomes and Fallback Logic**

**Subtitle:**
*Aim 1 qualifies the signal, narrows the downstream claim, or stops runtime control.*

**Point:**
Every outcome is interpretable, and Aim 2 never inherits an untested signal assumption.

**Slide job:**
Close Aim 1 as a decision gate and transition to Aim 2.

**Main content scope:**
- Pass: qualified signal, selected operating point, and operating envelope carry into Aim 2.
- Handoff requirement: the signal is re-confirmed at the Aim 1 -> Aim 2 transition before it drives the controller.
- Weak expert agreement: narrow the target subset, likely to PLAX and A4C.
- Weak local pose structure: narrow the controller claim to bounded scripted sweep with image-quality stopping.
- No usable pose-response range: withdraw the runtime-control claim.
- New-knowledge line: a qualified signal advances the field; a failed signal falsifies the assumption before downstream control experiments depend on it.

**Visual:**
Simple decision gate: qualify -> Aim 2; narrow -> constrained downstream claim; stop -> negative characterization.

**Takeaway:**
Aim 1 determines where the signal is allowed to drive the loop.

**Transition:**
With a qualified signal and characterized operating envelope, Aim 2 asks whether that signal can guide bounded diagnostic-view attainment.

---

## What This Section Must Add

1. Formal definition of the runtime score.
2. Rationale for why signal qualification comes before control.
3. Operational meaning of latency, stability, graded coupling response, and local pose-response.
4. Baseline comparison logic.
5. Secondary expert-agreement and off-target rejection checks.
6. Pre-specified statistical or interpretation rules at the outline level.
7. Control-eligible operating envelope and temporal-aggregation operating point.
8. Decision gate into Aim 2.

## What This Section Must Not Do

- Redraw the closed-loop figure.
- Defend the full capture-basin/local-refinement critique.
- Repeat the non-replacement disclaimer.
- Treat force as an active control variable.
- Put datasets, numeric thresholds, or detailed statistical machinery on the main path.
- Expand into Aim 2 controller logic.

**Final Call**

This outline is ready to lock as the rough Section 06 plan. The six-slide architecture is now strong enough for Aim 1 and reusable enough to make Sections 07 and 08 much smoother: fixed main title, flexible subtitle, one committee-facing job per slide.

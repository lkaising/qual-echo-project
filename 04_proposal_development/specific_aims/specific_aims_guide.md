# Master Guide to Writing Strong Specific Aims for BME and Robotics Grant Proposals

---

## 1. What a Specific Aims Page Is Supposed to Accomplish

The Specific Aims page is the reviewer's first mental model of the entire proposal. It is read first, often skimmed, and frequently used to decide how favorably the rest of the application will be evaluated. Its job is not to summarize. Its job is to **argue**.

A strong Specific Aims page is a **persuasive, one-page argument** that convinces the reviewer the project is important, logical, feasible, and worth funding before they read anything else. After one read, a reviewer should be able to recite:

1. **The problem.** What clinical, biomedical, scientific, or technical need motivates the work?
2. **The consequence.** Why does this problem matter beyond your lab?
3. **The gap.** What specific barrier prevents progress?
4. **The opportunity.** Why is now the right time to address it?
5. **The objective.** What will this project accomplish during the funding period?
6. **The central hypothesis or premise.** What testable claim organizes the work?
7. **The aims.** What are the major units of work that test the claim?
8. **The expected outcome.** What will be delivered or known at the end?
9. **The impact.** How will the field, technology, or workflow be different if this succeeds?

A Specific Aims page is **not** a task list, a methods preview, a literature review, or a product roadmap. It is an argument structured around a question.

### The BME/robotics extension

For BME and robotics proposals, the page must do one extra thing well: it must convince the reviewer that the project is **not merely "build a system."** A proposal that reads as construction (build a robot, integrate components, run tests) will be evaluated as engineering work. A proposal that reads as a **bounded engineering-scientific investigation** — testing whether an integrated system principle produces a measurable, well-defined performance gain — will be evaluated as research.

The robot, sensor, algorithm, device, or imaging system should appear as the **most logical way** to test a meaningful claim about a clinical or biomedical problem, not as the point of the project.

---

## 2. The Core Logic of a Strong Specific Aims Page

Every strong Specific Aims page, regardless of field, contains the same logical chain. If any link is missing or weak, the argument breaks.

| Element | Question it answers |
|---|---|
| **Problem / Significance** | Why does this matter? |
| **Critical Gap or Barrier** | What is specifically blocking progress? |
| **Opportunity** | Why is solving it possible now? |
| **Overall Objective** | What will this project accomplish? |
| **Central Hypothesis or Premise** | What testable claim unifies the aims? |
| **Rationale** | Why is the hypothesis plausible and worth testing? |
| **Specific Aims** | How will the claim be tested? |
| **Expected Outcomes** | What will exist or be known at the end? |
| **Impact** | How does the field change if successful? |

### Hypothesis vs. premise

- A **central hypothesis** states a testable causal or mechanistic claim. Use this when the proposal asks whether something works *because* of a specified mechanism.
- A **central premise** states a unifying engineering or design claim. Use this when the proposal validates a system architecture or integration principle rather than testing a biological mechanism.

Both are acceptable. The wrong choice is a vague aspiration that cannot be tested or falsified.

| Vague aspiration | Stronger formulation |
|---|---|
| "We hypothesize that robotics will improve procedure accuracy." | "We hypothesize that real-time multimodal perception combined with constrained motion planning will reduce targeting error under tissue motion compared with static pre-planned guidance." |
| "The system will be a better imaging platform." | "The central premise is that simultaneous control of pose, contact force, and signal quality is required for reproducible acquisition, because optimizing each independently fails under realistic disturbances." |

---

## 3. Recommended One-Page Architecture

A clean one-page Specific Aims section typically uses a four-part structure.

### Title

Specific, readable, outcome-oriented. Avoid generic device-development titles.

- Weak: *Development of a Robotic System for Medical Imaging*
- Better: *Closed-Loop Robotic Acquisition for Reproducible Imaging Under Motion*

### Paragraph 1 — Problem, Significance, and Gap

Make the reviewer care.

Move from broad to narrow:

1. Clinical or biomedical problem.
2. Current limitation.
3. Specific gap or barrier.
4. Why existing approaches are insufficient.

For BME/robotics, start with the clinical or biomedical task, then explain why the problem is physical, dynamic, contact-rich, or operator-dependent, then identify the unresolved sensing/control/perception gap.

### Paragraph 2 — Objective, Central Hypothesis, and Rationale

Define the project as one clean conceptual package.

Suggested order:

1. Long-term goal (one sentence, ambitious but secondary).
2. Overall objective (bounded, achievable in the funding period).
3. Central hypothesis or premise (testable, mechanistic).
4. Rationale (why testing the hypothesis matters and why it is plausible).
5. Brief feasibility anchor (preliminary data, prior work, or engineering principle).

The long-term goal can stretch. The objective must not.

### Aims Block

Each aim is set off with bold title and 2–4 sentences of substance. Use clear visual hierarchy. Aims should be parallel in structure and read like a logical story.

### Final Paragraph — Expected Outcomes and Impact

Leave the reviewer with the payoff. State what the project will directly establish, why that contribution matters, and what it enables next — without pretending the project solves the entire downstream problem.

### Suggested length distribution

| Section | Approximate share of page |
|---|---|
| Opening problem / gap | 20–30% |
| Objective / hypothesis / rationale | 15–20% |
| Aims | 40–50% |
| Expected outcomes / impact | 10–15% |

### Formatting

- One page.
- Clear title: **Specific Aims**.
- Bold aim titles, parallel in structure.
- Bold or italic emphasis used sparingly, only for navigational phrases.
- Generous white space between paragraphs and aims.
- Minimal citations.
- No figure unless extremely simple and explicitly allowed by the mechanism.
- No dense walls of technical prose, no excessive acronyms.

For a one-page document, **every sentence must earn its space**.

---

## 4. How to Write Strong Aims

### A. Aims are meaningful units of work, not tasks

A good aim is a self-contained test of part of the central hypothesis. A bad aim is a project chore.

| Task framing (weak) | Test framing (strong) |
|---|---|
| Aim 1: Buy parts and assemble the prototype. | Aim 1: Establish a calibrated sensing platform for reproducible target localization. |
| Aim 2: Improve the controller. | Aim 2: Determine whether feedback-driven control improves task performance under controlled perturbations. |
| Aim 3: Test the device. | Aim 3: Evaluate robustness across realistic acquisition conditions. |

### B. Aim titles are the proposal's spine

Reviewers often remember the project through the aim titles. Get them right before drafting paragraphs.

Strong aim titles are:

- **Outcome-oriented**, not action-oriented.
- **Parallel** in grammatical structure.
- **Specific** but not overloaded.
- **Short** enough to scan.
- Built around **strong verbs**.

| Strong verbs | Weak verbs |
|---|---|
| Determine, Quantify, Test, Evaluate, Compare | Study, Explore, Look at, Understand |
| Validate, Establish, Characterize | Investigate (unless paired with a precise endpoint) |
| Develop *and* evaluate, Integrate *and* test | Develop alone (sounds like building) |
| Demonstrate (with measurable success criteria) | Create, Work on |

For BME/robotics, "develop" is sometimes unavoidable but should usually be paired with evaluation: *develop and evaluate*, *integrate and test*, *establish whether*.

### C. Each aim should contain four moves

Within a 4–7 sentence paragraph, an aim should convey:

1. **What you will do** (purpose).
2. **How you will do it**, at a high level (approach).
3. **What you will measure** (endpoints, baselines, comparators).
4. **What success means** and why it matters for the next aim or final impact (working hypothesis or expected outcome).

Do not list every parameter, library, fixture, or model architecture. Save those for the Research Strategy.

### D. Aims should be distinct but connected

Each aim must answer a different question. Aims should relate to each other, but the entire project must not collapse if one aim is delayed or only partially successful.

| Risky structure | Stronger structure |
|---|---|
| Aim 2 cannot start unless Aim 1 fully succeeds; Aim 3 cannot start unless Aim 2 fully succeeds. | Aim 1 develops a component with internal validation; Aim 2 tests integration with predefined fallback conditions; Aim 3 evaluates robustness using the best-performing or prespecified configuration. |

Each aim should produce a useful, citable outcome **even if another aim is imperfect**.

### E. Strong aims usually carry comparator logic

A measurable comparison protects the proposal from vague success. Common comparators include closed-loop vs. open-loop, adaptive vs. fixed, augmented vs. baseline, perturbed vs. unperturbed, expert standard vs. predefined criteria, current method vs. proposed method.

| Vague | Comparator-grounded |
|---|---|
| "We will evaluate the system." | "We will compare the proposed approach against a predefined baseline using [primary endpoint], [secondary endpoint], and [robustness metric]." |

### F. Aims must be appropriately scoped

Ambitious enough to matter, believable enough to fund.

| Too small | Too large | Right-sized |
|---|---|---|
| Build a prototype and test it once. | Build a fully autonomous clinical robot and conduct a multi-site trial. | Develop the system, validate performance under controlled and progressively realistic conditions, and demonstrate feasibility in a defined evaluation environment. |

The proposal should feel like the natural next step in the field, not an entire company roadmap.

---

## 5. BME/Robotics-Specific Guidance

These principles extend the general logic above for engineering-scientific proposals.

### A. Lead with the problem, not the technology

The most common BME/robotics weakness is "technology in search of a problem." The opening paragraph should **never start with the gadget**.

| Less effective | More effective |
|---|---|
| "Recent advances in robotics and AI make it possible to automate procedure X." | "Procedure X remains limited by variability in target localization and tool positioning. Sensing and control approaches now make it possible to constrain these variables quantitatively." |

### B. Frame engineering work as hypothesis- or premise-driven

The proposal should not read as construction. It should read as a bounded test of a meaningful engineering-scientific claim.

The reviewer should feel that the device, robot, or algorithm is the **most logical instrument** for testing the claim — not the point of the work.

### C. Show system-level logic, not a list of subsystems

Robotics and integrated-system proposals can devolve into component lists: camera, actuator, controller, model, UI, fixture. Replace the list with the integration principle.

| Subsystem list (weak) | System logic (strong) |
|---|---|
| "We will build an imaging module, a robotic arm, a segmentation model, and a user interface." | "We will create a closed-loop guidance system that converts real-time sensing into constrained motion and supervisor-facing decision support." |

### D. Tie engineering metrics to meaningful significance

Engineering metrics are necessary but insufficient. Each metric should be linked to why it matters.

| Disconnected | Connected |
|---|---|
| "We will measure error, speed, and accuracy." | "These metrics determine whether the system can maintain target alignment within the motion and time constraints relevant to the procedure." |

### E. Use bounded autonomy language

Full autonomy claims make medical-device reviewers nervous unless the safety argument is mature. Choose vocabulary that matches what the project actually validates.

| Avoid | Prefer |
|---|---|
| Fully autonomous | Shared autonomy, bounded autonomy |
| Replaces clinicians | Reduces operator dependence, supervisor-supported |
| Diagnoses, decides | Supports acquisition, provides decision support |
| Deployment-ready | Foundation for future translational evaluation |
| Works across all patients | Evaluated across defined patient/anatomy ranges |
| Eliminates the operator | Closed-loop acquisition under human oversight |

### F. Distinguish acquisition, guidance, control, diagnosis, and clinical outcomes

For imaging-, sensing-, or robot-assisted proposals, these are different claims with different evidentiary requirements.

| Claim type | What it asserts |
|---|---|
| Acquisition | The system can attain or maintain a defined signal/view/state. |
| Guidance | The system can direct a tool or operator action toward a target. |
| Control | The system can regulate physical interaction (e.g., force, pose). |
| Diagnosis | The system can interpret data and reach a clinical determination. |
| Clinical outcome | The system improves a patient-relevant endpoint. |

If the project tests acquisition or control, the aims should not slide into diagnostic or outcome claims. Each escalation requires different validation evidence.

### G. Describe staged validation cautiously

Staged validation (computational, benchtop, phantom, healthy volunteer, clinical) is often a strength. The page should preview the validation philosophy without implying clinical readiness.

Useful framing principles:

- Name the stages tested and the conditions probed at each stage.
- Be explicit that early stages do not establish clinical performance.
- Avoid language that conflates feasibility with deployment.
- Phrase claims as applying to the populations and conditions actually tested.

### H. Frame robotics or hardware as structurally necessary, not decorative

If the proposal would survive the removal of the robotic, hardware, or actuation element, the page is not making a robotics argument. The text should make clear **why physical interaction, real-time control, or embodied sensing is required** to address the barrier — not that they would be nice to add.

---

## 6. Aim Architecture Patterns

Most strong BME/robotics aim sets follow one of a handful of generic patterns. Pick one before drafting; do not improvise the structure.

### Pattern A — Build → Validate → Demonstrate

Common for device and platform proposals.

- Aim 1: Build or engineer the core capability.
- Aim 2: Validate technical performance under controlled conditions.
- Aim 3: Demonstrate integrated workflow or compare against baseline.

Useful when the proposal needs a developed system before it can be tested.

### Pattern B — Sense → Decide → Act

Strong for robotics, image guidance, and semi-autonomous systems.

- Aim 1: Perception or sensing capability.
- Aim 2: Planning, registration, or control logic.
- Aim 3: Action, guidance, or human-in-the-loop validation.

Useful when the system must perceive, compute, and execute as an integrated loop.

### Pattern C — Model → Control → Validate

Strong when mechanics, deformation, or dynamics matter.

- Aim 1: Develop a model of tissue/device/system behavior.
- Aim 2: Use the model for control or adaptation.
- Aim 3: Validate performance across realistic conditions.

### Pattern D — Algorithm → Hardware → Workflow

Useful when computation is the central novelty but requires physical embodiment.

- Aim 1: Develop the algorithm.
- Aim 2: Integrate it into a hardware platform.
- Aim 3: Test workflow-level performance.

### Pattern E — Characterize → Optimize → Translate

Common for imaging, biomaterials, sensing, or diagnostic platforms.

- Aim 1: Characterize signal, response, or behavior across conditions.
- Aim 2: Optimize the system or algorithm based on characterization.
- Aim 3: Translate into a use-case or decision-support workflow.

> These patterns are starting points. Adapt one to the proposal's own logic; do not force the project into a template that does not fit. The right pattern is the one that makes the aims feel **inevitable** given the gap.

---

## 7. What Belongs in the Specific Aims Page vs. What Belongs Later

The Specific Aims page is dense with logic, not with detail.

### Usually include

- Problem and significance (compressed).
- Critical gap.
- Overall objective.
- Central hypothesis or premise.
- Rationale.
- Aim titles and brief aim summaries.
- Expected outcomes.
- Impact.

### Usually save for the Research Strategy

- Full literature review.
- Detailed methods and protocols.
- Algorithm architecture details, model layer counts, hyperparameters.
- Full statistical analysis plans.
- Complete validation procedures.
- Detailed risk mitigation and contingencies.
- Extensive preliminary data.
- Equipment specifications.
- Regulatory or deployment pathway descriptions.

For BME/robotics, the page should not become a systems diagram in prose. The reader does not need every sensor, controller, fixture, or training detail. They need to understand **why those pieces are necessary to test the hypothesis**.

| Too much detail | Right level |
|---|---|
| "We will use a 12-layer U-Net with batch normalization, Adam optimization, learning rate 1e-4, and 256×256 patches…" | "We will train and benchmark segmentation models against classical baselines using held-out test data spanning [conditions of interest]." |

---

## 8. Common Mistakes and Fixes

### Mistake 1 — Starting too technically

| Problem | Fix |
|---|---|
| The first paragraph opens with sensors, kinematics, image-processing models, or hardware details. | Start with the clinical or biomedical task. Introduce technical detail only after the reader understands the barrier. |

### Mistake 2 — A "no one has done this" gap

| Problem | Fix |
|---|---|
| "No current system combines X, Y, and Z." | Explain why the absence of that combination prevents progress. Novelty alone is not a gap; reviewers want to know why the missing piece matters. |

### Mistake 3 — Aims that are tasks, not tests

| Problem | Fix |
|---|---|
| Aim 1: Build the controller. Aim 2: Build the imaging module. Aim 3: Build the full system. | Convert each task into a testable claim with measurable endpoints and a comparator. |

### Mistake 4 — A vague hypothesis

| Problem | Fix |
|---|---|
| "We hypothesize that the system will improve performance." | Include mechanism, condition, and endpoint: "We hypothesize that [intervention] will improve [endpoint] under [condition] because [mechanism]." |

### Mistake 5 — Overlapping aims

| Problem | Fix |
|---|---|
| Aim 1 tests performance. Aim 2 tests performance with slightly different metrics. Aim 3 tests performance again. | Give each aim a distinct role: perception, control, robustness, integration, or comparison. |

### Mistake 6 — Missing success criteria

| Problem | Fix |
|---|---|
| "We will evaluate the system." | "Performance will be quantified by [primary endpoint], [secondary endpoints], and [robustness metric] across [defined conditions]." |

### Mistake 7 — Overclaimed clinical impact

| Problem | Fix |
|---|---|
| "This work will revolutionize care and improve patient outcomes." | "This work will establish an engineering-scientific foundation for future systems intended to [bounded contribution], providing a basis for future evaluation in [next stage]." |

### Mistake 8 — Hidden risk

| Problem | Fix |
|---|---|
| The page implies every component will work perfectly. | Mention staged validation and feasibility honestly. Save detailed contingencies for the Research Strategy, but design aims so partial success in one still yields useful outcomes. |

### Mistake 9 — A vague final paragraph

| Problem | Fix |
|---|---|
| "This work will improve healthcare." | "This work will establish a validated framework for [specific capability], enabling future studies in [defined next direction] and providing a defensible basis for [bounded translational step]." |

### Mistake 10 — Methods overload

| Problem | Fix |
|---|---|
| The aims read like a methods section. | Compress methods to the level needed for the reviewer to judge feasibility. Push detail into the Research Strategy. |

### Mistake 11 — A device-building proposal in disguise

| Problem | Fix |
|---|---|
| The page reads as "we will construct, integrate, and demonstrate a device." | Reframe construction as the **instrument for testing a claim**. The hypothesis or premise — not the hardware — should be the page's center of gravity. |

### Mistake 12 — Implied autonomy, replacement, or deployment readiness

| Problem | Fix |
|---|---|
| The aims imply the system will operate unsupervised, replace operators, diagnose, or be ready for clinical use. | Use bounded autonomy language. State the validation stage explicitly. Distinguish acquisition or control from diagnosis or outcome. Frame translational claims as foundations, not endpoints. |

---

## 9. Practical Drafting Workflow

Use this sequence before drafting the page. The goal is to settle the argument before writing prose.

### Step 1 — Write the one-sentence project core

> Because **[important problem]** is limited by **[specific barrier]**, this proposal will test whether **[central hypothesis or premise]** by completing **[Aim 1]**, **[Aim 2]**, and **[Aim 3]**, producing **[expected contribution]**.

If this sentence is unclear, the page will be unclear.

### Step 2 — Define the critical barrier

> The field cannot currently **[desired capability]** because **[specific technical or scientific limitation]**.

### Step 3 — Define the objective

> The objective of this proposal is to **[develop / test / validate / determine]** **[bounded scope]** under **[defined conditions]**.

### Step 4 — Define the central hypothesis or premise

> We hypothesize that **[intervention or design principle]** will **[measurable improvement]** under **[defined conditions]** because **[mechanism]**.

### Step 5 — Choose the aim architecture

Pick one of the patterns in §6 (Build→Validate→Demonstrate, Sense→Decide→Act, Model→Control→Validate, Algorithm→Hardware→Workflow, Characterize→Optimize→Translate). Do not invent a new structure unless the project genuinely demands it.

### Step 6 — Draft aim titles only

Resist drafting paragraphs until the titles work. Check that they are parallel, distinct, measurable, logically ordered, and not "build, build, test."

### Step 7 — Add metrics and success criteria

For each aim, list:

- Primary endpoint.
- Secondary endpoints.
- Comparator or baseline.
- Test environment or validation stage.
- Expected output and how it feeds the next aim or the central claim.

### Step 8 — Write aim paragraphs

For each aim, write 2–4 sentences:

1. What you will do.
2. How you will do it at a high level.
3. What you will measure (with comparator).
4. What the result will establish.

Resist mini-methods sections.

### Step 9 — Write the impact paragraph last

Answer: *what exists at the end of the grant that does not exist now?* Base the answer on what the aims actually accomplish, not on what the project might eventually become.

### Step 10 — Remove overclaims and redundancy

Search the draft for risky words: *revolutionary, fully autonomous, replace, eliminate, diagnose, all patients, all views, all settings, deployment, proven, guaranteed, real-world clinical outcomes*. Replace with bounded, defensible language.

### Step 11 — "So what?" and "Reviewer memory" tests

- **So what?** Every sentence should pass: if it cannot answer "so what?", it is a candidate for cutting.
- **Reviewer memory.** After one read, can a reviewer say: "This proposal solves [problem] using [central approach]. Aim 1 does [capability], Aim 2 tests [performance], Aim 3 demonstrates [integrated outcome]. If successful, it enables [impact]." If not, the page is too complicated.

### Step 12 — Confirm scope discipline

For BME/robotics proposals especially, confirm that every claim sits within the actual evidence and validation stage. Acquisition claims should not slide into diagnostic claims; staged validation should not slide into clinical readiness; bounded autonomy should not slide into autonomy.

---

## 10. Reusable Sentence Templates

Generic scaffolds. Replace bracketed placeholders with project-specific content.

### Problem sentence

> **[Clinical or scientific task]** remains limited by **[specific barrier]**, leading to **[important consequence]**.

### Gap sentence

> The critical barrier is that current approaches **[cannot measure / control / adapt to / integrate]** **[X]**, preventing **[desired outcome]**.

### Opportunity sentence

> Recent advances in **[technology or method]** now make it possible to **[new capability]**, but **[key uncertainty]** remains unresolved.

### Objective sentence

> The objective of this proposal is to **[develop / test / validate / determine whether]** **[bounded approach]** for **[application or condition]**.

### Central hypothesis sentence

> We hypothesize that **[approach]** will **[measurable improvement]** under **[condition]** because **[mechanism]**.

### Central premise sentence (engineering-heavy proposals)

> The central premise is that **[design or integration principle]** is required for **[capability]**, because **[independent components / alternative approaches]** cannot **[meet condition X]**.

### Rationale sentence

> The rationale is that once **[specific missing capability]** is established, **[important next step]** becomes possible.

### Aim title

> **Aim N: [Strong verb] [specific measurable objective] [under defined condition].**

### Aim opening sentence

> In this aim, we will **[major action]** to **[purpose, tied to the central hypothesis]**.

### Success criteria sentence

> Success will be defined by **[primary metric]**, **[secondary metrics]**, and **[robustness or comparator metric]** across **[relevant conditions]**.

### Expected outcome sentence

> The expected outcome is **[deliverable, dataset, validated capability, or design principle]**, which will enable **[next step or downstream impact]**.

### Impact sentence

> Successful completion will **[change in field / enable future work]** by providing **[validated capability, dataset, framework, or workflow]**.

### Scope-bounded impact sentence (BME/robotics)

> This work will establish **[bounded contribution]**, providing a defensible foundation for **[future direction]** without claiming **[autonomy / deployment / clinical outcome / patient generalization]** beyond what this project tests.

### BME/robotics validation sentence

> Validation will progress from **[earlier-stage condition]** to **[more realistic condition]**, with claims restricted to the populations, environments, and disturbances actually tested.

---

## 11. Reusable Specific Aims Skeleton

Use this scaffold as a drafting starting point. Replace bracketed placeholders; do not preserve them in the final draft.

> **Specific Aims**
>
> **[Opening sentence: major biomedical, clinical, or engineering problem.]** [Sentence establishing why the problem matters.] [Sentence describing current approaches and their limitation.] [Sentence identifying the critical gap or barrier.]
>
> The long-term goal of this work is to **[larger future direction]**. The objective of this proposal is to **[bounded objective]**. Our central hypothesis is that **[testable claim]**, because **[mechanism or rationale]**. This hypothesis is supported by **[preliminary evidence, prior work, or engineering principle]**. The rationale for the proposed work is that **[why resolving this gap enables progress]**. We will test this hypothesis through three aims.
>
> **Aim 1: [Strong verb] [specific measurable objective].**
> *Working hypothesis / objective:* [What this aim tests or establishes.] *Approach:* [High-level approach.] *Expected outcome:* [What the aim will produce.] *Contribution:* [How it feeds the next aim or tests the central hypothesis.]
>
> **Aim 2: [Strong verb] [specific measurable objective].**
> *Working hypothesis / objective:* [Distinct from Aim 1.] *Approach:* [High-level approach with comparator.] *Expected outcome:* [Measurable result.] *Contribution:* [Role in the overall logic.]
>
> **Aim 3: [Strong verb] [specific measurable objective].**
> *Working hypothesis / objective:* [Distinct from Aims 1 and 2.] *Approach:* [High-level approach, often integration or stress-test.] *Expected outcome:* [Measurable result under more realistic conditions.] *Contribution:* [How it closes the central hypothesis.]
>
> The expected outcome of this work is **[specific contribution]**. This contribution is significant because **[why it matters at the field level]**. Successful completion will provide **[bounded foundation for future work]**, enabling **[next direction]** without overclaiming **[autonomy, deployment, or clinical outcome]**.

---

## 12. Final Checklist

Use this list to evaluate a Specific Aims page before sharing or submitting.

### Argument

- [ ] Can a reviewer summarize the whole project from this page alone?
- [ ] Does the first paragraph make the problem feel important?
- [ ] Is the gap precise — a barrier to progress, not just an absence of work?
- [ ] Is the objective bounded and clearly distinct from the long-term goal?
- [ ] Is the central hypothesis or premise testable, mechanistic, and specific?
- [ ] Is the rationale earned (preliminary data, prior work, or engineering principle)?

### Aims

- [ ] Are the aims meaningful units of work, not tasks?
- [ ] Do the aim titles read as a logical story?
- [ ] Is each aim distinct, with a different question?
- [ ] Are the aims connected but not catastrophically dependent?
- [ ] Does each aim include comparator logic where appropriate?
- [ ] Does each aim have measurable endpoints and success criteria?
- [ ] Is the project feasible within the funding period and resources?

### BME/robotics framing

- [ ] Does the page read as a hypothesis- or premise-driven investigation, not as device construction?
- [ ] Is the system-level integration principle clear?
- [ ] Are engineering metrics tied to biomedical or translational significance?
- [ ] Is the role of physical interaction or embodied sensing structurally necessary, not decorative?
- [ ] Does the page distinguish acquisition, control, guidance, diagnosis, and clinical outcome where relevant?

### Scope discipline

- [ ] Does the page avoid full-autonomy claims unsupported by validation?
- [ ] Does the page avoid clinician-replacement language?
- [ ] Does the page avoid all-patient, all-view, or all-setting claims?
- [ ] Does the page avoid clinical deployment claims unless deployment is directly tested?
- [ ] Are validation-stage claims restricted to the populations and conditions actually tested?

### Impact

- [ ] Is the final paragraph specific about what the project directly establishes?
- [ ] Does the impact paragraph translate aims into field-level value without overclaiming?
- [ ] Does the page avoid hidden assumptions about what users, reviewers, or institutions will accept?

### Readability

- [ ] Does every sentence earn its space?
- [ ] Are bold and italic emphasis used sparingly?
- [ ] Is white space used to make the page scannable?
- [ ] Does the page avoid excessive methods detail, jargon, and acronyms?
- [ ] Would a reviewer remember the project in one sentence after reading once?

---

## 13. The Core Rule

A Specific Aims page should not read like:

> "Here are three things I plan to do."

It should read like:

> "Here is an important problem. Here is the critical barrier. Here is the central claim. Here are the three logical tests of that claim. And here is why the field will be better if this succeeds."

For BME and robotics proposals especially, the strongest aims pages make the technology feel **necessary, not decorative** — and frame the work as a bounded, hypothesis- or premise-driven engineering-scientific investigation, not a promise to build a deployable system.

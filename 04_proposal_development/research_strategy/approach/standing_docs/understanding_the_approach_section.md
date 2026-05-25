# Understanding the Approach Section

**File:** `04_proposal_development/research_strategy/approach/standing_docs/understanding_the_approach_section.md`

**Role:** Standing methodological reference for the Approach subsection of the Research Strategy. Explains what Approach is for, what its components are, what it must communicate, what it must not do, how to keep it focused, and how to prevent it from stepping into the work of the Background and Significance (B&S) subsection, the Innovation subsection, or the Specific Aims page.

**This document is:** a living guide the writer returns to when drafting each aim of the Approach subsection, when stress-testing a draft against drift modes, and when calibrating rigor and comparator structure at the qualifier level. It is paired with `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` and `04_proposal_development/specific_aims/specific_aims_guide.md`; the three read as siblings and cross-reference rather than overlap.

**This document is not:** a draft of the Approach prose itself, a per-aim outline, a step pipeline for drafting each aim, a literature review, or a redefinition of the project's eight scope guardrails. The canonical scope authority is `01_project_baseline/scope_and_non_goals.md`; the canonical hypothesis authority is `01_project_baseline/central_hypothesis.md`; the canonical aim spec is `04_proposal_development/specific_aims/specific_aims.md`; the per-aim drafts and their pipelines live in `aim_1/`, `aim_2/`, and `aim_3/` (forthcoming). This guide tells the writer how to deploy that material; it does not substitute for it.

---

## 1. What the Approach Section Is For

The Approach subsection is the **plan that executes the proposal against the barrier B&S named**. B&S earns the right to propose; Approach proves the work is doable. Innovation argues what is distinctive about the plan; Approach shows the plan in operational detail. The Specific Aims page pledges *what will be done*; Approach specifies *how, with what, against what comparators, evaluated against what criteria, with what risks and fallbacks*.

After one read of Approach in isolation, a reviewer should be able to recite:

1. **The plan.** What each aim does as a concrete experiment, on what platform, against what disturbances.
2. **The link to the hypothesis.** Which prediction from the central hypothesis each aim tests, and how each endpoint maps to that prediction.
3. **The comparators.** What baseline conditions the proposal compares against, and why those comparators isolate the integration effect rather than measuring something else.
4. **The endpoints.** Primary and secondary measurements per aim, with explicit definitions and criteria for what would count as a positive, negative, or ambiguous result.
5. **The risks.** The specific failure modes that could compromise each aim, the mitigations or fallbacks for each, and what argument survives if a fallback fires.
6. **The rigor.** The trial counts, replicates, statistical posture, and acquisition discipline that make the result interpretable at the qualifier level.
7. **The dependency structure.** Which aim must succeed before the next, what each aim hands off to the next, and what is therefore irrecoverable if an early aim breaks.

The **unit of argument in Approach is the per-aim experiment**, not the global claim. B&S argues at the level of the field; Approach argues at the level of the experiment. A draft whose paragraphs argue *that the integration is needed* is still doing B&S work; a draft whose paragraphs argue *that this specific experiment, on this specific platform, against these specific comparators, decides this specific prediction* is doing Approach work.

Approach is also where the panel forms its **feasibility judgment**. The argument is no longer "this barrier matters"; it is "this candidate can run this experiment, knows what would invalidate it, and has thought about what to do when something goes wrong." A weak Approach loses the proposal on feasibility even when B&S and Innovation are strong. The discipline of Approach is the discipline of converting the proposal's motivation into a defensible plan that a reviewer can imagine succeeding.

---

## 2. The Aim Anatomy

Every aim in a strong Approach executes the same five moves. The five-move structure is the Approach analog of B&S's five argumentative moves (B&S guide §2). The moves need not appear as five named subheadings, and seasoned writers braid them, but every paragraph in an aim should serve one of the five.

| Move | Question it answers |
|---|---|
| **Move 1 — Rationale** | Which prediction does this aim test, and why does answering it depend on this experiment rather than another? |
| **Move 2 — Design and Methods** | What is done, on what platform, with what perception, control, and disturbance structure, against what comparators? |
| **Move 3 — Expected Outcomes** | What endpoints are measured, what magnitudes would count as success, and what would count as a negative or ambiguous result? |
| **Move 4 — Potential Problems and Alternatives** | What can fail, with what likelihood and severity, what mitigation or fallback is in place, and what argument survives if the fallback fires? |
| **Move 5 — Rigor** | What sample size, replicate structure, statistical posture, and acquisition discipline make the result interpretable? |

Each move has a characteristic failure mode.

**Move 1 (Rationale) fails into the restatement.** The opening reads as a paraphrase of the Aims page rather than a tightening of which prediction the experiment decides. The fix is to lift the central-hypothesis prediction by name and state the gap that this experiment specifically closes — not the broader field-level gap (that is B&S), and not the novelty (that is Innovation).

**Move 2 (Design and Methods) fails into the gadget catalog.** The paragraph itemizes components — sensors, controllers, models, platforms — without showing how they cohere into one experiment. The fix is to lead with the experimental procedure (what happens in a trial, in order), then introduce the components only as they enter that procedure.

**Move 3 (Expected Outcomes) fails into the wishful threshold.** The success criterion is a round number with no derivation ("we expect ≥80% attainment"). The fix is to anchor thresholds in prior literature, prior comparator performance, or operational meaning ("rates comparable to the matched component-only baseline reported in [cite], where comparability is defined as the 95% CI of the difference excluding meaningful decrement").

**Move 4 (Potential Problems and Alternatives) fails into the boilerplate paragraph.** A generic "there may be challenges with X, but we will address them by Y" closes the aim without naming a real failure mode or a real fallback. The fix is to name two or three specific failure modes per aim and write a concrete fallback for each, distinguishing fallbacks that preserve the argument from fallbacks that narrow the scope.

**Move 5 (Rigor) fails into the missing-n.** The aim does not state how many trials, how many fixtures or units, how many participants, or how the statistical posture handles small samples. The fix is to state n explicitly, pre-register the analysis intent at the level of which contrast carries the primary claim, and acknowledge what a small-n bench or feasibility study can and cannot conclude.

A useful self-check: write each move as a single sentence per aim. If any sentence is a placeholder or reads as generic to robotic acquisition writ large, that move has not been earned and the drafting work for that aim is incomplete.

### Reviewer-orientation paragraph (optional preamble; recommended where argumentative density warrants)

An aim whose argument carries unusually high density — multiple load-bearing citations across moves, several named failure modes, layered operationalization commitments — may carry a brief reviewer-orientation paragraph (~50–100 words) before its five-move structure. The orientation paragraph delivers the 30-second skim: central claim, what is tested, and the fallback posture, in two or three sentences. It contains no cross-aim handoff content (cross-aim cascade material belongs at the close of the aim, not at the open) and no novelty claims (Innovation territory).

The orientation is **recommended where it earns its place** — argumentative density that would otherwise push the Rationale move into double duty as both rationale and orientation — and is **not the default**. An aim whose argument fits the five-move structure cleanly without an opening skim aid does not need it.

---

## 3. The Six-Page Architecture

The Research Strategy is nine pages total; B&S occupies roughly two, leaving approximately six for Approach (with Innovation accommodated within the remainder of the page budget, typically one to one-and-a-half pages). Six pages across three aims is approximately two pages per aim, with optional shared setup carved out of the per-aim budget. Two pages per aim is not generous: argument density and figure economy decide whether the page count holds.

### Three architectural decisions

A draft makes three architectural decisions before any prose is written.

1. **Shared setup vs. distributed setup.** Reference-layer facts — the platform, the experimental fixture, the perception components, the operational definitions of the primary quality threshold, the validation-stage logic — are reused across all three aims. The draft either carries a shared preamble before Aim 1 or distributes that setup inside each aim. A shared preamble is denser and avoids repetition; a distributed setup is more readable per aim but costs words. The decision is made before drafting begins and is held to.
2. **Figure budget.** A figure pushes the aim that holds it toward the lower word band. Approach is the only Research Strategy subsection where figures unambiguously earn their space; B&S guide §3 routes system, control-loop, and experimental-design figures *out* of B&S and *into* Approach. Plan figure placement before drafting, not after, because the page-budget consequences are immediate.
3. **Per-aim length distribution.** Two pages per aim is a default, not a rule. The aim that grounds the entire integration claim (typically the perception-as-control-signal aim) often runs slightly long; the aim that primarily extends an established methodology to a new disturbance regime can run shorter. The draft commits to a per-aim length target during pre-draft warm-up.

### Length distribution per aim

| Move | Approximate share of an aim |
|---|---|
| Rationale (Move 1) | 10–15% |
| Design and Methods (Move 2) | 35–45% |
| Expected Outcomes (Move 3) | 15–20% |
| Potential Problems and Alternatives (Move 4) | 20–25% |
| Rigor (Move 5) | 5–10% |

**Note on the optional reviewer-orientation paragraph (§2).** When an aim carries the optional reviewer-orientation preamble, allocate **5–10%** of the aim's word budget to it. The five-move bands above then cover the remaining ~90–95% of the budget; the Rationale band can run at the lower edge (or slightly below) when the orientation paragraph absorbs some rationale-adjacent framing.

Design and Methods is the largest move because it carries the experimental procedure; Potential Problems and Alternatives is the second-largest because it carries feasibility credibility. The most common architectural mistake is to overweight Design and Methods at the expense of Potential Problems and Alternatives — the draft reads as a description of what will be done without a credible account of what could go wrong. The reverse failure (overweighting risks at the expense of design) is rarer but indicates that the experimental procedure is not yet settled.

### Bibliography budget

Approach typically consumes the residual 30–50% of the 2-page bibliography after B&S takes 50–70% (B&S guide §8). Citation density in Approach is highest in Methods (anchoring instrumentation choices and analytical methods to prior precedent) and in Potential Problems and Alternatives (anchoring failure-mode plausibility and fallback feasibility). Rationale is lightly cited, since the predictions and the hypothesis are anchored in the Aims page and `central_hypothesis.md`.

### Headings and visual hierarchy

- One subsection heading per aim, with the aim title (verbatim from the Aims page). Sub-headings within an aim earn their place when they signpost the move structure; they are not required. An aim with five sub-headings (one per move) has fragmented its argument into a list and reads worse than the same content with two or three well-placed signposts.
- Bold emphasis belongs only on the prediction the aim tests, the primary endpoint definition, and at most one navigational phrase per aim. Reviewers re-find these phrases when skimming for the feasibility judgment.
- The shared setup, if present, sits above Aim 1 under its own heading; it is not folded into the Research Strategy's overall introduction.

---

## 4. Hypothesis-to-Endpoint Logic

Every aim in Approach must test a named prediction from the central hypothesis, and every endpoint reported in an aim must map to a prediction. This is the single most reliable structural check on the proposal's internal coherence. A weak Approach reports endpoints whose connection to the hypothesis is implicit; a strong Approach reports endpoints whose connection is named in the same paragraph that introduces them.

### The traceability chain

The chain runs in one direction:

> central hypothesis → named prediction → aim that tests the prediction → endpoint family that operationalizes the prediction → specific measurements with thresholds → contrast against comparator(s) that isolates the integration effect.

A draft passes the traceability test when, for every measurement reported in an aim, the writer can produce a one-sentence walk from the measurement back to a prediction without inventing intermediate logic. If the walk requires an unwritten justification ("attainment success rate reflects integration because…"), the justification belongs in the Rationale or in the Methods, depending on whether the missing step is conceptual or operational.

### What lives where

| Artifact | Authoritative file |
|---|---|
| The central hypothesis and its predictions | `01_project_baseline/central_hypothesis.md` |
| Aim titles, primary and secondary endpoint families, three named views | `04_proposal_development/specific_aims/specific_aims.md` |
| The Aims page objective and central-hypothesis statement | `04_proposal_development/specific_aims/specific_aims.md` |
| Endpoint operationalization per aim (definitions, thresholds, statistical structure) | This Approach guide and the per-aim Methods prose |

The Approach guide does not re-derive predictions and does not re-state aim titles. It treats the Aims page and `central_hypothesis.md` as the canonical specifications the Approach must execute against. Where the Aims page lists an endpoint family ("end-to-end latency, signal stability, graded confidence decline"), Approach operationalizes it (the sampling rate at which latency is measured, the controlled coupling-loss protocol, the statistical comparison against the offline-classifier baseline). Operationalization is Approach's job; specification is the Aims page's.

### The endpoint-claim distinction

The Approach writer must hold the distinction between an **acquisition-side endpoint** and a **clinical-outcome endpoint** (cross-reference `specific_aims_guide.md` §5.F). Approach reports acquisition-side endpoints: view attainment, view maintenance, perturbation recovery, force-safety bounds, perception latency and stability. It does not report diagnostic-outcome endpoints (whether a diagnosis was made correctly) or clinical-outcome endpoints (whether a patient's care changed). Sentences that drift toward outcome-level claims signal the endpoint boundary in `01_project_baseline/scope_and_non_goals.md` has been crossed; the rewrite move is in §14D below.

---

## 5. Comparator and Baseline Discipline

A claim that closed-loop integration improves acquisition is only as strong as the comparator that isolates the integration effect. The single most reviewer-visible weakness in a qualifier-level Approach is a comparator structure that cannot rule out the alternative explanation that any individual component would have produced the same result.

### The integration-effect isolation problem

A closed-loop integration of this kind couples a runtime perception signal with an adaptive control action. To isolate the integration effect, the comparator structure must include conditions in which each component is present without the other, against an open-loop baseline that holds neither. The canonical four-condition structure is:

| Condition | Perception input | Adaptive control | What it isolates |
|---|---|---|---|
| Open-loop | absent | absent | The lower bound: scripted execution without runtime adaptation. |
| Control-only | absent | adaptive control without runtime perception input | The contribution of adaptive control alone. |
| Perception-informed, partial control | present | a subset of the adaptive control channels driven by perception | The contribution of a single perception-driven control channel. |
| Integrated closed-loop | present | full adaptive control driven by the perception input | The combined effect. |

If the closed-loop condition outperforms all three component conditions, the integration effect is plausible. If the closed-loop condition outperforms only the open-loop baseline, the effect attributable to integration cannot be distinguished from the effect attributable to either component individually.

### What counts as a fair comparator

A comparator is fair when it is matched on every variable the integration claim does not depend on:

- **Matched target and conditions.** Same fixture or participant cohort, same target task, same operating conditions.
- **Matched perception input where applicable.** When a perception-informed comparator uses runtime perception, the perception model and its inference rate are the same as in the integrated condition.
- **Matched safety bounds.** Actuation ceilings, dwell limits, and abort criteria are identical across conditions.
- **Matched operator role.** If an operator initiates and supervises the trial, the operator's role is identical across conditions.
- **Matched run order or randomized.** Order effects (fixture warm-up, operator fatigue, drift in operating conditions) are controlled by either matched ordering or randomization.

A comparator that fails any of these matches measures the mismatch, not the integration.

### Component comparators vs. gold-standard comparators

Approach at the qualifier level prefers **component-isolation comparators** over gold-standard human comparators. Comparing the closed-loop system against an expert sonographer mixes two confounded effects (the integration vs. human performance) and invites the reviewer to score the work as a partial replacement claim — which `01_project_baseline/scope_and_non_goals.md` disclaims. The fair human comparator at the qualifier level is **acquisition discipline** (whether an expert can re-acquire the views the system attempts), not **acquisition outcome** (whether the expert wins). Gold-standard human performance can appear as an upper-bound reference, but it is not the primary contrast.

### Comparator selection drift

The most common comparator drift is to include only comparators the proposed system reliably beats. A draft whose comparator list is "open-loop and nothing else" reveals that the proposer has not yet committed to isolating the integration effect. A draft whose comparator list includes a deliberately strong component-only baseline signals that the proposer has and is willing to be measured against it. The single most useful pre-draft question for an aim is: *what comparator would, if it matched the closed-loop condition, falsify the integration claim?* That comparator belongs in the design.

---

## 6. Potential Problems and Alternatives

This move separates strong feasibility scoring from weak feasibility scoring. At the qualifier level it is also the move where a candidate's research maturity is most visible. A boilerplate paragraph ("there may be challenges with X, but we will address them") signals that the candidate has not yet thought hard about what could break. A specific, scoped, mitigated set of named failure modes signals the opposite.

### Anatomy of a strong Potential Problems and Alternatives block

A strong block per aim runs the same four-step sequence per named failure mode:

1. **Name the failure mode specifically.** Not "perception may underperform" but "the perception signal exhibits oscillation under graded sensor-input degradation, producing chatter in the control loop." The failure has an operational signature.
2. **Scope likelihood and severity.** State whether the failure is plausible (prior precedent, pilot evidence, structural risk) or speculative, and whether it would invalidate the aim, narrow the aim, or leave a partial result. Likelihood and severity together set how much mitigation the failure deserves.
3. **State the mitigation, fallback, or scope narrowing.** Three response classes, in order of preference: a mitigation that prevents the failure (e.g., a low-pass filter on the perception signal); a fallback that runs an alternative experiment producing a related but narrower claim (e.g., offline replay of recorded trials if the runtime loop becomes unstable); a scope narrowing that excludes the failure regime (e.g., excluding the most-degraded trial subset from the primary contrast and reporting it only as exploratory).
4. **State what argument survives if the fallback fires.** Distinguish "the experiment fails and we learn something" (the proposal still produces a defensible result, just a different one) from "the experiment cannot run" (the proposal is irrecoverable). Reviewers score the second case much more harshly; the discipline is to ensure that no aim has more than one mode in the second category.

### The two failure categories

A useful taxonomy for failure modes in this kind of project:

| Category | Examples | Disposition |
|---|---|---|
| **Bounded methodological failures** | Perception drift, controller instability, fixture degradation, calibration drift, operator-protocol variance | Mitigated or absorbed by acquisition discipline. Should not block the aim; should be reported transparently. |
| **Aim-invalidating failures** | The feedback signal cannot be made stable enough to close the loop; the comparator structure cannot be implemented on the chosen platform; the disturbance protocol cannot reach realistic severity at the bench stage | The aim has a fallback that produces a related, narrower claim. The fallback is named and the surviving argument is stated. |

A draft that names only bounded methodological failures has avoided the harder question. A draft that names aim-invalidating failures without a fallback has admitted irrecoverability. The target is: every aim names at least one bounded failure (to demonstrate methodological awareness) and at least one aim-invalidating failure with a stated fallback (to demonstrate research maturity).

### Alternatives are not the same as fallbacks

An **alternative** is a different way to test the same prediction; a **fallback** is what runs when the primary experiment cannot. An aim that lists alternatives without fallbacks has not yet committed to a primary experiment. An aim that lists fallbacks without alternatives may be insufficiently exploratory. Both belong in this section; the writer keeps them labeled.

---

## 7. Border Discipline

Approach has three borders, each policed by a different rewrite move.

### A. Approach vs. B&S

B&S argues that the field has a barrier; Approach argues that this specific experiment closes it. The temptation in Approach is to re-argue the gap before describing the experiment, especially in the Rationale move of each aim. Resist this. The Rationale of each aim *cites* the barrier (one sentence is enough, often a single clause) and moves on to which prediction the aim tests.

| Weak (Approach as B&S rerun) | Better (Approach as execution) |
|---|---|
| "Runtime integration of image-quality feedback with adaptive control under realistic disturbances remains unresolved in the field." | "Aim 1 tests the prediction that the view-adequacy signal can serve as a control input by characterizing its latency, stability, and graded-confidence behavior during controlled coupling loss." |
| "The field has not addressed view maintenance under realistic perturbations." | "Aim 3 imposes respiratory, rib-interference, and coupling-loss disturbances on the phantom, measures maintenance duration above the per-view diagnostic-quality threshold, and compares the closed-loop condition against pose-only and force-only baselines." |

A sentence in Approach should describe what the experiment does or what the experiment produces. If the sentence describes what the field lacks, it has slipped back into B&S.

### B. Approach vs. Innovation

Innovation argues that the proposed approach is distinctive; Approach argues that the proposed approach is feasible. The temptation in Approach is to defend the choice by claiming it is novel — that is Innovation's job. Approach defends choices by anchoring them to prior precedent, demonstrated capability, and the requirements of the experiment.

| Weak (Approach as Innovation spoiler) | Better (Approach as feasibility argument) |
|---|---|
| "We use a novel deep-learning view-adequacy model that no prior system has integrated with adaptive control." | "We use a view-adequacy model whose offline classification performance is precedented in [cite]; the open question this aim tests is whether the same model's runtime output is stable and low-latency enough to serve as a control input." |
| "The closed-loop architecture is novel in coupling perception to force-pose adaptation." | "The closed-loop architecture couples perception to force-pose adaptation through [named control law]; this aim tests whether that coupling, on this platform, yields the predicted improvement in maintenance and recovery." |

A useful heuristic: Approach says *we use X because the experiment requires Y*. Innovation says *what is distinctive about our use of X is Z*. Do not perform the second move in the first subsection.

### C. Approach vs. Specific Aims

The Specific Aims page pledges aim titles, predictions, and endpoint families. Approach executes against that pledge with operational detail. The temptation in Approach is to re-pledge — to restate aim titles and endpoint families before describing the experiment — which wastes scarce page budget and signals that the draft has not yet committed to operational specificity. The first sentence of each aim in Approach can name the aim (the title is the same as on the Aims page) and the prediction (the prediction is the same as in `central_hypothesis.md`); the second sentence is already operational.

| Weak (Approach as Aims rerun) | Better (Approach as Aims execution) |
|---|---|
| "Aim 2 will test whether closed-loop force-pose control can reliably and efficiently attain diagnostic-quality selected TTE views." | "Aim 2 attains views in a phantom under the four-condition comparator structure (open-loop, force-only, pose-only-with-image, closed-loop), with attainment success and time-to-view as primary endpoints and per-view diagnostic-quality criteria pre-registered." |
| "Endpoints include attainment success rate and time-to-view." | "Attainment success is operationalized as a view reaching the per-view diagnostic-quality threshold within the trial budget; time-to-view is measured from trial start to the first sustained diagnostic-quality interval." |

### The substitution test in Approach

The substitution test (B&S guide §5, §6) applies to Approach with a sharper edge. An Approach sentence in Tier-1 territory should still make sense under any closed-loop BME proposal targeting the same kind of integration barrier — robotic palpation, robotic suturing, robotic endoscopic acquisition, any other instance of perception-to-actuation runtime integration. A sentence so specific to this project's robot, this project's phantom, or this project's three views that it would be nonsensical under any other proposal is Tier-2 content and belongs in §14. A sentence so generic that it would apply to any biomedical proposal of any kind ("we will use standard methods of statistical analysis") is doing none of the five moves and should be cut.

---

## 8. Rigor, Trials, and Statistics Posture

Approach at the qualifier level is calibrated to qualifier rigor, not clinical-trial rigor. Reviewers expect that a doctoral candidate's proposed experiments are interpretable, not that they are powered for regulatory submission. The discipline is to state n, replicate structure, and statistical posture clearly enough that interpretability is defensible without overclaiming.

### Trial counts and replicates

- **State n explicitly per aim.** Trial counts in the dozens are usual at the bench stage; participant counts in the single digits or low double digits are usual at the feasibility stage. Vague language ("a sufficient number of trials") is read as undercommitted.
- **Distinguish replicates from independent units.** Repeated trials on the same fixture in the same session are not independent; the analysis treats session-level effects as nested. Participant-level replication is independent across participants; trial-level repetition within a participant is nested.
- **Pre-specify the primary contrast.** Each aim has one primary contrast that carries the aim's claim (e.g., the integrated closed-loop vs. the strongest perception-informed partial-control comparator on the aim's primary endpoint). Secondary contrasts are reported but not the basis for the primary conclusion. This is the single most effective rigor move at the qualifier level.

### Statistical posture

- **Effect sizes with confidence intervals over p-values.** A 95% CI on the difference in attainment success between closed-loop and the strongest component-only baseline is more interpretable than a p-value at a small n.
- **Acknowledge what the n supports.** A feasibility-scale study can demonstrate that an effect is plausible and bound its magnitude; it does not establish generalizable performance. The Approach prose says this in one sentence per aim, not in a defensive footnote.
- **Pre-register the analysis intent at the aim level.** The Aims page does not include statistical detail; the Approach does. Pre-registration here means specifying, before data collection, which contrast carries the claim, what effect-size magnitude is the threshold for declaring the prediction supported, and what handling of missing or aborted trials applies.

### Acquisition discipline

Beyond statistics, rigor in Approach is about acquisition discipline: how trials are run, how the protocol is held constant across conditions, how aborts are recorded, how the safety envelope is monitored. A sentence per aim on acquisition discipline (operator role, abort criteria, safety monitoring, data-loss handling) earns more credibility than a paragraph on advanced statistics.

---

## 9. Figures Discipline

Approach is the only Research Strategy subsection where figures unambiguously earn their space. B&S guide §3 routes system-level, control-loop, and methodological figures *out* of B&S and *into* Approach; Innovation rarely carries figures of its own. The Approach figure budget is therefore the proposal's primary visual real estate.

### The three figure families

| Family | Carries | Typical placement |
|---|---|---|
| **Control-loop / system concept** | Perception → control → actuation → image → perception, with the integration named at the loop closure | Shared setup or top of Aim 1; the proposal's single most load-bearing figure |
| **Experimental design** | The comparator structure (which condition runs which components), the disturbance taxonomy, the trial-flow | Top of the aim that carries the most comparators (typically Aim 2 or Aim 3) |
| **Fixture and disturbance** | The experimental fixture geometry and the imposed disturbance signals (the realistic-condition perturbations the integrated loop is evaluated against) | The aim where the disturbance regime is most elaborated, typically the robustness-and-maintenance aim |

### Figure discipline

- **Figures replace prose; they do not supplement it.** A figure whose caption restates what the prose already said is decoration. A figure that makes a comparator structure or a disturbance taxonomy legible in a glance saves a paragraph of prose.
- **Caption density matters.** Captions in Approach can be longer than captions in a paper — they sometimes carry condition definitions, abbreviation expansions, or the per-condition threshold definitions — but they are not where the prose's argument lives.
- **One figure per aim is the maximum unless the page budget allows otherwise.** Two figures in one aim almost always indicates that one is redundant with the prose; rarer is the case where two figures cohere into a single visual claim.
- **Figures cost word budget.** Plan the figure placement before drafting prose so the per-aim word target is set against the figure-occupied space, not corrected later.

---

## 10. Drift and Failure Modes

The drift modes below are the specific named patterns that produce weak Approach subsections. Each is paired with a problem statement and a fix.

### Drift 1 — Gadget-Build Framing

| Problem | Fix |
|---|---|
| The aim reads as a description of a system being built (the platform, the sensors, the software stack) rather than an experiment being run. | Lead each aim with the experimental procedure (what happens in a trial, in order). Components enter the prose only as they enter the procedure. |

### Drift 2 — Milestone-Not-Experiment

| Problem | Fix |
|---|---|
| Endpoints are milestones (the model runs at the target rate, the controller is implemented, the fixture moves on schedule) rather than measurements that decide a prediction. | Replace milestone endpoints with measurement endpoints (latency distribution measured under controlled degradation, attainment or success rate against comparators, maintenance duration above the relevant threshold). |

### Drift 3 — Missing Fallback

| Problem | Fix |
|---|---|
| The aim names failure modes without fallbacks, or names fallbacks without stating what argument survives if the fallback fires. | Run the four-step sequence in §6 (name, scope, mitigate or fall back or narrow, state what survives) per named failure mode. |

### Drift 4 — Validation-Jump

| Problem | Fix |
|---|---|
| The validation chain skips a stage (e.g., the proposal moves from computational evidence to volunteer feasibility without a phantom interlock, or claims volunteer validation from phantom data). | Hold the staged sequence: computational → phantom → exploratory healthy-volunteer feasibility. Skipping a stage requires justification; collapsing the language across stages requires a rewrite. |

### Drift 5 — Endpoint Overclaim

| Problem | Fix |
|---|---|
| An acquisition-side endpoint is described as if it were a diagnostic or clinical-outcome endpoint ("the system improves diagnostic confidence"). | Restate the endpoint as acquisition-side: view attainment, view maintenance, perturbation recovery, force-safety bounds. Diagnostic confidence is downstream of acquisition and not measured here. |

### Drift 6 — Scope Creep (Closed-Loop → Autonomy)

| Problem | Fix |
|---|---|
| Methods prose admits autonomy language ("autonomous probe placement," "the system selects the view independently") inconsistent with the project's bounded-autonomy posture. | Rewrite in shared-autonomy or closed-loop-acquisition language (cross-reference `specific_aims_guide.md` §5.E and §14D below). The system performs perception-driven adjustment within shared autonomy under operator and safety oversight. |

### Drift 7 — Hardware-First Framing

| Problem | Fix |
|---|---|
| The robot, the platform, or the device is the topic of the aim; the integration claim and the experiment are subordinate. | Reframe so the experiment is the topic and the platform is the most logical instrument for running it. If the aim survives the removal of hardware language, the aim is making an experimental argument; if it does not, the aim is a build description. |

### Drift 8 — Comparator Straw-Manning

| Problem | Fix |
|---|---|
| The comparator list includes only conditions the proposed system reliably beats (e.g., open-loop only, no component-isolation conditions). | Add the strongest component-only baselines the design supports (force-only, pose-only-with-image). The pre-draft question is: which comparator, if matched, would falsify the integration claim? |

### Drift 9 — Latency-as-Throughput Conflation

| Problem | Fix |
|---|---|
| Perception performance is reported as frame rate or inference rate; the control-relevant quantity is end-to-end sensor-to-actuator latency. | Report end-to-end latency as the primary timing endpoint; frame rate and inference rate are secondary or descriptive. The distinction matters because a fast model with slow upstream and downstream stages is not a low-latency loop. |

### Drift 10 — Attainment-Maintenance Collapse

| Problem | Fix |
|---|---|
| Attainment (reaching a view) and maintenance (holding a view) are treated as one endpoint; both are evaluated as "did the system find the view." | Separate the two endpoint bundles. Attainment is a one-shot success at trial start; maintenance is a hold problem under disturbance, evaluated over time above the per-view diagnostic-quality threshold. |

### Drift 11 — Perturbation-as-Noise-Only

| Problem | Fix |
|---|---|
| Disturbances (physiological motion, sensor-input degradation, geometric occlusion) are described as noise to be rejected, ignoring that the perception signal is itself informative about the disturbance state. | Frame disturbances as signals the integration can read and act on, not just noise the controller suppresses. The proposal's claim is that the integrated loop handles the disturbance regime, not that it filters it out. |

### Drift 12 — The Disappearing Reader

| Problem | Fix |
|---|---|
| Methods prose reads as internal note-taking — dense procedure with no transitions, no signposting from move to move, no reminder of which prediction the experiment decides. | Add a one-sentence pointer at each move transition, especially the Rationale → Design and Methods transition and the Design and Methods → Expected Outcomes transition. The reader should always know which move they are in. |

---

## 11. Discipline Tests

The tests below are self-audit tools the writer applies to an Approach draft. Each test takes thirty seconds to run and catches a different category of drift.

### 1. The aim-anatomy completeness test

For each aim, label every paragraph with the move it serves (Rationale, Design and Methods, Expected Outcomes, Potential Problems and Alternatives, Rigor). If any move is missing, the aim is incomplete. If two paragraphs serve the same move and the aim is at its length target, fold them.

> **Pass:** every aim has all five moves, each cleanly identifiable. **Fail:** any move is missing or duplicated without reason.

### 2. The substitution test

For each Tier-1 sentence in the Approach prose, ask: would this sentence still make sense under a different closed-loop BME proposal targeting the same kind of integration barrier? Tier-1 sentences must pass. For each Tier-2 sentence (project-specific), apply the inverse: would the sentence be nonsensical under a different proposal? Tier-2 sentences must explicitly fail in the project's direction.

> **Pass:** every Tier-1 sentence is specific to the experiment and generic to the project; every Tier-2 sentence is specifically project-tailored. **Fail:** Tier-1 sentences depend on project specifics; Tier-2 sentences could apply to any proposal.

### 3. The hypothesis-to-endpoint traceability test

For every endpoint reported in an aim, trace it back to a prediction in the central hypothesis in one sentence without inventing intermediate logic. If the trace requires unwritten justification, the missing step belongs in Rationale or in Methods.

> **Pass:** every endpoint has a one-sentence trace to a prediction. **Fail:** any endpoint is reported without a stated link to a prediction.

### 4. The comparator-isolation test

For each aim, identify the comparator that would falsify the integration claim if it matched the closed-loop condition. Confirm that comparator is in the design. If the design contains only comparators the system reliably beats, the comparator structure is straw-manned.

> **Pass:** every aim's design includes at least one comparator whose match would falsify the integration claim. **Fail:** the design contains only easily-beaten comparators. |

### 5. The fallback-presence test

For each aim, confirm that at least one named aim-invalidating failure mode has a stated fallback, and that the fallback's surviving argument is stated. Confirm also that no aim has more than one failure mode in the unrecoverable category.

> **Pass:** every aim has a fallback that produces a defensible narrower claim. **Fail:** any aim has unrecoverable failure modes without fallbacks, or no fallback at all.

### 6. The scope-guardrail vocabulary test

Run the eight project scope guardrails as a vocabulary filter (§14D). Flag any sentence that admits full autonomy, sonographer replacement, all-views/all-patients claims, clinical-outcome endpoints, deployment readiness, custom-hardware contribution claims, or end-to-end clinical workflow language. Rewrite each flagged sentence.

> **Pass:** no scope-guardrail violations. **Fail:** any drift into the vocabulary the project explicitly disclaims.

---

## 12. Final Checklist

Before the writer considers an Approach aim — or the full Approach subsection — finished, the following sub-checklists should pass. Each is a one-sentence question answered `[ ]` (not yet) or `[x]` (passed).

### Argument

- [ ] Each aim has all five moves cleanly identifiable.
- [ ] The unit of argument is the per-aim experiment, not the field-level claim.
- [ ] Each aim's Rationale names the prediction it tests in one sentence.
- [ ] Each endpoint has a stated trace to a prediction.
- [ ] Each aim has at least one named aim-invalidating failure mode with a stated fallback.

### Border discipline

- [ ] No paragraph re-argues the field-level gap (B&S territory).
- [ ] No sentence claims novelty (Innovation territory).
- [ ] No paragraph restates aim titles and endpoint families without operationalizing them (Aims-page territory).
- [ ] The substitution test passes for every Tier-1 sentence.
- [ ] Project-specific content is quarantined to the Tier-2 notes section (or to the per-aim drafts, when those exist).

### Scope discipline

- [ ] The eight scope guardrails (§14D) are clean.
- [ ] No autonomy, replacement, all-views/all-patients, clinical-outcome, deployment-readiness, custom-hardware, or end-to-end clinical workflow language.
- [ ] Acquisition-side endpoints throughout; no diagnostic-outcome or clinical-outcome endpoints.
- [ ] Staged-validation language is held (computational → phantom → exploratory healthy-volunteer feasibility).
- [ ] Platform is described as experimental vehicle, not as contribution.

### Rigor

- [ ] n is stated explicitly per aim.
- [ ] Replicates and independent units are distinguished.
- [ ] The primary contrast per aim is pre-specified.
- [ ] Effect sizes with confidence intervals are reported, not only p-values.
- [ ] What the n supports — and does not support — is stated in one sentence per aim.

### Figures

- [ ] The control-loop / system-concept figure is present and lives in Approach, not B&S.
- [ ] Each figure replaces prose rather than supplementing it.
- [ ] Captions carry condition definitions and per-view thresholds where applicable.
- [ ] The figure budget per aim is held; no aim carries more than one figure unless the page budget allows.

### Readability

- [ ] Each aim reads top to bottom in one pass; the move structure is visible.
- [ ] Transition sentences signal the move-to-move structure.
- [ ] No paragraph reads as internal note-taking.
- [ ] The bibliography budget is within Approach's residual allotment after B&S.
- [ ] The per-aim length target is met without fragmenting the argument.

A draft that fails any line on the checklist is not yet finished. The most common failures at the qualifier level are in the Rigor and Border-discipline checklists; the writer should run these two before the others.

---

## 13. The Core Rule

The shortest formulation of this guide:

> Weak Approach says, *here is what we will do.*
>
> Strong Approach says, *here is the experiment that decides the named prediction, here is the comparator that isolates the integration effect, here is the endpoint that operationalizes the prediction, and here is the fallback that preserves the argument when the primary experiment cannot run.*

Approach executes the proposal. It does not re-argue the gap, claim novelty, or re-pledge the aims. It states the experiment specifically enough that a reviewer can imagine running it, comparatively enough that the integration claim is isolated from its components, rigorously enough that the result is interpretable at the qualifier level, and honestly enough that what could go wrong is named and provisioned for. Everything past the section's last aim is a different job for a different subsection.

---

## 14. Project-Tailored Notes for the Closed-Loop TTE Proposal

The principles in §§1–13 hold for any Approach subsection in a closed-loop BME proposal at this stage. The notes below operationalize those principles for the closed-loop robotic transthoracic echocardiography (TTE) acquisition project. Each subsection translates a general principle into a project-specific drafting filter.

### A. Barrier protection

The project's barrier, as fixed in `01_project_baseline/project_brief.md` and `01_project_baseline/central_hypothesis.md`, is **runtime integration of real-time image-quality feedback with adaptive force-pose control for diagnostic-quality TTE acquisition under realistic disturbances**. Not workforce shortage. Not view-adequacy classification. Not robot mechanical novelty. Not autonomous diagnosis. Not end-to-end clinical workflow.

The single biggest drafting risk for this project's Approach is component-level prose crowding out the integration-level experiment. Image-quality assessment, force-pose control, cardiac robotic acquisition, deep-learning view classification, and admittance/impedance control each have rich literatures, and each will tempt paragraph-level expansion inside an aim's Design and Methods. The discipline is: state the component just enough to anchor it to prior precedent (one to two sentences), then return immediately to what the aim's experiment does with the integrated coupling.

The substitution test applies here with particular force. An Approach sentence in this proposal's Tier-1 territory should still make sense if the project's specific deep-learning model, specific control law, or specific collaborative-arm vendor were swapped for any other reasonable choice targeting the same integration barrier. Sentences that depend on those specific choices belong in this Tier-2 block or in the per-aim notes — not in the general Methods prose.

### B. Literature-folder map for Approach

The project's literature is organized in `03_literature/` by proposal function. For drafting Approach, the folders feed the aims as follows.

| Folder | Feeds aim(s) | Posture in Approach |
|---|---|---|
| `01_significance/` | none directly | Out of Approach; routed to B&S (significance and stake). Touch only if a sentence in Approach has drifted back into significance framing. |
| `02_current_field/` | none directly | Out of Approach; routed to B&S (field-state) and selectively to Innovation. |
| `03_core_research_gap/` | shared context (motivation citation only) | Out of Approach as primary feed; cite once per aim in the Rationale to anchor the prediction the aim tests. |
| `04_methods_and_control/` | Aim 1 primarily; Aims 2 and 3 as substrate | Primary feed for perception-as-control-signal framing (Aim 1) and for the integration claim's methods anchoring. Latency as a first-order design constraint is sourced here. |
| `05_validation_models/` | Aim 3 primarily; Aim 2 as substrate | Primary feed for the staged-validation logic and the disturbance taxonomy. Maintenance-vs-attainment separation is sourced here. |
| `06_competitors_and_prior_systems/` | All three aims for comparator discipline; primarily Innovation | Selective into Approach for fair-comparator design (what counts as a matched comparator on a closely related prior system) and for the operational definition of attainment used in adjacent prior work. |
| `07_methods_extraction/` | All three aims for endpoint operationalization | Primary feed for per-aim endpoint definitions and statistical structures. The most-consulted folder during Methods drafting. |
| `08_hardware_and_system_architecture/` | Aims 2 and 3 platform framing | Primary feed for the platform-as-vehicle defense and for the platform-class bracket (force/torque sensing, collaborative arm class, frame grabber and inference compute envelope). |

If the writer is reaching for a citation from `01_significance/`, `02_current_field/`, or `03_core_research_gap/` to make an Approach point, the point is almost certainly a B&S point in disguise.

### C. Project reference layer

The shared facts the three aims reuse — the reference layer — sit at the Approach level (not in any single aim) regardless of whether the proposal prose carries a standalone shared preamble or distributes the setup inside each aim. Each fact gets one to two sentences when it first appears and is not re-elaborated.

| Reference fact | Posture |
|---|---|
| **Robot platform** | A collaborative arm class with force/torque sensing and a clinical-grade ultrasound scanner. Specific vendor and model are named once as instantiation; design choices are not defended; the platform is the experimental vehicle, not the contribution. |
| **Phantom** | A TTE-relevant motion-programmable phantom capable of imposing respiratory motion, rib-interference geometry, and acoustic-coupling variation at controlled severities. The phantom is specified at the level required to interpret Aim 3 disturbance results. |
| **View-adequacy model** | A deep-learning view-quality scorer treated as a control-relevant signal, not as an offline classifier. Its offline classification performance is precedented in prior literature; Aim 1 tests whether its runtime behavior (latency, stability, graded confidence decline) meets the requirements of a control input. |
| **Diagnostic-quality at attainment** | A per-view, expert-anchored, prospectively defined threshold operationalized as an external-observer rating against pre-registered criteria. The three views (PLAX, mid-papillary PSAX, A4C) may carry view-specific criteria; the threshold definitions are stated before data collection, not after. |
| **Staged-validation logic** | Computational → phantom → exploratory healthy-volunteer feasibility under operator and safety oversight. No stage substitutes for another; volunteer feasibility is feasibility, not clinical validation. The language across stages is held distinct. |

### D. Scope-guardrail filter applied to Approach

The eight scope guardrails in `01_project_baseline/scope_and_non_goals.md` are the canonical boundaries of the project. They apply throughout the proposal; they apply with particular force to Approach because methodology prose is the most common site of scope drift (autonomy posture, view-coverage, validation-stage language, platform-contribution framing). Each row below names a guardrail, the language that signals violation in Approach prose, and the rewrite move. This operationalizes the guardrails as a sentence-level filter for Approach; it does not redefine them.

| Guardrail | Violating language in Approach | Rewrite move |
|---|---|---|
| Autonomy boundary | "autonomous probe placement," "the system selects the view independently," "automated scanning" | Use "closed-loop acquisition under operator and safety oversight," "shared autonomy," "supervised acquisition assistance," "perception-driven probe adjustment within bounded autonomy." |
| Workforce boundary | "replaces sonographer expertise," "addresses the sonographer shortage by automating acquisition" | Use "extends access in resource-constrained settings," "reduces single-operator dependence," "supports acquisition under shared autonomy." |
| View-coverage boundary | "all standard echocardiographic views," "the comprehensive TTE exam," "extends to any cardiac view" | Use "the defined three-view subset (PLAX, mid-papillary PSAX, A4C)," "a bounded subset of standard TTE views as proof-of-concept." |
| Patient and setting boundary | "across patient populations," "in clinical cardiac care settings," "robust to all body habitus" | Use "across the healthy-volunteer feasibility cohort," "under the acquisition conditions tested," "across the body-habitus range present in the cohort." |
| Endpoint boundary | "improves diagnostic accuracy," "improves patient outcomes," "increases clinical decision confidence" | Use acquisition-side endpoints: "view attainment success," "view maintenance duration above threshold," "perturbation recovery time," "force-safety bound compliance." |
| Validation boundary | "validated for clinical deployment," "demonstrates clinical readiness," "regulatory validation" | Use "evaluated under exploratory healthy-volunteer feasibility with operator and safety oversight," "staged validation under progressively realistic conditions." |
| Robotics boundary | "novel robotic platform," "custom robotic system designed for cardiac acquisition," "the platform's distinctive mechanical design" | Use "a standard collaborative arm class with force/torque sensing as experimental vehicle," "the platform is instantiation; the contribution is closed-loop integration." |
| Translational boundary | "deployment-ready system," "clinical workflow integration," "FDA pathway," "productization" | Use "foundation for future translational evaluation," "bounded engineering-scientific feasibility contribution," "proof-of-concept under defined acquisition conditions." |

The canonical statements of the guardrails live in `scope_and_non_goals.md`. This subsection is the Approach-side vocabulary filter, not a redefinition.

### E. Three-view discipline at the Approach level

Unlike B&S, Approach names the three views: parasternal long-axis (PLAX), mid-papillary parasternal short-axis (PSAX), and apical four-chamber (A4C). Two implications follow.

1. **View-specific attainment criteria.** Diagnostic-quality at attainment is operationalized per view. PLAX, mid-papillary PSAX, and A4C may carry different expert-anchored criteria (the visible structures differ; the standardness conditions differ). The criteria are pre-registered before data collection.
2. **View-specific endpoints where applicable.** Maintenance durations, perturbation recovery times, and force-safety profiles may differ per view due to differing acoustic-window geometry and disturbance sensitivity. The aims report per-view endpoints where the difference is material and pooled endpoints where it is not.

The boundary direction: Approach does not admit sentences implying broader-view coverage ("the system generalizes to additional views," "extends to any standard view"), and does not admit sentences whose claim depends on the specific three views being the right three at the level above "a defined subset." The substitution test direction for the three views: a Tier-2 sentence in §14 that names PLAX, mid-papillary PSAX, or A4C is correctly project-tailored; a Tier-1 sentence elsewhere that does so has leaked Tier-2 content upward.

### F. Platform-as-vehicle framing

The robot is the **experimental vehicle**, not the **contribution**. This is the single most load-bearing scope posture in Approach. Operationally:

- Name the platform once at its first appearance (in the shared setup or in Aim 2's Methods); do not re-name it in later aims.
- Do not defend the platform's design choices. Cite the platform class (collaborative arm with force/torque sensing) and the vendor instantiation; the design is not the argument.
- Defend the integration logic. The proposal's contribution is the runtime closed-loop coupling, not the arm, the probe holder, the inference compute, or the frame grabber.

If a paragraph could be removed without weakening the integration argument, and the paragraph is about hardware, it should be removed.

### G. Aim-1-first dependency note

The three aims sit in a strict dependency order. Aim 1 produces the **control-relevant feedback signal**: a perception output whose latency, stability, and graded-confidence behavior have been characterized as suitable for a control loop, not merely as suitable for offline classification. Aims 2 and 3 consume this signal; the closed-loop and pose-only-with-image conditions in Aims 2 and 3 depend on it being a usable control input.

Three drafting consequences follow.

1. **Aim 1 is drafted first.** Its endpoint definitions (latency distribution, stability metric, graded-confidence decline during controlled coupling loss) anchor the methods choices in Aims 2 and 3.
2. **Aim 1's fallback shapes the entire proposal's fallback structure.** If the runtime signal is not stable enough at the required latency, Aims 2 and 3 must run in a constrained regime or rely on a fallback perception path. This dependency is named in Aim 1's Potential Problems and Alternatives block and referenced in Aims 2 and 3 rather than re-derived.
3. **The control-loop / system-concept figure plausibly lives in Aim 1 (or in the shared setup directly above Aim 1).** This is consistent with B&S guide §3's routing of system-level figures into Approach. A figure in Aim 1 pushes Aim 1 toward the lower word band of the per-aim target.

The forward references to `aim_1/`, `aim_2/`, and `aim_3/` in this guide (the per-aim notes files, the `steps/` subfolders, the `outputs/` subfolders) are forthcoming; the directories exist but their contents are not yet authored. The step pipeline for each aim is explicitly open at the time of writing and will be designed after this craft guide and the per-aim notes are settled.

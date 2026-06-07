# Advisor Feedback (Oral Qualifying Exam)

**Project:** Closed-loop robotic transthoracic echocardiography (TTE) acquisition
**Source:** Two feedback emails from Dr. Yarmush (Maish)
**Role:** Repo governance artifact, sibling to `PROJECT_BRIEF.md`. This file is the provenance record of what the advisor said and the traceability record of where each point is addressed in the deck. The brief is the forward-looking spec; this file is the feedback ledger. They are kept separate on purpose.
**Status:** Written proposal submitted and locked. None of this is a written-proposal revision list; it is a map for the oral defense.

---

## How to use this document

The written proposal is final, so none of this is a revision list. It is a map for the oral defense. As you build slides and rehearse, check your talk against three things:

1. **Framing points (from Feedback 1):** things that should be visible or stated somewhere in the talk (a one-line contribution, a conceptual figure, a sharpened innovation claim, a closing impact statement).
2. **Anticipated questions (from Feedback 2):** things you should be ready to answer cleanly if asked, ideally with a backup slide for the hard ones.
3. **Cross-cutting themes (below):** the small number of concerns that both feedbacks circle back to. These are where the committee is most likely to push, so weight your prep here.

The "Suggested angle" notes are starting points only. They reflect the project as it stands, not finished answers. Fill in your own numbers (basin size, threshold sweeps, latency figures) and own the scientific position before the defense.

For repo integration, the **Coverage matrix**, **Tagging convention**, and **Decisions log** at the end of this file are the operational layer: they map each feedback item to a slide, define how slides reference feedback, and record the choices that are bindingly encoded in `PROJECT_BRIEF.md`.

---

## Cross-cutting themes (prioritize these)

Both feedbacks converge on a handful of concerns. If you nail these, most individual questions fall out as special cases.

**Theme A: Is this the real acquisition problem, or local refinement around a known window? (HIGHEST PRIORITY.)**
Maish flags this explicitly as "the proposal's central translational weakness." It shows up as Feedback 2 questions 8, 11, and 13, and it shadows suggestion 6 on innovation. Prepare one strong, honest, unified answer about the capture basin: what you are claiming to solve, what you are not, and why the scoped problem is still meaningful and unsolved. Do not oversell. The "have you automated 80% or 20%" framing is the trap; answer it on your own terms.

**Theme B: Is image quality a valid control objective, and is it observable from a scalar? (CONTROL-THEORY PRIORITY.)**
Feedback 2 questions 2, 9, and 12. The committee wants to know that you have not assumed the signal works. Aim 1 exists precisely to validate it. Be ready to say what is lost in the scalar, how you recover local structure through active probing rather than a static reading, and how you would disentangle a controller failure from a signal failure.

**Theme C: Scientific hypothesis, not just an engineering build.**
Feedback 2 questions 14 and 15. Maish actually wrote the hypothesis framework for you (preserved below). Adopt it. Be able to state the central hypothesis in one breath, map each sub-hypothesis to an Aim, and articulate what new knowledge exists after the work regardless of which aims succeed.

**Theme D: Clinical and translational grounding.**
Feedback 1 suggestions 5, 7, 8, 10, the concluding paragraph, and Feedback 2 questions 1 and 6. Make the view choice clinically motivated, name the hard-patient failure modes honestly as future scope, and close on the access-to-cardiac-imaging vision.

---

## PART 1: Feedback 1 (written-proposal suggestions, now oral framing)

These were aimed at the document. Re-read them as instructions for what the talk should make visible.

### The concluding paragraph Maish drafted for you

Preserved verbatim. This is your closing-slide / impact-statement language. Use it as the spine of your final slide and your verbal close.

> Successful completion of this work will establish a rigorous foundation for closed-loop robotic echocardiographic acquisition by demonstrating that image-derived feedback can function not merely as a classification output, but as a control-relevant signal capable of guiding adaptive force-pose regulation in real time. By integrating perception, contact mechanics, and robotic control into a disturbance-tolerant acquisition framework, this project addresses a critical bottleneck in cardiac imaging: the dependence on highly specialized operators for reliable image acquisition. Beyond the immediate goal of maintaining diagnostic-quality PLAX, PSAX, and A4C views, the proposed system provides a generalizable framework for future autonomous and shared-autonomy ultrasound platforms. Ultimately, this work may enable expansion to larger view sets, more complex clinical environments, remote and resource-limited settings, and a new generation of intelligent imaging systems that improve access to high-quality cardiovascular diagnostics worldwide.

### The 10 suggestions

**1. State the central contribution in one sentence.**
His example: "This proposal tests whether image quality can serve as a real-time control signal for robotic echocardiography." Put this on an early slide and say it out loud, ideally the title or Specific Aims slide.
*Oral action:* Open with this one line. It doubles as your answer to the "what is the hypothesis" question.

**2. Add a simple conceptual figure.**
Image to Quality Score to Controller to Robot Motion to New Image, as a closed loop. He says it can replace a page of text.
*Oral action:* Build this as a clean loop diagram and make it your anchor slide. Return to it when answering control questions.

**3. Reduce repetition.**
"Image-derived feedback," "adaptive force-pose control," and "closed-loop control" appear too often.
*Oral action:* In the talk, name each concept once with care, then refer back to the figure instead of repeating the phrases. Helps the narrative breathe.

**4. Consider shortening the methodology by 20 to 30 percent.**
Some sections read like a statistics textbook rather than an engineering proposal.
*Oral action:* In slides, push statistical detail into backup. Show the experimental logic, not the full stats apparatus, on the main path.

**5. Explain why PLAX, PSAX, and A4C were chosen.**
Make the rationale explicit and clinical. (Pairs with Feedback 2 Q1.)
*Oral action:* One slide or one clear sentence giving the clinical reason for each view and why the trio (not just two) is the right first set.

**6. Strengthen the innovation section.**
The innovation is not robotic ultrasound. The innovation is using image quality as a control variable.
*Oral action:* Make your innovation slide say this directly. Robotic US exists; treating the quality signal as a closed-loop control input coupled to force is the new thing.

**7. Add a stronger translational vision.**
Explain how this could ultimately improve access to cardiac imaging in underserved settings.
*Oral action:* Significance slide should land the access argument: operator dependence is the bottleneck, and removing it expands where echo can happen.

**8. Discuss difficult patients.**
Briefly mention obesity, poor acoustic windows, and unusual anatomy as future challenges. (Pairs with Feedback 2 Q6.)
*Oral action:* Have a "limitations and future scope" line ready that names these as known hard cases beyond the current phantom and healthy-volunteer scope.

**9. Reduce defensive language.**
State once that this is not autonomous diagnosis or sonographer replacement, then focus on what the system can do.
*Oral action:* Make the disclaimer a single clean sentence early, then drop it. Do not relitigate it throughout the talk.

**10. End with a stronger impact statement.**
His example close: "This work establishes the foundation for intelligent ultrasound systems that can autonomously acquire diagnostic-quality images under real-world conditions."
*Oral action:* Use this (or the fuller concluding paragraph above) as your final spoken line.

---

## PART 2: Feedback 2 (anticipated committee questions)

### Maish's framing advice (do not skip this)

His top instruction was not about the questions: your highest priority is **practicing delivery**. Build a clear, confident, concise narrative covering motivation, central hypothesis, significance, innovation, and experimental strategy, and be able to deliver it without leaning on the slides. He states plainly that a strong presentation often beats perfect answers. Spend most prep time rehearsing the talk and your responses to likely questions, and budget the rest for thinking through the questions below.

### The scientific hypothesis framework (adopt this directly)

This answers Feedback 2 Q14. Maish wrote it out for you, so use his structure. Preserved as given.

**Central Hypothesis:** Diagnostic-quality transthoracic echocardiographic acquisition can be achieved and maintained through a closed-loop robotic control architecture in which a validated image-quality signal serves as the primary feedback variable and is coupled to adaptive force-pose regulation.

Four sub-hypotheses, each testing one component. Map them to your Aims:

1. **Image-Quality Signal Hypothesis (→ Aim 1):** A continuously derived image-quality metric possesses sufficient latency, stability, and local pose sensitivity to function as a reliable feedback signal for closed-loop robotic TTE control.
2. **Acquisition Hypothesis (→ Aim 2):** Adaptive force regulation coupled with image-guided pose refinement improves the success rate and efficiency of diagnostic-quality TTE view acquisition compared with image-guided pose refinement alone.
3. **Maintenance Hypothesis (→ Aim 3):** Adaptive force-pose control increases the duration of diagnostic-quality TTE view maintenance and improves recovery following perturbations relative to pose-only image-guided control.
4. **Feasibility Hypothesis (→ overall):** A closed-loop robotic TTE system integrating image-derived feedback with adaptive force-pose control can autonomously attain and maintain selected diagnostic-quality cardiac views under clinically relevant transthoracic imaging conditions.

*Oral action:* Put the central hypothesis on an early slide. Be able to recite it. When asked "what is the scientific hypothesis," answer with the central statement, then note the four sub-hypotheses map one-to-one to your aims.

---

### Moderate-level questions (1 to 7)

**Q1. Why are PLAX, PSAX, and A4C the optimal initial views? Why not just PLAX and A4C? What does PSAX add?**
*Suggested angle:* PLAX (long-axis), A4C (apical four-chamber), and mid-papillary PSAX (orthogonal short-axis) give complementary imaging planes. PSAX is not a minor variation on PLAX; reaching it requires a distinct probe-orientation regime (roughly 90 degrees of rotation plus tilt), so including it tests whether the controller generalizes across genuinely different pose configurations rather than refining within one window family. Clinically, mid-papillary PSAX is a workhorse for LV function and regional wall-motion assessment. So PSAX both stresses the control range and earns its clinical keep. (Insert your own clinical justification per view.)

**Q2. Why is a scalar image-quality score sufficient? What information is lost?**
*Suggested angle:* The scalar is a control signal, not a diagnostic readout. You do lose spatial structure and the identity of which feature is degraded. But for local refinement around a near-view start, a well-designed scalar provides a usable landscape for hill-climbing inside the capture basin. Be explicit that the scalar is a means to drive motion, and that richer or structured signals are future work. (Connects to Q9 and Q12.)

**Q3. How sensitive is the system to the chosen threshold(s)?**
*Suggested angle:* State whether you have a threshold sensitivity analysis, and if not, commit to one. The honest answer is that maintenance and acquisition metrics that depend on threshold crossing need an ablation across threshold values to show the conclusions are not knife-edge. *Action item: prepare a backup slide with a threshold sweep or a plan for one.*

**Q4. Why derivative-free optimization instead of gradient-based methods or RL?**
*Suggested angle:* The map from probe pose and force to image quality is a noisy, black-box function with no analytic gradient, and each evaluation is a slow physical move. Gradient-based methods need a differentiable model you do not have. RL needs large sample counts and raises safety concerns on a physical robot in contact with a body. Derivative-free search handles noisy black-box objectives with few, bounded evaluations and is compatible with safety constraints, which matches the acquisition setting.

**Q5. Why is maintenance duration the primary endpoint in Aim 3, not image quality itself?**
*Suggested angle:* Momentary view attainment is not the clinical bottleneck; holding a view under disturbance (respiration, motion) without an operator is. Maintenance is what distinguishes closed-loop control from one-shot positioning. Address the "marginally diagnostic but held a long time" critique head-on: maintenance is conditioned on staying above the diagnostic threshold, so the metric is duration-above-quality, not duration of anything. It cannot reward holding a bad view.

**Q6. How representative is the phantom of a real patient?**
*Suggested angle:* Concede the phantom is limited. The factors most likely to break the system in real patients are poor acoustic windows and attenuation (obesity, COPD hyperinflation), rib shadowing and variable rib spacing that limit accessible windows, and respiratory motion that shifts the heart. Tie to your staged validation (benchtop, phantom, healthy volunteer) and name difficult patients as explicit future scope. (Pairs with Feedback 1 suggestion 8.)

**Q7. Why is force adaptation expected to improve acquisition? Give the mechanism.**
*Suggested angle:* Force improves acoustic coupling by eliminating air gaps and conforming the transducer to the chest wall, and modest tissue deformation can shorten or clear the acoustic path. There is an optimal force: too little loses coupling, too much causes discomfort and tissue distortion that can degrade the image. Adaptive regulation finds and holds that optimum as anatomy and respiration change. This is why force is a control variable, not a fixed setting.

---

### More demanding questions (8 to 15; original duplicate numbering corrected)

> Questions 8, 11, and 13 are the same underlying concern (capture basin / local optimization). Prepare one unified, honest answer and reuse it. This is Theme A and the committee's main pressure point.

**Q8. Are you solving acquisition, or local optimization around a known solution?**
*Suggested angle:* Be honest and reframe as deliberate scope, not a hidden weakness. You are scoping to the "last mile": local refinement and disturbance-tolerant maintenance around a near-view start, which is itself unsolved and clinically meaningful (a system that holds diagnostic quality without an operator). Global window-finding is explicitly out of scope and future work. The proposal's purpose is to test whether image quality can act as a control signal at all; demonstrating it locally is the necessary foundation before any global search is credible.

**Q9. What if image quality is not a valid control objective?**
*Suggested angle:* This is exactly why Aim 1 validates the signal against expert reads before any control runs. Signal validity is a tested precondition, not an assumption. Disentanglement: if Aim 1 establishes that the signal tracks expert-judged diagnostic quality, but the controlled views are still judged inadequate, the fault lies in the signal's coverage (locally valid but missing some diagnostic criteria), not in the controller, and not in the broad idea. If Aim 1 fails to establish that correlation, you learn the assumption itself is wrong, which is also a result. (Ties to sub-hypothesis 1.)

**Q10. Why is force-pose integration the key innovation rather than better perception?**
*Suggested angle:* Even a perfect perception model that infers optimal motion still has to execute that motion against a compliant, moving chest wall, where contact force changes coupling and the achievable image. Perception tells you where to go; it does not maintain coupling under respiration or reject contact disturbances. The novel claim is that force is not a nuisance to minimize but a control variable coupled to image quality. Cite the current robotic TTE systems from your literature that do pose-only or fixed-force control and struggle with maintenance under motion. Concede perception matters, then argue force-pose integration is the underexplored axis. (Insert specific citations.)

**Q11. How large is the capture basin in a real human, and what fraction of the sonographer's job is it? 80 percent or 20 percent?**
*Suggested angle:* Give your own honest estimate of basin size (state your number and where it comes from). Do not take the bait of claiming a large fraction. Frame it as: the local refinement plus maintenance covers the portion most amenable to automation now and the portion that fails without continuous feedback. The cognitive window-finding skill is a separate, harder problem you are not claiming to solve. Honesty here reads as strength. (Same answer family as Q8 and Q13.)

**Q12. Where is the observability analysis?**
*Suggested angle:* Strong control-theory question; answer it as a control engineer. A single scalar at a single instant cannot uniquely determine the full pose-plus-force state; the map is non-injective, so many states yield the same value. That is precisely why the controller does not try to invert the scalar into a state estimate. Instead it recovers local structure through active probing: the derivative-free search evaluates the signal at perturbed poses, so observability is gained over a short trajectory of probe motions (active sensing), not from a static reading. *Action item: consider a backup slide on this.*

**Q13. Have you created a local-optimum trap? Describe a case where the robot confidently converges to the wrong answer.**
*Suggested angle:* Acknowledge the risk directly and give a concrete failure case (for example, a neighboring window that produces a locally smooth, decent-but-wrong signal so the search settles there). Your defenses: the near-view start constrains where the search begins, the signal is validated against expert quality so a stable-but-wrong window should score below threshold, and the diagnostic-threshold gate prevents the system from declaring success on a non-diagnostic optimum. Note honestly that distinguishing a true target from a convincing decoy is a real limitation and partly motivates the validated signal. (Same family as Q8 and Q11.)

**Q14. What exactly is the scientific hypothesis?**
*Suggested angle:* Answer with the central hypothesis and four sub-hypotheses above (Maish's framework). Lead with the one-sentence central statement, then note each sub-hypothesis maps to an Aim. This converts the "is this just engineering" worry into a clean scientific framing.

**Q15. If Aim 1 succeeds but Aim 2 fails, or Aim 2 succeeds but Aim 3 fails, what principle do you conclude? What new knowledge exists after this work?**
*Suggested angle:* Frame every aim as a test of an idea, not just a build step.
- *Aim 1 success:* image quality can be computed with enough latency, stability, and sensitivity to serve as a control signal. New knowledge: a scalar IQ signal is control-grade.
- *Aim 1 succeeds, Aim 2 fails:* the signal is valid, but adding force to pose refinement does not improve acquisition over pose-only. Conclusion: force is not the limiting variable for acquisition, which supports the perception-first skeptics (Q10) and is itself informative.
- *Aim 2 succeeds, Aim 3 fails:* you can attain a view but not hold it under disturbance. Conclusion: attainment is feasible but disturbance rejection needs more than force-pose control (for example predictive or respiratory-gated models).
Regardless of outcome, the field learns whether a validated scalar IQ signal coupled to force-pose control is sufficient for attainment and maintenance, and each negative result narrows where the limitation lives. This is the "testing ideas, not just building a system" framing he is asking for.

---

## PART 3: Oral-talk checklist (feedback mapped to where it lands)

Use this as a final pass over your deck and narrative.

**Opening / Specific Aims slide**
- One-sentence central contribution (F1 #1)
- Central hypothesis stated out loud (F2 Q14)
- Single clean non-replacement disclaimer, then move on (F1 #9)

**Conceptual figure slide**
- Closed-loop figure: Image to Quality Score to Controller to Robot Motion to New Image (F1 #2). Anchor the talk here and return to it for control questions.

**Significance slide**
- Operator-dependence bottleneck and access-to-imaging vision (F1 #7, concluding paragraph)
- Clinical rationale for PLAX, PSAX, A4C, including why PSAX (F1 #5, F2 Q1)

**Innovation slide**
- Image quality as a control variable, not robotic ultrasound itself (F1 #6, F2 Q10)

**Approach / Aims slides**
- Each Aim tied to its sub-hypothesis (F2 Q14, Q15)
- Methods trimmed on the main path, stats pushed to backup (F1 #4)
- Force mechanism explained simply if relevant (F2 Q7)
- Maintenance defined as duration-above-threshold (F2 Q5)

**Limitations / future scope slide**
- Capture-basin scope stated honestly: last-mile refinement and maintenance, not global window-finding (F2 Q8, Q11, Q13, Theme A)
- Difficult patients named: obesity, poor windows, unusual anatomy, respiration (F1 #8, F2 Q6)

**Closing slide**
- Strong impact statement, using Maish's concluding paragraph or his one-liner (F1 #10, concluding paragraph)

**Backup slides to prepare (hard questions)**
- Threshold sensitivity sweep (F2 Q3)
- Observability / active-sensing explanation (F2 Q12)
- Derivative-free vs gradient vs RL justification (F2 Q4)
- Signal-validity disentanglement logic (F2 Q9)
- A concrete "robot converges to the wrong window" failure case (F2 Q13)

**Delivery reminders (his top priority)**
- Rehearse the narrative until you can give it without the slides.
- Reduce repeated phrases (F1 #3): name each concept once, then point to the figure.
- Confident and concise beats exhaustive (his explicit advice).

---

## PART 4: Repo integration (governance layer)

This part is the operational bridge between the feedback above and the deck. It is the active layer to consult while building slides.

### Coverage matrix

Each feedback item maps to the slide(s) that address it. An item with no slide id is a gap to fill.

**On the slide ids:** these are intended ids derived from the section structure in `PROJECT_BRIEF.md` and the `slides/<nn>_<section>/` folders. Only `title` exists today; the rest are planned. Reconcile these against `src/registry.js` once the modules land (`npm run list` prints the real ids), then update the `Target slide id(s)` column to match.

Status values: `planned` (slide intended, not built), `planned (backup)` (lives in section 12), `delivery/design rule` (not a slide; a rehearsal or design-preference rule). "Rehearse-hard" flags the committee's main pressure points.

| Item | Point (short) | Target slide id(s) | Status |
|---|---|---|---|
| F1 #1 | One-sentence central contribution | `title`, `aims-overview` | planned |
| F1 #2 | Closed-loop concept figure (Image to Score to Controller to Motion to Image) | `concept-loop` (new anchor slide) | planned |
| F1 #3 | Reduce repetition of stock phrases | — | delivery/design rule |
| F1 #4 | Shorten methodology, push stats to backup | `aim1-*`, `aim2-*`, `aim3-*`, `backup-*` | planned |
| F1 #5 | Clinical rationale for the three views | `view-rationale` | planned (distinct from `bg-clinical-premise`, which is premise only) |
| F1 #6 | Innovation is image quality as a control variable | `innovation` | planned (already in brief) |
| F1 #7 | Translational / access vision | `bg-workforce`, `impact-overview` | planned |
| F1 #8 | Difficult patients as future scope | `aim3-*`, `future` | planned (already in brief) |
| F1 #9 | State bounded claims once, then move on | `bounded-claims` + design rule | delivery/design rule |
| F1 #10 | Stronger impact statement | `conclusion` | planned |
| F1 concl. | Advisor concluding paragraph (closing language) | `conclusion` | planned |
| F2 Q1 | Why PLAX, PSAX, A4C; why PSAX | `view-rationale`; backup `backup-view-criteria` | planned |
| F2 Q2 | Scalar sufficiency; information lost | `aim1-signal-def`; backup `backup-signal-arch` | planned |
| F2 Q3 | Threshold sensitivity | `backup-threshold-sensitivity` (new) | planned (backup) |
| F2 Q4 | Derivative-free vs gradient / RL | `backup-controller-choice` (new) | planned (backup) |
| F2 Q5 | Maintenance as primary endpoint | `aim3-endpoints`; backup `backup-endpoint-defs` | planned |
| F2 Q6 | Phantom representativeness | `aim3-*`, `future`; backup `backup-volunteer-safety` | planned |
| F2 Q7 | Force mechanism | `aim2-force`, `aim3-*` | planned |
| F2 Q8 | Acquisition vs local optimization | aim2/aim3 framing; backup `backup-capture-basin` | planned, rehearse-hard |
| F2 Q9 | Image quality not a valid objective | `aim1-validation`; backup `backup-signal-validity` (new) | planned (backup) |
| F2 Q10 | Force-pose vs perception as the bottleneck | `innovation`; backup `backup-prior-systems` | planned |
| F2 Q11 | Capture-basin size; the 80/20 framing | aim2/aim3; backup `backup-capture-basin` | planned, rehearse-hard |
| F2 Q12 | Observability / active sensing | `backup-observability` (new) | planned (backup), rehearse-hard |
| F2 Q13 | Local-optimum trap; converge to wrong window | `backup-wrong-window` (new) | planned (backup), rehearse-hard |
| F2 Q14 | Scientific hypothesis | `hypothesis`; backup `backup-subhypotheses` (new) | planned |
| F2 Q15 | Aim success/failure; new knowledge | `aims-overview`, each aim's expected-results/contingencies block | planned |

### Tagging convention

When a slide module exists specifically to address a feedback item, tag it so the link is visible at the point of use. Put a one-liner in the module's `notes` field referencing the feedback id(s):

```js
notes: "Addresses F2 Q8/Q11/Q13 (capture basin). See ADVISOR_FEEDBACK.md."
```

The coverage matrix above is the source of truth; the `notes` tags mirror it. When you add or move a slide, update both: set the real `id` in the matrix, and add the tag in the module. This keeps the matrix honest as the deck grows and lets a reader trace any slide back to the feedback it answers.

### Decisions log

Choices made while reconciling this feedback against the brief. Each decision is bindingly encoded in `PROJECT_BRIEF.md`; this log records the choice and its rationale so the provenance has one home.

**Decision 1: Hypothesis presentation format.** Present the brief's two-part central hypothesis on the main hypothesis slide, since it fits the 2 to 3 minute slot. Keep the advisor's alternate framing (a single central statement plus four sub-hypotheses mapped one-to-one to the aims) as spoken elaboration and as a backup slide. Rationale: the committee is expected to probe the scientific-hypothesis framing directly (Q14), and the advisor authored the four-part version himself, so producing it on demand is safe and expected. Encoded in `PROJECT_BRIEF.md` section 5 and the section 10 backup list. Status: confirmed.

**Decision 2: Capture-basin handling.** Keep the bounded-claims statement as-is and do not amplify it on the Background or Impact slides. Defer the deep capture-basin defense to the Aim 2 and Aim 3 method framing plus a rehearse-hard backup slide and a prepared answer. Rationale: this reconciles the advisor's two competing signals, that the capture basin is the central translational weakness and will be probed (Q8, Q11, Q13), and that defensive language should be reduced so the talk focuses on what the system can do (F1 #9). A crisp, matter-of-fact scope statement is honest scoping, not a confession of weakness; dwelling on it would read as defensive. Encoded in `PROJECT_BRIEF.md` sections 6.2 and 6.3 (scope framing) and section 10 (backup priority). Status: confirmed (presenter refinement).

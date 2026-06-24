# Technical D5 Document: Controller Integration and the Primary Comparison

**What this document is.** This is a technical-understanding document for **D5**, the controller-integration and primary-contrast paragraph of Aim 2. Its goal is to let you reason about D5 at the mechanism level: what D5 is responsible for, how the separate subsystems run together as one controller, what exactly the experiment compares, and why that comparison is scientifically interpretable.

**What this document is not.** It is not the final proposal paragraph, and it is not a full system-design document for all of Aim 2. It does not re-derive the kinematics of D1, the surface model of D2, the trust-region motion of D3, or the force law of D4. It treats those as already established and shows how they assemble. It also does not own the full predictability and safety proof; that belongs to D6. Where this document touches safety logic, it does so only at the level D5 needs.

A scope note carried throughout: Aim 2 is **attainment only on a static phantom**. View maintenance, disturbance recovery, the motion phantom, respiratory tracking, and the volunteer stage are Aim 3 and stay out of D5. Several numeric quantities below are placeholders or inherited from Aim 1; these are flagged on first use rather than presented as values D5 measures.

---

## 1. What D5 Is Trying to Prove

D5 has one local job inside Aim 2: it is the **integration and comparison paragraph**. Two things happen here and nowhere else in Aim 2.

First, D5 shows that the five pieces developed separately, image-guided pose refinement, surface modeling, normal-force control, the safety supervisor, and the operator, actually run together as **one runtime controller** rather than as five independent claims. The earlier sections each prove a component in isolation. D5 is where the reader sees the components assembled into a single repeating control cycle.

Second, D5 states the **primary experimental contrast**: integrated control versus pose-only image feedback. This is the scientific spine of Aim 2. Everything else in D5 exists to make that contrast both runnable and interpretable.

A few boundaries define D5 precisely:

- D5 does **not** re-teach D1 kinematics, D2 surface modeling, D3 trust-region motion, or D4 force control in full. It references them as inherited mechanisms and shows the assembly.
- D5 introduces **no new controller** beyond D1 through D4. The integrated controller is exactly those pieces wired together; the only experimental knob D5 turns is whether one of them (the force reference) is allowed to adapt.
- D5 prepares the reader for D6, but **D6 owns the full safety argument.** The principle that the signal may "propose, never commit" is Aim 2's controller-side and safety-side share of the predictability answer, and D6 carries it in full. D5 may reference accept/reject/reverse and supervisor gating, but it does not reproduce the complete predictability proof.

Two terms used immediately and inherited as givens:

- **Image packet** ($\mathbf o_t$): the structured, image-only output of the Aim 1 perception model at time $t$. It carries view probabilities, three adequacy components, three degradation indicators (coupling, shadow, penetration), ten direction scores over the five image degrees of freedom, and four ensemble-uncertainty values. D5 consumes the packet; it never re-derives its internals. The packet is image-only by construction: it never contains force or pose.
- **Pose-refinement engine**: the derivative-free, trust-region step engine that takes the image direction scores as a learned surrogate gradient, proposes one small bounded multi-degree-of-freedom step over the five image-guided axes, executes it only if the safety gates pass, and validates it by a measured change in image quality. This is the shared mechanism both image-guided arms run.

---

## 2. The Primary Contrast: Fixed Force Target Versus Evidence-Gated Adaptive Target

The two image-guided arms are built from the same parts. They share, identically:

- the **image-guided pose-refinement engine** (the derivative-free trust-region step on the five image degrees of freedom),
- the **normal-force admittance loop** on the probe-face normal axis (from D4),
- the **local surface projection** that keeps tangential slides on the curved surface (from D2 and D3),
- the **stiffness-aware force tracking** from D4A (online local-stiffness estimation and inverse gain scheduling),
- the **D4B permission-logic structure** (the permission predicate that decides when, if ever, force may change),
- the **safety limits** (per-step caps, velocity caps, the force band, the force-rate cap, workspace and joint limits, the manipulability floor),
- and the **measured-$Q$ validation** rule (a completed action is kept only if a measured change in quality supports it).

Against all of that shared machinery, the arms differ at exactly **one node**: whether the normal-force reference is fixed or allowed to adapt.

The **force reference** $F_{n,t}^\star$ is the target normal (compression) force the admittance loop tries to hold along the surface normal at time $t$. The contrast is:

$$
\text{pose-only:}\quad F_{n,t}^{\star} \equiv F_{\mathrm{base}}
$$

$$
\text{integrated:}\quad F_{n,t}^{\star}=\mathrm{clip}\!\left(F_{\mathrm{base}}+\Delta F_t,\ F_{\min},\ F_{\max}\right)
$$

where:

- $F_{n,t}^{\star}$ is the normal-force reference at time $t$,
- $F_{\mathrm{base}}$ is the fixed baseline force reference (a placeholder anchored conservatively to the obstetric-probe-force literature, near the literature mean, not a claimed transthoracic value),
- $\Delta F_t$ is the D4B-permitted, bounded, upward-only force-reference increment,
- $F_{\min}$ and $F_{\max}$ are the hard force-band limits (placeholders; the ceiling sits conservatively below the literature maximum).

In the **pose-only** arm, image evidence can refine the five non-normal pose axes but can never change the force reference; the loop always regulates to $F_{\mathrm{base}}$. In the **integrated** arm, the same normal-force loop can track a reference that the D4B gate is allowed to raise. The increment is produced by the committed adaptive law,

$$
\Delta F_t=\mathrm{clip}\!\left(g_{\Delta F}\,e_{\mathrm{coupling},t}\,(F_{\mathrm{base}}-F_{n,t})_+,\ 0,\ F_{\max}-F_{\mathrm{base}}\right),
$$

with $(x)_+=\max(0,x)$, $e_{\mathrm{coupling},t}$ the Aim 1 coupling-degradation evidence, and $g_{\Delta F}$ a placeholder gain. The clip is structural: no fusion logic, however the model behaves, can push the reference outside the preset band.

Because everything else is held identical, any measured difference in attainment between the two arms is attributable to this one mechanism: evidence-gated force-reference adaptation. That single attributable difference is the **scientific spine of Aim 2**.

A point that recurs and is worth stating here: $Q$ does not set $\Delta F_t$. The increment is gated by coupling-specific degradation evidence and measured under-press, and is later validated by a measured change in $Q$, but $Q$ itself never appears in the force-increment law. Section 9 returns to this.

---

## 3. Why the Comparison Is Fair

The contrast is interpretable because the two image-guided arms are matched on everything except the tested node. Four matched conditions carry the fairness:

1. **Matched hardware.** Both arms run on the same arm, the same probe, the same force sensor, the same control rates. Differences cannot trace to a hardware change.
2. **Matched safety limits.** Both arms run under identical caps and bands. The integrated arm is not given a wider envelope; its only added freedom is whether $\Delta F_t$ may be nonzero, still inside the same hard band.
3. **Matched start-pose blocks.** A **matched start-pose block** is the independent experimental unit: a near-window starting pose at which every arm is run, with within-block repeats nested under it, so the arms are compared against a common starting condition rather than against separately drawn starts. Run order within a block is randomized and counterbalanced, and the contrast is powered through matched-block pairing. (Trial counts on the order of fifty matched blocks and roughly two hundred arm-trials are current-draft placeholders, not measured quantities.)
4. **Same pose-refinement engine.** Both arms use the identical derivative-free trust-region step engine. The integrated arm does not have a different or better way of moving the five image axes; it has the same one.

A second fairness property concerns where each trial begins. Each trial starts from a **near-window pose placed by the operator**, not from a global autonomous search. The operator orients and seats the probe in a local neighborhood of the acoustic window, and the controller does only bounded fine refinement from there. The starting pose is a randomized in-basin start (inherited from Aim 1).

What a **matched near-window start** buys: all arms in a block face comparable initial conditions, so an observed difference in attainment is far less likely to come from one arm happening to begin closer to the window than another. With starting pose held comparable, the remaining explanation for a difference is the control strategy itself. This is the reason the design can claim that a difference traces to force-reference adaptation rather than to luck of the draw on the start.

Finally, the no-image arms are **floor references**, not the main scientific comparison. They establish how the task scores when the image signal is removed. The comparison that actually decides Aim 2's question is **integrated control versus pose-only control**, both of which use the image signal and differ only in the force-reference node.

---

## 4. The Four-Arm Structure and the Role of Floor References

Aim 2 is laid out with four arms. Two use the image signal and form the primary contrast; two remove it and serve as context.

**The two image-guided arms (the contrast):**

- **Pose-only image feedback.** Full image-guided pose refinement on the five axes, with the force reference held fixed at $F_{\mathrm{base}}$.
- **Integrated image-guided force-pose control.** The same image-guided pose refinement, plus the D4B-gated, bounded, upward-only force-reference adaptation.

**The two no-image arms (floor references):**

A **floor reference** is a comparator arm whose job is to mark a performance floor for the task, not to carry the scientific claim. In this design the floors are an open-loop arm and a force-only arm, that is, comparators that move without using the image signal to refine pose. Their value is contextual: they tell the reader how attainment scores when the image-guided refinement is absent, which gives the two image-guided arms a baseline to be read against.

Two cautions on the floors, both of which D5 must respect:

- **Do not overstate them.** The floors contextualize absolute performance; they do not replace the primary integrated-versus-pose-only contrast. The interpretability of the primary contrast rests on the matched-block design between the two image-guided arms, not on the floors. (The design reasoning notes that the floors would differ from the image-guided arms in many ways at once and would tend to score low trivially on in-basin static starts, so they cannot themselves carry the scientific comparison; their role is reference and context.)
- **Do not turn them into a different study.** The floors must not be read as a broad semi-automatic-versus-fully-automatic cost-benefit comparison. That comparison, along with cost-efficiency and modality tradeoffs, lives in the Significance and Problem-statement material, not in Aim 2. The only operator-related item that belongs in Aim 2 is the operator's functional role inside the controller (Section 12).

So the four-arm structure is best read as: two image-guided arms whose difference is the experiment, framed by two no-image floors that give the numbers a reference level.

---

## 5. The Fused Controller State $\mathcal{X}_t$

Each control update builds a single object that the rest of the controller reasons over. This is the **fused state**: one structured snapshot per update that combines the image-only packet with the physical quantities the model never sees, plus the derived quantities the controller computes from them.

$$
\mathcal{X}_t=
\left(
\mathbf{o}_t,\
\mathbf{T}_{bp,t},\
\mathbf{q}_t,\
\mathbf{f}^W_t,\
\boldsymbol{\tau}_t,\
\mathcal{C}_t,\
\mathcal{H}_t,\
\boldsymbol{\rho}_t
\right)
$$

with the components:

- $\mathbf{o}_t$: the Aim 1 **image packet** (view probabilities, adequacy, degradation, direction scores, uncertainties), inherited as a given.
- $\mathbf{T}_{bp,t}$: the **probe pose**, the transform of the probe frame in the base frame, obtained from forward kinematics and the fixed sensor-to-probe calibration.
- $\mathbf{q}_t$: the **joint state** of the arm.
- $\mathbf{f}^W_t$: the **base-frame force**, the contact force rotated into the world/base frame, from which the normal and tangential components are taken.
- $\boldsymbol{\tau}_t$: the **torque / wrist-moment information** from the wrist force/torque sensor.
- $\mathcal{C}_t$: the **contact interface**, the locked compact description of the touched spot, namely (outward surface normal, tangent plane, timestamp, validity flag).
- $\mathcal{H}_t$: the **action-response history**, a short record of recent executed actions and their measured outcomes (defined in Section 6).
- $\boldsymbol{\rho}_t$: the **fused reliability vector**, the controller's gauge of whether the combined physical-plus-image picture is coherent and timely enough to act on (defined in Section 10).

The first six entries are raw streams; the last two are derived by the controller.

The essential idea: **fusion is interpretive, not just concatenation.** Building $\mathcal{X}_t$ is not stacking these streams side by side. The fusion step time-aligns the streams (so the controller knows which pose produced which image), checks mutual consistency (so it can tell when the force reading and the surface model disagree about where the chest is), and decides whether the evidence is usable at all (producing the reliability vector). A confident image packet sitting over a probe that has lost seating is recognized at this stage as not actionable, even though the raw packet looks fine.

---

## 6. Temporal Alignment and Action-Response History

Two derived facts in the fused state, timing and history, are what let the controller credit cause to effect correctly. Both deserve their own treatment because they are easy to get wrong.

### Temporal alignment

Perception is image-only and the robot moves while images arrive. So the controller must know **which pose produced which image** before it can credit any change in the image to any motion. If it confused a pre-motion frame with a post-motion frame, it could credit a step that did nothing, or blame a step that helped.

The controller tracks **frame age**:

$$
\alpha_t=t-\tau^{\mathrm{img}}_t,
$$

the gap between now and the acquisition time of the most recent packet. A packet older than the limit $\alpha_{\max}$ (a placeholder, set from the latency budget) is **stale and cannot commit a new image-guided step.** The force loop keeps running on a stale image, because safe contact must always hold, but no image-guided pose step is committed on out-of-date image evidence.

To evaluate a completed step, the controller does not simply read whatever packet is available. It compares only packets that bracket a **quiescent bracket**, an interval over which the five image-guided pose axes are not actively moving, so that the before and after readings reflect the same settled configuration rather than mid-motion blur. The settling wait is keyed to the post-step frame's own timestamp, so that variable loop latency cannot let a pre-motion frame masquerade as a post-motion one.

One subtlety that is specific to this system: the always-on normal/force axis is **exempt** from the quiescence requirement. Under respiration the force loop is continuously riding the breathing surface along the normal, so demanding that the whole pose be stationary would never be satisfiable on a moving chest. Quiescence is therefore defined only on the five image degrees of freedom and the quality band; continuous normal-axis motion does not break the bracket.

### Action-response history

The **action-response history** $\mathcal{H}_t$ is a short ring buffer of recent executed actions. Each entry records the commanded increment, the before-and-after quality pair, the realized change in quality, the verdict the controller reached, and the before-and-after normal force. From this buffer the controller derives two summaries: the non-improvement run length (consecutive recent steps that did not meaningfully improve quality) and an oscillation indicator (recent accepted steps that alternate sign on a single axis).

History matters for four concrete jobs:

- **Deciding whether a previous move helped.** The before-and-after quality pair is the record the controller reads to know if the last step was worth keeping.
- **Shrinking the trust region after non-improvement.** A run of steps that did not help feeds the history gate, which contracts the step budget so the controller does not keep trying full-size moves that are not working.
- **Distinguishing off-window drift from coupling loss.** Whether a quality drop followed a recent pose move, or appeared with no recent pose move, is part of how the controller separates "moved off the window" from "lost the gel coupling." That ordering information lives in the history.
- **Avoiding repeated failed actions.** Detected oscillation lets the controller damp a back-and-forth pattern instead of thrashing at full amplitude.

---

## 7. The Full Runtime Sequence

The right mental model for the integrated controller is a **single repeated sequence**, not a set of disconnected modules each doing its own thing. The supervisor gates between each propose and each execute, so the loop is conservative by default: nothing moves unless the gates affirmatively allow it.

One pass of the attainment-stage cycle:

1. **Setup and near-window placement.** The operator selects the target view, applies gel, places and orients the probe near the acoustic window, and authorizes assistance. This is bounded shared autonomy; there is no global autonomous search.
2. **Establish safe contact.** The force loop ramps the normal force toward its reference along the surface normal, rate-limited and capped, and the surface patch is seeded at first adequate contact. No image-guided pose motion happens yet.
3. **Validate.** The controller computes the fused-reliability scalar (from frame age, loop latency, sensor consistency, and contact stability) and applies the uncertainty gate. If timing, uncertainty, contact stability, or reliability are inadequate, it holds and re-validates rather than refining on unvalidated evidence.
4. **Propose and gate one bounded adjustment.** The controller forms the quality index, the direction scores, and the gated step budget, then proposes at most one bounded pose step (or, in the integrated arm, one D4B-permitted force-reference change). The supervisor applies persistence, the uncertainty cutoff, the per-axis caps, the trust-region scaling, surface projection, and workspace and kinematic filtering.
5. **Execute only if the gates pass.** The robot commits the proposed action only on an affirmative supervisor verdict; otherwise it holds.
6. **Wait for settling and measure $\Delta Q$.** After the post-step settling wait and over a quiescent bracket on the image axes, the controller reads a clean post-step quality and computes the change.
7. **Dispose on the result and the safety state.** The controller **accepts** the step if quality rose by at least the minimum meaningful amount, **rejects and holds** if the change was negligible (and contracts the next budget), **shrinks and reverses** if quality fell, or escalates to **stop** or **handoff** if the safety state or a stalled search calls for it.

This is D5's integrated workflow: the proof that the pieces run as one loop. The full predictability argument that justifies why this loop is safe to run, the formal accept/reject/reverse validation, and the complete supervisor state machine, belong to D6. The cycle above also stops at attainment; what happens after attainment, view maintenance and recovery under disturbance, is Aim 3 and out of scope here.

---

## 8. Signal Role Map: Drive, Gate, Validate, and Project

D5 is the place where every input is given **one explicit role**. This role map is the operational answer to the committee's question of how the perception signal drives the probe's free parameters without letting any single scalar command everything. The discipline is that the roles do not bleed into each other: a signal that is allowed to suggest a direction is not allowed to also set the magnitude, and a signal that validates a result is not allowed to also pick the move.

| Role | What it does | Which signals fill it |
|---|---|---|
| **Drive / suggest action** | Choose the direction of the next action. Nothing else picks a direction. | Image direction scores (the ten scores over five image axes) and the two normal-axis force pseudo-scores. |
| **Gate / limit action** | Scale how far the action goes, or permit whether it happens at all. | Model uncertainty, fused reliability, action-response history, the force band, the force-rate limit, and the D4B force-adaptation gate. |
| **Validate / inform stopping** | Judge whether a completed action helped, and decide when the trial stops. | The view-quality index $Q$ and its measured change $\Delta Q$, uncertainty, dwell, quiescence, and the force and contact bounds. |
| **Project / shape motion** | Shape the geometry of a tangential move so it stays on the real surface. | The local contact interface and the surface patch. |

The load-bearing consequence: view probabilities and adequacy never steer the probe. They enter only through $Q$, which gates magnitude and decides stopping. A jumpy adequacy estimate therefore cannot, by itself, move the probe anywhere. And $Q$ does not choose the pose direction or the force change; it sits in the validate-and-stop role, never in the drive role. This separation is what keeps any one scalar from quietly taking over the controller.

---

## 9. What $Q$ Does and Does Not Do

The **view-quality index** $Q$ is the single runtime scalar reserved for attainment and stopping:

$$
Q_t=p_{\mathrm{target},t}\cdot A_t,
$$

the probability that the target view is present times a conjunctive aggregate of the three adequacy components, so that any one failed component drives $Q$ down. The full derivation of $Q$, its clipping behavior, and the source of its threshold belong to Aim 1; here $Q$ is used, not re-derived. The attainment threshold $Q^\star$ is set from the Aim 1 operating curve relating $Q$ to blinded two-reader adequacy, and is an inherited placeholder, not a value D5 measures.

What $Q$ **does** in D5: it validates whether a completed action helped. After a step, the controller computes

$$
\Delta Q = Q_{t+1}-Q_t
$$

over a quiescent bracket, and uses the sign and size of $\Delta Q$ to accept, reject, or reverse the action. A completed pose step or a completed force-reference increment can both be validated this way: did quality rise after the action settled?

What $Q$ **does not** do:

- $Q$ does **not** directly choose pose direction. Direction comes from the drive-role signals (the direction scores), not from $Q$.
- $Q$ does **not** directly set $\Delta F_t$. The force-reference increment is produced by the D4B adaptive law from coupling evidence and measured under-press; $Q$ does not appear in that law.
- **Low $Q$ alone does not mean "push harder."** A low view-quality score is cause-ambiguous: it can come from being off-window, from poor plane geometry, from shadowing, from a penetration limit, or from coupling loss. D4B owns the coupling-specific force gate, and a bounded press is permitted only when the degradation evidence points specifically to coupling impairment and the force sensor confirms under-pressing. So the controller never reads low $Q$ as a command to increase force. $Q$ adjudicates outcomes; it does not issue force commands.

---

## 10. Model Uncertainty Versus Physical Reliability

The controller carries two distinct trust checks, and keeping them separate is a deliberate design choice.

**Model uncertainty** $\mathbf{u}_t$ asks a question entirely inside the image model: *do the image model ensemble members agree with each other?* It is the ensemble disagreement on the packet's components. High $\mathbf{u}_t$ means the image evidence itself is internally shaky.

**Fused reliability** $\boldsymbol{\rho}_t$ asks a question the image model structurally cannot answer, because it never sees force or pose: *is the combined physical-plus-image picture coherent, timely, and safe enough to act on?* It is a small vector of bounded gauges:

- **contact stability**, which falls when normal force leaves the safe band, when the tangential-to-normal force ratio is large (skating, or catching a rib edge), on rapid non-respiratory force transients, or when the contact estimate is invalid or stale;
- **sensor consistency**, which checks that the force-derived normal direction and the geometry normal point the same way, so that a large angle between them flags that the surface model and the force reading disagree about where the chest is;
- **alignment reliability**, which collapses the timing checks and falls when frame age is high or no clean quiescent bracket exists.

The crucial property: these are **conjunctive checks, not tradeoffs.** They gauge different failure modes and are combined by requiring both, never by averaging one against the other. Image uncertainty is deliberately kept out of the fused reliability vector and enters only in its own named places (the budget taper and the hard uncertainty cutoff), so it is never double-counted.

The consequences state cleanly in both directions:

- A **confident image packet cannot override** poor contact, stale timing, sensor inconsistency, or unsafe force. High image confidence never buys back lost physical reliability; a perfectly confident packet over a de-seated probe is not acted on.
- **Good physical contact does not rescue** highly uncertain image evidence for image-guided pose refinement. Stable contact does not make a packet the ensemble disagrees about safe to refine pose on; the uncertainty gate still throttles the step.

So neither check can be talked out of by the other. Both must be satisfied before an image-guided action commits.

---

## 11. How Image, Force, Surface, Safety, and Operator Pieces Run Together

D5's central purpose is to show that the following are **one controller**, not five independent claims:

- The **image loop** proposes bounded corrections in five pose degrees of freedom. It runs at the slower outer rate (about ten updates per second), and each correction is one bounded, validated step.
- The **force loop** continuously regulates the normal axis. It runs as a faster, higher-priority inner loop, and it is never gated off by image uncertainty: even when a stale or uncertain image freezes pose refinement, safe contact keeps being maintained.
- The **local surface patch** shapes tangential image-guided slides so that they preserve contact. The direction model was trained as if the chest were flat, so the patch supplies the along-normal correction a slide must inherit on the curved surface; in the image plane the move still looks like the intended slide, but the executed pose follows the curve. This is a feed-forward, complementary to the force loop, which closes any residual normal error.
- The **safety supervisor** gates execution. It sits above both loops and issues a command only when the evidence has persisted, the uncertainty is below the hard cutoff, the fused reliability is adequate, and the command is within all physical limits.
- The **operator** remains in the loop for target selection, near-window placement, authorization, and handoff (Section 12).

The point to hold onto is integration. None of these is asserted to work on its own in D5; D5's job is to show them composed into a single repeating cycle in which the image loop, the force loop, the surface projection, the supervisor, and the operator all act on the same fused state at the same update.

---

## 12. The Operator's Role in Bounded Shared Autonomy

The controller runs under **bounded shared autonomy**: a mode in which the autonomous controller does only bounded fine refinement in a local neighborhood that a human has set up, while the human keeps final authority at every update. It is not autonomous from end to end, and it is not a sonographer replacement.

The operator's functional role inside the controller:

- **selects the target view** the controller will try to attain,
- **applies gel** at setup, where relevant,
- **places the probe near the acoustic window**, setting the local neighborhood the bounded search operates in,
- **authorizes assistance**, after which the controller may begin refining,
- **can pause, override, terminate, or take over** at any update; the operator's authority overrides every controller verdict, and the supervisor can only ever be more conservative than the operator,
- **receives handoff** when the bounded search stalls, or when the controller identifies a specific cause it cannot remediate, such as a need to re-steer, an off-window condition, a gel problem, a repositioning need, or a non-force-remediable penetration limit.

**Operator handoff** is the controlled return of authority to the operator, with a stated cause, when the controller determines that the bounded search cannot make progress. The cause tag tells the operator what to do next (re-steer, request gel, reposition, or accept a limit), rather than leaving the system to keep poking.

This role is part of the bounded-shared-autonomy design and stays inside D5. It is not a broad clinical-deployment discussion and not a claim about replacing a sonographer; those framings belong outside Aim 2.

---

## 13. Stop, Hold, and Handoff at the D5 Level

The integrated controller has, at the level D5 needs, **three high-level exits** from refinement:

- **Success / attainment.** Refinement ends and the trial is scored attained when the success condition holds. (At D5 level it is enough to say this is a conjunction, not a single $Q$ crossing; the detailed condition, sustained $Q$ over a dwell with low uncertainty, quiescent direction scores, and safe contact, is carried in D6.)
- **Safety stop or controlled retract.** On any hard physical violation, the controller halts or withdraws while holding safe contact through the force loop. Force is ramped down rather than dropped, to avoid a release transient.
- **Operator handoff.** Authority returns to the operator, with a stated cause, when the bounded search cannot make progress.

Handoff is triggered by a stalled bounded search, high uncertainty, persistent non-improvement, or a non-force-remediable condition such as a penetration limit at adequate force. The phrasing matters and is deliberate: handoff fires when the **bounded search cannot make progress**, which is distinct from a recovery endpoint. View maintenance and disturbance recovery are Aim 3, and D5's handoff language is kept clear of that scope.

This section stays high-level on purpose. The full predictability and supervisor-state details, the complete set of verdict states and their exact triggers, and the formal argument that these exits make a jump-prone signal safe to run, are D6's. D5 may reference accept, reject, reverse, and supervisor gating; D6 owns the proof.

---

## 14. What D5 Does Not Claim

D5 is as much defined by what it does not say as by what it does. The following are explicit non-claims:

- D5 does **not** introduce a new controller beyond D1 through D4. It integrates them.
- D5 does **not** imply that $Q$ directly chooses motion direction. Direction is the job of the drive-role signals.
- D5 does **not** imply that $Q$ directly commands $\Delta F_t$. The force-reference increment comes from the D4B adaptive law, not from $Q$.
- D5 does **not** imply that the integrated arm has a different pose-refinement engine from the pose-only arm. The engine is identical.
- D5 does **not** imply that the integrated arm has a different normal-force tracking loop from the pose-only arm. The loop is identical; only the reference differs.
- D5 does **not** imply that the no-image arms are the main scientific comparison. They are floor references. The primary contrast is integrated versus pose-only.
- D5 does **not** imply global autonomous search. The controller does bounded fine refinement from an operator-placed near-window start.
- D5 does **not** imply diagnosis, clinical deployment, sonographer replacement, volunteer testing, motion-phantom disturbance recovery, or any Aim 3 maintenance or recovery scope.
- D5 does **not** overtake D6's full safety proof. D5 may reference accept, reject, reverse, and supervisor gating, but D6 owns the full predictability argument.
- D5 does **not** re-derive Aim 1 internals. The Aim 1 image packet, its thresholds, its caps, and its uncertainty outputs are inherited givens, referenced and not rebuilt.

---

## 15. One-Paragraph Summary for Proposal Use

D5 assembles the qualified image signal, the bounded derivative-free pose-refinement engine, the gain-scheduled normal-force admittance loop, the local surface projection, the safety supervisor, and the operator into one runtime controller, and from it states the primary contrast. Each update builds a fused state from the image packet, probe pose, force, contact geometry, recent action history, and a fused-reliability check, then proposes at most one bounded pose step or one D4B-permitted force-reference increment, executes only if the supervisor gates pass, and keeps the action only if a measured change in the view-quality index supports it. Every input carries one role: the direction and force scores drive, uncertainty and reliability and history and the force gates limit, the quality index and its change validate and stop, and the surface model shapes motion, so no single scalar commands the controller and the index never chooses a direction or a force. Both image-guided arms share this entire engine and differ at one node: the pose-only arm regulates normal force to a fixed baseline reference, while the integrated arm may raise that reference within a hard band when coupling-specific evidence and measured under-press permit it. With matched hardware, matched safety limits, matched near-window start-pose blocks, and the same pose-refinement engine, any difference in attainment is attributable to that one mechanism; the no-image arms serve only as floor references. D5 thus shows that Aim 2 tests one specific added feature, evidence-gated force-reference adaptation, with everything else held equal, and prepares the reader for D6's account of why this loop is safe and predictable to run.

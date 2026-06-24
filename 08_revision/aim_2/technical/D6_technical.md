# Technical D6 Document: Bounding Risk from a Jumpy or Wrong Image Signal

This document explains D6 at a fundamental technical level. It is scoped to D6 only. It is a technical-understanding document, not a proposal paragraph. The final section gives a compact proposal-language summary; everything before it is the teaching material that summary rests on.

A note on inherited values. Several thresholds named below ($Q^\star$, the dwell $T_{\mathrm{dwell}}$, the uncertainty cutoff $u_{\max}$, the minimum meaningful change $\epsilon_Q$, the direction-quiescence bound $d_{\mathrm{quiet}}$, the adequacy clip floor $a_{\mathrm{floor}}$, the per-DOF caps $L,\Theta$, and the frame-age and latency limits $\alpha_{\max},\ell_{\max}$) are placeholders or Aim 1 givens. They are set from the Aim 1 operating curves or from bench characterization, not measured anew inside D6. Where a number appears, treat it as a structural parameter whose value is inherited, not as a result D6 reports.

---

## 1. What D6 Is Trying to Prove

D6 is the controller-side and safety-side answer to one specific committee concern: the image signal that drives the loop is produced by a learned model whose outputs can be nonlinear, discontinuous, and prone to jumping between frames even when the physical scene barely changes. The worry is that a closed loop driven by such a signal could turn a momentary or wrong model output into an uncontrolled probe motion or an unsafe contact force.

D6's job is to show that this cannot happen at the level of physical consequence. It does **not** attempt to prove that the image model is smooth, well-behaved, or always correct. That is the wrong target, and claiming it would be dishonest. Instead D6 explains the mechanisms by which the controller **bounds what any model output, including a wrong one, can physically cause**. The governing posture is: bound the consequences of any output, and never let the model's own runtime score certify its own diagnostic success.

Before defining the mechanism, three terms used throughout:

- **Image packet.** The locked, image-only perception output the controller consumes each cycle. It carries view probabilities (which of the target views is present), three adequacy components (how usable the view is), three degradation channels (coupling, shadowing, penetration), ten direction scores (five opposed plus/minus pairs over the five image-guided degrees of freedom), and four uncertainty values. The packet is an Aim 1 output. D6 consumes it as a given and never re-derives how it is produced. Force and pose are deliberately excluded from the packet; they enter only downstream in the controller.
- **Image signal jump.** A large change in one or more packet outputs from one frame to the next that is not explained by a corresponding change in the physical scene. A jump can be a transient blip or a sustained shift; the danger is the same in either case if the controller acts on it directly.
- **Residual risk.** The class of failures the barriers cannot fully eliminate, defined precisely in Section 14. Naming it up front is part of D6's honesty: the document bounds consequences, it does not claim to remove all error.

D6 is distinct from its neighbors, and the boundaries matter because D6 must not re-derive their content:

- **D3** owns the image-guided pose step itself: the net signed direction score per degree of freedom, the shared trust-region budget, and the anti-overshoot gates that contract that budget toward a nonzero floor. D6 references the trust region as one of its physical bounds but does not re-derive the step geometry.
- **D4** owns force control on the normal axis: the admittance law, the no-overshoot stability condition, online stiffness scheduling, the hard force band, the force-rate cap, and the evidence-gated force-reference adaptation, including when not to press. D6 references the force caps and the always-on force loop but does not re-derive the force law.
- **D5** owns controller integration: how the fused state is assembled, the input role map (which input drives, which gates, which informs stopping, which projects geometry), and the primary two-arm contrast. D6 references the fused state and the role separation but does not re-derive integration.
- **D6** owns the safety supervisor, the admissibility checks, the accept/reject/reverse validation logic, and the honest residual-risk statement. This is its exclusive territory.

The one-sentence framing: D3, D4, and D5 build the loop; D6 explains why the loop is safe to run even when its driving signal misbehaves.

---

## 2. The Governing Principle: Propose, Never Commit

The conceptual center of D6 is a strict separation of roles between what the image model is allowed to influence and what it is allowed to cause. The model is permitted to **propose** a direction and to **inform** gates (it can shrink a step, contribute to a stopping decision, and route which actuator responds to a degradation). The model is **never** permitted to **commit** a motion on its own. This is the phrase to keep in mind: the signal proposes, never commits, and a measured change decides.

Commitment of any physical action happens only after the controller has, in order:

1. checked timing (is the relevant frame fresh, and can the controller attribute an image change to a specific motion?),
2. checked uncertainty (does the image ensemble disagree enough to throttle or suppress action?),
3. checked fused physical reliability (is the combined physical and image picture coherent, stable, and timely?),
4. applied motion and force limits (per-degree-of-freedom caps, the shrinking trust region, force and force-rate caps, workspace and joint limits),
5. executed at most one small, bounded action, and
6. measured whether that action actually improved the view-quality index $Q$.

Only the measured improvement, computed after the action settles, is allowed to confirm that the action was useful. The raw model output never confirms itself.

Why this matters is the whole point. If the model emits a confident but wrong proposal, the worst it can cause is one small, bounded, reversible step that the next measurement then rejects or reverses. The cost of a bad proposal is one cautious step, not an uncontrolled slew. The structure converts a potentially unbounded failure mode (acting directly on a jumpy signal) into a bounded one (one reversed step). A second consequence follows from the supervisor being conservative by default: the robot acts only on an affirmative permission verdict, so a hung, silent, or stalled supervisor produces no new motion at all, only a held pose under the force loop.

---

## 3. What Can Go Wrong with the Image Signal

The image packet can change sharply from frame to frame even when the probe and the scene have barely moved. D6 must account for the realistic failure modes, not an idealized signal. The relevant ones:

- **Transient image artifact.** A single-frame or few-frame blip (acoustic noise, a momentary dropout) that briefly perturbs the packet. These usually cause the ensemble to disagree, so uncertainty tends to spike with them.
- **High model uncertainty.** The ensemble members disagree about view, adequacy, or direction. The output is flagged as untrustworthy by its own disagreement.
- **Stale frame.** The most recent packet was computed from a frame old enough that the probe has since moved. Acting on it would credit or blame the wrong pose.
- **Wrong direction score.** The packet confidently points the probe the wrong way along one or more image degrees of freedom.
- **Sudden $Q$ spike.** The view-quality index momentarily jumps high, perhaps from a transient artifact, without a genuine, sustained improvement in the view.
- **Confident but wrong prediction.** The packet is internally agreed (low uncertainty) but factually incorrect for this frame.
- **Persistent correlated model error.** A bias shared across all ensemble members. Because the members agree, uncertainty stays low; because it is sustained, it survives several frames. This is the hardest case and is treated fully in Section 14.

The key epistemic point, which sets up the residual-risk discussion, is that **uncertainty detects some errors but not all**. Uncertainty is effective against transient and unstable jumps, because those typically make the ensemble disagree. It is not effective against a confident error, and especially not against a persistent correlated one, because that error does not show up as disagreement. D6 is built around this asymmetry rather than pretending it away.

---

## 4. Bounded Actions Before Validation

A central reason a jumpy signal is survivable is that no single packet is ever allowed to produce a large multi-step motion. Every action the controller commits is small, capped, and reversible before it is validated. This holds on both the pose side and the force side.

**On the five image-guided pose degrees of freedom**, each step is bounded by a stack of limits (the geometry of which is owned by D3, referenced here as a physical bound):

- **Per-degree-of-freedom caps** ($L$ for translation, $\Theta$ for rotation), a ceiling that no direction score can exceed regardless of how confident the packet is.
- **Trust-region scaling**, a shared budget the whole multi-degree-of-freedom step must fit inside, so a move does not grow with the number of firing axes, and that budget shrinks near attainment, under uncertainty, and after a failed step.
- **Surface projection**, which adds the along-normal correction the curved surface requires so the intended in-plane slide does not lift off or dig in.
- **Kinematic filtering** through the damped inverse, which bounds joint rates near a singularity so a small probe-frame step cannot explode into a large joint motion.
- **Workspace and joint limits**, checked before the motion is realized.

**On the force-controlled normal axis** (owned by D4, referenced here):

- Each force-reference change is bounded by the D4 evidence gates (the increment is permitted only when coupling-specific degradation evidence, measured under-press, stable contact, and low degradation uncertainty all hold), by the hard force band $[F_{\min},F_{\max}]$, and by the force-rate cap $\dot F_{\max}$.
- The normal-force loop itself is capped and stiffness-aware: its per-cycle normal motion is clipped by the more restrictive of a position bound and the force-rate cap divided by the online stiffness estimate, so on stiff tissue the force-rate cap binds first, exactly where overshoot is most dangerous.

**The controller emits at most one bounded adjustment per cycle, then re-images.** It does not chain multiple steps off one packet. This is the structural fact that makes the "propose, never commit" principle physically real: even a perfectly confident wrong packet can call for at most one capped step before the next measurement gets a vote. The system does not let a single image packet produce a large motion.

---

## 5. Measured $\Delta Q$ Validation

Define $Q$ as the runtime **view-quality index**: a single scalar formed from the packet as the probability that the target view is present times a conjunctive (soft-AND) aggregate of the three adequacy components, so that if any one adequacy component collapses, $Q$ falls regardless of the others. $Q$ is reserved for attainment and stopping. It never selects a direction. The attainment threshold $Q^\star$ is an Aim 1 given, set from the operating curve relating $Q$ to blinded two-reader diagnostic adequacy.

The validation quantity is the measured change in $Q$ across a completed action:

$$
\Delta Q = Q_{\mathrm{post}} - Q_{\mathrm{pre}}
$$

where $Q_{\mathrm{pre}}$ is recorded before the action and $Q_{\mathrm{post}}$ is read after the motion and image have settled (Section 6 explains the settling and bracketing rules that make $Q_{\mathrm{post}}$ clean). A completed pose step or force-reference increment is judged by this measured $\Delta Q$, not by the raw model output. The decision logic:

- If $\Delta Q$ rises by at least the minimum meaningful amount ($\Delta Q \ge \epsilon_Q$), **accept or retain** the action.
- If $\Delta Q$ is negligible ($|\Delta Q| < \epsilon_Q$), **reject or hold**, keep the pose where it is, count the step as non-improving, and shrink the next step.
- If $\Delta Q$ falls ($\Delta Q \le -\epsilon_Q$), **reverse or shrink-and-reverse**: step back toward the pre-step pose and contract the trust region.
- If a force-reference increment fails validation, **return priority to pose refinement** rather than pressing further.

The minimum meaningful change $\epsilon_Q$ is an Aim 1 given, the stability noise floor of $Q$.

This is what makes the loop **derivative-free and physically checked**. The controller never computes an analytic gradient of view quality over pose. It uses the direction scores as a *learned surrogate gradient* to choose where to step, but it confirms each step against a measured physical observation. Because the verdict is keyed to a settled, measured $\Delta Q$ and not to the instantaneous value of the learned signal, the controller's committed behavior is governed by a physical observation. The model accelerates the search by proposing good directions, but it cannot move the probe anywhere the measured data does not confirm.

---

## 6. Timing Checks and Quiescent Evaluation

Timing is foundational because the perception model is image-only and the robot moves while images arrive. Before the controller can credit (or blame) any image change to any motion, it must know which pose produced which image. If it gets this wrong, it can assign a good $\Delta Q$ to the wrong step or chase its own latency.

Define **frame age** as the elapsed time since the most recent packet's source frame:

$$
\alpha_t = t - \tau^{\mathrm{img}}_t
$$

A packet older than the allowed frame-age threshold $\alpha_{\max}$ is stale and **cannot commit a new image-guided step**. The threshold $\alpha_{\max}$ is a placeholder from the latency budget. In plain language, this is stale-frame rejection: if the freshest available image is too old relative to how fast the probe is moving, the controller does not take a new image-guided step on it. The companion check is loop latency $\ell_t$ against its limit $\ell_{\max}$: if the round-trip from frame to command is taking too long, autonomy is throttled the same way.

After a step is commanded, the controller does not immediately read the result. It enforces a **post-step settling wait**: it reads the post-step packet only once that packet's own timestamp is later than the command time plus a mechanical and acoustic settling margin. Keying the wait to the post-step frame's own timestamp, rather than reusing the pre-step frame age, prevents a pre-motion frame from masquerading as a post-motion one when loop latency varies.

The controller then compares $Q_{\mathrm{pre}}$ and $Q_{\mathrm{post}}$ only over frames that **bracket a quiescent interval on the five image-guided pose degrees of freedom**. This bracket is the **quiescent bracket**: a window in which the pose is held on the five image axes with no commanded image motion in flight, so the $Q$ change can be attributed to the just-completed step rather than to motion still settling. A quiet $Q$ band is required as well.

Crucially, the **normal-force axis is exempt from the quiescence test**. Under respiration (and in general, to keep safe contact) the force loop is continuously riding the surface along the normal. Requiring the whole pose to be stationary would never be satisfiable on a moving surface, so quiescence is defined only on the five image degrees of freedom and the $Q$ band. The force loop keeps running during the evaluation window because safe contact must be maintained while the image side waits for a clean read.

---

## 7. Model Uncertainty Checks

**Model uncertainty**, written $\mathbf{u}_t$, is the disagreement among the members of the image ensemble, inherited from Aim 1. It is reported per channel (view, adequacy, degradation, direction) and quantifies how much the ensemble members disagree about the current packet. High disagreement is a signal that the output is less trustworthy.

Uncertainty limits action in two distinct, non-redundant ways:

- **Soft taper.** A graded reduction of the trust-region budget as uncertainty rises. When the ensemble disagrees more, the proposed step shrinks. This is the in-band, continuous response: an output prone to jumping cannot command a large step precisely when the ensemble flags it as unreliable. The budget still floors at a small nonzero value so the loop stays live.
- **Hard cutoff.** A threshold response: if any of the relevant uncertainty components exceeds $u_{\max}$, the image-guided step is suppressed entirely for that update. The cutoff $u_{\max}$ is an Aim 1 given. When this fires, the force loop continues; only the image-pose step is held.

Because a transient artifact usually makes the ensemble members disagree, a jump that arrives with an uncertainty spike is throttled or suppressed automatically. The same disagreement that flags unreliability is what reduces autonomy. This is genuinely useful.

But it is **not sufficient**, and stating this clearly is the point that sets up the residual-risk discussion. **Low uncertainty is not proof that the prediction is correct.** Uncertainty measures whether the ensemble agrees, not whether the ensemble is right. A confident error and, worse, a persistent error shared across all ensemble members will show low uncertainty while still being wrong. Uncertainty checks therefore cannot stand alone, which is exactly why D6 layers them with independent timing, physical, and measured-$\Delta Q$ checks rather than relying on uncertainty to catch every wrong prediction.

---

## 8. Fused Physical Reliability Checks

**Fused reliability**, written $\boldsymbol{\rho}_t$, is the controller's check of whether the combined physical and image picture is coherent and timely enough to act on. It answers a question the image model structurally cannot, because the model never sees force or pose: is the physical situation safe, stable, fresh, and internally consistent with what the image claims?

Fused reliability is **different from model uncertainty**, and the distinction is load-bearing:

- **Model uncertainty** asks: do the image ensemble members agree with each other?
- **Fused reliability** asks: do the image and the physical world agree, and is the situation safe, stable, and timely?

The two gauge different failure modes. Fused reliability is a small vector of bounded gauges, each in $[0,1]$:

- **Contact stability** falls when normal force leaves the safe band, when the tangential-to-normal force ratio is large (the probe is skating or catching a rib edge), on rapid non-respiratory force transients, or when the contact estimate is invalid or stale.
- **Sensor consistency** checks that the wrench-derived normal direction is near-parallel to the geometry normal from the surface model. A large angle between them means the surface model and the force reading disagree about where the chest is.
- **Alignment reliability** collapses the timing checks: it is low when frame age is high or when no clean quiescent bracket exists.

Worked examples of what lowers fused reliability: contact is unreliable; force is near the cap; sensor readings are mutually inconsistent; the surface or contact estimate is stale or invalid; frame timing is stale; or a workspace or joint limit is near violation.

These checks are **conjunctive**, and uncertainty is deliberately kept out of the reliability vector so it is never double-counted. The supervisor uses the scalar reduction of the reliability vector (its worst component) as one admissibility handle. The decisive operational rule is that **a confident image packet cannot override a failed physical reliability check**. A perfectly agreed packet over a probe that has lost seating is not acted on. High image confidence never buys back lost physical reliability. This is exactly where the slogan "uncertainty is not validity" becomes a concrete mechanism.

---

## 9. The Three Independent Barriers

D6 frames the defense against a jump as three independent barriers, organized by the kind of failure each addresses. The **admissibility gate** is the supervisor's combined check that a proposed action clears all three before it is allowed to execute. The barriers are conjunctive: a risky jump must pass all of them at the same time, and none of them trusts the packet's raw value.

- **Temporal barrier.** Everything time-related: the persistence requirement (the net step direction must hold consistent for several consecutive updates before any image-guided step is proposed), the frame-age check, the loop-latency check, the post-step settling wait, the quiescent bracket, and the attainment dwell. This barrier defeats a one-frame spike: a momentary jump cannot satisfy persistence on the way in, and cannot satisfy dwell on the way to declaring success.
- **Epistemic barrier.** Everything knowledge-related: the model-uncertainty soft taper, the hard uncertainty cutoff, and the fused-reliability block. This barrier throttles or suppresses action from the very signals that flag unreliability, and it blocks action when the physical and image pictures disagree even if the image ensemble itself is confident.
- **Physical barrier.** Everything limit-related: the per-degree-of-freedom caps, the shrinking trust region, the force band, the force-rate cap, the velocity caps, the workspace box, the joint limits, the manipulability floor, and the safety-stop rules. This barrier bounds every command regardless of the packet's value, so even an accepted, persistent, confident, but wrong direction can only produce a small, bounded, reversible motion.

Why three rather than one. A jump becomes dangerous only if it reaches the robot as a large, fast motion. Because the barriers are independent and conjunctive, a failure that slips past one is still caught by the others. The system never relies on a single safeguard. A transient spike that somehow looked physically coherent would still fail persistence; a confident wrong direction that passed persistence would still be capped by the physical barrier and then judged by the measured $\Delta Q$. The structure is built so that the system's unsafe failure modes are suppressed by overlapping checks while its benign mode (holding safe contact and waiting) is the default.

---

## 10. Why a Sudden $Q$ Spike Cannot Declare Attainment

Attainment is never declared from a single high $Q$ frame. A momentary artifact that briefly pushes $Q$ up must not be mistaken for a genuine, usable view. The protection is the **dwell condition**, where **dwell time** is the duration the index must remain at or above threshold:

$$
Q_t \ge Q^\star \quad \text{for at least} \quad T_{\mathrm{dwell}}
$$

The dwell $T_{\mathrm{dwell}}$ is an Aim 1 given (set from stability characterization and cardiac-cycle considerations). A spike that lasts less than the dwell simply does not qualify.

The provided design makes attainment a **conjunction**, not a $Q$ threshold alone, because a single threshold crossing is exactly the brittle, jump-prone trigger the predictability concern warns against. Success requires all of the following together:

- $Q_t \ge Q^\star$ sustained over the dwell $T_{\mathrm{dwell}}$,
- model uncertainty low (the relevant uncertainty components at or below $u_{\max}$),
- the direction scores quiescent over the five image degrees of freedom (the model itself sees no supported improving move, marking a local optimum rather than a plateau; the force-axis pseudo-score is excluded from this test because it is generically nonzero at safe contact on a moving surface), and
- force in the safe band with contact stable.

Requiring all four means a momentary spike, a confident-but-disagreeing moment, a still-improving pose, or an unsafe contact each independently blocks a false declaration of success.

Finally, and this is the bridge to Section 15: even a correctly sustained $Q$ does not grade its own diagnostic quality. **Blinded expert review remains the diagnostic-quality judge.** Runtime $Q$ defines when the controller stops refining; it does not certify that the view a human would accept as diagnostic. The controller does not grade its own success.

---

## 11. Why the Normal-Force Loop Keeps Running

This is the first of D6's two load-bearing asymmetries: image-guided pose motion can be paused, but safe force regulation continues. Stale, uncertain, or non-actionable image evidence should suspend the five image-guided degrees of freedom; it should **not** disable contact-force regulation.

The reasoning is physical. The probe is in contact with tissue. If a stale or uncertain image were allowed to stop the force loop, the probe could drift off the surface or press in without regulation. Safe contact must always be maintained, which means the force loop cannot be gated off by image uncertainty. So when the supervisor suspends image-pose refinement, the force controller keeps running, holding the current normal-force reference and tracking the moving surface.

Two further facts complete the asymmetry:

- The **force loop is faster and higher priority** than the roughly 10 Hz image loop. The supervisor applies the image filters (persistence, uncertainty, step caps) to the five image degrees of freedom, and applies the force and force-rate caps to the normal axis continuously and independently.
- The force loop **remains subject to its own caps**. "Never gated off by image uncertainty" does not mean unbounded. The normal axis is still bounded by the no-overshoot stability condition, the per-cycle normal-step bound, the force-rate-over-stiffness clip, and the absolute force ceiling.

The only verdict states that touch the force loop are the controlled-reduction states, and they only ever ramp force **down**: $\textsf{UNLOAD}$, $\textsf{RETRACT}$, and $\textsf{SAFETY-STOP}$. No image-side condition raises or releases force on its own. Image uncertainty freezes pose; only an explicit safe-reduction verdict reduces contact, and it does so as a ramp, not an abrupt release.

---

## 12. Supervisor Verdict States

The **safety supervisor** is the layer that sits above both loops and decides, at each update, whether the controller may act and how far. A **supervisor verdict** is the named decision it issues each cycle. The robot acts only on an affirmative permission verdict; absent that, it holds.

The major verdict states:

- $\textsf{ACT}$. All gates pass, so one bounded adjustment is allowed. The image step (if any) and the force loop both run, bounded.
- **Hold** ($\textsf{HOLD}$). The default safe resting state. Image evidence is unreliable or non-actionable, so the image controller is suspended while the force loop maintains the current normal-force reference and tracks the surface. A brief communication loss or stale-frame burst lands here. Holding is the benign default the system falls back to whenever it is uncertain.
- **Unload** ($\textsf{UNLOAD}$). A controlled reduction of contact force toward a lighter reference without breaking contact, used before an inspection or a gel request. It reduces force gradually, not abruptly.
- **Retract** ($\textsf{RETRACT}$). A controlled withdrawal along the outward surface normal to break contact deliberately.
- **Safety stop** ($\textsf{SAFETY-STOP}$). A halt or immediate stop for hard violations: force at or over the absolute ceiling, an over-rate force change, a workspace or joint violation, or persistent staleness or communication loss. Force is ramped down, not dropped, to avoid a release transient.
- **Handoff** ($\textsf{HANDOFF}$). Authority returns to the operator with a stated cause when the bounded search cannot make progress.

Two structural rules:

- **The robot acts only on an affirmative $\textsf{ACT}$.** Every other verdict either holds, reduces force safely, withdraws, or returns authority. There is no verdict that produces a new image-guided motion without passing the gates.
- **A hung or silent supervisor produces no new motion.** Because $\textsf{ACT}$ is required to move, a stalled supervisor defaults to a held pose under the force loop. The failure mode of the supervisor itself is the safe one.

Where the design specifies controlled unloading, force is ramped down rather than dropped abruptly. The supervisor can only ever be more conservative than the operator: the operator's pause, takeover, and terminate authority overrides every verdict at every update.

---

## 13. Operator Supervision and Handoff

Operator authority is an explicit part of the safety story, not an afterthought. The system is bounded shared autonomy under a watching operator. The operator selects the target view, places and orients the probe near the acoustic window, authorizes assistance, and retains final authority at every update, including the ability to pause, override, terminate, or take over.

**Handoff** is the verdict in which the system returns authority to the operator. The precise framing matters for scope: handoff should be described as **"the bounded search cannot make progress,"** not as "recovery fails." The "recovery" language belongs to the Aim 3 maintenance-and-recovery endpoint, and using it here would collide with that scope. D6 is about attainment-stage bounded search; when that search stalls, authority returns to the operator, full stop.

Handoff may carry a cause tag indicating why the search stalled, drawn from the routing the controller already computes: re-steer, off-window, gel, repositioning, or penetration limit. These tags tell the operator what kind of intervention is likely needed (adjust pose, reposition the probe, reapply gel, or accept a penetration limit that pressing cannot fix). The tag is informational; the decision returns to the human.

This must not be inflated into a clinical deployment claim. Operator supervision is described here as a safety backstop within the experimental scope, not as a statement about fielded clinical use, autonomous diagnosis, or sonographer replacement.

---

## 14. Residual Risk: Persistent Confident Model Error

D6 states its limit plainly rather than implying the pre-step gates are sufficient.

The barriers are effective against a well-defined set of failures: transient jumps, uncertain outputs, stale frames, and physically unsafe commands. A transient jump tends to disagree across the ensemble (caught by the epistemic barrier) and tends to fail persistence (caught by the temporal barrier). A stale frame is caught by the frame-age check. A physically unsafe command is caught by the physical barrier. Each of these has a structural catcher.

The barriers **cannot fully prevent** one specific case: a **persistent, confident, correlated model error**. This is a bias shared across all ensemble members. Because the members agree, model uncertainty stays low, so it passes the uncertainty gate. Because it is sustained, the net direction can hold steady across frames, so it passes persistence. And it can appear physically coherent, so it passes fused reliability. Such an error survives the pre-step gates by construction.

What Aim 2 actually does about this residual risk, honestly scoped:

- **Bounded step size.** Even a wrong-but-coherent direction can only produce one small, capped, reversible step.
- **Measured $\Delta Q$ validation.** A step that does not actually improve the measured view is rejected or reversed. This is the one in-loop catcher for a confident error, with the important caveat that $\Delta Q$ is itself derived from $Q$, an ML-produced quantity, so it is not fully independent of the model.
- **Dwell requirements.** A spurious moment of high $Q$ cannot declare success.
- **Blinded expert review.** A confident-but-wrong $Q$ that holds is scored a control-proxy failure at independent reader review, never a silent success.
- **Failed-trial accounting.** Failed trials (timeout, force-safety abort) stay in the denominator and are tabulated per arm, so a class of failures cannot be quietly excluded.
- **Operator supervision and handoff.** A watching operator can stop or take over at any update, and bounded search that stalls returns authority with a cause tag.

The honest conclusion: the two backstops outside the image signal, blinded diagnostic-quality review and operator supervision, are what close the residual gap that the in-loop gates cannot. D6 must not overclaim. It does not say "safety proven" or "model error eliminated." It says the controller bounds the consequences of any output and routes unsafe or non-progress cases to hold, unload, retract, safety stop, expert review, or operator handoff.

---

## 15. Runtime $Q$ Versus Blinded Expert Review

There are two different judges in this system, and keeping them separate is central to D6's message.

- **Runtime $Q$** guides and validates the controller. It gates step size, defines stopping, and provides the $\Delta Q$ that accepts, rejects, or reverses each action. It is a control proxy.
- **Blinded expert review** judges diagnostic adequacy. Two independent readers, the same across all arms and blinded to which arm produced each view, score each view against society-anchored criteria. This is the diagnostic-quality judge.

The important failure case is the divergence between them. Suppose $Q$ reaches threshold and holds the dwell, satisfying the controller's attainment conjunction, but the blinded readers judge the view diagnostically inadequate. This is scored as **controller attainment with a diagnostic-quality failure**, a proxy failure, not a success. If it happens often, it indicates the proxy is not tracking the truth and the result is treated accordingly.

This is precisely why the controller is not allowed to certify its own success. The runtime score can say "I have stopped refining because my proxy is satisfied," but it cannot say "this view is diagnostic." The independent, blinded judge holds that authority. D6's posture, restated: bound the consequences of any output, and never let the control proxy adjudicate its own diagnostic success.

---

## 16. What D6 Does Not Claim

D6's correctness depends as much on what it refuses to claim as on what it asserts. The following are explicitly out of bounds:

- D6 does **not** imply the image model is guaranteed smooth or always correct. It bounds consequences; it does not certify the model.
- D6 does **not** imply uncertainty catches every wrong prediction. Low uncertainty is not proof of correctness, and a persistent correlated error passes the uncertainty gate.
- D6 does **not** imply a single high $Q$ frame can declare attainment. Attainment requires the sustained dwell and the full conjunction.
- D6 does **not** imply that $Q$ directly selects pose direction. Direction comes from the direction scores; $Q$ only gates magnitude and decides stopping.
- D6 does **not** imply that $Q$ directly commands force. The force reference is governed by the D4 evidence-gated law, validated by measured $\Delta Q$; low $Q$ alone is never a force command.
- D6 does **not** imply the normal-force loop is stopped just because image evidence is uncertain. Image uncertainty freezes pose; safe contact regulation continues, subject only to its own caps and to explicit safe-reduction verdicts.
- D6 does **not** replace D3's trust-region details or D4's force-control details. It references them as bounds; it does not re-derive them.
- D6 does **not** make clinical claims. It does not assert clinical deployment, autonomous diagnosis, or sonographer replacement, and it does not extend into Aim 3 scope: no volunteer testing, no motion-phantom disturbance recovery, and no view maintenance or recovery endpoints.
- D6 does **not** claim absolute safety. The controller bounds consequences and routes unsafe or non-progress cases to hold, unload, retract, safety stop, expert review, or operator handoff.
- D6 does **not** re-derive Aim 1 internals. The image packet, thresholds, caps, uncertainty outputs, dwell time, and minimum meaningful $\Delta Q$ are inherited givens or placeholders, marked as such on first use.

---

## 17. One-Paragraph Summary for Proposal Use

D6 is Aim 2's controller-side and safety-side share of the predictability answer. It does not claim the learned image signal is smooth or always correct; it bounds the physical consequences of any output. The governing rule is propose, never commit: the signal proposes a direction and gates step size, but a motion commits only after a bounded, reversible step is validated by a measured rise in the view-quality index $Q$, so a confident wrong proposal in pose or force costs at most one small, reversed step. Three independent barriers stand between the packet and the actuator, none trusting the packet's value: a temporal barrier (persistence and a sustained dwell, so one $Q$ spike cannot declare success), an epistemic barrier (the uncertainty soft taper, the hard uncertainty cutoff, and the fused-reliability block, so a confident packet over unreliable contact is refused), and a physical barrier (per-degree-of-freedom caps, the shrinking trust region, and force, force-rate, and workspace limits). A safety supervisor that is conservative by default issues motion only on an affirmative $\textsf{ACT}$ and otherwise selects hold, unload, retract, safety stop, or operator handoff, while the normal-force loop is never gated off by image uncertainty. The barriers defeat transient and uncertain jumps but not a persistent, confident, correlated model error; that residual is addressed by bounded steps, measured $\Delta Q$ validation, dwell, failed-trial accounting, independent blinded diagnostic-quality review, and a supervising operator. The posture throughout is to bound consequences and never let the control proxy certify its own diagnostic success.

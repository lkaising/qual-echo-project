# Technical D4B Document: Evidence-Gated Adaptation of the Pressing-Force Target

**Scope of this document.** This explains D4B only: the permission logic that decides *when* image-plus-force evidence is allowed to raise the normal-force target in the integrated arm, and *when* it must not. It is a technical-understanding document, not a proposal paragraph. It assumes D4A (how the force loop tracks a target) and the image-guided pose loop exist, and references them only as much as is needed to place D4B. It is not a full Aim 2 system-design document.

**Notation used below (defined again inline on first use).**

| Symbol | Meaning |
|---|---|
| $F_{n,t}$ | measured normal (compression) force at time $t$ |
| $F_{n,t}^{\star}$ | current normal-force reference (the setpoint the loop regulates toward) |
| $F_{\mathrm{base}}$ | baseline normal-force reference (the fixed anchor) |
| $\Delta F_t$ | permitted adaptive increment above baseline |
| $[F_{\min},F_{\max}]$ | hard force band (structural clip limits) |
| $\dot F_{\max}$ | force-rate cap (limit on how fast force may change) |
| $g_{\Delta F}$ | adaptive-force gain (a design placeholder, set on the bench) |
| $e_{\mathrm{coupling},t}$ | coupling-degradation evidence from the Aim 1 degradation head, $\in[0,1]$ |
| $e_{\mathrm{shadow}},e_{\mathrm{penetration}}$ | the other two degradation channels (shadow, penetration), each $\in[0,1]$ |
| $u_{\mathrm{degradation}}$ | degradation uncertainty (ensemble disagreement on the degradation head) |
| $\rho_{\mathrm{contact}},\rho_{\min}$ | contact-stability gauge; scalar reduction of the fused-reliability vector |
| $Q_t$ | runtime view-quality index, $Q_t=p_{\mathrm{target},t}\,A_t$ |
| $\Delta Q$ | measured change in $Q$ across a completed, settled step |
| $(x)_+$ | positive-part operator, $(x)_+=\max(0,x)$ |

All numeric force values, gains, and thresholds are placeholders to be fixed from literature or experiment. None is a measured result.

---

## 1. What D4B Is Trying to Prove

D4B owns one decision inside Aim 2: **the permission logic for changing the normal-force reference in the integrated arm.** A *force reference* (also called the force setpoint, $F_{n,t}^{\star}$) is the contact force the normal-axis loop regulates toward; it is a force, not a depth, so the probe rides a compliant surface while holding the chosen force. D4B does not move the probe and does not regulate force itself. It decides whether the integrated arm is allowed to *raise* that reference above the baseline, and by how much, on the basis of fused image-plus-force evidence.

The claim D4B must establish is narrow and specific. It is **not** "a bad image means the robot should press harder." It is that the *adaptive force target* (the reference once it is allowed to rise above baseline) is a **gated, bounded response to one particular physical problem**, namely acoustic coupling loss while the probe is under-pressed. Everything in D4B exists to make that distinction defensible: a structural bound on how far the reference can rise, a conjunctive gate on when it may rise at all, and a separation of the cause it can fix from the several causes it cannot.

D4B deliberately does **not** own: the whole controller; the whole integrated-versus-pose-only comparison (it owns only the single line on which the two arms differ); the stiffness-aware admittance loop itself (that is D4A); the perception model that emits the evidence; or the image-guided pose loop. D4B is the upstream gate that occasionally enables an increment; the rest of the system tracks, bounds, and validates around it.

## 2. The Difference Between Tracking a Force Target and Changing the Force Target

This is the cleanest way to see what D4B is and is not.

**D4A is tracking.** D4A is the law by which the normal-force loop safely *tracks* whatever target it is given, across soft intercostal tissue and stiff rib alike. An admittance law converts force error into a bounded normal motion: if measured force exceeds the reference the loop retracts, if it falls below the reference the loop presses. A gain scheduled inversely to an online stiffness estimate keeps the loop non-oscillatory (the loop gain held below one), and a per-cycle clip takes the more restrictive of a position bound and the force-rate cap divided by stiffness, so the force-rate cap binds first exactly where overshoot is most dangerous. The point of D4A is that the loop reaches and holds the target without overshoot. D4A does not care *where* the target came from.

**D4B is changing.** D4B is the separate question of *when image-plus-force evidence is allowed to change that target* above baseline, and by how much. D4B sits upstream of D4A: it occasionally raises $F_{n,t}^{\star}$, and D4A then tracks the new value with the same machinery it always uses.

These two concerns are orthogonal, and keeping them orthogonal is load-bearing. **D4B does not modify D4A's tracking law.** The admittance equation, the gain schedule, the stiffness estimate, the per-cycle caps, and the force band are identical whether or not D4B is enabled. Both image-guided arms run the same D4A loop; the only thing D4B changes is whether the reference fed into that loop is fixed or may rise.

## 3. Baseline Reference Versus Adaptive Reference

The *baseline normal-force reference* $F_{\mathrm{base}}$ is the fixed force setpoint the loop holds in the absence of any adaptive increment. It is anchored conservatively (near the mean axial contact force reported in obstetric probe-force measurements, with a light seating minimum). That anchor is a conservative reference point, not a validated transthoracic force standard.

The two image-guided arms differ in exactly one place.

The **pose-only arm** holds the reference fixed:
$$
F_{n,t}^{\star} \equiv F_{\mathrm{base}}.
$$
Image evidence in this arm can still refine the five non-normal pose degrees of freedom, but it cannot move the force reference. The contact force is regulated to the baseline at all times.

The **integrated arm** may use an adaptive reference:
$$
F_{n,t}^{\star}=\mathrm{clip}\!\left(F_{\mathrm{base}}+\Delta F_t,\ F_{\min},\ F_{\max}\right).
$$
Here $F_{n,t}^{\star}$ is the current reference, $F_{\mathrm{base}}$ the baseline, $\Delta F_t$ the permitted adaptive increment, and $F_{\min}, F_{\max}$ the hard limits of the *force band* (the preset safe range the normal force is held inside). The *adaptive force target* is the value $F_{n,t}^{\star}$ takes once $\Delta F_t$ is allowed to be positive.

Two properties matter and are structural, not stylistic. First, the reference can rise **only within the bounded safe band**: the outer $\mathrm{clip}(\cdot,F_{\min},F_{\max})$ means no fusion logic, no matter how the perception model behaves, can drive the reference outside $[F_{\min},F_{\max}]$. Second, the increment is **upward-only from baseline**: $\Delta F_t \ge 0$, so the adaptive reference cannot fall below $F_{\mathrm{base}}$. (The loop can still physically retract when the chest pushes into the probe; that is D4A tracking the reference, not D4B lowering it.)

## 4. The Bounded Adaptive Increment $\Delta F_t$

The increment is computed by a committed law that maps coupling evidence and the measured force deficit to a bounded rise:
$$
\Delta F_t=\mathrm{clip}\!\left(g_{\Delta F}\,e_{\mathrm{coupling},t}\,(F_{\mathrm{base}}-F_{n,t})_{+},\ 0,\ F_{\max}-F_{\mathrm{base}}\right),
$$
where $(x)_+=\max(0,x)$ is the positive-part operator. The three terms inside the clip:

- $g_{\Delta F}$ is the **adaptive-force gain**, a design placeholder set on the bench, not a measured constant.
- $e_{\mathrm{coupling},t}\in[0,1]$ is **coupling-degradation evidence**: the Aim 1 degradation head's image evidence that acoustic coupling has been lost.
- $(F_{\mathrm{base}}-F_{n,t})_{+}$ is the **force deficit**, the amount by which measured normal force $F_{n,t}$ falls short of baseline, floored at zero.

The structure is a *product*, so all three factors must be nonzero for any increment at all.

**Why the positive-part term matters.** *Under-pressing* means the measured normal force is below baseline, $F_{n,t}<F_{\mathrm{base}}$. The factor $(F_{\mathrm{base}}-F_{n,t})_{+}$ is the force deficit and is zero whenever the probe is already at or above baseline. So if the probe is not under-pressed, the increment is exactly zero no matter how strong the coupling evidence is. Strong image evidence of coupling loss with the probe already pressing adequately yields $\Delta F_t = 0$, which is the correct behavior (that situation is a gel problem, not a force problem; see Section 7).

**Why the outer clip matters.** The clip to $[0,\ F_{\max}-F_{\mathrm{base}}]$ caps the rise at the remaining headroom to the ceiling. Even the maximal possible product (maximal evidence times maximal deficit times gain) cannot push the reference past $F_{\max}$. Image evidence can never drive the force reference outside the allowed band.

**Upward-only, not an unrestricted command.** The lower clip at $0$ enforces that the law can only raise the reference from baseline, never lower it. The perception model emits no force command of any kind; it emits the scalar $e_{\mathrm{coupling}}$, and this law converts that scalar into a bounded, upward-only increment. The law fixes the *magnitude* of any permitted rise; whether a rise is permitted at all is the separate conjunctive gate of Section 6.

## 5. Why Low $Q$ Alone Cannot Command Force

$Q$ is the runtime *view-quality index*, $Q_t=p_{\mathrm{target},t}\,A_t$: the probability the target view is present times a conjunctive aggregate of three adequacy components. D4B is not about the full definition or calibration of $Q$; what matters here is one property of $Q$ as a control input.

**Low $Q$ is cause-ambiguous.** A single low scalar collapses many distinct physical situations into one number. Image quality can be low because of a wrong acoustic window, a poor probe angle, a poor imaging plane, shadowing, a penetration limit, gel or coupling loss, or under-pressing. All of these depress $Q$.

Because so many different problems can make the image look bad, the controller must not treat "bad image" as "press harder." Pressing addresses exactly one of those causes (coupling loss while under-pressed). For the others it does nothing useful, and for some (a rib shadow, a stiff thick chest) it is unsafe. Mapping a low scalar to a force increase would be applying a single remedy to a many-cause symptom.

The consequence for D4B is sharp: $Q$ may *validate* whether a completed action helped, but **$Q$ alone does not command a force increase.** A force increase is driven by a coupling-*specific* evidence channel ($e_{\mathrm{coupling}}$, a separate degradation-head output) together with measured under-press, not by the scalar $Q$. This is also why the integrated-versus-pose-only contrast in Section 9, while sometimes described loosely as whether $Q$ may modulate the reference, is in mechanism a question of whether the coupling-specific, force-gated adaptation pathway is enabled, with $Q$ entering only as the after-the-fact validator.

## 6. The Permission Predicate for Pressing Harder

The *permission predicate* is the conjunctive logical gate that must be true for $\Delta F_t$ to be nonzero. It is an **AND of conditions, not a weighted tradeoff**: strong evidence on one axis cannot buy a failing condition on another. The increment is the law's value of Section 4 *when the predicate holds*, and zero otherwise.

The required evidence:

- **Coupling is the impairment.** The degradation head points specifically at coupling: $e_{\mathrm{coupling}}$ high and $e_{\mathrm{shadow}}$ low. The problem must look like coupling loss, not like a shadow or another degradation type.
- **Measured force indicates under-pressing.** $F_{n,t}<F_{\mathrm{base}}$. The probe must currently be pressing below baseline. The $(\cdot)_+$ in the increment law already enforces this, so it is both a predicate condition and built into the magnitude.
- **Contact is stable.** The contact-stability gauge $\rho_{\mathrm{contact}}$ is adequate: the probe is not skating, not catching a rib edge, not in a rapid non-respiratory force transient, and the contact estimate is valid and fresh.
- **Degradation uncertainty is low.** $u_{\mathrm{degradation}}$, the ensemble disagreement on the degradation head, is not high. The model must agree with itself about the coupling reading.
- **Evidence is time-aligned and reliable enough to act on.** Fused reliability $\rho_{\min}$ is adequate and the frame is fresh, so the supervisor is acting on a coherent, current image-plus-physical picture rather than a stale or misaligned one.

In plain-language form:
$$
\text{permit force increase} =
\text{coupling problem}\ \land\
\text{under-pressed}\ \land\
\text{stable contact}\ \land\
\text{low uncertainty}.
$$

Each term is necessary for a distinct reason. Without **coupling problem**, a press would be answering the wrong cause. Without **under-pressed**, more force buys nothing (the probe is already adequate) and only adds overshoot risk. Without **stable contact**, a press on a skating or rib-catching contact is both unsafe and uninterpretable. Without **low uncertainty**, a press would be driven by a possibly spurious evidence reading. Because the gate is conjunctive, **if any required condition fails, the adaptive increment is zero or held.** There is no partial credit by which strong coupling evidence compensates for an unstable contact or a high uncertainty.

## 7. What Counts as Coupling Evidence

Coupling evidence comes from the **degradation head**, not from the view-class probability and not from adequacy. The degradation output is a separate, view-agnostic, three-channel signal: coupling, shadow, and penetration, each independent. The relevant channel for D4B is $e_{\mathrm{coupling}}$, the model's image evidence that acoustic coupling has been lost (broad near-surface signal loss consistent with poor acoustic contact). Using a dedicated degradation channel rather than "low quality in general" is what makes the evidence *specific* to the one problem a press can fix.

**Coupling evidence must be paired with measured under-pressing.** This is the central judgment in D4B. The image evidence $e_{\mathrm{coupling}}$ by itself cannot tell apart two situations that look identical in the image:

- **Coupling loss with under-pressing** ($e_{\mathrm{coupling}}$ high, $F_{n,t}<F_{\mathrm{base}}$): the acoustic contact is poor *and* the probe is pressing below baseline. A modest, bounded press may restore contact. This is the only case that may permit a force increase.
- **Coupling loss at adequate force** ($e_{\mathrm{coupling}}$ high, $F_{n,t}\gtrsim F_{\mathrm{base}}$): the acoustic contact is poor *but* the probe is already pressing adequately. More force will not help; the likely cause is a gel or contact-medium problem. This routes to a gel request or operator handoff, never to harder pressing.

The only thing that separates these two is the **measured normal force $F_{n,t}$**, a quantity the perception model structurally cannot see (the model is image-only). Fusing the model's coupling evidence with the measured force is precisely how the system distinguishes "under-pressed, a press will help" from "gel problem, a press will not." This pairing is why coupling evidence alone is never sufficient, and why D4B is a *fusion* gate rather than an image-only one.

## 8. When the Controller Must Hold or Route to Pose Instead

These negative cases are central to D4B, not minor caveats. They are how D4B answers the committee's off-window-versus-gel-loss-versus-penetration concern. In each, the right response is to hold force at baseline and route the problem to the actuator or operator that can fix it.

- **Wrong window, or low target-view probability or low adequacy.** Route to pose refinement, not to force. A low $p_{\mathrm{target}}$ or low adequacy is an image-guided-pose problem; the force loop holds at baseline while the pose loop re-steers.
- **Poor plane geometry or poor angle.** Route to image-guided pose correction. Geometry and angle are corrected by orienting and translating the probe, not by pressing.
- **Rib shadow, or shadowing evidence high ($e_{\mathrm{shadow}}$).** Do not press into the rib; pressing into a rib is useless and unsafe. The shadow case raises neither force nor a confident re-steer; it is left to pose plus the surface patch's curvature and uncertainty inflation, with handoff as appropriate.
- **Penetration limit ($e_{\mathrm{penetration}}$ high at adequate force, on-window).** Do not press harder. Depth, focus, and frequency are not actuated degrees of freedom on this robot, so pressing buys no penetration. A penetration limit lowers confidence in $Q$ and, if it persists, routes to handoff (the operator adjusts machine settings or accepts the limit).
- **Persistent poor image at adequate force.** This is an off-window or otherwise non-force-remediable problem. Route to pose re-steering, not to more force.
- **Coupling loss at adequate force.** A gel or contact-medium issue, not under-pressing. Route to a gel request or handoff. Do not keep pressing.
- **Ambiguous cases.** When the signatures conflict (for example coupling evidence high *and* a recent pose move *and* mid-band force) or uncertainty is high, the controller takes neither aggressive action: it holds force at $F_{\mathrm{base}}$, makes no force push, and lets the measured $\Delta Q$ from the pose loop adjudicate, escalating to handoff if non-improvement persists.

A small but important temporal test supports the gel-versus-off-window split: the gel/coupling-loss signature additionally requires *no recent pose move* preceding the quality drop. A drop that *follows* a pose change points to off-window (fix with pose), not to gel loss (which may permit a press). The lookback window is reconciled with the frame-age limit, so the attribution is computed rather than assumed.

## 9. How D4B Keeps the Integrated-Versus-Pose-Only Contrast Clean

Both image-guided arms share the entire engine. They share the same image-guided pose refinement (the five-DOF trust-region loop), the same normal-force admittance controller (D4A), the same stiffness-aware gain scheduling, the same force band and safety limits, the same fused state, the same twelve-direction proposal, the same trust-region cycle, the same accept/reject/reverse verdict and stop logic, the same $Q$ definition, and the same endpoints.

The single difference is whether $\Delta F_t$ is enabled:
$$
\text{pose-only: } F_{n,t}^{\star}\equiv F_{\mathrm{base}},
\qquad
\text{integrated: } F_{n,t}^{\star}=\mathrm{clip}\!\left(F_{\mathrm{base}}+\Delta F_t,\ F_{\min},\ F_{\max}\right)\ \text{when the D4B gate permits.}
$$

Holding everything else identical means any measured difference in attainment is attributable to the force-coupling mechanism alone, which is the entire point of the comparison. It is also why open-loop and force-only arms are only floor references and not the primary comparator: they would differ in many ways at once. Combined with the matched start-pose blocks (the same starts run under both arms), the experimental contrast isolates exactly one node, which is what makes the comparison clean.

## 10. How Force and Pose Avoid Fighting Each Other

The coupling between force and pose is real, and D4B does not pretend it away. Pressing harder changes the chest contour and shifts the optimal image pose, so a force change and a pose change genuinely interact.

The design solution is **separation in time plus a bounded interleave.** Decoupling comes from the hybrid split (force on the normal axis, image on the tangent plane) and the two-rate loops; *controlled* coupling comes from making the force change slow enough that the pose loop can react to it cleanly.

Concretely, force changes are **rate-limited** by the *force-rate limit* $\dot F_{\max}$ (the cap on how fast the normal force may change) and are bounded per cycle. Keeping $\dot F_{\max}$ small ensures the pose and window shift that a force change induces stays within one trust-region step. That induced shift then appears as a $Q$ change the image loop re-steers within its normal cadence, and the surface patch is re-fit because the contact moved.

This is the "adjust force, then re-steer" pattern: the force adjustment is small, the induced pose and image change is observed, the image loop checks the next image, and the measured $\Delta Q$ helps decide whether the action helped. The coupled system runs as a slow adjust-force-then-re-steer interleave rather than two controllers fighting the same instant. D4B does **not** imply that force and pose optimize simultaneously in one uncontrolled move.

## 11. How $\Delta Q$ Validates Rather Than Commands

$Q$ is not the permission signal for pressing. Permission comes from coupling-specific degradation evidence plus measured force evidence, under the conjunctive predicate of Section 6. $Q$ enters only afterward, as the validator.

*Validation by $\Delta Q$* means keeping a completed action only if a measured improvement in $Q$ follows. After the increment is commanded and the motion and image settle, the controller reads a clean post-step $Q$ over a quiescent image bracket and computes $\Delta Q=Q^{\mathrm{post}}-Q^{\mathrm{pre}}$. The verdict: accept and keep if $\Delta Q\ge\epsilon_Q$ (where $\epsilon_Q$ is the minimum meaningful $Q$ change, a placeholder set from the Aim 1 noise floor); reject and hold if $|\Delta Q|<\epsilon_Q$; reverse if $\Delta Q\le-\epsilon_Q$. If a force increment fails validation, priority returns to pose refinement rather than pressing further.

The two moments are distinct and should not be conflated:

- **Permission to try** a bounded force-reference increase, decided *before* the action from the predicate and the increment law.
- **Validation** of whether the action helped, decided *after* the system observes the result, from the measured $\Delta Q$.

So D4B is not "low $Q$ means press." It is "specific coupling evidence plus under-press permits a bounded *trial*, then the measured response adjudicates." A confident but wrong reason to press costs at most one small, reversed increment, because the committed behavior is keyed to a measured physical change, not to the instantaneous model output.

## 12. Safety Gates and Hard Limits

The D4B gate is not the only safety mechanism on a force increase. Even after the predicate permits an increment, the resulting rise remains subject to every layer below it:

- **The force band** $[F_{\min},F_{\max}]$, applied as the structural clip on the reference.
- **The force-rate cap** $\dot F_{\max}$, which makes any permitted rise a slow ramp rather than a step.
- **Contact-stability checks** through $\rho_{\mathrm{contact}}$.
- **Uncertainty checks**, including the degradation-head uncertainty $u_{\mathrm{degradation}}$ and the supervisor's hard uncertainty cutoff.
- **Fused-reliability checks** through $\rho_{\min}$, frame freshness, and sensor consistency.
- **Safety-stop behavior** if a hard limit is breached: a force at or over $F_{\max}$, or over-rate, triggers a controlled withdrawal in which force is ramped down rather than dropped, to avoid a release transient.

A **one-frame image artifact must not be enough to increase force.** The supervisor requires the evidence to have *persisted* over several consecutive updates, the uncertainty to be below a hard ceiling, and the command to be physically consistent and within all caps. Persistence, low uncertainty, and physical consistency each matter because they catch different failure modes: a transient artifact usually disagrees across ensemble members, so it raises uncertainty and is gated off automatically; a persistent direction with low uncertainty still cannot exceed the physical caps. These are three independent filters a force-raising decision must clear at once.

One asymmetry is worth stating plainly: the normal-force loop is **never gated off by image uncertainty.** Even when the image is unreliable, safe contact at baseline is maintained; only the controlled-reduction states touch the force loop, and they only ramp force down. D4B governs solely whether to add force *above* baseline, never whether to maintain safe contact.

## 13. What D4B Does Not Claim

For precision, D4B explicitly does **not** imply any of the following:

- That the image model directly commands force. The model emits $e_{\mathrm{coupling}}$; the increment law and the predicate convert that scalar into a bounded, gated rise.
- That low $Q$ increases force. Low $Q$ is cause-ambiguous and never commands a press.
- That bad images generally cause pushing. A press is reserved for coupling loss while under-pressed; most poor-image causes route to pose or handoff.
- That the robot can solve shadowing, poor window choice, poor angle, or penetration limits by pressing harder. None of these is force-remediable on this system.
- That D4B changes the stiffness-aware force-tracking law from D4A. D4A's admittance law, gain schedule, and caps are unchanged whether or not D4B is enabled.
- That the adaptive force target can decrease below baseline. The increment is upward-only, $\Delta F_t\ge 0$.
- Any clinical deployment, diagnosis, or sonographer replacement, or any Aim 3 maintenance or recovery scope. D4B is an attainment-stage, static-phantom mechanism.
- That the force band is a proven transthoracic force standard. The band is a conservative reference anchored to obstetric contact-force literature, not a validated TTE range.

## 14. One-Paragraph Summary for Proposal Use

In the integrated arm, the same normal-force admittance loop may track an adaptive reference: the baseline plus a bounded, upward-only increment clipped to the hard force band, $F_{n,t}^{\star}=\mathrm{clip}(F_{\mathrm{base}}+\Delta F_t,F_{\min},F_{\max})$. The increment is driven by the Aim 1 degradation head's coupling-loss output together with the measured force deficit, and is permitted only when contact is stable and degradation uncertainty is low, so a low view-quality index alone never raises force. A rib shadow, coupling loss at already-adequate force, or a persistently poor image at adequate force routes to pose refinement or operator handoff, not to more force, because pressing fixes only the under-pressed coupling case and nothing else. Force changes are rate-limited so the pose shift they induce stays within one trust-region step, and the coupled system runs as a slow adjust-force-then-re-steer interleave; a completed increment is kept only if a measured rise in the view-quality index follows. The pose-only arm holds the reference fixed at $F_{\mathrm{base}}$, and that single line is the entire integrated-versus-pose-only contrast.

# Technical D4A Document: Force-Based, Stiffness-Aware Pressing Control

**What this document is.** A standalone technical explanation of **D4A**, the part of Aim 2 that governs how the probe's pressing force stays controlled as it moves across regions of different stiffness. It is scoped to D4A only. It is not the final proposal paragraph, and it is not a system-design document for all of Aim 2. The goal is to make the mechanism legible at a level that supports real understanding: what D4A is doing, why it is built this way, what it relies on, and the boundaries it must not cross.

Notation follows the design-resolution document. Specialized terms are defined the first time they appear.

---

## 1. What D4A Is Trying to Prove

D4A's local job is the **normal-axis force loop**: the control along the probe-face normal that decides whether to press, retract, or hold, and by how much. Inside Aim 2's D4 ("adaptive force control on the normal axis"), D4A is Paragraph A, the force law plus stiffness adaptation plus the overshoot story. It is specifically the part of the force design that is **common to both image-guided arms**.

D4A is responsible for three things and only these three:

1. The normal-axis force loop itself (force-controlled contact along the estimated surface normal).
2. Stiffness-aware pressing and retraction (the loop adapts how hard and how fast it moves based on how stiff the local surface is).
3. Force safety (per-cycle caps, a hard force band, and an absolute ceiling that bound the contact).

The single claim D4A exists to support is this: **pressing is force-based, stiffness-aware, and capped, so the probe approaches contact as a slow, reversible ramp rather than a sudden lunge.**

D4A does **not** own several adjacent things, and keeping them out is part of its scope:

- It does not own **image-guided pose refinement**. The five image-guided pose degrees of freedom (DOF) and their bounded trust-region steps live in D3.
- It does not own **diagnostic adequacy scoring**. Whether a view is diagnostically adequate is judged by the Aim 1 signal and by blinded expert readers, not by the force loop.
- It does not own the **integrated-versus-pose-only experimental contrast** in full. That contrast and its controller integration live in D5.
- It does not own the **evidence-gated force-reference adaptation** (the bounded increment $\Delta F$ that lets the integrated arm change its force target). That mechanism is D4 Paragraph B and D5.
- It does not own **off-window, gel-loss, and penetration discrimination** (when *not* to press, and where a low image instead routes to pose or handoff). That is D4 Paragraph B.
- It makes no Aim 3 claim (respiratory disturbance, motion-phantom dynamics, volunteer testing, recovery from disturbance).

---

## 2. Why Normal Motion Is Force-Controlled, Not Depth-Controlled

The probe's six spatial DOF resolve as a **hybrid 5+1 split**: two in-face translations and all three rotations (five DOF) are image-guided through one bounded step, and the probe-face normal into tissue is **force-controlled**. A seventh scalar, the normal-force reference, completes the set. D4A is the "+1": the single force-controlled normal axis.

The reason this axis is force-controlled instead of position-controlled is physical, not stylistic. A **position (depth) command** on the normal axis cannot serve contact safely:

- On **stiff** tissue (a rib), a small error in commanded depth produces a large force, because force rises steeply with displacement. A depth that is harmless on soft tissue can be an unsafe compression on a rib.
- On a surface whose position is not known exactly, a fixed commanded depth becomes either lift-off (loss of contact) or over-compression as soon as the surface is not where the controller assumed.

A **force command** dissolves both problems. Holding a fixed normal force lets the depth be whatever the local tissue compliance produces. The controller specifies the force; the depth **emerges** as a consequence of how soft or stiff the surface is and where it happens to be. This is what lets the same setpoint give safe, repeatable contact across tissues of different stiffness without ever prescribing an unsafe depth.

The same physical argument applies in two distinct situations. One is **spatial** stiffness variation: the surface stiffness changes from rib to intercostal space with no motion at all. The other is a **moving** surface, where the contact location shifts over time. D4A's relevance on the Aim 2 static phantom is the **spatial** case: regions of different stiffness at fixed positions. Demonstrating tracking of a moving surface under respiratory disturbance, and recovery from disturbance, is Aim 3 and is out of scope here. The force-over-depth rationale is shared by both situations, but D4A only claims the static, spatially varying case.

---

## 3. How the System Measures Pressing Force

**The sensor and the compensated wrench.** A wrist force/torque sensor reports a compensated wrench, the combined force and torque at the wrist, written $(\mathbf f^S_t, \boldsymbol\tau^S_t)$, expressed in the sensor frame $S$. "Compensated" means tool weight and known offsets have already been removed, so what remains is the contact interaction. (If the sensor is unavailable, joint-torque estimation is a fallback, but the regulated quantity is the same.)

**Why the force must be rotated into the base frame.** The physically meaningful quantity is the force along the tissue compression axis, which is the estimated surface normal $\hat{\mathbf n}_t$. To compare force against that normal, both must live in the same frame. The wrench is therefore rotated into the base/world frame $W=B$:
$$
\mathbf f^W_t = R_{bs,t}\,\mathbf f^S_t,
$$
where $R_{bs,t}$ is the rotation of the sensor frame in the base frame. This matters because once the probe is tilted, the raw sensor-frame axes no longer line up with the surface normal. Regulating force in the raw sensor frame would regulate the wrong axis. Rotating into the base frame, where the surface normal is also expressed, fixes this.

**Normal force.** *Normal force* is the scalar component of the contact force directed along the estimated surface normal: the compression force pressing the probe into the tissue. It is computed as the projection of the base-frame force onto the normal,
$$
F_{n,t} = \hat{\mathbf n}_t \cdot \mathbf f^W_t.
$$
The dot product is only meaningful because both vectors are now in the base frame. $F_{n,t}$ is the single scalar the loop regulates.

**Tangential force.** The remaining in-surface part of the force is the tangential force,
$$
\mathbf f^{\mathrm{tan}}_t = \mathbf f^W_t - F_{n,t}\,\hat{\mathbf n}_t,
$$
the shear lying in the tangent plane. It is **not** the regulated variable. It is used as a **contact-stability witness**: a large or growing tangential component signals that the contact is slipping or loaded off-axis rather than seated cleanly. The loop monitors it to know whether contact is sound, but it does not try to drive it to a target. The one regulated scalar is the normal force.

**Sign convention (stated once, used everywhere).** The outward surface normal $\hat{\mathbf n}_t$ points from the tissue toward the probe. The reaction force the tissue exerts on the probe therefore points along $+\hat{\mathbf n}_t$. With that convention:

- $F_{n,t} > 0$ under compression (the probe is pressing into tissue).
- **Press** means translating along the inward normal $-\hat{\mathbf n}_t$ (into the surface).
- **Retract** means translating along the outward normal $+\hat{\mathbf n}_t$ (away from the surface).

**Fallback when the normal is uncertain.** If the estimated normal is stale or low-confidence, the loop falls back to the probe-face axis $z_p$. This is a safe substitute because at adequate contact the probe is roughly perpendicular to the surface, so $z_p \approx \hat{\mathbf n}_t$. The fallback is flagged to the safety supervisor.

---

## 4. The Admittance Law: Turning Force Error Into a Small Normal Motion

**What admittance control is.** *Admittance control* is a control scheme in which a measured force error is converted into a bounded motion. The controller's "admittance" is the mapping from a force input to a displacement output: feel too much force, move away a little; feel too little, move in a little. This is the committed scheme on the normal axis. (It is the converse of impedance control, where motion produces a commanded force; admittance, not impedance, is used here.)

**The discrete law.** At each force update, the loop compares the measured normal force with the current force reference $F_n^\star$ and converts the error into a capped step along the estimated normal:
$$
\Delta z_{n,t} = \mathrm{sat}_{\pm \Delta z_{\max}}\!\big(k_{f,t}\,(F_n^\star - F_{n,t})\big).
$$
Here $k_{f,t}$ is the admittance gain (how much displacement per unit of force error), and $\mathrm{sat}_{\pm \Delta z_{\max}}(\cdot)$ saturates the result to a per-cycle bound $\pm\Delta z_{\max}$.

**What the law does.** The signed step $\Delta z_{n,t}$ carries the press/retract direction:

- If the **measured force is too high** ($F_{n,t} > F_n^\star$), the error is negative and the loop **retracts** (moves along $+\hat{\mathbf n}_t$, away from the surface).
- If the **measured force is too low** ($F_{n,t} < F_n^\star$), the error is positive and the loop **presses** (moves along $-\hat{\mathbf n}_t$, into the surface).

The controller moves only enough to reduce the difference between the measured force and the target. It is regulating a **force**, not commanding a fixed surface depth. The depth the probe ends up at is an outcome of the tissue, not an instruction from the controller.

**This loop runs in both image-guided arms.** Both the integrated and the pose-only arm run exactly this admittance regulation on the normal axis. The arms differ only in whether the reference $F_n^\star$ is held fixed or allowed to move (Section 10), not in whether this loop runs.

**The saturation is a hard backstop.** The $\Delta z_{\max}$ saturation bounds the per-cycle normal motion regardless of the gain. Even if the gain or the force error were large, one cycle can move the normal axis at most $\Delta z_{\max}$. ($\Delta z_{\max}$ is a design parameter, set on the bench.)

---

## 5. The No-Overshoot Condition

The overshoot guarantee for the force loop is an explicit inequality, not a vague instruction to "use a lower gain on stiff tissue." Making it concrete requires one local relationship and one recurrence.

**Local stiffness.** *Local stiffness* $k_{\mathrm{local}}$ is the slope relating a small normal displacement to the resulting normal-force change at the current contact:
$$
\Delta F_n \approx k_{\mathrm{local}}\,\Delta z_n.
$$
Soft tissue (intercostal space) has small $k_{\mathrm{local}}$; stiff tissue (a rib) has large $k_{\mathrm{local}}$. The same displacement produces a much larger force change where $k_{\mathrm{local}}$ is large.

**The force-error recurrence.** Ignoring surface motion, the closed-loop force error $e_t = F_n^\star - F_{n,t}$ evolves cycle to cycle as
$$
e_{t+1} = (1 - k_{f,t}\,k_{\mathrm{local}})\,e_t.
$$
The behavior is governed entirely by the **loop-gain product** $k_{f,t}\,k_{\mathrm{local}}$, the admittance gain times the local stiffness:

- The error converges to zero if and only if $0 < k_{f,t}\,k_{\mathrm{local}} < 2$.
- The error converges **without oscillating** (no overshoot) if and only if
$$
k_{f,t}\,k_{\mathrm{local}} < 1.
$$

If the product exceeds 1, each step overcorrects and the force oscillates around the target before settling; if it exceeds 2, the loop diverges. The non-oscillatory regime, the one that approaches the target force monotonically, is exactly $k_{f,t}\,k_{\mathrm{local}} < 1$.

**Why this is the real overshoot story.** Because overshoot is controlled by a single product, the design can target that product directly. The gain schedule in Section 7 is built to hold $k_{f,t}\,k_{\mathrm{local}}$ at a constant value $\kappa$ across the stiffness range, so the entire force-overshoot guarantee reduces to the one committed condition $\kappa \in (0,1)$. This is a stated inequality the design enforces by construction, not an after-the-fact tuning heuristic.

---

## 6. Estimating Local Stiffness From Existing Motion

To schedule the gain against stiffness, the controller needs to know the local stiffness. It estimates it online, from the data the loop is already generating.

**The estimator.** Local stiffness is read off the force-displacement pairs the admittance loop produces every cycle:
$$
\hat{k}_{\mathrm{local},t} \approx \frac{\Delta F_n}{\Delta z_n}\bigg|_{\text{recent normal increments}},
$$
fit by recursive least-squares over a short window. Each cycle commands a small normal displacement and measures the resulting force change; the ratio of those two is the local stiffness.

**Why no separate probing motion is needed.** The numerator and denominator are quantities the loop measures anyway while regulating force. There is no dedicated "poke the tissue to measure stiffness" maneuver. The estimate is a free byproduct of the regulation already happening.

**The identifiability problem.** This estimator has a built-in weakness. When the loop is well-regulated and force is sitting at the target (constant-force steady state), both $\Delta F_n$ and $\Delta z_n$ go to zero. The ratio $\Delta F_n / \Delta z_n$ is then ill-conditioned: it is two near-zero numbers divided by each other, which is unreliable. The estimator is least trustworthy exactly when the probe is doing well.

**The excitation guard.** The fix is an *excitation guard*: a rule that updates the stiffness estimate only when there is enough motion to make the ratio meaningful. The estimate is refreshed only when
$$
|\Delta z_n| > z_{\mathrm{exc}},
$$
where $z_{\mathrm{exc}}$ is a small displacement floor (a design parameter). When the recent motion is below $z_{\mathrm{exc}}$, the loop does not compute a new estimate; it **holds the last valid estimate** instead. The estimate updates only when the motion is informative enough to support it.

**Seed conservatively.** Before the first valid estimate exists, the controller seeds stiff: it assumes a high stiffness, which forces a low gain. This is deliberate. A stiff seed produces small, cautious steps. A soft seed would assume a low stiffness, allow a larger gain, and risk an overshoot before the controller has any measurement of how stiff the surface actually is. Assuming stiff until proven otherwise keeps the first contacts safe.

**A useful side effect.** A high or rapidly rising stiffness estimate is also reported to the local surface model so it can flag a rib edge that the geometric fit alone might miss. A stiffness step is the signature of a rib.

---

## 7. Gain Scheduling Across Soft and Stiff Regions

**What gain scheduling is.** *Gain scheduling* means adjusting a controller gain as a function of an estimated operating condition, rather than using one fixed gain everywhere. Here the operating condition is the local stiffness, and the gain being scheduled is the admittance gain $k_{f,t}$.

**Why a fixed gain fails.** Because the same normal displacement produces a larger force change on stiff tissue than on soft tissue, a gain that is well-damped over a soft intercostal space will overshoot force on a stiff rib. Admittance always regulates force, so the steady-state force is the reference on any stiffness; what scheduling fixes is the **transient**, the approach to that reference.

**The inverse schedule.** The gain is set inversely to the stiffness estimate and then clipped to a safe range:
$$
k_{f,t} = \mathrm{clip}\!\left(\frac{\kappa}{\hat{k}_{\mathrm{local},t} + \epsilon},\; k_{f,\min},\; k_{f,\max}\right),
$$
where $\kappa$ is the target loop bandwidth, $\epsilon$ is a small positive numerical guard, and $k_{f,\min}, k_{f,\max}$ are clip limits (design parameters). The behavior:

- On **stiff** regions, $\hat{k}_{\mathrm{local},t}$ is large, so the gain **drops** and the pressing step **shrinks**. Overshoot is suppressed where it is most dangerous.
- On **softer** regions, $\hat{k}_{\mathrm{local},t}$ is small, so the gain can **rise** and contact can be re-established promptly when the surface falls away.

**Why this makes the no-overshoot condition concrete.** Substituting the schedule into the loop-gain product gives
$$
k_{f,t}\,k_{\mathrm{local}} \approx \kappa, \qquad 0 < \kappa < 1.
$$
The schedule holds the loop-gain product at a fixed, sub-unity value across the whole stiffness range. The non-oscillatory condition from Section 5 ($k_{f,t}\,k_{\mathrm{local}} < 1$) is therefore satisfied by construction, and the overshoot guarantee collapses to the single design choice $\kappa \in (0,1)$. ($\kappa$ is a design parameter set from contact-dynamics characterization.)

**Robustness.** Overshoot prevention does not rest on the stiffness estimate being exactly right. It rests on three independent layers: the stability condition $\kappa < 1$, the per-cycle saturation $\Delta z_{\max}$, and the caps in Section 8. None of these requires a perfect estimate.

---

## 8. Movement and Force-Change Caps

Two caps bound the normal motion each cycle. On a stiff chest, the gentler of the two must be the one that binds.

**The movement cap.** The *movement cap* is the hard per-cycle bound on how far the normal axis may move in one cycle, $\Delta z_{\max}$. This is the saturation already present in the admittance law (Section 4): no matter the gain or the force error, one cycle moves the normal axis at most $\Delta z_{\max}$.

**The force-rate cap.** The *force-rate cap* is a bound $\dot{F}_{\max}$ on how fast the normal force is allowed to change per cycle. It limits the rate of force buildup, not the displacement directly.

**The combined cap.** The commanded per-cycle normal motion is clipped by the more restrictive of the two:
$$
|\Delta z_{n,t}| \le \min\!\left(\Delta z_{\max},\; \frac{\dot{F}_{\max}}{\hat{k}_{\mathrm{local},t}}\right).
$$
The second term converts the force-rate limit into a displacement limit using the stiffness estimate. Since $\Delta F_n \approx \hat{k}_{\mathrm{local},t}\,\Delta z_n$, a displacement of $\dot{F}_{\max} / \hat{k}_{\mathrm{local},t}$ is exactly the largest step that keeps the force change within $\dot{F}_{\max}$.

**Why the force-rate cap binds on stiff tissue.** As $\hat{k}_{\mathrm{local},t}$ grows, the allowed displacement $\dot{F}_{\max} / \hat{k}_{\mathrm{local},t}$ shrinks. On stiff tissue this term becomes smaller than $\Delta z_{\max}$, so the force-rate cap takes over and shortens the step. The cap that limits how fast force can rise binds first exactly where a given displacement would produce the largest force, which is precisely where overshoot is most dangerous.

**The result.** Pressing into a stiff or thick region becomes a slow, bounded, reversible ramp: each cycle adds only a small, rate-limited increment of force, and any of those small steps can be reversed. It is the opposite of a single large lunge into the surface.

**The absolute force ceiling.** Separate from the per-cycle caps, there is an absolute force ceiling $F_{\max}$. The caps shape the *approach* to contact; the ceiling is a hard *stop line*. A breach of the ceiling is a safety-stop, ramped down rather than dropped to avoid a release transient. The safety-stop machinery itself lives in the supervisor and is outside D4A's regulation, but the existence of an absolute ceiling that the force must never cross is part of the force-safety boundary D4A is responsible for respecting.

---

## 9. Conservative Force-Band Anchoring

**What the force band is.** The *force band* is the hard interval $[F_{\min}, F_{\max}]$ within which both the force reference and the regulated force are constrained, together with a baseline reference $F_{\mathrm{base}}$ inside it. The band is the safety envelope for normal force.

**No validated transthoracic standard exists.** There is no published, validated contact-force limit for transthoracic echocardiography. The band cannot be claimed as a proven TTE force standard. Instead it is anchored conservatively to the nearest relevant measured contact-force data.

**The anchor (reference [17]).** Reference `[17]` reports obstetric ultrasound contact-force measurements: a sonographer mean axial force of **9.05 N** and an observed maximum of **37.63 N**. These are the literature values the band is anchored to.

**How the band is placed.** Using those values as a conservative reference:

- The baseline normal force $F_{\mathrm{base}}$ is set near the literature mean, **about 9 N**.
- The absolute ceiling $F_{\max}$ is set conservatively **below** the literature maximum, **about 20 N** (well under the observed 37.63 N).
- A light seating minimum $F_{\min}$ keeps the probe in contact.

These placements (about 9 N, about 20 N) are **conservative design choices anchored to the literature**, to be finalized per stage. They are not asserted as a measured or clinically validated TTE force range. The exact numbers are design parameters set under advisor and, for volunteer use, IRB guidance; the control law only needs *a* band, not these specific values.

**The force-rate cap is sourced separately.** The force-rate cap $\dot{F}_{\max}$ is **not** measured by `[17]`, because `[17]` reports static contact force only and says nothing about how fast force may change. The rate cap must therefore be sourced from contact-safety literature and bench testing, not from `[17]`.

---

## 10. What Is Shared by Both Image-Guided Arms

This section prepares the distinction that D5 and D4 Paragraph B own; it does not take that distinction over.

**The shared loop.** The stiffness-aware admittance loop described in Sections 4 through 8 is run **identically** by both image-guided arms. Both arms decompose the wrench into normal force, both run the admittance law, both estimate stiffness online, both gain-schedule, both apply the per-cycle caps, and both respect the same force band.

**What D4A adapts.** D4A's adaptation is **stiffness adaptation**. Based on the online stiffness estimate, it adapts the normal-motion **gain** $k_{f,t}$ and the per-cycle **step size**. That is the whole of D4A's adaptivity.

**The distinction that must not be blurred.** Stiffness adaptation is **not** force-reference adaptation. These are different things:

- **Stiffness adaptation** (D4A, shared by both arms) changes *how* the loop moves toward the target: how large a gain and how big a step it uses given the local stiffness. The target force itself does not change because of stiffness.
- **Force-reference adaptation** (D4 Paragraph B and D5, **not** D4A) changes *what* the target force is: it lets the reference $F_n^\star$ move.

The two arms differ only in the second:

- **Pose-only arm:** the same force loop, with a **fixed reference**, $F_n^\star \equiv F_{\mathrm{base}}$. Image evidence can refine the five non-normal pose DOF but cannot change the force target.
- **Integrated arm:** the same force loop, but a downstream mechanism may let the **reference itself move**, $F_n^\star = \mathrm{clip}(F_{\mathrm{base}} + \Delta F,\, F_{\min},\, F_{\max})$, where the bounded increment $\Delta F$ is permitted only under specific evidence gates.

D4A owns the shared loop, the band, and the structural clip into $[F_{\min}, F_{\max}]$. It does **not** own the $\Delta F$ adaptive law, the evidence gates that permit it, or the experimental contrast between the arms. Those are D4 Paragraph B and D5. A reader who understands D4A should be able to see exactly where the two arms diverge, and to see that the divergence is in the reference, not in the stiffness-aware loop that D4A defines.

---

## 11. What D4A Does Not Claim

These boundaries are part of the design, not omissions:

- **The view-quality index $Q$ does not command pressing force.** $Q$ is reserved for attainment and stopping on the pose side and gates the image step budget. It is not a force command and does not set normal-axis depth.
- **The image model does not select normal-axis depth.** Image evidence never sets a depth on the normal axis. The depth emerges from force regulation against tissue compliance.
- **The robot does not press harder whenever the image is bad.** A low image quality on its own is not a force command. A bad image has several possible causes, and pressing is not the generic response to any of them.
- **D4A does not solve gel loss, off-window pose, penetration limits, or diagnostic adequacy.** Discriminating those causes, and deciding when *not* to press, is D4 Paragraph B; pose problems route to D3 refinement; penetration and persistent failures route to handoff. D4A is the force loop and its safety, not the cause-discrimination logic.
- **The force values are not clinically validated TTE standards.** They are conservative references anchored to obstetric literature and treated as design parameters.
- **D4A makes no Aim 3 claim.** It does not address maintenance under respiratory disturbance, motion-phantom dynamics, volunteer testing, or recovery from disturbance. Its phantom relevance is the static, spatially varying stiffness case.

---

## 12. One-Paragraph Summary for Proposal Use

On the force-controlled normal axis of the hybrid 5+1 split, contact is regulated by force rather than by commanded depth, so that one normal-force setpoint gives safe, repeatable contact across tissues of differing stiffness without prescribing an unsafe depth on a stiff region. The measured wrist wrench is rotated into the base frame and decomposed into a regulated normal (compression) force and a monitored-only tangential force; an admittance law turns the normal-force error into a small, capped step along the estimated normal, pressing when force is below the reference and retracting when above. The force loop is non-oscillatory exactly when the product of admittance gain and local stiffness stays below one, and a gain schedule, driven by a local stiffness estimate read from the loop's own force-displacement data under an excitation guard, holds that product at a constant value below one, shrinking the gain and step on stiff regions and raising them on soft ones. A per-cycle movement cap and a force-rate cap, the latter binding first on stiff tissue, together with an absolute force ceiling, make pressing into a thick or stiff region a slow, bounded, reversible ramp rather than a lunge. The force band is anchored conservatively to obstetric contact-force literature (mean 9.05 N, maximum 37.63 N), with a baseline near 9 N and a ceiling near 20 N as conservative design references rather than a claimed TTE standard. This stiffness-aware admittance loop is shared identically by both image-guided arms; it adapts the normal-motion gain and step size to stiffness, not the force reference that distinguishes the integrated and pose-only configurations.

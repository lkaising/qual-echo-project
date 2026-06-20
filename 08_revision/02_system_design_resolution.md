# System-Design Resolution: Turning the Perception Packet into Bounded Robot Motion

**Status and role.** This document resolves the open control-design layer of the closed-loop robotic
transthoracic echocardiography (TTE) system: how the image-perception packet becomes safe, bounded probe
motion that attains and maintains a view. It is a **design-resolution document**, not a proposal. It feeds
the revision of the written proposal (`04`) and the expansion of the system-card stubs (`02` §3, §5B, §6, §7,
§8). Where it touches a decision the current proposal treats as settled (the runtime signal, the comparator
arms, the perception architecture), it **supersedes** that treatment; the relevant items in `02`'s
"Under active redesign" list are now resolved here. Every design choice below is committed; a rejected
alternative gets at most one sentence. Numeric thresholds are **placeholders** to be set from literature or
experiment (Aim 1 operating curves), never asserted as measured; they are collected in §10.

**What is held fixed (locked, not re-architected).** The three-view subset (PLAX, mid-papillary PSAX, A4C);
the five-group perception packet $\mathbf o_t$ as the model's output interface; the hybrid split assigning the
probe-face-normal ($z_p$) translation to force control and the other five degrees of freedom (DOF) to
image-guided refinement; survival-analysis endpoints for maintenance and recovery; bounded shared autonomy
with operator near-window placement and handoff; and the standing scope limits (no clinical deployment, no
autonomous diagnosis, no sonographer replacement).

**How to read it.** §0 is the master notation table — every load-bearing symbol, defined once. §1 is the
up-front synthesis: the whole runtime loop in one pass, so the pieces cohere before any detail. §2–§7 are the
six subsystems, each stating its committed design with equations, the reasoning as continuous argument, a
one-line cross-map to the system card and the committee concern it answers, and its assumptions. §8 is the
consolidated committee-concern and system-card cross-map. §9 lists the figures to build. §10 is the single
parameter table. §11 is the bounded open list — the three decisions that genuinely depend on hardware, data
access, or advisor-set scope, and are therefore the only things returned as questions.

---

## 0. Master notation

A single consistent symbol set is used throughout. Quantities are grouped by subsystem; the same symbol never
means two things.

**Frames and kinematics.** $W=B$ world/base frame (the manipulator base is the world origin); $S$
sensor/end-effector (wrist force/torque) frame; $P$ probe-fixed imaging frame with axes $x_p$ (in the imaging
plane), $y_p$ (perpendicular to it within the probe face), $z_p$ (outward face normal, into tissue); $G_t$
local contact frame (origin at the contact point, $z$ along the surface normal). $\mathbf T_{ab}=\big[\begin{smallmatrix}R_{ab}&\mathbf p_{ab}\\\mathbf 0^\top&1\end{smallmatrix}\big]$
homogeneous transform of frame $b$ in frame $a$; free vectors rotate by $R_{ab}$ only, points by the full
transform. $\mathbf q_t$ joint vector; $\mathbf T_{bp,t}=\mathbf T_{bs,t}(\mathbf q_t)\,\mathbf T_{sp}$ probe
pose, with $\mathbf T_{bs,t}=\mathrm{FK}(\mathbf q_t)$ from forward kinematics and $\mathbf T_{sp}$ the fixed
sensor-to-probe calibration; $R_{bp,t}$ its rotation block; $\mathbf p_{bp,t}$ the probe-origin position.
$J(\mathbf q)$ geometric Jacobian; $J^{\dagger}=J^\top(JJ^\top+\lambda_{\mathrm{IK}}^2 I)^{-1}$ damped
(Levenberg–Marquardt) pseudo-inverse with damping $\lambda_{\mathrm{IK}}$; $\mu(\mathbf q)=\sqrt{\det(JJ^\top)}$
manipulability, floor $\mu_{\min}$.

**Surface patch (the bounded local map).** $\mathcal P_t=(\mathbf x^{c}_t,\hat{\mathbf n}_t,K_t,r_{\mathrm{patch}},\tau^{\mathcal P}_t)$:
contact point $\mathbf x^c_t$, outward unit surface normal $\hat{\mathbf n}_t$ (points from tissue toward the
probe), local $2\times2$ curvature form $K_t$, validity radius $r_{\mathrm{patch}}$, fit time. Quadric height
field in $G_t$: $\phi(\mathbf u)=\tfrac12\mathbf u^\top K_t\mathbf u$. Tangent plane $\Pi_t$. The **locked
contact representation** $\mathcal C_t=(\hat{\mathbf n}_t,\Pi_t,\tau^{\mathcal C}_t,\mathrm{valid}^{\mathcal C}_t)$
is the published 4-tuple interface; the fuller $\mathcal P_t$ is the internal generator that also exposes
$K_t,\mathbf x^c_t$ to the motion section.

**Perception packet (locked, image-only).** $\mathbf o_t=[\mathbf p^{\mathrm{view}}_t,\mathbf a_t,\mathbf e_t,\mathbf d_t,\mathbf u_t]$:
view probabilities $\mathbf p^{\mathrm{view}}=[p_{\mathrm{PLAX}},p_{\mathrm{PSAX}},p_{\mathrm{A4C}},p_{\mathrm{other}}]$
(sum 1); adequacy $\mathbf a=[a_{\mathrm{vis}},a_{\mathrm{plane}},a_{\mathrm{geom}}]$ (each $[0,1]$,
target-conditioned); degradation $\mathbf e=[e_{\mathrm{coupling}},e_{\mathrm{shadow}},e_{\mathrm{penetration}}]$
(each $[0,1]$, independent, view-agnostic); direction scores $\mathbf d$ (ten, five opposed $\pm$ pairs over the
five image DOFs, each $[0,1]$, target-conditioned); uncertainty $\mathbf u=[u_{\mathrm{view}},u_{\mathrm{adequacy}},u_{\mathrm{degradation}},u_{\mathrm{direction}}]$
(each $=2\times$ ensemble SD).

**Force.** $\mathbf f^S_t,\boldsymbol\tau^S_t$ compensated sensor-frame wrench; $\mathbf f^W_t=R_{bs,t}\mathbf f^S_t$
its base-frame rotation; $F_{n,t}=\hat{\mathbf n}_t\cdot\mathbf f^W_t$ normal (compression) force;
$\mathbf f^{\mathrm{tan}}_t=\mathbf f^W_t-F_{n,t}\hat{\mathbf n}_t$ tangential force. $F_n^\star$ normal-force
reference; $F_{\mathrm{base}}$ baseline reference; $[F_{\min},F_{\max}]$ hard force band; $\dot F_{\max}$
force-rate cap. Admittance gain $k_{f,t}$, base bandwidth $\kappa$, online stiffness estimate
$\hat k_{\mathrm{local},t}$, excitation floor $z_{\mathrm{exc}}$, per-cycle normal step bound $\Delta z_{\max}$.
$g_F$ force-error-to-pseudo-score scale; $g_{\Delta F}$ adaptive-force gain. $d^{+}_{\mathrm{T},z},d^{-}_{\mathrm{T},z}$
press/retract pseudo-scores; $c_z$ their net.

**Signal, step, and stopping.** $Q_t=p_{\mathrm{target},t}\,A_t$ view-quality index, with
$A_t=(\tilde a_{\mathrm{vis}}\tilde a_{\mathrm{plane}}\tilde a_{\mathrm{geom}})^{1/3}$ the clipped-geometric-mean
adequacy ($\tilde a=\max(a_{\mathrm{floor}},a)$); $Q^\star$ attainment threshold. $c_i=d_i^+-d_i^-\in[-1,1]$ net
signed score per image DOF $i\in\mathcal D_{\mathrm{img}}=\{x_p,y_p,\theta_{x_p},\theta_{y_p},\theta_{z_p}\}$;
caps $L$ (mm, translation), $\Theta$ (deg, rotation); raw step $r_i=c_i\,\mathrm{cap}_i$; trust-region radii
$\delta_t=(\delta^{\mathrm T}_t,\delta^{\mathrm R}_t)$ with ceilings $\delta^{\mathrm T}_{\max},\delta^{\mathrm R}_{\max}$.
Budget gates: $h(Q)$ (anti-overshoot, floor $h_{\min}$, exponent $\gamma$), $m_u(\mathbf u)$ (uncertainty, floor
$m_{\min}$, sensitivity $\lambda_u$), $w(\mathcal H_t)$ (history, floor $w_{\min}$, base $a$). Fused state
$\mathcal X_t$; action-response history $\mathcal H_t$; non-improvement run $r^{\mathrm{ni}}_t$; oscillation
$\omega_t$; combined non-progress count $k_t$. Fused reliability $\boldsymbol\rho_t=(\rho_{\mathrm{contact}},\rho_{\mathrm{sensor}},\rho_{\mathrm{align}})$,
scalar reduction $\rho_{\min}=\min_j\rho_j$ (this **excludes** $\mathbf u$). Frame age $\alpha_t=t-\tau^{\mathrm{img}}_t$,
limit $\alpha_{\max}$; loop latency $\ell_t$, limit $\ell_{\max}$. Thresholds $Q^\star,T_{\mathrm{dwell}},u_{\max},
d_{\mathrm{quiet}},\epsilon_Q,N_{\mathrm{act}},c_{\min}$. Supervisor verdict $\mathcal V_t\in\{\textsf{ACT},\textsf{HOLD},\textsf{UNLOAD},\textsf{RETRACT},\textsf{HANDOFF},\textsf{SAFETY-STOP}\}$.
$\epsilon$ denotes a small positive numerical guard wherever it appears.

---

## 1. Up-front synthesis: the runtime loop in one pass

The system runs two coupled control loops at two rates. A **fast inner force loop** regulates contact along the
estimated surface normal and never stops while the probe is on the chest; a **slower (~10 Hz) outer image loop**
refines the five image-guided DOF in bounded, validated steps. A **safety supervisor** sits above both and
decides, each update, whether either loop may act. The design's organizing idea — and its answer to the
committee's central worry that a machine-learning signal is "non-linear, discontinuous, and prone to jumps" — is
a strict **separation of roles**: the perception model is allowed to *propose* a direction and *inform* gates,
but it is never allowed to *commit* a motion. Commitment happens only after a bounded, reversible physical step
is validated by a measured change in image quality. A bad proposal therefore costs at most one small, reversed
step.

One cycle proceeds as follows.

**Perceive.** A supervised, image-only convolutional ensemble reads the recent B-mode frame window and the
operator-selected target view and emits the locked packet $\mathbf o_t$: which view is present, how adequate it
is (three components), what degradation patterns are present (coupling, shadowing, penetration), which bounded
probe adjustments are supported (ten direction scores over five DOF), and how much the ensemble disagrees (four
uncertainties). Force and pose are deliberately excluded from the model; they enter only downstream.

**Fuse.** The controller assembles a **fused state** $\mathcal X_t$ that combines the image-only packet with the
physical quantities the model never sees — probe pose, the contact wrench decomposed into normal force $F_{n,t}$
and tangential force, the local surface patch $\mathcal P_t$, timing, and recent action–response history. From
this it derives **fused reliability** $\boldsymbol\rho_t$ (is the combined image-plus-physical picture coherent
and timely?), which is kept deliberately distinct from the image-model's own ensemble uncertainty $\mathbf u_t$
(do the image models agree?). The two gauge different failure modes and are combined conjunctively, never traded
off: a confident packet over a probe that has lost seating is not acted on.

**Signal.** From the packet the controller forms one scalar it reserves for attainment and stopping — the
**view-quality index** $Q_t=p_{\mathrm{target},t}\cdot A_t$, the probability the right view is present times a
conjunctive ("soft-AND") aggregate of the three adequacy components, so that any one failed component drives
$Q_t$ down. $Q_t$ never picks a direction; it gates how far the probe moves and defines when the trial stops.
This replaces the old single scalar $s=P\times\text{adequacy}$ that drove motion, attainment, and stopping all at
once: motion now comes from the direction scores, magnitude from a budget that $Q_t$ and uncertainty shrink, and
stopping from a conjunction of conditions of which $Q_t$ is only one.

**Step (direction, then magnitude).** The ten image direction scores plus two force-derived $z_p$ pseudo-scores
form a unified **twelve-direction action set**. Each opposed $\pm$ pair collapses to a net signed score
$c_i=d_i^+-d_i^-$; the sign chooses the direction, the magnitude its share of a shared **trust-region budget**.
The budget is a radius that the proposed multi-DOF step must fit inside, contracted by view quality $h(Q)$
(small steps near attainment, the anti-overshoot mechanism), by uncertainty $m_u(\mathbf u)$ (small steps when
the ensemble disagrees), and by recent failure $w(\mathcal H)$ (small steps after non-improving or oscillating
moves). The five image DOF are executed as one budgeted, validated step; the sixth ($z_p$) is realized by the
force loop, not by a sampled step.

**Project onto the real surface.** The direction model was trained as if the chest were a flat plane, so a
tangential slide it believes preserves contact would in fact lift off or dig in on the curved chest. The bounded
**local surface patch** — a plane-plus-curvature fit valid within a few centimetres of the contact — supplies
the normal displacement the slide must inherit, so the executed pose follows the curve while, in the image
plane, the move still looks like the slide the model intended. Orientation steps are re-referenced to the local
surface normal to keep contact and a reasonable acoustic angle.

**Force action.** The normal axis is held to a force, not a depth, by an admittance law: the force error commands
a bounded normal motion, so the probe rides the breathing chest in and out with the surface, no respiratory model
needed. In the **integrated** configuration the force *reference* may be raised — slowly, within a hard band — only
when fused evidence says more contact force would actually help (broad coupling-type signal loss with the probe
currently under-pressed and contact stable), and never for a rib shadow, for coupling loss at already-adequate
force (a gel problem), or for a persistently poor image at adequate force (an off-window problem, fixed by pose).
This same fusion of image coupling-evidence, measured force, and recent action history is exactly what separates
"moved off the window" from "lost the gel." The **pose-only** configuration holds the reference fixed; that single
difference is the whole comparison the proposal needs.

**Command and gate.** The five-DOF increment composes with the surface-following correction into a desired probe
pose, which inverse kinematics maps to joint commands through a damped Jacobian (bounded even near singularities).
The safety supervisor gates the result: it issues a command only if the evidence has *persisted*, the uncertainty
is below a hard ceiling, and the command is within per-step, velocity, force, force-rate, workspace, and joint
limits. A one-frame score jump cannot survive all three barriers.

**Evaluate and decide.** After the command, the loop waits for the motion and image to settle, reads a clean
post-step $Q$ over a quiescent bracket on the image DOF, and computes $\Delta Q$. If the step helped it is kept;
if it did nothing the trust region contracts; if it made the view worse the step is reversed and the trust region
contracts. Because the verdict is keyed to a *measured* $\Delta Q$ and not to the raw model output, the loop's
committed behaviour is governed by a physical observation, not by the instantaneous value of the learned signal.

**Stop.** There are three exits. **Success** (attainment) requires a conjunction — $Q_t\ge Q^\star$ sustained over
a dwell, uncertainty low, the direction scores quiescent (the model itself sees no supported improving move, a
local optimum rather than a plateau), and contact safe — so a momentary $Q$ spike cannot declare success.
**Safety** halts or withdraws on any hard physical violation. **Handoff** returns authority to the operator when
the search has stalled with high uncertainty. Maintenance duration and recovery time, the survival-analysis
endpoints, are read directly off $Q_t$ crossing the same $Q^\star$, so attainment, maintenance, and recovery are
mutually consistent by construction. Throughout, the runtime $Q$ drives the controller, but an independent,
blinded two-reader review judges diagnostic quality: a "$Q$-high, blinded-quality-low" case is scored a failure,
never a success.

The remaining sections specify each block. The dependency order is geometry first (it supplies the surface and
the transforms everything else rides on), then the two actuation halves (image motion and force), then the
controller that fuses them, then the perception model that feeds it, then the safety layer that bounds it.

## 2. Frames, transforms, and the bounded local surface patch

*Cross-map: fills `02` §5A (frames, transform chains, contact representation, local-to-joint command path) and
supplies the geometry the force and motion sections ride on; answers committee concern **C5** (how the image
signal drives the geometric free parameters) on its kinematic side and underwrites **C4** (bounded motion near
singularities).*

The perception model reasons on a two-dimensional imaging-plane abstraction and is deliberately blind to the
chest's three-dimensionality. This section is the component that re-injects the missing third dimension, so that a
move the model believes is planar is realized on a curved, moving surface without losing contact. It defines the
frames and the chains between them, the rule that turns a probe-frame direction proposal into joint commands, and
the bounded local surface patch that supplies the normal a force is decomposed against and the curvature a slide
inherits.

### 2.1 Frames and the transform chains

Five frames carry the design: world/base $W=B$ (the fixed reference; all persistent geometry lives here),
sensor/end-effector $S$ (where the wrench is reported), probe $P$ (the imaging frame, axes $x_p,y_p,z_p$ as in
§0), the time-varying contact frame $G_t$ (origin at the contact point, $z$ along the surface normal — the frame
in which "normal" and "tangential" are physically meaningful), and the internal link frames used only inside
kinematics. The robot chain is
$$\mathbf T_{bp,t}=\mathbf T_{bs,t}(\mathbf q_t)\,\mathbf T_{sp},\qquad \mathbf T_{bs,t}=\mathrm{FK}(\mathbf q_t),$$
with $\mathbf T_{sp}$ a fixed calibration obtained once by hand–eye/probe-tip calibration. This yields the probe
pose $\mathbf T_{bp,t}$, hence $R_{bp,t}$ and $\mathbf p_{bp,t}$, in the world frame every update. The environment
"chain" is a single transform $W\to$ surface patch: the patch is expressed directly in $W$, which is the committed
simplification of the author's "world $\to$ chest surface map" — we keep the patch in the base frame rather than
introduce a chest frame whose pose would itself need estimating.

**A direction score is not a world displacement (C5, geometric half).** A score names a probe-frame axis; the gap
between "a $0.7$ in $+x_p$" and "a Cartesian motion in millimetres" is closed in two stages. The motion section
(§3) converts net scores into a probe-frame increment $\Delta\boldsymbol\xi^P_t=(\Delta\mathbf p^P_t,\Delta\boldsymbol\theta^P_t)$
with $\Delta\mathbf p^P_t=(\Delta x_p,\Delta y_p,0)^\top$ (the $z_p$ component is zero — it belongs to the force
loop) and a small-angle rotational part $\Delta\boldsymbol\theta^P_t$. This section maps that increment to the
world. Translation maps by the rotation block alone,
$$\Delta\mathbf p^W_t=R_{bp,t}\,\Delta\mathbf p^P_t,$$
and because the columns of $R_{bp,t}$ are the probe axes written in world coordinates, a pure $+x_p$ unit move
becomes the first column of $R_{bp,t}$ — generically a blend of world $x,y,z$, exactly the author's observation,
with the blend computed from the probe's current orientation rather than assumed.

**Orientation composes multiplicatively, in the body frame, via the exponential map.** Orientation increments do
not add like vectors. We carry the probe orientation as a unit quaternion and treat the rotational increment
$\Delta\boldsymbol\theta^P_t\in\mathbb R^3$ as a *rotation vector* in the probe (body) tangent space, applied by
right-multiplication:
$$R^{*}_{bp,t}=R_{bp,t}\,\exp\!\big([\Delta\boldsymbol\theta^P_t]_\times\big),$$
where $[\cdot]_\times$ is the skew-symmetric matrix and $\exp$ the matrix exponential (Rodrigues' formula). The
exponential-map (so(3)) model is committed for two reasons that matter downstream: it composes finite rotations
correctly without gimbal degeneracy, and it is the model under which the Euclidean norm
$\lVert\Delta\boldsymbol\theta^P_t\rVert_2$ is a valid *rotation magnitude* — which is what lets the motion section
bound rotation with a single radius. That norm-as-magnitude identity holds to first order; it is legitimate here
precisely because the per-DOF rotational cap $\Theta$ keeps every increment in the small-angle regime, an
assumption stated and relied on, not hidden.

### 2.2 From probe-frame increment to joint commands

The desired probe pose assembles the surface-projected translational target $\mathbf p^{*}_{bp,t}$ (which already
carries the inherited normal change of §2.3 and §3) and the re-referenced orientation $R^{*}_{bp,t}$ into
$\mathbf T^{*}_{bp,t}$. Because the controller commands the probe but kinematics is solved at the flange, we first
undo the fixed calibration, $\mathbf T^{*}_{bs,t}=\mathbf T^{*}_{bp,t}\,\mathbf T_{sp}^{-1}$. Steps are small and
bounded, so we resolve differentially within an update:
$$\Delta\mathbf q_t=J^{\dagger}(\mathbf q_t)\,\Delta\boldsymbol\xi^W_t,\qquad
J^{\dagger}=J^\top\big(JJ^\top+\lambda_{\mathrm{IK}}^2 I\big)^{-1},$$
where $\Delta\boldsymbol\xi^W_t=[\Delta\mathbf p^W_t{}^\top,(R_{bp,t}\Delta\boldsymbol\theta^P_t)^\top]^\top$ is the
world twist of the step. The **damped** pseudo-inverse is committed deliberately: near a kinematic singularity an
undamped inverse would amplify a small Cartesian step into a large joint motion, which is exactly how an
ML-driven step could become an overshoot. Damping keeps joint rates bounded; $\lambda_{\mathrm{IK}}$ trades
tracking accuracy for conditioning.

**The safety/kinematic filter boundary.** The resolved command is *proposed*, not executed; it crosses into
motion only through a filter (enforced by §7) that clips to joint position and velocity limits, a Cartesian
workspace box, probe-tip translational and angular speed caps, and a **manipulability floor**
$\mu(\mathbf q)=\sqrt{\det(JJ^\top)}\ge\mu_{\min}$ that rejects motions toward singularity. A command that exceeds
a limit is scaled down *along its own direction* (preserving the direction the scores voted for, shrinking only
magnitude — i.e. the trust-region "shrink" branch); a command rejected for low manipulability is treated as a
failed step and routed to shrink-and-reverse or HOLD (§7), so no C4 kinematic case is left unrouted. No analytic
gradient of $Q$ over pose is ever computed here; this layer only transforms and bounds the direction the
surrogate proposes.

### 2.3 The bounded local surface patch $\mathcal P_t$

The author's original assumption — a global, dense, dynamic matrix of chest cells, each with a position and a
normal — is **not** adopted. A global dynamic chest mesh would demand a registration subsystem the image-only
packet does not provide and would claim a chest model the scope forbids. Everything the controller actually needs
is local: a normal to decompose force against, a tangent plane to slide in, and a curvature to predict the normal
change of a slide. The probe touches one contiguous spot; we model exactly that spot.

**Representation.** The patch is a point–normal–curvature triple in the world frame,
$\mathcal P_t=(\mathbf x^c_t,\hat{\mathbf n}_t,K_t,r_{\mathrm{patch}},\tau^{\mathcal P}_t)$, realized as the local
quadric height field in the contact frame $G_t$,
$$\phi(\mathbf u)=\tfrac12\,\mathbf u^\top K_t\,\mathbf u+O(\lVert\mathbf u\rVert^3),\qquad \mathbf u\in\Pi_t,\ \lVert\mathbf u\rVert\le r_{\mathrm{patch}},$$
a plane (the linear term vanishes by choice of normal) plus a curvature correction $K_t$ (a symmetric $2\times2$
second-fundamental form). The **locked** contact representation $\mathcal C_t=(\hat{\mathbf n}_t,\Pi_t,\tau^{\mathcal C}_t,\mathrm{valid}^{\mathcal C}_t)$
is the *published* 4-tuple every other section reads for the normal and tangent plane; $\mathcal P_t$ is its
generator and additionally side-channels the curvature $K_t$ and contact point $\mathbf x^c_t$ to the motion
section. (We do not silently widen the locked tuple: $\mathcal C_t$ remains the minimal contract; $K_t$ travels by
the named patch object.) With the quadric, a tangential slide $\Delta\mathbf u\in\Pi_t$ inherits the along-normal
displacement
$$\Delta z_{\mathrm{inh}}=\tfrac12\,\Delta\mathbf u^\top K_t\,\Delta\mathbf u\quad\big(=\tfrac12\kappa_{\hat t}\,\ell^2\ \text{for a slide of length }\ell\ \text{along unit tangent }\hat t,\ \kappa_{\hat t}=\hat t^\top K_t\hat t\big).$$
This is the principled form of the author's "$+10$ mm in $x$ inherits $-5$ mm in $z$": the number now follows from
a *measured* local curvature. This single height-field definition of $\Delta z_{\mathrm{inh}}$ is the one the
motion section uses (there is no separate nearest-point projection); it is analytic in $K_t$ and well-defined on a
curved patch.

**Seeding at handoff.** At handoff there is one contact point and no slide history, so curvature cannot yet be
fit; we seed conservatively. The contact point is the probe-face centre from forward kinematics. The initial
normal is estimated from physics, not image content: at adequate contact the compensated contact force is
dominated by the normal reaction, and with the outward normal pointing from the tissue toward the probe, the
reaction wrench on the probe is directed along $+\hat{\mathbf n}_t$, so
$$\hat{\mathbf n}_{t_0}=\frac{\mathbf f^W_{t_0}}{\lVert\mathbf f^W_{t_0}\rVert},\qquad \mathbf f^W_{t_0}=R_{bs,t_0}\mathbf f^S_{t_0},$$
refined by the wrist-torque balance (a well-centred contact has near-zero in-plane torque, which disambiguates the
normal under noise) and regularized toward the probe axis $z_p$ (the operator placed the probe near-perpendicular,
so $z_p$ is a strong prior). Curvature is initialized flat ($K_{t_0}=0$) with inflated normal uncertainty, so the
controller takes small steps until slide data refine the fit. This single sign convention — outward normal toward
the probe, reaction force along $+\hat{\mathbf n}_t$, $F_{n,t}=\hat{\mathbf n}_t\cdot\mathbf f^W_t>0$ under
compression, "press" = translate along $-\hat{\mathbf n}_t$ — is used identically by the force and controller
sections.

**Keeping current, on two timescales.** *Quasi-static (sliding):* as the probe slides, each new contact point and
force-derived normal is a fresh surface sample; the quadric is maintained by a recursive/sliding-window weighted
least-squares fit over recent samples within $r_{\mathrm{patch}}$, with weights decaying in age and distance, at
$O(1)$ per step. Curvature emerges once two or more non-collinear slide directions have been visited; before then
it sits at its inflated-uncertainty seed. The patch thus "learns" the local shape from motion the controller is
already commanding, at no extra sensing cost. *Respiratory (breathing):* breathing is **not** modelled as a
deforming mesh. It is modelled as a low-dimensional quasi-periodic displacement of the whole patch *predominantly
along its own normal*, $\mathbf x^c_t\mapsto\mathbf x^c_t+a(t)\hat{\mathbf n}_t$, and this displacement is
**absorbed by the force loop, not the geometry update**: constant-force admittance (§4) rides the surface in and
out as it breathes. The dynamics that matter are along the normal, and the normal is exactly the force-controlled
DOF — which is the clean resolution of the author's "dynamic chest surface" worry. We do not estimate $a(t)$ for
control; we make constant force render it irrelevant.

**Validity and scope.** $\mathrm{valid}^{\mathcal C}_t$ is set false when the contact leaves the $r_{\mathrm{patch}}$
ball (the fit re-centres), when the fit residual or curvature uncertainty exceeds a bound (a rib step or fit
breakdown), or when contact is lost. The patch **covers** one contiguous local neighbourhood — its tangent plane,
outward normal, and bounded curvature — enough for force decomposition, surface projection of slides, orientation
re-referencing, and the inherited-normal prediction, plus quasi-static updating and respiratory absorption. It
**does not cover** a global chest model, an exact rib-step discontinuity (a rib edge violates bounded curvature;
it is handled by inflating curvature/normal uncertainty and letting constant-force contact ride over it, with the
force section's online stiffness estimate flagging the stiff region), gross repositioning to a new window (outside
$r_{\mathrm{patch}}$ — this triggers operator handoff, not a patch update), or any tissue-internal deformation
(the patch is a surface, not a volume).

**Assumptions.** Local smoothness (bounded curvature, quadric-adequate within $r_{\mathrm{patch}}$); a single
contiguous contact patch; the normal is estimable from force-plus-kinematics at adequate contact; respiratory
motion is dominantly along the local normal and within the force loop's bandwidth; the calibrations $\mathbf T_{sp}$
and forward-kinematics model are accurate (a calibration error appears as a fixed bias in $\hat{\mathbf n}_t$ and
$\mathbf x^c_t$, partly absorbed by closed-loop normal regulation). Where these fail, the validity flag and the
safety/handoff paths take over rather than the geometry asserting a fit it cannot support.

---

## 3. Directionality-to-motion: scores to a bounded Cartesian increment

*Cross-map: fills `02` §6B and supplies §6A command generation; answers **C5** (the image signal drives the pose
and orientation free parameters) and **C4** (bounded step, overshoot prevention), with the uncertainty gate
contributing to **C1**.*

This section resolves the hardest conceptual gap the author named: a direction score is a dimensionless number in
$[0,1]$, while an executed move is a measured displacement in millimetres and degrees, on a curved surface, in the
world frame. The map between them must be **well-defined** (every score produces exactly one increment),
**bounded** (no score combination yields an unsafe step — the C4 guarantee), and **contact-preserving** (a
tangential slide inherits the normal change the real surface requires). It is built in five committed stages.

### 3.1 Net signed score per DOF

The five image DOF are $i\in\mathcal D_{\mathrm{img}}=\{x_p,y_p,\theta_{x_p},\theta_{y_p},\theta_{z_p}\}$. The
direction head emits each as an opposed pair $(d_i^+,d_i^-)$, each in $[0,1]$, unnormalized — they are independent
evidence channels for moving opposite ways along one axis, not a distribution. We collapse each pair to a net
signed score
$$c_i=d_i^+-d_i^-\in[-1,1].$$
Subtraction is the committed resolution of contradictory evidence: an axis the model is torn about
($d_i^+\approx d_i^-$) yields $c_i\approx0$ and contributes nothing, while a clean one-sided signal drives motion.
Because $|c_i|\le\max(d_i^+,d_i^-)$, cancellation can only *reduce* a step, never inflate one — a monotonicity the
overshoot bound relies on.

### 3.2 Raw increment and per-DOF caps

Each net score becomes a raw probe-frame increment $r_i=c_i\,\mathrm{cap}_i$ with $|r_i|\le\mathrm{cap}_i$, where
$\mathrm{cap}_i=L$ (mm) for the two translations and $\Theta$ (deg) for the three rotations. The caps answer the
author's literal question — *what does a $0.7$ in $+y$ mean in mm?* — by definition: a single ungated DOF at
score $1.0$ moves exactly one cap. Translational and rotational caps are distinct because millimetres and degrees
are not commensurable. The caps are placeholders, sized from two constraints that are stated, not asserted: each
must stay inside the pose-response envelope where Aim 1 characterized the direction head as locally monotone, and
the translational cap must keep the inherited normal excursion of §3.5 absorbable in one cycle — concretely
$\tfrac12\kappa_{\max}L^2\le\Delta z_{\max}$, linking $L$ to the maximum patch curvature $\kappa_{\max}$ and the
force loop's per-cycle normal bound $\Delta z_{\max}$. The raw step stacks into translational and rotational
sub-vectors $\mathbf r^{\mathrm T}=(r_{x_p},r_{y_p})$ and $\mathbf r^{\mathrm R}=(r_{\theta_{x_p}},r_{\theta_{y_p}},r_{\theta_{z_p}})$.

### 3.3 The shared trust-region budget: does $0.7$ mean the same in one DOF as in two?

The author's worry — that a $0.7$ in one DOF and a $0.7$ in each of two DOF should not command the same per-axis
travel — is correct, and the design makes it so. If each DOF spent its own cap, then $c_{x_p}=-0.7$ with
$c_{y_p}=+0.7$ would command a diagonal slide of $0.7\sqrt2\,L\approx0.99L$, nearly a full cap of net travel from
two "moderate" scores, growing with the number of firing DOF — the "dramatic changes" the author feared, and the
structural face of C1. We therefore impose a **shared trust-region budget**: the combined multi-DOF correction
must fit inside one allowance, and if the raw step exceeds it the *whole* step scales down uniformly, preserving
direction. Translation and rotation use separate radii $\delta_t=(\delta^{\mathrm T}_t,\delta^{\mathrm R}_t)$ (mm,
deg). With $\lVert\mathbf r^{\mathrm T}\rVert,\lVert\mathbf r^{\mathrm R}\rVert$ the raw magnitudes (the
$\lVert\cdot\rVert_2$ rotational norm being the valid rotation magnitude under the small-angle convention of §2.1),
$$\Delta\boldsymbol\xi^{\mathrm T}=\mathbf r^{\mathrm T}\min\!\Big(1,\tfrac{\delta^{\mathrm T}_t}{\lVert\mathbf r^{\mathrm T}\rVert+\epsilon}\Big),\qquad
\Delta\boldsymbol\xi^{\mathrm R}=\mathbf r^{\mathrm R}\min\!\Big(1,\tfrac{\delta^{\mathrm R}_t}{\lVert\mathbf r^{\mathrm R}\rVert+\epsilon}\Big),$$
with $\epsilon$ guarding the zero-score case. This is a trust region in the optimization sense: the direction head
proposes a search direction (a learned surrogate gradient over the view), and $\delta_t$ is the radius within
which we trust it before re-imaging. So the answer to the author's question is concrete — a score's meaning is
*relative within the active set*: $0.7$ alone spends $0.7L$ of the budget; $0.7$ in two DOF spends the same total
budget split between them, so the per-axis travel shrinks while the combined travel still obeys the radius. To
make the budget actually bind even a single DOF (so the anti-overshoot gate of §3.4 has teeth), the ceilings
satisfy $\delta^{\mathrm T}_{\max}\le\min\big(L,\,r_{\mathrm{patch}},\,\sqrt{2\Delta z_{\max}/\kappa_{\max}}\big)$
and $\delta^{\mathrm R}_{\max}\le\Theta$ — a single well-defined upper bound on each radius, not the loose
$L\sqrt2$ that would let a one-DOF move escape the gated budget.

### 3.4 Gating the budget down: $h(Q)$, $m_u(\mathbf u)$, $w(\mathcal H)$

The radii contract toward a floor as caution is warranted. The budget law is multiplicative over three
independent, strictly-positive gates, so any single sufficient reason for caution can shrink the step alone and
they compound when several hold:
$$\delta^{\mathrm T}_t=\delta^{\mathrm T}_{\max}\,h(Q_t)\,m_u(\mathbf u_t)\,w(\mathcal H_t),\qquad
\delta^{\mathrm R}_t=\delta^{\mathrm R}_{\max}\,h(Q_t)\,m_u(\mathbf u_t)\,w(\mathcal H_t).$$

**View-quality gate $h(Q)$ — anti-overshoot, floored.** As the view improves, large steps risk overshooting the
optimum, so the budget should shrink near attainment while never freezing (maintenance must stay live):
$$h(Q)=h_{\min}+(1-h_{\min})\,(1-Q)^{\gamma},\qquad h_{\min}\in(0,1),\ \gamma\in(0,1).$$
At $Q=0$, $h=1$ (full budget when the view is poor); at $Q=1$, $h=h_{\min}>0$ (small but nonzero near
attainment). The exponent $\gamma\in(0,1)$ makes $h$ **concave**: its slope is shallow at low $Q$ and steepens as
$Q\to1$, so the budget stays large while the probe is far from the view and contracts sharply only near
attainment — precisely "not a linear decrease, more gradual, never zero," with the contraction concentrated where
overshoot actually matters. (Choosing $\gamma\ge1$ would do the opposite — shrink fastest while still far — which
is why the concave range is committed.)

**Uncertainty gate $m_u(\mathbf u)$.** When the ensemble disagrees, the proposed direction is less trustworthy, so
the radius shrinks. Driven by the components that bear on this step, and floored so the budget never reaches zero:
$$m_u(\mathbf u)=\max\!\Big(m_{\min},\ \exp\!\big(-\lambda_u\,\max(u_{\mathrm{view}},u_{\mathrm{adequacy}},u_{\mathrm{direction}})\big)\Big),\qquad m_{\min}\in(0,1).$$
Taking the $\max$ over the relevant uncertainties means the single most unreliable channel governs caution. This is
the graded, in-band half of the answer to C1: an output prone to jumps cannot command a large step precisely when
the ensemble flags it as unreliable. (The hard cutoff — suppress the step entirely when uncertainty exceeds
$u_{\max}$ — is a separate supervisor gate, §7; uncertainty enters the *budget* only here, so it is never
double-counted.)

**History gate $w(\mathcal H)$.** After a step is rejected (observed $\Delta Q$ below threshold) or the recent
directions oscillate, a smaller step is warranted. With $r^{\mathrm{ni}}_t$ the non-improvement run length and
$\omega_t\in[0,1]$ the oscillation indicator, define a combined non-progress count
$k_t=r^{\mathrm{ni}}_t+\lceil c_\omega\,\omega_t\rceil$ and
$$w(\mathcal H_t)=w_{\min}+(1-w_{\min})\,a^{\,k_t},\qquad a\in(0,1),\ w_{\min}\in(0,1),$$
which contracts geometrically toward the floor after consecutive failures and relaxes back after a clean accept.
This is the budget-side half of accept/reject/shrink-and-reverse: a rejected step both reverses (the controller's
validation, §5) and pre-shrinks the next radius, so the loop cannot thrash at full amplitude.

Because $h,m_u,w\in(0,1]$ are each strictly positive, the budget is bounded: $\delta_{\max}h_{\min}m_{\min}w_{\min}\le\delta_t\le\delta_{\max}$.
The step is never larger than the trust region (the C4 overshoot bound on the tangential and angular axes) and
never identically zero (the loop stays live for maintenance and escape).

### 3.5 Surface projection and orientation re-referencing

The direction head, trained on before/after image pairs with no $z_p$, believes the chest is a flat plane on which
the probe slides freely; on the curved chest, the slide it thinks preserves contact lifts off or digs in. We
execute the intended *in-plane* slide but let it inherit the normal change the surface requires. Map the gated
tangential increment to the world and add it to the current contact point to get a tangential target
$\mathbf p^W_{\mathrm{tan}}=\mathbf p^W_t+R_{bp,t}[\,\Delta\xi^{\mathrm T}_x,\Delta\xi^{\mathrm T}_y,0\,]^\top$,
generally off the curved surface. The patch supplies the along-normal correction analytically through its
height field: the inherited normal increment is $\Delta z_{\mathrm{inh}}=\tfrac12\Delta\mathbf u^\top K_t\Delta\mathbf u$
(the single definition from §2.3, evaluated for the slide $\Delta\mathbf u$), and the executed translational
target is
$$\mathbf p^W_{\mathrm{proj}}=\mathbf p^W_{\mathrm{tan}}+\Delta z_{\mathrm{inh}}\,\hat{\mathbf n}_t.$$
In the author's example a $+10$ mm $x$-slide onto a surface that drops $5$ mm yields $\Delta z_{\mathrm{inh}}\approx-5$ mm,
so the executed pose follows the curve and contact is preserved, while *in the image plane the move still looks
like the pure $+10$ mm slide the model intended.* Because the slide is bounded by $\delta^{\mathrm T}_t\le r_{\mathrm{patch}}$,
the projection interpolates within the valid fit and never extrapolates; and because $L$ was sized by
$\tfrac12\kappa_{\max}L^2\le\Delta z_{\max}$, the inherited normal change is within what the force loop can absorb
in one cycle. This is a *feed-forward*: the geometry predicts the curvature, and the force loop closes any
residual normal error and the breathing motion (§4) — the two are complementary, not redundant.

Orientation suffers the same flat-plane fallacy, so after the translational target is set we **re-reference
orientation to the local normal**. Let $\hat{\mathbf n}'$ be the patch normal at $\mathbf p^W_{\mathrm{proj}}$. We
align the probe normal to $\hat{\mathbf n}'$ by the **shortest-arc (minimal-geodesic) rotation**
$R_{\mathrm{align}}(\hat z_p\to\hat{\mathbf n}')$ — committed to make the alignment *unique* (aligning one axis
leaves the spin about it free; the minimal-geodesic choice fixes it) — then apply the model's gated tilt as a
relative small rotation:
$$R^{*}_{bp}=R_{\mathrm{align}}(\hat z_p\to\hat{\mathbf n}')\,\exp\!\big([\Delta\boldsymbol\xi^{\mathrm R}]_\times\big).$$
This keeps the requested image-improving tilt intact relative to the surface while preventing the incidence loss a
flat-plane interpretation would accumulate. The re-reference is bounded — it corrects only the small curvature
change across one budgeted slide, so it cannot become a large unrequested rotation. The world-frame desired pose
$\mathbf T^{*}_{bp}=\big[\begin{smallmatrix}R^{*}_{bp}&\mathbf p^W_{\mathrm{proj}}\\\mathbf 0&1\end{smallmatrix}\big]$
goes to §2.2's filtering and kinematics.

### 3.6 Where the twelfth direction sits

The unified twelve-direction set is the ten image scores plus the two $z_p$ force pseudo-scores
$d^\pm_{\mathrm{T},z}$ (§4). The pair collapses to $c_z=d^+_{\mathrm{T},z}-d^-_{\mathrm{T},z}$ and completes the
action *vocabulary*, so the controller reasons about a coherent six-DOF object. But $z_p$ is **not** part of the
discrete trust-region increment of §3.2–3.5: it carries no cap, contributes nothing to
$\lVert\mathbf r^{\mathrm T}\rVert$ or $\lVert\mathbf r^{\mathrm R}\rVert$, and is not clipped by $\delta_t$. It is
realized *continuously* by the higher-rate force loop, which is never gated off by image uncertainty because safe
contact must always hold. So $c_z$ is **report-only** — it carries no kinematic magnitude here, and it is excluded
both from the budgeted step and (§5) from the attainment quiescence test. The budget arithmetic of §3.3–3.4
governs only the five image DOF, exactly the DOF whose ML-driven steps need bounding.

**Assumptions.** The caps keep a single full step inside the characterized, locally-monotone pose-response
envelope and the inherited normal excursion absorbable in one cycle; the trust radii satisfy
$\delta^{\mathrm T}_{\max}\le r_{\mathrm{patch}}$ so projection interpolates; the direction scores are a usable
surrogate gradient *on average* within the trust region (individual proposals may be noisy — the loop's
correctness rests on $\Delta Q$ validation, not on any one proposal being right); the patch (normal, curvature,
validity) is supplied current by §2 each cycle; and rotational increments stay small enough that the
$\lVert\cdot\rVert_2$ rotational budget is a faithful rotation magnitude.

## 4. Force control on the estimated contact axis

*Cross-map: fills `02` §5A (force decomposition) and §6C (constant/adaptive normal-force control); answers **C2**
(off-window vs gel-loss), **C3** (changing chest-wall compliance), **C4** (overshoot/unsafe contact), and the
force half of **C5**.*

The hybrid split assigns the probe-face normal $z_p$ to force rather than to image-guided pose, and the reason is
physical. A *position* command on $z_p$ cannot serve a compliant, breathing chest: a depth that couples well at
end-expiration becomes lift-off or unsafe compression a half-breath later. A *force* command does it naturally —
holding a fixed normal force lets the probe ride the moving surface, the depth emerging as a consequence. This
section specifies that regulation, the bounded way image evidence may move the force reference, the adaptation to
tissue that changes stiffness from rib to intercostal space, and how the force channel is exposed to the unified
controller without surrendering its safety priority.

### 4.1 The frame in which force is interpreted

The sensor reports a compensated wrench $(\mathbf f^S_t,\boldsymbol\tau^S_t)$ in the sensor frame. The physically
meaningful quantity is the force along the tissue compression axis — the estimated surface normal $\hat{\mathbf n}_t$.
We rotate the wrench into the base frame, $\mathbf f^W_t=R_{bs,t}\mathbf f^S_t$, so that force and normal share one
frame, and decompose
$$F_{n,t}=\hat{\mathbf n}_t\cdot\mathbf f^W_t,\qquad \mathbf f^{\mathrm{tan}}_t=\mathbf f^W_t-F_{n,t}\hat{\mathbf n}_t.$$
(The dot product is meaningful only because both vectors are now in the base frame; the locked $F_{n}=\hat{\mathbf n}\cdot\mathbf f$
is read with $\mathbf f$ understood as $\mathbf f^W$.) $F_{n,t}$ is the scalar compression force the loop
regulates; $\mathbf f^{\mathrm{tan}}_t$ is the in-surface shear, used as a contact-stability witness, never
regulated. With the sign convention fixed in §2.3 (outward normal toward the probe, reaction force along
$+\hat{\mathbf n}_t$), $F_{n,t}>0$ under compression and "press" means translating along $-\hat{\mathbf n}_t$. This
is the committed middle path between the author's two options: force interpreted *relative to the estimated
normal*, not in the raw sensor frame (which would regulate the wrong axis once the probe is tilted) and not via a
full chest-relative reconstruction (which would need the forbidden global chest model). When the normal is stale
or low-confidence ($\mathrm{valid}^{\mathcal C}_t$ false), the loop falls back to the probe-face axis $z_p$ — a
safe substitute since at adequate contact $z_p\approx\hat{\mathbf n}_t$ — and flags the fallback to the
supervisor.

### 4.2 Constant-force regulation: a stable admittance law

In the baseline mode the loop holds a fixed reference $F_n^\star$ by **admittance control** — the force error
commands a bounded normal motion. In discrete per-cycle form,
$$\Delta z_{n,t}=\mathrm{sat}_{\pm\Delta z_{\max}}\!\big(k_{f,t}\,(F_n^\star-F_{n,t})\big),$$
applied along $\hat{\mathbf n}_t$. The target is a force, not a depth: if the chest rises into the probe,
$F_{n,t}>F_n^\star$ and the law retracts; if it falls away, the law presses. Breathing is thus tracked as
low-frequency normal motion, with no respiratory model, consistent with §2.3.

**The stability condition that makes "no overshoot" real.** Ignoring surface motion, the closed-loop force-error
recursion on tissue of local stiffness $k_{\mathrm{local}}$ is
$$e_{t+1}=(1-k_{f,t}\,k_{\mathrm{local}})\,e_t,\qquad e_t=F_n^\star-F_{n,t},$$
which converges iff $0<k_{f,t}k_{\mathrm{local}}<2$ and is **non-oscillatory** (no overshoot) iff
$k_{f,t}k_{\mathrm{local}}<1$. The gain schedule below sets $k_{f,t}k_{\mathrm{local}}\approx\kappa$, so the entire
C3/C4 force-overshoot guarantee reduces to the explicit, committed condition $\kappa\in(0,1)$ — a single inequality
the design states rather than asserting "lower gain on stiff tissue." $\Delta z_{\max}$ saturates the per-cycle
step as a hard backstop independent of the gain.

### 4.3 Adapting to changing compliance (C3): gain-scheduled admittance with an identifiability guard

A fixed gain well-damped over soft intercostal tissue overshoots force on a stiff rib, because the same normal
increment produces a larger force change. Admittance already regulates *force*, so the steady state is $F_n^\star$
on any stiffness; the *transient* is what scheduling fixes. Estimate the local effective normal stiffness from the
force–displacement relation the loop itself generates,
$$\hat k_{\mathrm{local},t}\approx\frac{\Delta F_n}{\Delta z_n}\bigg|_{\text{recent normal increments}},$$
by recursive least-squares over a short window — no separate probing motion. **The identifiability guard is
load-bearing:** at constant-force steady state $\Delta z_n,\Delta F_n\to0$, so the ratio is ill-conditioned
exactly when the probe is well-regulated. We therefore update $\hat k_{\mathrm{local}}$ only when the excitation is
adequate, $|\Delta z_n|>z_{\mathrm{exc}}$ (a placeholder floor), **hold the last valid estimate** otherwise, and
seed conservatively (assume stiff $\to$ low gain) until the first valid estimate. The gain is then scheduled
inversely and clipped,
$$k_{f,t}=\mathrm{clip}\!\Big(\frac{\kappa}{\hat k_{\mathrm{local},t}+\epsilon},\,k_{f,\min},\,k_{f,\max}\Big),$$
so on stiff tissue the gain drops and the step shrinks (overshoot suppressed), on soft tissue it rises and contact
is re-established promptly, while $\kappa\in(0,1)$ keeps the loop non-oscillatory across the range. A high or
rapidly rising $\hat k_{\mathrm{local}}$ is also reported to the patch (§2.3) to inflate local curvature
uncertainty — a stiffness step is the signature of a rib edge the geometry fit alone may miss. Overshoot
prevention thus rests on three layers: the stability condition $\kappa<1$, the saturation $\Delta z_{\max}$, and
the force-rate cap and absolute cap of §4.4 — none of which depends on the estimate being exactly right.

### 4.4 Adaptive force: a bounded, evidence-gated reference (C5 force half), and the overshoot caps (C4)

The reference itself is bounded-adjustable in the integrated configuration:
$$F_{n,t}^\star=\mathrm{clip}\big(F_{\mathrm{base}}+\Delta F_t,\,F_{\min},\,F_{\max}\big).$$
The clip is structural, not cosmetic: no fusion logic, however the model behaves, can drive the reference outside a
preset safe band — one face of the answer to C1 and C4. The committed **adaptive law** maps coupling evidence and
the measured force deficit to a bounded increment,
$$\Delta F_t=\mathrm{clip}\big(g_{\Delta F}\,e_{\mathrm{coupling},t}\,(F_{\mathrm{base}}-F_{n,t})_+,\ 0,\ F_{\max}-F_{\mathrm{base}}\big),$$
where $(x)_+=\max(0,x)$ and $g_{\Delta F}$ is a placeholder gain. This gives C5's force half a concrete *law*, not
just a permission: image evidence drives force in proportion to the coupling evidence *and* the measured
under-press, and only upward from baseline. It is active only when the **permission predicate** holds — coupling
is the impairment ($e_{\mathrm{coupling}}$ high, $e_{\mathrm{shadow}}$ low), the probe is under-pressed
($F_{n,t}<F_{\mathrm{base}}$, the $(\cdot)_+$ enforcing this), contact is stable, and degradation uncertainty
$u_{\mathrm{degradation}}$ is not high — and it is otherwise zero. The increment never raises force for the three
named cases: a rib **shadow** (pressing into a rib is useless and unsafe — routed to pose/handoff), **coupling
loss at adequate force** ($e_{\mathrm{coupling}}$ high but $F_{n,t}\gtrsim F_{\mathrm{base}}$ — a gel problem,
routed to a gel request), and a **persistently poor image at adequate force** (off-window — routed to pose
re-steering). The pose-only configuration holds $F_{n,t}^\star\equiv F_{\mathrm{base}}$; that single line is the
entire integrated-vs-pose-only contrast (§5.5).

**The overshoot caps (C4), reconciled.** Two limits bound the normal axis, and on a stiff chest the *binding* one
must be the gentler. The commanded per-cycle normal motion is clipped by both the position saturation and the
force-rate cap, taking the more restrictive:
$$|\Delta z_{n,t}|\le\min\!\Big(\Delta z_{\max},\ \frac{\dot F_{\max}}{\hat k_{\mathrm{local},t}}\Big),$$
so a position step that *would* exceed the force-rate limit on stiff tissue ($\Delta F_n\approx\hat k_{\mathrm{local}}\Delta z_n$)
is shortened until it does not — the force-rate cap binds first exactly where overshoot is most dangerous. Together
with the absolute cap $F_{\max}$ (a breach is a safety-stop, §7), this makes the increased pressing the thick-chest
/ high-BMI case tempts a *slow, bounded, reversible ramp under a hard ceiling*, never a lunge — the structural,
not asserted, answer to C4 on the normal axis.

**The force–pose coupling the committee raised (C4, coupling direction).** Pressing harder changes the chest
contour and shifts the optimal pose; force and pose are genuinely coupled. The design handles this by *separation
in time*, not by pretending it away: a force change is rate-limited ($\dot F_{\max}$) and bounded, so the contact
and window it shifts move slowly and by a bounded amount per cycle; that shift appears as a $Q$ change the image
loop re-steers within its normal cadence, and the patch is re-fit because the contact moved. Keeping $\dot F_{\max}$
small ensures the induced pose shift per cycle stays within one trust-region step, so the coupled system runs as a
slow *adjust-force-then-re-steer* interleave rather than two controllers fighting the same instant. Decoupling
comes from the hybrid split and the two-rate loops; controlled *coupling* comes from this bounded interleave.

### 4.5 The unified twelve-direction set: force error as two $z_p$ pseudo-scores

The model emits nothing for $z_p$, so the force loop synthesizes the missing two scores from the normal-force
error,
$$d^{+}_{\mathrm{T},z}=\mathrm{sat}_{[0,1]}\!\big(g_F\,(F_n^\star-F_{n,t})\big)\ \text{if}\ F_{n,t}<F_n^\star\ \text{else}\ 0,\quad
d^{-}_{\mathrm{T},z}=\mathrm{sat}_{[0,1]}\!\big(g_F\,(F_{n,t}-F_n^\star)\big)\ \text{if}\ F_{n,t}>F_n^\star\ \text{else}\ 0,$$
with $g_F$ a placeholder scale. These are the $z_p$ analogues of the image opposed pairs — "press" and "retract,"
at most one nonzero — and their net $c_z$ joins the five image nets so the controller sees twelve scores
uniformly. In constant-force mode they depend only on the force error; in adaptive mode $F_n^\star$ itself shifts
with image evidence (§4.4), so they depend on force error *and*, through the reference, on image evidence — the
exact mechanism by which image evidence reaches the normal axis without ever entering the perception model.

**The load-bearing caveat.** The twelve-direction set is the controller's *bookkeeping vocabulary*, not the
physical realization of the normal axis. The force loop runs as a **faster, higher-priority inner loop** well
above the ~10 Hz image loop, and the $z_p$ DOF is driven by that continuous regulation, not by a discrete sampled
trust-region step. The force loop is **never gated off by image uncertainty**: high $\mathbf u$ shrinks the image
step budget and can freeze pose refinement, but safe contact must always hold, so the normal loop keeps regulating
regardless. Accordingly $c_z$ is a *report* of the force loop into the shared vocabulary (so logging and the
action abstraction treat all twelve DOF uniformly), not a command the trust-region budget may throttle — which is
why §3.6 excludes $c_z$ from the budget and from the attainment quiescence test. The trust-region gates govern the
five image DOF; the normal axis is bounded instead by $\kappa<1$, $\Delta z_{\max}$, the $\dot F_{\max}/\hat k_{\mathrm{local}}$
clip, and $F_{\max}$.

### 4.6 Off-window vs gel-loss discrimination (C2)

A drop in image quality has two causes that demand opposite responses — moving off the acoustic window (fix with
*pose*) versus losing gel coupling (fix with *gel or a slight press*) — and the image model cannot tell them apart
from pixels, since both look like signal loss. The discrimination is therefore a *fusion* the controller owns
(§5.4): image coupling evidence $e_{\mathrm{coupling}}$, the **measured** normal force $F_{n,t}$ (the variable the
model structurally cannot see), and the recent action history. Two signatures and a routing rule:

- **Gel/coupling-loss:** $e_{\mathrm{coupling}}$ high, $F_{n,t}$ adequate, broad near-surface signal loss, and *no
  recent pose move* preceding the drop. Route: a small bounded press if there is force headroom (one $\Delta F$
  increment under all the §4.4 gates), else a gel request and operator handoff — do not keep pressing.
- **Off-window:** a $Q$/adequacy drop *following* a pose change or window drift, degradation not coupling-dominated,
  direction scores informative. Route: re-steer pose; do not add force.

When the signatures are ambiguous (coupling evidence high *and* a recent pose move *and* mid-band force) or
uncertainty is high, the controller takes neither aggressive action: it holds force at $F_{\mathrm{base}}$, makes
no force push, and lets the pose loop's $\Delta Q$ accept/reject adjudicate, escalating to handoff if
non-improvement persists. The "no recent pose move" test uses a defined lookback window reconciled with the frame
age $\alpha_{\max}$ and the maintenance step cadence, so the temporal-order attribution is computed, not assumed.

**A note on the third degradation channel.** Penetration evidence $e_{\mathrm{penetration}}$ high *at adequate
force and on-window* — the thick-chest / high-BMI attenuation case — is **not force-remediable**: depth, focus,
and frequency are not actuated DOF in this system, and pressing harder does not buy penetration. It is therefore
never routed to more force; it lowers confidence in $Q$, and if it persists it routes to **handoff** (the operator
adjusts machine settings or accepts the limit). This gives every degradation channel a committed consumer and is
the honest, safe answer to the penetration half of C4: the system does not chase an attenuation problem with
force.

**Assumptions.** The sensor gives a full compensated 3-axis wrench; $\hat{\mathbf n}_t$ approximates the
compression axis at adequate contact ($z_p$ a safe fallback); the normal loop runs fast enough to track
respiratory normal motion; coupling-type degradation is acoustically remediable by modest added compression only
when under-pressed; local stiffness is estimable online from the loop's own increments under the excitation guard;
all force/gain/rate constants are placeholders from contact-safety literature and per-stage calibration.

---

## 5. Controller integration: the fused state and the step engine

*Cross-map: fills `02` §5B (fused state) and §6A (control responsibilities, command generation); answers **C5**
(the full input set drives pose, orientation, and force) and **C1** (predictability of the ML signal in the loop),
and hosts the routing for **C2**.*

This is the hub. It assembles a fused state, runs the derivative-free trust-region step engine, owns the
view-quality index, and routes degradation to the right actuator. The discipline throughout is a strict role
split that *is* the answer to C1: the model's outputs may *propose* a direction and *inform* gates, but never
*commit* a motion — commitment follows a physically executed, validated step.

### 5.1 The fused state $\mathcal X_t$

Each update the controller builds
$$\mathcal X_t=\big(\mathbf o_t,\ \mathbf T_{bp,t},\ \mathbf q_t,\ \mathbf f^W_t,\ \boldsymbol\tau_t,\ \mathcal C_t,\ \mathcal H_t,\ \boldsymbol\rho_t\big).$$
The first six are the raw streams (image-only packet, pose, joints, wrench, contact representation); the last two
are derived. Fusion is interpretive, not concatenation: it aligns the streams in time, checks mutual consistency,
and produces the reliability vector $\boldsymbol\rho_t$.

**Temporal alignment.** Because perception is image-only and the robot moves while images arrive, the controller
must know which pose produced which image before crediting any image change to any motion. Frame age
$\alpha_t=t-\tau^{\mathrm{img}}_t$ gates commitment: a packet older than $\alpha_{\max}$ is stale and cannot commit
a step (the force loop still runs). For evaluating a step, the controller compares only packets that bracket a
*quiescent interval on the image DOF* — pose held on the five image axes, no commanded image motion in flight.
Crucially, the always-on normal/force axis is **exempt** from the quiescence test: under respiration the force
loop is continuously riding the breathing surface along $\hat{\mathbf n}_t$, so requiring the *whole* pose to be
stationary would never be satisfiable on a breathing chest; quiescence is defined on the five image DOF and the
$Q$-band only. The settling wait is keyed to the **post-step** frame's own timestamp — the controller reads the
post-step packet only once $\tau^{\mathrm{img}}_{\mathrm{post}}>t_{\mathrm{command}}+\Delta_{\mathrm{settle}}$ (a
mechanical/acoustic margin) — rather than reusing the pre-step frame age, so that variable loop latency cannot let
a pre-motion frame masquerade as a post-motion one.

**Action–response history $\mathcal H_t$.** A short ring buffer of recent executed steps, each recording the
commanded increment, the pre/post $Q$ pair, the realized $\Delta Q$, the verdict, and the pre/post normal force.
From it the controller derives the non-improvement run length $r^{\mathrm{ni}}_t$ (consecutive steps with
$\Delta Q\le\epsilon_Q$) and the oscillation indicator $\omega_t$ (recent accepted increments alternating sign on
one DOF). These feed the history gate $w$ (§3.4) and the handoff stop (§5.4).

**Fused reliability $\boldsymbol\rho_t$ versus model uncertainty $\mathbf u_t$.** Fused reliability answers a
question the model *cannot*, because it never sees force or pose: *is the combined physical-plus-image picture
coherent and timely enough to act on?* It is a small vector of bounded gauges, each in $[0,1]$,
$\boldsymbol\rho_t=(\rho_{\mathrm{contact}},\rho_{\mathrm{sensor}},\rho_{\mathrm{align}})$, formed by passing a
consistency residual through a decreasing saturating map. **Contact stability** $\rho_{\mathrm{contact}}$ falls
when normal force leaves the safe band, when the tangential-to-normal ratio is large (skating or catching a rib
edge), on rapid non-respiratory force transients, or when the contact estimate is invalid/stale. **Sensor
consistency** $\rho_{\mathrm{sensor}}$ checks that the wrench-derived normal direction $\mathbf f^W_t/\lVert\mathbf f^W_t\rVert$
(valid only at adequate load) is near-*parallel* to the geometry normal $\hat{\mathbf n}_t$ — by the sign
convention of §2.3 the reaction force and the outward normal point the same way, so a large angle between them
means the surface model and the force reading disagree about where the chest is. **Alignment reliability**
$\rho_{\mathrm{align}}$ collapses the timing checks: low when frame age is high or no clean quiescent bracket
exists.

The crucial point — the explicit answer to "distinguish fused reliability from image-model uncertainty" — is that
$\boldsymbol\rho_t$ and $\mathbf u_t$ gauge **different** failure modes and are combined **conjunctively, never
traded off**, and $\mathbf u_t$ is deliberately kept *out* of $\boldsymbol\rho_t$. The ensemble uncertainty says
"the image models disagree"; fused reliability says "the image and the physical world disagree, or are misaligned
in time." A perfectly confident packet ($\mathbf u_t\approx0$) over a probe that has lost seating
($\rho_{\mathrm{contact}}\approx0$) must not be acted on — high image confidence never buys back lost physical
reliability. The scalar reduction $\rho_{\min}=\min_j\rho_j$ is the handle the supervisor's admissibility gate uses
(§7); uncertainty enters the *budget* only through $m_u$ (§3.4) and the supervisor's hard $u_{\max}$ gate, so it is
counted in exactly two named places and never folded into $\boldsymbol\rho_t$.

### 5.2 Roles: which input drives, which gates, which stops

The engine answers C5 by assigning every input one explicit role, and the separation *is* the design:

- **Drive (choose direction):** the unified twelve-direction set — the ten image scores plus the two force $z_p$
  pseudo-scores. Nothing else picks a direction.
- **Gate (scale magnitude / permit action):** the view-quality index $Q_t$ (anti-overshoot), ensemble uncertainty
  $\mathbf u_t$, fused reliability $\boldsymbol\rho_t$, history $\mathcal H_t$, and degradation $\mathbf e_t$
  (actuator routing).
- **Inform stop:** $Q_t$, $\mathbf u_t$, the net direction-score magnitudes, and the force/contact band.
- **Project (shape the geometry):** the contact representation and surface patch (§2–§3).

Notably, view probabilities and adequacy never steer the probe; they enter only through $Q_t$, which gates
magnitude and decides stopping. This is the locked separation made operational, and it is the reason a jumpy
adequacy estimate cannot, by itself, move the probe anywhere.

### 5.3 The view-quality index and the trust-region step

$$Q_t=p_{\mathrm{target},t}\cdot A_t,\qquad A_t=\big(\tilde a_{\mathrm{vis}}\,\tilde a_{\mathrm{plane}}\,\tilde a_{\mathrm{geom}}\big)^{1/3},\quad \tilde a_k=\max(a_{\mathrm{floor}},a_k).$$
The geometric mean is a conjunctive soft-AND: if any adequacy component collapses, $A_t\to0$ regardless of the
others, so a correctly-classified but geometrically distorted view cannot score adequate. Multiplying by
$p_{\mathrm{target},t}$ requires the right view to be present. One subtlety is handled explicitly: the geometric
mean's sensitivity to a component near zero is large (its gradient grows as a component $\to0$), which would make
$Q$ jittery exactly where adequacy is marginal — the opposite of a control-ready signal. Clipping each component to
$[a_{\mathrm{floor}},1]$ before the mean bounds this sensitivity; $a_{\mathrm{floor}}$ is a placeholder, and the
residual sensitivity of $Q$ near marginal adequacy is a named Aim-1 calibration item (it bears directly on C1's
predictability of $Q$). $Q_t$ is the *one* scalar reserved for attainment, stopping, and the survival endpoints; it
never selects a direction, and the threshold $Q^\star$ is set from the Aim-1 operating curve relating $Q$ to
blinded two-reader diagnostic adequacy, not asserted here.

The step is built as in §3: net scores $c_i=d_i^+-d_i^-$ over the five image DOF, raw increment $r_i=c_i\mathrm{cap}_i$,
budget-projection onto the gated trust radii $\delta_t$, surface projection, orientation re-referencing, and
composition into $\mathbf T^{*}_{bp}$ for kinematics. The sixth axis is the force reference handed to the always-on
loop. The engine thus emits two coordinated actions per cycle: one discrete, validated five-DOF image increment,
and one force reference for the inner loop.

### 5.4 The derivative-free trust-region cycle and degradation routing

The engine never computes an analytic gradient of $Q$ over pose. The direction scores supply a *learned surrogate
gradient*, the budget supplies the trust-region radius, and a physically executed step is *validated* by the
observed $\Delta Q$. One cycle: **(1) read & align** — build $\mathcal X_t$, check $\rho_{\min}$ adequate and the
frame fresh; if not, no commitment (force loop continues); **(2) gate-check** — compute $Q_t$, $\boldsymbol\rho_t$,
$\delta_t$; if the budget has collapsed to its floor with persistent non-improvement, route to handoff rather than
step; **(3) propose** — net scores, raw increment, budget-projected $\Delta\boldsymbol\xi^P$; record $Q^{\mathrm{pre}}$;
**(4) gate through the supervisor** — emit the proposed command for the §7 supervisor, which issues it only on
$\textsf{ACT}$ (persistence met, uncertainty below $u_{\max}$, within all caps); **(5) execute & settle** — on
$\textsf{ACT}$, command the five-DOF step and hand the force reference to the inner loop, then wait for the
post-step timestamp and a quiescent image bracket; **(6) evaluate** — read a clean post-step packet, compute
$\Delta Q=Q^{\mathrm{post}}-Q^{\mathrm{pre}}$; **(7) verdict** — **accept** if $\Delta Q\ge\epsilon_Q$ (keep pose,
log); **reject** if $|\Delta Q|<\epsilon_Q$ (keep pose, increment $r^{\mathrm{ni}}_t$, shrink the next budget);
**shrink-and-reverse** if $\Delta Q\le-\epsilon_Q$ (step back toward the pre-step pose and contract the trust
region). Because the verdict is keyed to a settled, bracketed $\Delta Q$ and not to the raw output, the loop's
*committed* behaviour is governed by a measured physical quantity; the ML signal accelerates search by proposing
good directions but cannot move the probe anywhere the data does not confirm.

**Degradation routing.** Degradation evidence does not drive direction and does not enter $Q$; it *routes* which
actuator responds (the controller-side owner of the C2 discrimination, §4.6). The gel/coupling-loss signature
nudges the force reference or requests gel; the off-window signature re-steers pose; a shadow raises neither force
nor a confident re-steer (it is left to pose plus the patch's curvature/uncertainty inflation); a penetration
limit at adequate force routes to handoff. The controller computes this route once and hands the result to the
force loop (§4) and the supervisor (§7), so the two actuators never fight over the same symptom and no section
double-owns the decision.

### 5.5 Stopping, the survival endpoints, and the two-arm difference

**Three exits.** *Success (attainment)* is a conjunction, not $Q$ alone — because a single threshold crossing is
precisely the brittle, jump-prone trigger C1 warns against: $Q_t\ge Q^\star$ sustained over $T_{\mathrm{dwell}}$,
**and** uncertainty low ($u_{\mathrm{view}},u_{\mathrm{adequacy}},u_{\mathrm{direction}}\le u_{\max}$), **and** the
direction scores quiescent over the five image DOF, $\max_{i\in\mathcal D_{\mathrm{img}}}|c_i|<d_{\mathrm{quiet}}$
(the force pseudo-score $c_z$ is excluded — it is generically nonzero at safe contact on a breathing chest, so
including it would make attainment nearly unreachable), marking a *local optimum* rather than a plateau, **and**
force in the safe band with contact stable. *Safety* halts or withdraws on any hard physical violation (force
outside band or over-rate, joint/workspace/velocity limit, stale frame, comm loss, sensor inconsistency, operator
stop), holding safe contact via the force loop. *Handoff* returns authority to the operator on persistent
non-improvement with high uncertainty — the graceful exit when the bounded basin contains no attainable view.

**Survival endpoints, read off the same $Q^\star$.** Maintenance duration is the time $Q_t$ stays $\ge Q^\star$
after attainment (a drop below is the failure event); recovery time is the elapsed time from an imposed loss until
$Q_t$ re-crosses $Q^\star$ and re-satisfies the success conjunction. During maintenance the engine does not idle —
it runs the trust-region cycle at the floored small budget, making low-amplitude corrections that track the
breathing surface (tangentially via small pose steps, normally via the force loop). Because attainment,
maintenance, and recovery are all phrased as $Q$ crossing the same $Q^\star$ (with attainment additionally
requiring the full conjunction), the three Aim-3 endpoints are mutually consistent by construction — while the
blinded two-reader review, not $Q$, judges diagnostic quality, so a "$Q$-high, blinded-low" segment is scored a
failure.

**The two arms differ at one line.** The integrated and pose-only configurations share this entire section
unchanged — identical fused state, twelve-direction proposal, trust-region cycle, verdict, stop logic, $Q$
definition, and endpoints. They differ only in whether $Q$ (through the adaptive-force law of §4.4) may modulate
the normal-force reference:
$$\text{integrated: } F^\star_{n,t}=\mathrm{clip}(F_{\mathrm{base}}+\Delta F_t,F_{\min},F_{\max}),\qquad
\text{pose-only: } F^\star_{n,t}\equiv F_{\mathrm{base}}.$$
Holding everything else identical means any measured difference in attainment, maintenance, or recovery is
attributable to the force-coupling mechanism alone — which is the entire point of the comparison, and why the
rejected open-loop and force-only floors (which would differ in many ways at once and fail trivially on in-basin
static starts) are not needed.

### 5.6 The residual predictability risk, stated honestly (C1)

The three barriers — persistence, uncertainty gating, and the post-step $\Delta Q$ verdict — defeat *transient*
jumps and *uncertain* jumps. They do **not**, by themselves, defeat a **persistent, confident, systematic** model
error: a correlated bias shared across ensemble members has low $\mathbf u$ and survives several frames, so it
passes both the uncertainty gate and persistence. Such a case is caught only by the post-step $\Delta Q$
reject/shrink-reverse — which is itself an ML-derived quantity, since $\Delta Q$ comes from $Q$. We state this
limit plainly rather than imply the pre-step gates are sufficient. Two backstops outside the ML signal close it:
the **blinded diagnostic-quality endpoint** (a confident-but-wrong $Q$ that holds is scored a control-proxy
failure at the independent reader review, never a silent success), and **operator supervision with handoff** (the
system is bounded shared autonomy under a watching operator who can stop or take over at any update). Predictability
is achieved not by claiming the model is well-behaved, but by bounding the *consequences* of any output and by
never letting the control proxy adjudicate its own diagnostic success.

**Assumptions.** The image and force loops run at two rates (a faster, higher-priority, never-image-gated force
loop; a ~10 Hz image loop); packets carry acquisition timestamps so a quiescent bracket and a post-step settling
wait are computable; a clean $\Delta Q$ is obtainable on the five image DOF (cleanest on the static phantom;
breathing adds bounded cyclic noise the force loop absorbs); $\mathbf u$ and $\boldsymbol\rho$ are independent
failure indicators combined conjunctively; and $Q^\star$ is fixed from the Aim-1 curve relating $Q$ to blinded
adequacy, with $Q$ remaining a control proxy throughout.

## 6. Perception model: the supervised multi-head ResNet ensemble

*Cross-map: fills `02` §3A/§3B/§3C; answers the committee's demonstrated-CNN-depth expectation and contributes to
**C1** (a characterizable signal); supplies the locked packet that feeds C2/C5 downstream.*

The perception model is the only learned component and the only source of the packet $\mathbf o_t$. Everything
downstream consumes $\mathbf o_t$ and never re-reads pixels, so the model's job is narrow and fully fixed by the
locked interface: from image-only input, emit exactly the five groups, with the value ranges and normalizations of
`02` §4, and nothing else. The architecture is committed to be **defensible and characterizable**, because Aim 1
exists to *qualify the signal as control-ready* — a goal a research-grade backbone would defeat by becoming an
unqualified variable itself.

### 6.1 Backbone, temporal handling, and multi-head structure

**A supervised convolutional backbone, committed; JEPA-as-controller rejected.** B-mode echo is a
small-data, texture-and-shape regime where ImageNet-pretrained convolutional features transfer well; a single
shared backbone with light heads reads all five groups from one forward pass (bounding inference latency to one
network evaluation per ensemble member); and convolutional locality matches the local image cue behind a direction
score. A self-supervised predictive controller (a JEPA that scores candidate moves) is rejected in one sentence:
it is research-grade, hard to validate, and would make the very signal Aim 1 must characterize a moving target. We
commit to a **ResNet-50-class residual backbone**, ImageNet-pretrained, as a shared extractor
$\boldsymbol\phi=f_\theta(\tilde{\mathcal I}_t)\in\mathbb R^{D}$, with $D=2048$ a fixed architectural constant of
ResNet-50 (not a tuned threshold). A one-line option: self-supervised pretraining on the large unlabeled echo pool
may *initialize* $f_\theta$, but the committed, characterizable model is the supervised multi-head ensemble, and
the SSL warm start changes no interface.

**K-frame input and temporal aggregation.** The input is the locked short stack of $K\ge1$ grayscale frames. We
encode **per frame** (each replicated to the 3-channel pretrained stem) and aggregate in feature space by a
parameter-free mean pool $\bar{\boldsymbol\phi}_t=\frac1K\sum_i\boldsymbol\phi_i$, rejecting input channel-stacking
(which would force the pretrained first convolution to be relearned for an arbitrary $K$ and tie the model to a
fixed $K$). Averaging over a short window damps frame-to-frame speckle and cardiac-phase flicker — the per-frame
discontinuity C1 warns about — attenuating a one-frame jump by $1/K$. $K$ is a placeholder chosen in Aim 1 from the
latency-vs-stability curve: larger $K$ buys stability at the cost of group delay $\approx(K-1)/(2f_{\mathrm{acq}})$
for acquisition rate $f_{\mathrm{acq}}$, a trade measured, not asserted. An attention-weighted temporal pool is a
drop-in that changes no downstream contract.

**Four heads, plus conditioning.** Four small multilayer-perceptron heads read from the (possibly conditioned)
embedding. The **view head** $g_v$ is image-only and emits a softmax over $\{$PLAX, PSAX, A4C, other$\}$ (enforcing
the sum-to-one constraint). The **degradation head** $g_e$ is image-only and emits three *independent* sigmoids
(coupling, shadow, penetration can co-occur, so sigmoid not softmax). The **adequacy head** $g_a$ is
target-conditioned and emits three independent sigmoids — independence is exactly what the downstream conjunctive
$A_t$ needs, so any one component can drive $A_t\to0$. The **direction head** $g_d$ is target-conditioned and emits
ten independent sigmoids (the five opposed pairs), unnormalized so zero, one, or several adjustments can be
supported; the opposed pair is collapsed to $c_i$ downstream, not here. The model emits the ten image scores only;
the two $z_p$ pseudo-scores are appended by the force loop, so the image-only contract is intact.

**FiLM target conditioning, restricted to two heads, with a leakage firewall.** The operator-selected target is a
task condition, not sensory input. Adequacy and direction are inherently target-relative ("is this an adequate
*PLAX*?", "would $+x_p$ improve toward *PLAX*?") and must be conditioned; view and degradation are target-agnostic
and must *not* be, or the model could collapse to confirming the requested view. We use **Feature-wise Linear
Modulation (FiLM)**: a small network maps the one-hot target to a per-feature scale and shift,
$(\boldsymbol\gamma,\boldsymbol\beta)=h_\omega(\mathbf v)$, $\boldsymbol\psi_t=\boldsymbol\gamma\odot\bar{\boldsymbol\phi}_t+\boldsymbol\beta$,
and only $g_a,g_d$ consume $\boldsymbol\psi_t$; $g_v,g_e$ consume the unmodulated $\bar{\boldsymbol\phi}_t$.
Target-label leakage into the view head — which would make $p_{\mathrm{target}}$ and hence $Q$ self-fulfilling — is
closed three ways: an **architectural firewall** (no edge from the conditioning path to $g_v$, so
$\partial\mathbf p^{\mathrm{view}}/\partial\mathbf v\equiv0$ by construction); **label separation** (the view head
is supervised against the *visible-view* label, never the requested target); and a **conditioning-invariance
audit** at evaluation (hold the image fixed, sweep the target; $\mathbf p^{\mathrm{view}}$ must be invariant while
$\mathbf a,\mathbf d$ change — a hard acceptance gate).

### 6.2 Data, leakage-free splits, preprocessing, augmentation, transfer learning

**Datasets, each under its own labeling protocol.** Four public corpora cover the three views and the label types
the packet needs: **CAMUS** (apical sequences with expert image-quality grades — the primary adequacy anchor),
**TMED-2** (multi-view labels for the view head, plus a large unlabeled pool for optional SSL and the "other"
class), **EchoNet-Dynamic** (large-scale A4C breadth), and **Unity Imaging** (PLAX coverage and quality grades).
PSAX is the thinnest in public data, which is exactly why the pre-specified two-view fallback (PLAX$+$A4C) exists —
a scope hedge, not a data claim. *(These four corpora are named in the proposal text but are not yet in `04`'s
numbered reference list; each needs an IEEE entry before this section is cited.)*

**Visible-view vs requested-target labels** are kept strictly separate, mirroring the architecture: the
visible-view label supervises $g_v$ and is intrinsic to the clip; the requested target is a conditioning input that
during training drives $g_a,g_d$ only where that clip carries the matching labels. They never share a label tensor
— conflating them is the leakage failure the firewall forbids.

**Patient-level splits, no leakage.** The atomic unit is the **patient** (or recording/study where patient identity
is unavailable), never the frame or clip: frames from one clip are near-duplicates whose split-crossing would
inflate every metric. All frames of all clips of a patient go to exactly one of train/validation/test; a patient
appearing in more than one corpus is forced to one subset by a global identity-reconciliation pass before
splitting. The **test set is held out** and touched once, at the Aim-1→Aim-2 handoff; all ensemble members share
the same patient-level partition, so their disagreement is measured on truly unseen patients.

**Cross-device preprocessing** (the committee's device/operator non-uniformity), applied identically at training
and runtime: detect the active ultrasound sector and **mask** everything outside it (removing UI chrome, ECG
strips, logos, and burned-in text the backbone would otherwise exploit as a device shortcut); **resample to a
common physical pixel spacing** so a centimetre of myocardium subtends the same pixel count across scanners;
**resize/pad to the fixed input preserving aspect ratio** (no anatomy-distorting stretch); **intensity-normalize**
to a common dynamic range; and **standardize depth/gain** where metadata exist, folding the residual into
augmentation where they do not. Exact constants are placeholders fixed from the data distribution.

**Ultrasound-appropriate augmentation, and what is unsafe.** Safe, committed: small intensity/contrast/gamma jitter
and simulated gain shift; speckle-consistent noise and mild blur (which also usefully stress the degradation head);
small in-plane rotations/translations and mild scale jitter within the sector (relevant to the direction head's
locality); sector-edge/depth crop jitter. **Forbidden, with reasons:** lateral (left–right) **flips** — chamber
laterality is diagnostic, and a flip swaps the left/right heart in A4C *and* inverts the very $x_p$ direction-score
semantics the direction head must learn, silently corrupting both the view label and the sign of the direction
labels; large rotations that would relabel the plane; and elastic/anatomy-warping deformations that invalidate the
geometry-adequacy label. Augmentation is applied to the training stream only.

**Transfer learning (staged unfreezing, discriminative rates).** The backbone starts from ImageNet weights, the
heads and FiLM generator from random. **Stage 1:** freeze the backbone and train only the heads/FiLM until they
stabilize, so random heads do not backpropagate destructive gradients into the pretrained filters. **Stage 2:**
unfreeze the backbone top-down with layer-wise (discriminative) learning rates, $\eta_\ell=\eta_0\,\rho_{\mathrm{lr}}^{(L-\ell)}$,
so general-purpose early layers move little and task-specific late layers adapt more. Rates, epochs, and decay are
placeholders fixed on validation.

**Missing adequacy/direction labels: rubric + masked losses.** Not every corpus carries every label. (i) An
**expert adequacy rubric** grounded in ASE [6] and BSE [21] minimum-dataset criteria maps anatomic completeness to
$a_{\mathrm{vis}}$, correct plane/level (including mid-papillary for PSAX) to $a_{\mathrm{plane}}$, and absence of
foreshortening/correct proportions to $a_{\mathrm{geom}}$; a blinded expert pass applies it to a sampled subset of
unlabeled data — the committee-requested "procedure for generating quality assessments" (a real annotation cost the
experimental plan must budget). (ii) A **masked, branch-specific loss** trains each head only where its label
exists,
$$\mathcal L=\mathbb E\Big[\textstyle\sum_{k\in\{v,e,a,d\}}m_k\,\lambda_k\,\mathcal L_k\Big],\quad m_k\in\{0,1\}\ \text{iff the clip carries head $k$'s label},$$
with $\mathcal L_v$ cross-entropy on visible-view, $\mathcal L_e,\mathcal L_a$ per-component binary cross-entropy,
and $\mathcal L_d$ a per-score loss against direction labels. **Masking, not zero-filling** — zero-filling a
missing adequacy label would teach the model that an unlabeled adequate clip is inadequate. Direction labels come
from controlled before/after probe-frame offsets (the Aim-1 pose-response sweeps): a pair (before, after a known
$+x_p$ nudge that improved quality) supplies a positive $d^+_{T,x_p}$ target, which is how the image-only model
learns "what would help" without ever seeing pose — coupling the model's training set to the Aim-1 benchtop
protocol, which must therefore log those sweeps in label-usable form.

### 6.3 Deep ensemble and the uncertainty vector

Uncertainty is not a head; it is **disagreement across an ensemble**, which is what makes it an honest
out-of-distribution and instability detector for C1. Train $N$ independently-initialized models (independent seeds
for head init, shuffling, and augmentation; identical architecture and patient-level split). At runtime all $N$
run the same input; for a scalar component with member outputs $s^{(1)},\dots,s^{(N)}$ the reported value is the
mean and the component uncertainty is twice the population standard deviation, $u_s=2\,\mathrm{SD}(s^{(1)},\dots,s^{(N)})\in[0,1]$.
Each of the four group uncertainties is the **maximum component uncertainty in its group** (a worst-case read, so a
single unstable component is not hidden by averaging). For the view group, the member softmaxes are averaged and
renormalized to sum to one, and $u_{\mathrm{view}}$ is the max over the four classes' $2\,\mathrm{SD}$ computed on
those same per-member class probabilities; since the four class probabilities are linearly dependent on the simplex,
this "max over four" is a deliberately conservative read of a shared variance, not an independent-component claim.
Inference cost scales $\times N$ (embarrassingly parallel), so $N$ is a placeholder traded against the marginal
stability gain. Whether high $u$ actually flags unreliable predictions — its **calibration** — is an Aim-1
measurement, not assumed. Whatever is chosen for $K$, the temporal pool, $N$, FiLM internals, or SSL warm start,
the model still emits **exactly** the locked packet.

**Assumptions.** B-mode frames are the sole runtime sensory input (force/pose/state never enter the model); the
four corpora collectively cover the three views well enough for a shared estimator (PSAX sparsest, possibly
triggering the two-view fallback); patient identity is recoverable for leakage-free splits; ImageNet features
transfer to echo; enough sector/acquisition metadata exist for cross-device preprocessing; direction labels are
generable from Aim-1 pose-offset pairs and adequacy labels from a rubric on a sampled subset; and the ensemble
spread is a usable (Aim-1-calibrated) proxy for unreliability. All hyperparameters are placeholders.

---

## 7. Safety and predictability of the ML signal in the loop

*Cross-map: fills `02` §7 (action gating, runtime sequence, hold/unload/retract/handoff) and §8 (predictability,
persistence, jump handling, override validation); answers **C1** (central) and **C4**.*

The packet is produced by a learned, image-only model whose outputs can be non-linear, discontinuous, and **jump**
between frames even when the scene barely changes. The committee's central concern (C1) is how a closed loop can be
safe when its driving signal can jump; the overshoot concern (C4) is the physical consequence, sharpest on a
thick-chest / high-BMI patient where the image is noisiest and contact forces are already nearest their ceiling.
The earlier sections separate roles; this section designs the **safety supervisor** that sits above them and
decides whether either controller may act, and bounds how far. Its governing principle is stated once and used
everywhere: **model uncertainty is not action validity.** A confident packet can still be rejected (stale frame,
force near cap, comm loss); an uncertain packet never silently produces a large move. The supervisor is
**conservative by default** — the robot acts only on an affirmative $\textsf{ACT}$, so a hung or silent supervisor
produces no motion, only a held pose under the force loop.

### 7.1 Two load-bearing asymmetries

Both follow from the hybrid split. First, **the normal-force inner loop is never gated off by image uncertainty.**
Safe contact must always be maintained; a stale or uncertain *image* must never make the probe stop regulating
force and drift off or press in. So the supervisor may suspend the **image-pose** controller (the five image DOF)
while the **force** controller keeps running under its own force and force-rate caps; only $\textsf{UNLOAD}$,
$\textsf{RETRACT}$, and $\textsf{SAFETY-STOP}$ touch the force loop, and they only ever ramp force *down*. Second,
**the force loop is faster and higher-priority** than the ~10 Hz image loop, so the supervisor applies the image
filters (persistence, uncertainty, step caps) to the five image DOF, and applies force/force-rate caps to $z_p$
continuously and independently.

### 7.2 The admissibility gate: how a score jump is killed

The defense against a jump is not one trick but **three independent filters a jump must pass simultaneously**, none
of which trusts the packet's value.

**Epistemic — uncertainty gate (autonomy reduction).** High ensemble disagreement reduces autonomy in two named,
non-redundant ways: a graded **soft taper** through $m_u(\mathbf u)$ in the budget (§3.4), and a **hard cutoff** —
if any of $u_{\mathrm{view}},u_{\mathrm{adequacy}},u_{\mathrm{direction}}$ exceeds $u_{\max}$, the image-pose step
is suppressed this update (the force loop continues). Because a transient artifact usually disagrees across
ensemble members, a jump that comes with an uncertainty spike is gated off automatically — the same disagreement
that flags unreliability is what throttles autonomy. Separately, the supervisor reads the **fused-reliability**
scalar $\rho_{\min}$ from the controller (§5.1): staleness ($\alpha_t$ vs $\alpha_{\max}$), loop latency ($\ell_t$
vs $\ell_{\max}$), sensor consistency, and contact stability each lower $\rho_{\min}$, and an inadequate
$\rho_{\min}$ blocks the move even when $\mathbf u$ is low — this is exactly where "uncertainty $\neq$ validity"
becomes operational. (Image uncertainty $\mathbf u$ is *not* folded into $\boldsymbol\rho$; it acts only through the
budget taper and the hard $u_{\max}$ cutoff, so it is never double-counted.)

**Temporal — persistence and dwell.** A *confident* but transient jump is caught by requiring temporal agreement.
No image-pose step is proposed unless the **net step direction** has been consistent for $N_{\mathrm{act}}$
consecutive updates. Persistence is defined on the *normalized direction vector*, not on a single argmax leader:
with $\hat{\mathbf c}_t=\mathbf c_t/(\lVert\mathbf c_t\rVert+\epsilon)$ the unit net-score vector over the five image
DOF, the persistence counter increments while $\hat{\mathbf c}_t\cdot\hat{\mathbf c}_{t-1}\ge\cos\vartheta$ (the
direction holds within an angle $\vartheta$) and $\lVert\mathbf c_t\rVert\ge c_{\min}$, and resets otherwise; a step
is permitted only at $N_{\mathrm{act}}$. Defining persistence on the whole direction avoids the stall in which two
co-firing DOF swap leadership frame-to-frame while the combined direction is stable. Filtering is on the *evidence*,
never on the command magnitude (we do not low-pass the command, which would lag a real correction). The same logic
guards the *stop* decision: attainment requires $Q_t\ge Q^\star$ **sustained over $T_{\mathrm{dwell}}$**, so a
single upward $Q$ spike cannot declare success.

**Physical — rate, magnitude, and workspace.** Even an accepted, persistent, confident direction is bounded before
execution, *regardless of the packet's value*. Per-DOF caps ($L,\Theta$) are a ceiling no score can exceed; the
trust-region budget $\delta_t$ shrinks below that ceiling near attainment, under uncertainty, and after failure;
end-effector velocity caps $v_{\max},\omega_{\max}$ stop a sequence of steps integrating into a fast slew; the
force-rate cap $\dot F_{\max}$ and absolute cap $F_{\max}$ make even an evidence-called force rise a slow, bounded,
reversible ramp (the specific C4 thick-chest defense); and the desired pose is checked against the workspace box,
joint limits, and the manipulability floor $\mu_{\min}$ before kinematics, with an out-of-envelope or
near-singular command shrunk-and-reversed or held rather than executed past the limit.

**Anti-thrash.** The trust-region accept/reject/shrink-reverse machinery (§5.4) is also the thrash suppressor: a
rejected step contracts the budget via $w$; detected oscillation shrinks it sharply and, if it recurs, locks out
the leading direction for a few updates; and after $N_{\mathrm{noimp}}$ consecutive non-improving updates with
persistent high uncertainty, the supervisor escalates to $\textsf{HANDOFF}$ rather than poking further — treating
non-improvement as a reason to *return authority*, not to search harder.

### 7.3 Verdict states and the one runtime sequence

The verdict $\mathcal V_t$ selects among graded, named responses: **ACT** (all gates pass — image step, if any,
and the force loop both run, bounded); **HOLD** (image evidence unreliable or non-actionable, but contact safe —
the image controller is suspended while the force loop maintains $F_n^\star$ and tracks breathing; the default safe
resting state, where a brief comm loss or stale-frame burst lands); **UNLOAD** (controlled reduction of force
toward a light reference without breaking contact, before an inspection or gel request); **RETRACT /
SAFETY-STOP** (controlled withdrawal along $+\hat{\mathbf n}_t$ to break contact, or immediate halt, triggered by
force at/over $F_{\max}$, over-rate, a workspace/joint violation, or persistent staleness/comm loss — force is
ramped down, not dropped, to avoid a release transient); and **HANDOFF** (authority returns to the operator with a
stated cause — re-steer / off-window / gel / reposition — on persistent non-improvement with high uncertainty,
inability to recover, or a penetration limit at adequate force). The three stop types of §5.5 map cleanly:
success-stop ends refinement into maintenance, safety-stop is RETRACT/SAFETY-STOP, handoff-stop is HANDOFF. The
operator's pause/takeover/terminate authority overrides every verdict at every update — the supervisor can only
ever be *more* conservative than the operator.

The whole loop, stated once as a single numbered sequence with the supervisor gating between each propose and each
execute:

1. **Setup / near-window placement.** Operator selects the target view, applies gel, places and orients the probe
   near the acoustic window, and authorizes assistance (bounded shared autonomy).
2. **Establish safe contact.** The force loop ramps $F_n$ toward $F_n^\star$ along $-\hat{\mathbf n}_t$,
   rate-limited by $\dot F_{\max}$ and capped at $F_{\max}$; the surface patch is seeded at first adequate contact.
   No image-pose motion yet.
3. **Validate.** Compute $\rho_{\min}$ (frame age, loop latency, sensor consistency, contact stability) and the
   uncertainty gate; if inadequate, HOLD and re-validate — do not refine on unvalidated evidence.
4. **Propose + gate one bounded adjustment.** Form $Q_t$, the twelve-direction net scores, and $\delta_t$; apply
   persistence, the uncertainty cutoff, per-DOF caps, trust-region scaling, surface projection, and
   workspace/kinematic filtering; emit at most one bounded step, or HOLD.
5. **Evaluate response.** After the post-step settling wait and a quiescent image bracket, measure $\Delta Q$ and
   the force response; accept / reject / shrink-and-reverse; update the anti-thrash history.
6. **Sustained attainment.** When the success conjunction holds (§5.5) → success-stop; transition to maintenance.
7. **Lower-amplitude maintenance.** Continue with the floored small budget: small anti-overshoot corrections that
   hold $Q\ge Q^\star$ against drift and respiration; the force loop tracks the breathing surface continuously.
8. **Cause-aware recovery.** On a sustained drop below $Q^\star$, route by cause (re-steer vs gel vs
   press-within-envelope vs penetration-handoff) and re-enter at step 4; if recovery persistently fails with high
   uncertainty → HANDOFF.

### 7.4 Why this makes the ML signal safe to act on (closing argument)

A jump is dangerous only if it reaches the robot as a large, fast motion. Three independent, **conjunctive**
barriers stand between the packet and the actuator, none trusting the packet's value: **temporal** (persistence and
dwell — a one-frame spike cannot move or stop), **epistemic** (the uncertainty gate and $\rho_{\min}$ throttle
autonomy from the very signals that flag unreliability), and **physical** (per-step, velocity, force, force-rate,
workspace, and manipulability caps bound every command regardless of packet value). Because the barriers are
conjunctive and the supervisor is conservative by default, the system's *unsafe* failure modes are structurally
suppressed while its benign one — holding safe contact and waiting — is the default. The one residual this layer
does **not** close on its own is a persistent, confident, systematic model bias (low $\mathbf u$, survives
persistence): it is caught only by the post-step $\Delta Q$ verdict and, ultimately, by the blinded
diagnostic-quality endpoint and the supervising operator, exactly as stated in §5.6. Predictability is thus
achieved not by claiming the model is well-behaved, but by making the *consequences* of any output provably bounded
and by never letting the control proxy certify its own diagnostic success.

**Assumptions.** The force loop is faster, higher-priority, and never image-gated; every packet carries an
acquisition timestamp so frame age, loop latency, and a quiescent bracket are computable; the wrench is compensated
and the transform chain plus contact normal are mutually checkable; a short action-response history is available;
ensemble disagreement is, in the common case, elevated during a transient jump (which is why uncertainty gating is
an effective — not a proven-universal — jump filter, so persistence and the physical caps remain independent
barriers); the operator retains override authority at every update; and all bounds are placeholders from literature
and phantom/volunteer experiment.

## 8. Cross-map: committee concerns and system-card sections

**Committee technical concerns, where each is answered structurally.**

| Concern | Where answered | The structural mechanism (not assertion) |
|---|---|---|
| **C1** Predictability of a jumpy ML signal in the loop | §1, §5.4, §5.6, §6.1, §6.3, §7.2, §7.4 | Roles split (model proposes, never commits); three conjunctive barriers (persistence/dwell, uncertainty gate + $\rho_{\min}$, physical caps); post-step $\Delta Q$ validation keys committed behaviour to a measured quantity; ensemble disagreement is the throttle; temporal pooling damps per-frame jumps; the residual confident-persistent-bias case is named and closed by the blinded endpoint + operator. |
| **C2** Off-window vs gel-loss | §4.6, §5.4 | Fusion of image coupling-evidence, **measured** normal force (the variable the model cannot see), and recent action history into two signatures with a defined lookback and an ambiguous-case hold; routed once by the controller to pose vs force vs gel. |
| **C3** Adaptive law for changing chest-wall compliance | §4.2, §4.3 | Force (not position) regulation that is compliance-agnostic at steady state; gain-scheduled admittance on an online local-stiffness estimate with an excitation/validity guard and hold-last; the explicit non-oscillatory condition $\kappa\in(0,1)$. |
| **C4** Overshoot / unsafe contact (thick chest, high BMI) | §2.2, §3.4, §4.4, §7.2 | Anti-overshoot budget $h(Q)$ on the image axes; on the normal axis the per-cycle clip $\min(\Delta z_{\max},\dot F_{\max}/\hat k_{\mathrm{local}})$ so the force-rate cap binds first on stiff tissue, plus the hard cap $F_{\max}$; damped-Jacobian kinematics; penetration-limit (attenuation) routed to handoff, **not** to more force; the force–pose coupling handled as a bounded adjust-then-re-steer interleave. |
| **C5** How the image signal drives pose, orientation, and force | §2.1, §3, §4.4, §4.5, §5.2 | The probe-frame→world transform and damped IK for the geometric free parameters; score→trust-region-bounded increment for pose/orientation; the committed $\Delta F$ law and the $z_p$ pseudo-scores for force; an explicit drive/gate/stop/project role for every input. |

**System-card sections, where each stub is filled.** §3A/§3B/§3C → §6; §5A (frames, force decomposition, contact
representation, local-to-joint path) → §2, §4.1; §5B (fused state, timing, reliability, action-response history) →
§5.1; §6A (control responsibilities, command generation) → §5; §6B (bounded image-guided refinement) → §3; §6C
(constant/adaptive normal-force control) → §4; §7A/§7B/§7C (action gating, runtime sequence, hold/unload/retract/
handoff) → §7; §8A/§8B (latency/stability/predictability requirements and validation) → §7 plus the parameter
table §10 (the numeric targets themselves remain Aim-1/Aim-2 measurements). The locked invariant that the control
proxy is separate from the blinded diagnostic standard is carried in §1, §5.5, and §5.6.

---

## 9. Figures to build

The committee asked for figures; the design needs these to be legible. Listed once, deduplicated across sections,
prioritizing the author's own diagrams over generic icons.

1. **End-to-end runtime loop (the synthesis figure).** Perceive → fuse → signal $Q$ → twelve-direction set →
   trust-region step → surface projection → force action → command/gate → settle → $\Delta Q$ verdict → three stop
   exits, with the fast force loop drawn as an always-on inner ring and the supervisor as a gate between propose and
   execute. (For §1.)
2. **Five-frame transform diagram.** World/base, link frames, sensor, probe, contact frame, with the chains
   $\mathbf T_{bp}=\mathbf T_{bs}(\mathbf q)\mathbf T_{sp}$ and $W\to$ patch; vector-vs-point transform rules
   annotated. (§2.1.)
3. **A direction score is not a world displacement.** A $+x_p$ probe move decomposing into a world $(x,y,z)$ blend
   via the columns of $R_{bp}$ for a tilted probe, with the orientation delta as a body-frame exponential-map
   composition. (§2.1.)
4. **Bounded local surface patch and the inherited normal step.** Probe on a curved breathing chest; the quadric
   patch within $r_{\mathrm{patch}}$; tangent plane and normal; a tangential slide inheriting
   $\Delta z_{\mathrm{inh}}=\tfrac12\Delta\mathbf u^\top K\Delta\mathbf u$ (the $+10$ mm $x$ → $-5$ mm $z$ example);
   respiratory along-normal displacement absorbed by the force loop. (§2.3, §3.5.)
5. **Score-to-increment pipeline and one-vs-two-DOF budget sharing.** Opposed pair → net $c_i$ → raw $r_i$ → shared
   trust-region clip → gated increment → surface projection → desired pose; beside it, $0.7$ in one DOF vs $0.7$ in
   two DOF rescaled to the same combined radius. (§3.)
6. **Budget gate curves.** $h(Q)$ concave, decreasing to a nonzero floor with the knee near $Q=1$; $m_u(\mathbf u)$
   floored exponential decay; $w(\mathcal H)$ geometric stair-step down on failures and recovery on accepts. (§3.4.)
7. **Normal-force decomposition and the admittance loop with adaptive reference.** Wrench rotated to base and
   projected onto $\hat{\mathbf n}$; the constant-vs-adaptive split where $\Delta F$ shifts $F_n^\star$ through the
   permission gates; the $\Delta z_{\max}$, $\dot F_{\max}$, $F_{\max}$ backstops marked. (§4.)
8. **Stiffness scheduling across a rib.** Probe sliding from compliant intercostal to stiff rib: $\hat k_{\mathrm{local}}$
   rising, scheduled gain falling, the per-cycle clip switching from $\Delta z_{\max}$ to $\dot F_{\max}/\hat k_{\mathrm{local}}$,
   and the suppressed force overshoot versus an unscheduled fixed-gain trace. (§4.3, §4.4.)
9. **C2 discrimination decision map.** Routing on (coupling/degradation type) × (measured $F_n$ vs $F_{\mathrm{base}}$)
   × (recent pose action): gel-loss → press-or-request-gel; off-window → re-steer pose; penetration-limit → handoff;
   ambiguous → hold and let $\Delta Q$ adjudicate. (§4.6, §5.4.)
10. **Input role map and the trust-region step cycle.** Every input routed into DRIVE / GATE / INFORM-STOP /
    PROJECT lanes, converging on one bounded increment plus one force action; the seven-step cycle with the three
    stop exits and the supervisor gate. (§5.)
11. **Fused reliability vs ensemble uncertainty.** A 2×2 (image confidence × fused reliability) showing only the
    high/high cell permits a step, and a confident image over a de-seated probe is blocked. (§5.1.)
12. **Two-arm single difference.** Identical engine pipelines for integrated vs pose-only, every block shaded
    "shared" except the one node $F_n^\star=\mathrm{clip}(F_{\mathrm{base}}+\Delta F)$ vs $F_n^\star\equiv F_{\mathrm{base}}$. (§5.5.)
13. **Perception model dataflow.** ResNet backbone over a $K$-frame window → mean pool → $\bar{\boldsymbol\phi}$ to
    the image-only view/degradation heads; FiLM(target) → $\boldsymbol\psi$ to the adequacy/direction heads; the
    broken edge from target to the view head (the leakage firewall); outputs as the five locked groups. (§6.1.)
14. **Leakage-free patient-level split and safe-vs-unsafe augmentation.** Patients as the atomic split unit, cross-
    corpus identity reconciliation, held-out test touched once; beside it, an A4C frame under safe transforms vs a
    forbidden lateral flip that swaps chamber laterality. (§6.2.)
15. **Three-barrier jump filter and the verdict state diagram.** A score jump stopped by temporal, epistemic, and
    physical barriers in series; the verdict states ACT/HOLD/UNLOAD/RETRACT/SAFETY-STOP/HANDOFF with triggers and
    which preserve vs break contact; a force-ramp-under-cap inset for the thick-chest case. (§7.)

---

## 10. Consolidated parameter table (all placeholders, one source)

Every numeric value is a **placeholder** to be set from literature or experiment (chiefly the Aim-1 operating
curves), never asserted as measured. Collected here so they are set once and consistently; the proposal's `02` §8
requirements table should draw its numbers from this list. ($D=2048$, $f_{\mathrm{acq}}$, and the dataset list are
*not* placeholders in this sense — they are architectural or device facts.)

| Symbol | Role | Source to set it |
|---|---|---|
| $Q^\star$ | Attainment/maintenance threshold on $Q$ | Aim-1 curve relating $Q$ to blinded two-reader adequacy |
| $T_{\mathrm{dwell}}$ | Dwell $Q\ge Q^\star$ must hold for attainment | Aim-1 stability; cardiac-cycle literature |
| $u_{\max}$ | Hard uncertainty cutoff (image step suppressed) | Aim-1 uncertainty calibration |
| $d_{\mathrm{quiet}}$ | Direction-score quiescence bound at attainment | Aim-1 pose-response near optimum |
| $\epsilon_Q$ | Minimum meaningful $\Delta Q$ (accept/reject) | Aim-1 stability noise floor |
| $a_{\mathrm{floor}}$ | Adequacy clip before the geometric mean (tames $Q$ sensitivity) | Aim-1 $Q$-calibration |
| $L,\Theta$ | Per-DOF translation/rotation caps | Aim-1 pose-response envelope; $\tfrac12\kappa_{\max}L^2\le\Delta z_{\max}$ |
| $\delta^{\mathrm T}_{\max},\delta^{\mathrm R}_{\max}$ | Trust-region ceilings, $\le\min(L,r_{\mathrm{patch}},\sqrt{2\Delta z_{\max}/\kappa_{\max}})$ and $\le\Theta$ | derived from caps, patch, force bound |
| $h_{\min},\gamma$ | Anti-overshoot floor and concavity exponent ($\gamma\in(0,1)$) | Aim-1 tuning |
| $\lambda_u,m_{\min}$ | Uncertainty-gate sensitivity and floor | Aim-1 tuning |
| $a,w_{\min},c_\omega$ | History-gate base, floor, oscillation weight | bench tuning |
| $N_{\mathrm{act}},c_{\min},\vartheta$ | Persistence count, min net-score, direction-agreement angle | Aim-1 latency/stability |
| $N_{\mathrm{noimp}}$ | Non-improving updates before handoff | bench tuning |
| $\alpha_{\max},\ell_{\max}$ | Frame-age and loop-latency limits | Aim-1/Aim-2 latency budget |
| $\Delta_{\mathrm{settle}}$ | Post-step mechanical/acoustic settling margin | Aim-2 bench |
| $F_{\mathrm{base}},F_{\min},F_{\max}$ | Baseline / hard force band | obstetric-probe-force literature [17]; per-stage envelope |
| $\dot F_{\max}$ | Force-rate cap (C4) | contact-safety literature; phantom |
| $b,k_f,\kappa$ | Admittance damping/gain; bandwidth, $\kappa\in(0,1)$ | Aim-1 contact-dynamics characterization |
| $k_{f,\min},k_{f,\max},\Delta z_{\max}$ | Gain clip and per-cycle normal step bound | bench |
| $z_{\mathrm{exc}}$ | Stiffness-estimate excitation floor | bench |
| $g_F,g_{\Delta F}$ | Force-error→pseudo-score scale; adaptive-force gain | bench |
| $\lambda_{\mathrm{IK}},\mu_{\min}$ | IK damping; manipulability floor | manipulator datasheet |
| $\mathbf q_{\min/\max},\dot{\mathbf q}_{\max},v_{\max},\omega_{\max},\mathcal W$ | Joint/velocity/workspace limits | manipulator datasheet; clinical envelope |
| $r_{\mathrm{patch}},M$ | Patch validity radius; fit-window length | bench; anatomy (one intercostal span) |
| $K,N$ | Frame-window length; ensemble size | Aim-1 latency-vs-stability / latency budget |

---

## 11. Bounded open list

Everything in the body is committed. Only three decisions are genuinely outside what this layer can settle, because
they depend on hardware, data access, or scope that only the advisor/IRB can set. They are returned as questions;
each has a stated default so work is not blocked.

1. **Manipulator and force-sensing hardware (DOF, redundancy, control rate).** The design is written for a 6-DOF
   serial arm with a wrist force/torque sensor and a damped-Jacobian resolver. The specific robot and sensor fix the
   joint/velocity/manipulability limits, whether 7-DOF redundancy is available (which would let the manipulability
   floor be served by null-space motion rather than by rejecting steps), and the achievable force-loop rate that the
   "faster inner loop" assumption rests on. *Default if unspecified:* a 6-DOF collaborative arm with wrist F/T at a
   force-loop rate well above 10 Hz, joint-torque estimation as a fallback for the wrench.
2. **PSAX data sufficiency, hence two-view vs three-view scope.** Whether the public corpora plus a feasible
   blinded-annotation budget yield enough mid-papillary PSAX adequacy and direction labels to train and qualify the
   PSAX signal is a data-access question this design cannot answer. The pre-specified PLAX$+$A4C fallback is wired in
   and fires on the existing expert-agreement / pose-response criteria. *Default:* proceed three-view, hold the
   two-view fallback ready.
3. **The clinical force-safety envelope for healthy-volunteer use ($F_{\mathrm{base}},F_{\max},\dot F_{\max}$).** No
   validated transthoracic contact-force limit exists; the volunteer envelope must come from the advisor/IRB and
   possibly a pilot measurement, anchored conservatively to the obstetric-probe-force literature [17]. The control
   law is agnostic to the exact numbers — it only needs a band — but the band itself is a clinical/scope decision.
   *Default:* the conservative literature-anchored band used for the phantom stage, tightened for volunteers under
   IRB guidance.

---

*End of design-resolution document. It commits the runtime control layer — the view-quality index $Q$ and the
twelve-direction trust-region step engine, the bounded local surface patch, the gain-scheduled normal-force
admittance with adaptive reference, the supervised multi-head ResNet ensemble, and the conservative-by-default
safety supervisor — as one internally consistent loop, with every committee technical concern answered by a
structural mechanism rather than an assertion, and feeds directly into the revision of `04` and the expansion of
`02`'s control, force, safety, and validation sections.*





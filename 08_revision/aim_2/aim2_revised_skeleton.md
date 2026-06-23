# Aim 2 Revised Skeleton (build scaffold)

**What this is.** The structural scaffold for the revised Aim 2. Each section lists the content
to write, where it comes from, and which committee concern it answers. Write prose into this; do
not treat the bullets as final wording. No em-dashes anywhere.

**The load-bearing ideas Aim 2 inherits and must make legible.**
- **The hybrid 5+1 DOF split (locked given).** The probe has six pose degrees of freedom (DOF).
  Five (two in-face translations plus all three rotations) are image-guided through one bounded
  pose step. The sixth, the probe-face normal into tissue, is force-controlled. Plus one scalar
  normal-force reference. This resolves the committee's "eight free parameters" guess into five
  image-guided pose DOF, one force-controlled normal axis, and one force reference.
- **Propose, never commit.** The machine-learning signal may propose a direction and inform
  gates, but motion commits only after a bounded, reversible physical step validated by a
  measured change in the view-quality index Q. This is Aim 2's controller-side and safety-side
  share of the predictability answer; Aim 1 holds the perception-side share.
- **The primary contrast.** The integrated and pose-only arms share the entire control engine and
  differ in one node only: whether Q, through the bounded adaptive-force law, may modulate the
  normal-force reference.
- **Anti-overshoot and hybrid force/motion.** The shrinking trust-region budget, the force-rate
  and absolute force caps, and the stability constant below one are the overshoot story. The
  force-on-the-normal-axis, image-on-the-tangent-plane split is the hybrid story. Both are direct
  committee asks.

**Tag key.**
`[cur: ...]` content already in the current Aim 2 draft (reuse / adapt).
`[pull: X]` source is pull-list cluster X (A through J).
`[cmte: TAG]` answers a committee concern, using the pull-list tags
(FB, KIN, ADAPT, OVER, OWGL, PRED, HYB, METRIC, OP, LANG).

**Inheritance marker.** `[A1-given]` flags an Aim 1 output that Aim 2 consumes as a locked given:
reference it, do not re-derive it. Aim 1 internals (the CNN, ResNet backbone, FiLM, ensemble,
datasets, splits, preprocessing, augmentation, transfer learning, label procedure) are never
restated here.

---

## At-a-glance: committee concern -> where it now lives

| Committee concern (pull-list tag) | Where it is answered in revised Aim 2 |
|---|---|
| Eight free parameters resolved; how the image signal drives position, orientation, and force `[FB]` | D1 (the 5+1 DOF accounting), D5 (input role map) |
| Arm kinematics, force-sensor integration, derivative-free optimization on a static phantom `[KIN]` | D1 (forward and damped inverse kinematics, wrench decomposition, derivative-free trust-region search named) |
| Adaptive control law for changing chest-wall stiffness; couple and decouple compliance and force `[ADAPT]` | D4 (gain-scheduled admittance, online stiffness estimate, the coupling interleave) |
| Hybrid force/motion control (force on the normal axis, image on the tangent plane) `[HYB]` | D1 (the split), D4 (the force law on the normal axis) |
| Preventing overshoot of the acoustic window and of unsafe contact force `[OVER]` | D3 (image-axis budget shrinks near attainment), D4 (force-rate and absolute caps, stability constant below one), D1 (near-singularity floor) |
| Off-window vs gel-loss vs penetration (thick chest / high BMI) discrimination `[OWGL]` | D4 ("when the force loop should not press") |
| Predictability of a jump-prone ML signal once it is closing the loop `[PRED]` | D6 (propose-never-commit, three pre-step barriers, verdict states, residual-risk statement); gates also appear in D3 and D5 |
| Surface elasticity differences across chest, ribs, and intercostal spaces in the force algorithm `[ADAPT] [KIN]` | D2 (local surface model, rib-edge handling), D4 (stiffness schedule across rib vs intercostal) |
| Target metrics driven by intended use, with ranges, literature-anchored `[METRIC]` | woven through D1 to D6 and consolidated in Expected outcomes |
| The operator's functional role in the semi-automatic system `[OP]` | woven into D5 (near-window placement, final authority, cause-tagged handoff); not its own section |
| Dense, jargon-heavy language; define specialized terms `[LANG]` | "Terms to define" list at end; flagged inline with `[cmte: LANG]` |
| Use real figures / own designs, self-contained captions | "Figures to add" list at end |

**What is deliberately not in Aim 2 (noted so it is not lost, and not crammed in).**
- The **cost-efficiency**, **alternative-imaging-modality**, and **long-term-benefit-versus-
  short-term-cost** questions live in **Significance / Problem statement**, not Aim 2.
- The **semi-automatic-versus-fully-automatic comparison** and its **cost/benefit** argument also
  live in **Significance**. Only the operator's functional role is an Aim 2 item, and it is woven
  into D5.
- **Database non-uniformity, missing image-quality labels in some corpora, the quality-label
  generation procedure, and cross-device preprocessing** are answered in **Aim 1** and inherited
  here as a given. Aim 2 references the qualified signal; it does not re-open dataset questions.
- **Aim 3 material** (respiratory dynamics, the motion phantom and disturbance stack, view
  maintenance and recovery, survival-analysis endpoints, the volunteer stage) stays out.

---

## Section map (new Aim 2 structure)

1. Title and opening framing
2. Rationale
3. Design and methods
   - D1. The arm and its sensing: the hybrid 5+1 split, kinematics, force sensing
   - D2. The bounded local surface model
   - D3. Image-guided motion and anti-overshoot
   - D4. Adaptive force control on the normal axis (and when not to press)
   - D5. Controller integration and the primary contrast (operator role woven in)
   - D6. Predictability and safety of the ML signal in the loop
4. Expected outcomes
5. Potential problems and alternatives
6. Rigor

`[skeleton note: this is six methods subsections, matching the pull-list grouping. D5 carries
both the control-integration mechanism and the experimental contrast (the four arms, matched
blocks). If D5 runs dense once written, split the experimental-protocol piece (arms, blocks,
counts) into a short D7 and leave D5 as the integration mechanism. Decide once the prose exists.]`

---

## 1. Title and opening framing

**Title.** Keep the current sense: "Test whether bounded image-guided force-pose control can
reliably and efficiently attain diagnostic-quality selected TTE views." Consider a plainer gloss
for the reader. `[cur: title] [cmte: LANG]`

**Opening paragraph, write to cover:**
- Aim 2 couples the qualified Aim 1 signal to bounded derivative-free pose refinement and adaptive
  force-pose control, and tests whether they attain a diagnostic-quality selected view. `[cur: intro] [pull: scope]`
- **Scope boundary stated up front:** static phantom, **attainment only**. View maintenance,
  recovery, applied disturbances, the motion phantom, and the volunteer stage are **Aim 3** and
  are out of this aim. `[pull: scope]`
- The probe's free parameters resolve as **five image-guided pose DOF, one force-controlled
  normal axis, and one normal-force reference** (the real count behind the committee's "eight").
  State the split here, before any control law. `[pull: A, structural] [cmte: FB]`
- The primary contrast is **integrated control versus pose-only image feedback**; the two no-image
  arms (open-loop scripted scanning, force-only stabilization) are floor references. `[cur: intro] [pull: G]`
- The qualified signal drives control; **blinded expert review, not the signal, judges diagnostic
  adequacy**. This separation holds proposal-wide. `[cur: intro]`

---

## 2. Rationale

**Write to cover:**
- Diagnostic-quality acquisition requires co-regulating image quality, probe pose, and contact
  force; these have been shown individually, not coupled at runtime. The prediction is that the
  integrated loop, not pose or force alone, drives attainment. `[cur: rationale] [pull: scope]`
- A static cardiac phantom gives the repeatable trial structure attribution needs, with no
  breathing noise between a probe move and its re-imaged result, so the propose-then-measure cycle
  is at its cleanest. `[cur: rationale] [pull: B, G]`
- **The committee's predictability concern, controller-side share.** ML view and adequacy outputs
  are non-linear and can jump between frames. Aim 2's answer is not to claim the model is
  well-behaved but to **bound the consequences of any output**: the signal proposes, a measured Q
  change disposes. The perception-side share (calibration, the ensemble, the conjunctive Q) is
  Aim 1. `[pull: H] [cmte: PRED]`
- **Why coupling force matters even on a static phantom.** Pressing changes the chest-wall contour
  and shifts the optimal pose, so force and pose are genuinely coupled; spatial stiffness varies
  across ribs and intercostal spaces even with no motion. Aim 2 tests whether adaptive force
  coupling adds an attainment benefit over pose-only refinement. Force tracking of breathing is
  Aim 3. `[pull: E, scope] [cmte: ADAPT]`
- Field baseline for the pose-only arm: a prior cardiac robotic system reached roughly 78% A4C
  attainment from a randomized-start zone; the integrated arm must exceed the pose-only level by
  the pre-specified minimum meaningful difference. `[cur: rationale] [cmte: METRIC]`

---

## 3. Design and methods

### D1. The arm and its sensing: the hybrid 5+1 split, kinematics, force sensing

**Open with the DOF accounting, then the kinematics, then force sensing.**

- **The hybrid 5+1 split (state it first, it sets the DOF accounting before any control law).**
  Two in-face translations plus all three rotations (five DOF) are image-guided through one
  bounded pose step; the probe-face normal into tissue is force-controlled; one scalar normal-
  force reference completes the set. Image evidence never sets a depth on the normal axis.
  `[pull: A, structural] [cmte: FB, HYB]`
- **Manipulator.** A six-DOF serial collaborative arm holds the probe. The committed default is
  six DOF; a seven-DOF redundant arm is an open option (see Open decisions), where the extra joint
  would serve the near-singularity floor by internal motion rather than by rejecting a step.
  `[pull: A] [cmte: KIN]`
- **Force sensing.** A wrist force/torque sensor reports the compensated contact wrench (the
  combined force and torque at the wrist), with joint-torque estimation as a fallback wrench
  source. The force loop runs well above the roughly 10 Hz image loop, so it is the faster,
  higher-priority inner loop. Define "wrench" plainly. `[cur: wrench sensing] [pull: A] [cmte: KIN, HYB, LANG]`
- **Five frames carry the design.** A fixed world/base frame; a wrist sensor frame where the
  wrench is reported; a probe (imaging) frame with axes in the imaging plane, in-face
  perpendicular, and the outward face normal into tissue; a contact frame at the contact point
  with its normal along the local surface; and internal link frames inside the kinematics. Define
  "probe-frame axes" and "surface normal" plainly. `[pull: B] [cmte: KIN, LANG]`
- **Forward kinematics.** Forward kinematics is the map from joint angles to end-effector pose; a
  fixed sensor-to-probe calibration, found once, yields the probe's position and orientation in
  the world on every update. Define "forward kinematics" plainly. `[pull: B] [cmte: KIN, LANG]`
- **Differential damped inverse kinematics (the local-step-to-joints path).** Because every step
  is small and bounded, a desired probe-frame step is resolved into joint commands differentially
  through the geometric Jacobian (the matrix relating joint motion to end-effector motion) and its
  damped pseudo-inverse. The fixed probe-to-sensor calibration is undone first, since kinematics
  solves at the wrist while the controller commands the probe. Define "Jacobian" and "damped
  pseudo-inverse" plainly. `[cur: inverse kinematics] [pull: B] [cmte: KIN, LANG]`
- **Why the damping is load-bearing (a kinematic overshoot mechanism).** Near a singularity (a
  pose where the arm loses the ability to move freely in some direction), an undamped inverse
  turns a small commanded step into a large joint motion, exactly how an ML-driven step could
  become an overshoot. The damping keeps joint rates bounded, trading a little tracking accuracy
  for conditioning. Define "manipulability / singularity" plainly. `[pull: B] [cmte: OVER, KIN, LANG]`
- **Near-singularity floor.** A manipulability measure gauges distance from a singular
  configuration; a command that would drive it below a floor is rejected and routed to the
  shrink-and-reverse or hold branch (see D5, D6), so no near-singular case is left unrouted.
  `[pull: B] [cmte: OVER, KIN]`
- **Force-sensor integration (decomposing the wrench).** The sensor wrench is rotated into the
  base frame so force and the estimated surface normal share one frame, then decomposed into a
  **normal (compression) force** along the surface normal and a **tangential (in-surface) force**.
  The normal force is the scalar the loop regulates; the tangential force is a contact-stability
  witness only and is never regulated. One sign convention is used everywhere: the outward normal
  points from tissue toward the probe, so "press" means moving along the inward normal.
  `[pull: B] [cmte: KIN, FB]`
- **The derivative-free optimization algorithm, named.** The controller never computes an analytic
  gradient of image quality over pose. It treats the Aim 1 direction scores as a **learned
  surrogate gradient** (a learned estimate of which way to move), takes one small bounded probe-
  frame step, re-images, and validates by the measured change in Q. This is derivative-free trust-
  region search; the full cycle is in D5. Define "derivative-free / surrogate gradient" plainly.
  `[cur: derivative-free search] [pull: B, G] [cmte: KIN, FB, LANG]`
- **Hardware and scope.** A commercial static adult TTE training phantom whose chest-wall and rib
  geometry partially constrains the acoustic window and yields expert-gradable standard views. The
  robot does bounded fine refinement inside a local neighborhood of a known-good window; it
  performs no global chest search and builds no chest model. The approach into the neighborhood is
  a scripted geometric move onto the known surface. Standing limits hold: no autonomous diagnosis,
  no sonographer replacement, no clinical deployment. `[cur: phantom] [pull: A] [cmte: OP]`
- **Force-safety envelope (parameters, marked by source).** A hard force band, a force-rate cap
  (the maximum change in normal force per unit time), and a baseline normal-force reference are
  committed up front. No validated transthoracic contact-force limit exists, so the band is
  anchored conservatively to obstetric-probe-force literature for the phantom stage and tightened
  per stage; the control law only needs a band, not an exact value. A breach of the upper force
  limit is a hard safety-stop. `[cur: force cap] [pull: A, J] [cmte: OVER, METRIC]`
- **Inherited and datasheet parameters here.** Per-DOF caps and the qualified operating point are
  `[A1-given]` (see D3). Inverse-kinematics damping, the manipulability floor, and the joint,
  velocity, and workspace limits are set from the **manipulator datasheet**. The force band is
  **literature-anchored**. `[pull: J] [cmte: METRIC]`

`[Figure B (kinematics and frames) belongs here.]` `[cmte: FIG]`

### D2. The bounded local surface model

**Write to cover:**
- **No global chest model; only the touched spot.** A global chest mesh is rejected: it would
  demand a registration subsystem the image-only signal does not provide and would claim a chest
  model the scope forbids. The probe touches one contiguous spot, and only that spot is modeled.
  This is the direct answer to "differences in surface elasticity across the chest were not
  considered": the controller carries a local surface description, not an assumption. `[pull: C] [cmte: KIN, ADAPT]`
- **The bounded local surface patch.** A point-normal-curvature description valid within a few
  centimeters of contact: the contact point, the outward surface normal, a small local curvature
  form (how the surface bends in two directions), a validity radius, and a fit time. The compact
  interface the rest of the controller reads is a four-part tuple: outward normal, **tangent plane**
  (the flat plane touching the surface at the contact point), fit time, and a validity flag.
  Define "tangent plane" and "curvature" plainly. `[pull: C] [cmte: KIN, LANG]`
- **A probe-frame direction is not a world displacement.** A direction score names a probe-frame
  axis, not a Cartesian move. A translation maps to the world through the probe's current
  orientation; an orientation change is applied as a small rotation in the probe's own frame
  through the **exponential map** (the rule for turning a rotation vector into a rotation), with
  orientation carried so as to avoid gimbal lock. Define "exponential map" plainly.
  `[pull: C] [cmte: FB, KIN, LANG]`
- **A slide on a curved surface inherits a normal displacement.** Modeling the patch as a plane
  plus a curvature correction, a tangential slide carries an along-normal displacement set by the
  local curvature. This is the principled form of "a slide across a curved surface also moves the
  probe in and out": the amount follows from a measured local curvature, not an assumption.
  `[pull: C] [cmte: KIN, OVER]`
- **Seeding the patch at handoff.** At first contact there is one point and no slide history, so
  curvature cannot be fit yet; the patch is seeded conservatively. The initial normal is estimated
  from physics, not image content (at adequate contact the compensated force is dominated by the
  normal reaction), refined by the wrist-torque balance and regularized toward the probe-face
  axis. Curvature starts flat with inflated uncertainty, so steps stay small until slide data
  refine the fit. `[pull: C] [cmte: KIN]`
- **Keeping the patch current at no extra sensing cost.** As the probe slides, each new contact
  point and force-derived normal is a fresh surface sample; the patch is maintained by a recursive
  weighted least-squares fit over recent samples inside the validity radius. Curvature emerges once
  two or more non-collinear slide directions are visited. The patch learns local shape from motion
  already commanded. `[pull: C] [cmte: KIN]`
- **Validity flag and the rib edge (the spatial-stiffness case that is Aim 2, not Aim 3).** The
  validity flag drops when contact leaves the validity ball, when the fit residual or curvature
  uncertainty exceeds a bound (a rib step or fit breakdown), or when contact is lost. A rib edge
  violates bounded curvature; it is handled by inflating curvature and normal uncertainty and
  letting constant-force contact ride over it, with the online stiffness estimate (D4) flagging
  the stiff region. The patch does not model a global chest, an exact rib-step discontinuity,
  gross repositioning (which triggers handoff), or any tissue-internal deformation. `[pull: C] [cmte: KIN, OVER, ADAPT]`
- **Parameters here.** Patch validity radius and fit-window length are set by **Aim 2 bench
  characterization** (radius scaled to roughly one intercostal span). `[pull: J] [cmte: METRIC]`

### D3. Image-guided motion and anti-overshoot

**Write to cover:**
- **The five image DOF.** The image-guided set is the two in-face translations and the three
  rotations. The sixth axis, the face normal, is the force axis and is excluded here. `[pull: D] [cmte: FB]`
- **Net signed score per DOF.** The Aim 1 direction head `[A1-given]` emits each axis as an
  opposed plus/minus pair; each pair collapses to a net signed score (plus minus minus).
  Subtraction is the committed way to resolve contradictory evidence: an axis the model is torn
  about contributes nothing, a clean one-sided signal drives motion, and cancellation can only
  shrink a step, never inflate one, a monotonicity the overshoot bound relies on. `[pull: D] [cmte: FB, OVER]`
- **Raw increment and per-DOF caps (the literal answer to "what does a 0.7 mean in millimeters").**
  Each net score becomes a raw probe-frame increment equal to the net score times a per-DOF cap (a
  translation cap in millimeters, a rotation cap in degrees), so a single ungated DOF at full
  score moves exactly one cap. The caps are inherited from Aim 1's characterized pose-response
  envelope, the region where the direction scores are locally monotone, and are additionally
  constrained so one slide's inherited normal change stays absorbable in one force cycle.
  `[A1-given]` (reference, do not re-derive). `[cur: bounded moves] [pull: D] [cmte: FB, OVER, METRIC]`
- **The shared trust-region budget (why 0.7 in two DOF is not 0.7 in one).** If each DOF spent its
  own cap, a moderate score in several DOF would command a near-full-cap diagonal slide growing
  with the number of firing DOF, the dramatic combined move the committee feared. Instead the
  combined multi-DOF step must fit inside one **trust region** (the bounded neighborhood of the
  current pose within which the learned direction is trusted before re-imaging); if the raw step
  exceeds the radius, the whole step scales down uniformly, preserving direction. Translation and
  rotation use separate radii. Define "trust region" plainly. `[cur: bounded local search] [pull: D] [cmte: FB, OVER, LANG]`
- **Three multiplicative budget gates, each floored so the step is bounded but never frozen.** The
  radii contract toward a floor by the product of three independent gates:
  - **View-quality gate (the anti-overshoot mechanism on the image axes).** As the view improves,
    a large step risks overshooting the optimum, so the budget shrinks near attainment without
    freezing. The gate is shaped so the budget stays large while the view is poor and contracts
    sharply only as Q approaches attainment, concentrating the contraction exactly where overshoot
    matters. `[pull: D] [cmte: OVER, FB]`
  - **Uncertainty gate.** When the Aim 1 ensemble disagrees `[A1-given]`, the proposed direction is
    less trustworthy, so the radius shrinks, driven by the single most unreliable relevant
    uncertainty channel and floored. This is the graded, in-band half of the predictability
    answer: a jump-prone output cannot command a large step exactly when the ensemble flags it
    unreliable. `[pull: D] [cmte: PRED]`
  - **History gate.** After a rejected step or oscillation, a smaller step is warranted, so the
    radius contracts with the count of consecutive failures and relaxes after a clean accept. This
    prevents full-amplitude thrashing. `[pull: D] [cmte: PRED, OVER]`
- **Surface projection (execute the slide the model intended, on the real curved surface).** The
  direction head was trained as if the chest were flat, so a slide it believes preserves contact
  would lift off or dig in on a curved surface. The gated slide is mapped to the world, then the
  patch supplies the along-normal correction analytically (from D2), so the executed pose follows
  the curve and contact is preserved while, in the image plane, the move still looks like the pure
  slide the model intended. The slide stays inside the patch validity radius, so the projection
  never extrapolates. `[pull: D] [cmte: KIN, OVER]`
- **Orientation re-referencing.** Orientation suffers the same flat-plane fallacy, so the probe
  axis is first re-aligned to the local surface normal by the shortest rotation, then the model's
  gated tilt is applied as a small relative rotation. The re-reference is bounded; it corrects
  only the small curvature change across one budgeted slide, so it cannot become a large
  unrequested rotation. `[pull: D] [cmte: OVER, KIN]`
- **Composition.** The projected translation and re-referenced orientation compose into a desired
  world pose, which goes to the damped inverse kinematics (D1) and the safety supervisor (D6). No
  gradient of Q over pose is ever computed; this stage only transforms and bounds the proposed
  direction. `[pull: D] [cmte: FB, KIN]`
- **Parameters here.** Per-DOF caps, the uncertainty cutoff, the minimum meaningful Q change, and
  the quiescence bound at attainment are `[A1-given]`. The trust-region ceilings are **Aim 2
  derived** (each radius no larger than the per-DOF cap, the patch validity radius, the curvature-
  and-force bound, and the rotation cap). The anti-overshoot floor and concavity exponent, the
  uncertainty-gate constants, and the persistence settings come from **Aim 1 tuning**; the
  history-gate constants from **bench**. `[pull: J] [cmte: METRIC]`

`[Figure C, panel 1 (trust-region budget shrinking near attainment) belongs here.]` `[cmte: FIG]`

### D4. Adaptive force control on the normal axis (and when not to press)

**Write to cover:**
- **Force, not position, on the normal axis (the hybrid split, restated for the force law).** The
  normal axis is held to a force, not a depth, so one setpoint gives safe, repeatable contact
  across tissues of different stiffness without commanding an unsafe depth on a stiff region. This
  is the hybrid force/motion control the committee suggested by name: regulate normal force for
  acoustic-coupling safety while the image-derived signal controls pose along the tangent plane to
  find the window. `[pull: E] [cmte: HYB, FB]`
- **Constant-force regulation by admittance control.** Admittance control is a law in which a
  measured force error produces a commanded motion: per cycle, the commanded normal motion is a
  gain times the force error (reference minus measured), saturated at a per-cycle bound. If the
  surface pushes into the probe the law retracts; if it falls away the law presses. The per-cycle
  saturation is a hard backstop independent of the gain. Define "admittance control" plainly.
  `[cur: compliance control] [pull: E] [cmte: ADAPT, LANG]`
- **The explicit no-overshoot condition (a stated inequality, not "use a lower gain").** On tissue
  of a given stiffness, the force error shrinks each cycle by a factor set by the product of the
  force gain and the stiffness. The schedule holds that product at a constant **stability constant
  below one**, which makes the force loop converge without oscillation. The entire force-overshoot
  guarantee reduces to that one committed condition. `[pull: E] [cmte: OVER, ADAPT]`
- **The adaptive law for changing chest-wall stiffness (the committee's stiffness ask).** Stiffness
  is force per unit displacement. A fixed gain that is well-damped on soft intercostal tissue
  overshoots force on a stiff rib, because the same normal step makes a larger force change. The
  local effective stiffness is **estimated online from the loop's own force-displacement data by
  recursive least squares, with no separate probing motion**. The identifiability guard is load-
  bearing: at constant-force steady state both force change and displacement change go to zero, so
  the ratio is ill-conditioned exactly when the probe is well-regulated; the estimate is therefore
  updated only when displacement excitation is adequate, holds its last valid value otherwise, and
  is seeded stiff (low gain) until the first valid estimate. The gain is scheduled inversely to the
  estimate and clipped to a range, so on stiff tissue the gain drops and the step shrinks
  (overshoot suppressed) and on soft tissue the gain rises so contact re-establishes promptly,
  while the stability constant below one keeps the loop non-oscillatory across the range. A high or
  rapidly rising stiffness estimate is also reported to the patch (D2) to inflate local curvature
  uncertainty, since a stiffness step is the signature of a rib edge the geometry fit alone may
  miss. `[pull: E] [cmte: ADAPT, OVER]`
- **Coupling and decoupling compliance and applied force (the committee's coupling question,
  answered directly).** Pressing harder changes the chest contour and shifts the optimal pose, so
  force and pose are genuinely coupled. **Decoupling** comes from the hybrid split and the two-rate
  loops (force on the normal axis, image on the tangent plane). **Controlled coupling** comes from
  a bounded interleave in time, not from pretending the coupling away: a force change is rate-
  limited and bounded, so the contact and window it shifts move slowly and by a bounded amount per
  cycle; that shift appears as a Q change the image loop re-steers within its normal cadence, and
  the patch is re-fit because the contact moved. Keeping the force-rate cap small keeps the induced
  pose shift per cycle inside one trust-region step, so the system runs as a slow adjust-force-
  then-re-steer interleave rather than two controllers fighting the same instant. `[pull: E] [cmte: ADAPT, OVER]`
- **The bounded, evidence-gated force reference (how the image signal reaches the force axis
  without entering the model).** In the integrated arm the reference is bounded-adjustable: the
  reference equals the baseline plus an increment, clipped to the hard band. The clip is
  structural, not cosmetic; no fusion logic, however the model behaves, can drive the reference
  outside the preset safe band. The increment is upward-only, proportional to the coupling-
  degradation evidence times the measured under-press, clipped to the headroom below the ceiling,
  and active only under a permission predicate: coupling is the impairment, the probe is under-
  pressed, contact is stable, and degradation uncertainty is not high. This is the exact mechanism
  by which image evidence reaches the normal axis. `[cur: force modulation] [pull: E] [cmte: FB, HYB]`
- **When the force loop should not press (off-window vs gel-loss vs penetration, the committee's
  direct question). The model cannot tell these apart from pixels, so the discrimination is a
  fusion the controller owns**, using three inputs: the image coupling-degradation evidence, the
  measured normal force (the variable the model structurally cannot see), and the recent action
  history. `[pull: F] [cmte: OWGL, FB]`
  - **Gel / coupling loss:** coupling evidence high, normal force already adequate, broad near-
    surface signal loss, no recent pose move before the drop. Route: one small bounded press if
    there is force headroom, else a gel request and operator handoff; do not keep pressing. `[pull: F] [cmte: OWGL]`
  - **Off-window:** a Q or adequacy drop following a pose change or window drift, degradation not
    coupling-dominated, direction scores informative. Route: re-steer pose; do not add force. `[pull: F] [cmte: OWGL]`
  - **Penetration (the thick-chest / high-BMI attenuation case):** penetration evidence high at
    adequate force and on-window is **not force-remediable** (depth, focus, and frequency are not
    actuated DOF here), so pressing harder does not buy penetration; it lowers confidence in Q and,
    if it persists, routes to handoff. This is the honest answer to the attenuation half of the
    overshoot concern: the system does not chase an attenuation problem with force. `[pull: F] [cmte: OWGL, OVER]`
  - **The ambiguous case holds rather than guesses:** on conflicting evidence the controller holds
    force at baseline, makes no push, and lets the pose loop's measured Q change adjudicate,
    escalating to handoff if non-improvement persists. The "no recent pose move" test uses a
    defined lookback reconciled with frame age and step cadence, so the temporal attribution is
    computed, not assumed. `[pull: F] [cmte: OWGL, PRED]`
- **The reconciled overshoot caps on the normal axis.** Two limits bound the normal axis, and on a
  stiff chest the gentler one must bind: the commanded per-cycle normal motion is clipped by the
  smaller of the position saturation and the force-rate cap divided by the local stiffness
  estimate, so a step that would exceed the force-rate limit on stiff tissue is shortened. With the
  absolute force ceiling (whose breach is a safety-stop), the temptation to press harder on a thick
  or stiff chest becomes a slow, bounded, reversible ramp under a hard ceiling, never a lunge.
  Overshoot prevention rests on three independent layers (the stability constant below one, the
  per-cycle saturation, and the force-rate plus absolute caps), none depending on the stiffness
  estimate being exactly right. `[pull: E] [cmte: OVER, ADAPT]`
- **Stale-normal fallback.** When the normal estimate is stale or low-confidence, the force loop
  falls back to regulating along the probe-face axis (a safe substitute, since at adequate contact
  that axis nearly equals the normal) and flags the fallback to the supervisor. `[pull: E] [cmte: OVER]`
- **Parameters here.** Admittance damping and gain and the stability constant come from **Aim 1
  contact-dynamics characterization**; the gain clip, the per-cycle normal step bound, the
  stiffness-estimate excitation floor, and the force-error-to-pseudo-score and adaptive-force gains
  from **bench**; the force band and force-rate cap are **literature-anchored** and tightened per
  stage. `[pull: J] [cmte: METRIC]`

`[Figure C, panel 2 (stiffness scheduling across a rib) belongs here.]` `[cmte: FIG]`

### D5. Controller integration and the primary contrast

**Write to cover the fused state, the input role map, the cycle, the two arms, and the operator
role woven through. Keep it brief.**

- **The fused state.** Each update the controller assembles the image-only packet `[A1-given]`,
  the probe pose, the joints, the base-frame wrench, the contact four-tuple, the recent action-
  response history, and a fused reliability vector. Fusion is interpretive, not concatenation: it
  aligns the streams in time, checks mutual consistency, and produces the reliability vector. `[pull: G] [cmte: FB]`
- **Temporal alignment (so an image change is credited to the right motion).** A packet older than
  a limit is stale and cannot commit a step (the force loop still runs). A step is evaluated only
  across packets that bracket a quiet interval on the five image DOF, with the post-step frame read
  only after a mechanical and acoustic settling margin, so a pre-motion frame cannot masquerade as
  a post-motion one. On a static phantom this bracketing is at its cleanest. `[pull: G] [cmte: FB, PRED]`
- **Fused reliability versus model uncertainty (a deliberate separation).** Fused reliability
  answers what the model cannot, since the model never sees force or pose: is the combined
  physical-plus-image picture coherent and timely enough to act on? It is a small vector of bounded
  gauges (contact stability, sensor consistency between the force-derived and geometry normals, and
  alignment reliability). Fused reliability and the Aim 1 ensemble uncertainty gauge different
  failure modes and are combined conjunctively, never traded off: a perfectly confident packet over
  a probe that has lost seating must not be acted on. Define "fused reliability" plainly. `[pull: G] [cmte: PRED, FB, LANG]`
- **The input role map (the explicit answer to how the signal drives the free parameters).** Every
  input has one role. **Drive (choose direction):** the unified twelve-direction set, the ten image
  scores plus two normal-axis force pseudo-scores; nothing else picks a direction. **Gate (scale or
  permit):** Q (anti-overshoot), the ensemble uncertainty, the fused reliability, the history, and
  the degradation evidence (actuator routing). **Inform stop:** Q, the uncertainty, the net
  direction magnitudes, and the force/contact band. **Project (shape geometry):** the contact
  tuple and the surface patch. View probabilities and adequacy never steer the probe; they enter
  only through Q, so a jumpy adequacy estimate cannot by itself move the probe. `[pull: G] [cmte: FB, PRED]`
- **The twelve-direction set and the report-only force axis.** The force loop synthesizes two
  normal-axis pseudo-scores from the force error (a "press" and a "retract," at most one nonzero),
  so the controller reasons over a uniform six-DOF vocabulary. But the force axis carries no cap,
  contributes nothing to the trust-region budget, is realized continuously by the faster force
  loop, and is excluded from the attainment quiescence test. The budget arithmetic governs only
  the five image DOF, exactly the DOF whose ML-driven steps need bounding. `[pull: G] [cmte: FB, HYB]`
- **The derivative-free trust-region cycle (the named algorithm, end to end).** One cycle: read
  and align (build the fused state, check reliability and frame freshness, else no commitment while
  the force loop continues); gate-check (form Q, the reliability, and the gated radii; route to
  handoff if the budget has collapsed with persistent non-improvement); propose (net scores, raw
  increment, budget-projected probe-frame step, record pre-step Q); gate through the supervisor
  (issue the command only on an ACT verdict); execute and settle (command the five-DOF step, hand
  the force reference to the inner loop, wait for the post-step timestamp and a quiet bracket);
  evaluate (read a clean post-step packet, compute the Q change); verdict (**accept** if Q rose by
  at least the minimum meaningful change, **reject** if negligible and shrink the next budget,
  **shrink-and-reverse** if Q fell and step back toward the pre-step pose). Because the verdict is
  keyed to a settled, measured Q change and not the raw model output, committed behavior is governed
  by a physical observation; the ML signal accelerates search but cannot move the probe anywhere the
  data does not confirm. The engine emits two coordinated actions per cycle: one validated five-DOF
  image step and one force reference for the always-on inner loop. `[cur: keep-if-raises search] [pull: G] [cmte: KIN, FB, PRED]`
- **Degradation routed once.** Degradation evidence does not drive direction and does not enter Q;
  it only routes which actuator responds, computed once and handed to the force loop and the
  supervisor, so the two actuators never fight over the same symptom. `[pull: G] [cmte: OWGL]`
- **The experimental contrast (the four arms).** Trials run in matched start-pose blocks: each
  block draws one randomized bounded start pose inside the Aim 1 capture basin `[A1-given]`, and
  all arms run from that same start so arm differences are not confounded by start difficulty. The
  **primary contrast is integrated versus pose-only image feedback**; the two no-image arms (open-
  loop scripted scanning, force-only stabilization) are floor references and cannot steer toward a
  view they did not start on. `[cur: four arms, matched blocks] [pull: G] [cmte: FB]`
- **The single-line difference between the two arms (center the experiment here).** The integrated
  and pose-only arms share the entire engine unchanged (same fused state, twelve-direction
  proposal, trust-region cycle, verdict, stop logic, and Q definition) and differ only in whether
  Q, through the bounded adaptive-force law (D4), may modulate the normal-force reference.
  Integrated: reference equals baseline plus the evidence-gated increment, clipped to the band.
  Pose-only: reference held at baseline. Holding everything else identical makes any measured
  attainment difference attributable to the force-coupling mechanism alone. `[cur: integration variable] [pull: G] [cmte: FB, HYB]`
- **The operator's functional role (woven in, not a separate section).** The operator selects the
  target view, applies gel, places and orients the probe near the acoustic window, and authorizes
  assistance; the robot then does bounded fine refinement within that neighborhood. The operator
  keeps **final authority at every update** (pause, takeover, terminate override every verdict; the
  supervisor can only be more conservative). **Handoff is a first-class, cause-tagged exit** when
  the bounded search stalls with high uncertainty, when it cannot make progress, or at a
  penetration limit at adequate force. This is the semi-automatic division this work targets: the
  operator owns gross window-finding and final authority, the robot owns contact-aware fine
  refinement and force regulation. `[cur: operator handoff] [pull: I] [cmte: OP]`
- **Parameters here.** The actuator-and-execution latency leg (from controller-ready signal to
  commanded actuation) and the post-step settling margin are **Aim 2 measured**; the frame-age and
  loop-latency limits come from the **Aim 1 / Aim 2 latency budget**; the non-improving-update count
  before handoff from **bench**. The capture basin and the qualified operating point are `[A1-given]`,
  re-confirmed on the phantom before use. `[cur: operating point re-confirmation] [pull: J] [cmte: METRIC]`

`[Figure A (control-loop block diagram with the hybrid split and the input role map) belongs here.]` `[cmte: FIG]`

### D6. Predictability and safety of the ML signal in the loop

**This is Aim 2's controller-side and safety-side share of the predictability answer. Write to
cover:**
- **The organizing principle: propose, never commit.** The model may propose a direction and inform
  gates but never commits a motion; commitment follows only a bounded, reversible physical step
  validated by a measured Q change, so a bad proposal costs at most one small, reversed step. `[pull: H] [cmte: PRED]`
- **Conservative by default.** The robot acts only on an affirmative ACT verdict, so a hung or
  silent supervisor produces no motion, only a held pose under the force loop. The governing rule
  is that **model uncertainty is not action validity**: a confident packet can still be rejected
  (stale frame, force near cap, communication loss), and an uncertain packet never silently
  produces a large move. `[pull: H] [cmte: PRED]`
- **Three independent barriers a jump must pass at once, none trusting the packet's value.** `[pull: H] [cmte: PRED, OVER]`
  - **Temporal (persistence and dwell):** no image step is proposed unless the net step direction
    has held for a set number of updates (defined on the whole direction vector, not a single
    axis), and attainment requires Q at or above its threshold sustained over a dwell, so a single
    Q spike cannot declare success. Filtering is on the evidence, never on the command magnitude.
  - **Epistemic (uncertainty gate and fused reliability):** high ensemble disagreement reduces
    autonomy two ways, a graded taper through the budget gate (D3) and a hard cutoff that suppresses
    the image step this update if any relevant uncertainty exceeds a ceiling (the force loop
    continues); separately, inadequate fused reliability blocks the move even when uncertainty is
    low. This is where "uncertainty is not validity" becomes operational.
  - **Physical (rate, magnitude, workspace caps):** even an accepted, persistent, confident
    direction is bounded before execution by the per-DOF caps, the shrinking trust-region budget,
    end-effector velocity caps, the force-rate and absolute force caps, and a workspace, joint-
    limit, and near-singularity check before kinematics.
- **Anti-thrash.** A rejected step contracts the budget; detected oscillation shrinks it sharply
  and, on recurrence, locks out the leading direction for a few updates; and after a set number of
  consecutive non-improving updates with persistent high uncertainty, the supervisor escalates to
  handoff rather than poking further. `[pull: H] [cmte: PRED, OP]`
- **Verdict states (the attainment-stage safety responses).** ACT (all gates pass; image step, if
  any, and the force loop both run, bounded). HOLD (image evidence unreliable or non-actionable but
  contact safe; the image controller is suspended while the force loop holds the reference; the
  default safe resting state where a brief stale-frame burst lands). UNLOAD (controlled reduction of
  force toward a light reference without breaking contact, before an inspection or gel request).
  RETRACT or SAFETY-STOP (controlled withdrawal along the outward normal, or an immediate halt, on
  force at or over the ceiling, an over-rate, a workspace or joint violation, or persistent
  staleness; force is ramped down, not dropped, to avoid a release transient). HANDOFF (authority
  returns to the operator with a stated cause). `[pull: H] [cmte: OVER, OP]`
  `[scope guard: phrase HANDOFF as "the bounded search cannot make progress," not "recovery
  fails," so it does not collide with the Aim 3 recovery-time endpoint.]`
- **Two load-bearing asymmetries.** The normal-force inner loop is never gated off by image
  uncertainty, because safe contact must always hold; only UNLOAD, RETRACT, and SAFETY-STOP touch
  it, and they only ramp force down. And the force loop is faster and higher priority than the image
  loop, so the image filters apply to the five image DOF while the force and force-rate caps apply
  to the normal axis continuously and independently. `[pull: H] [cmte: HYB, OVER]`
- **The residual risk, stated honestly (do not overclaim).** The three pre-step barriers defeat
  transient and uncertain jumps but not a persistent, confident, systematic model error: a
  correlated bias shared across ensemble members has low uncertainty and survives persistence. That
  case is caught only by the post-step Q-change reject or shrink-reverse, itself an ML-derived
  quantity, and ultimately by two backstops outside the ML signal: the blinded diagnostic-quality
  endpoint (a confident-but-wrong Q that holds is scored a control-proxy failure at independent
  reader review, never a silent success) and operator supervision with handoff. Predictability is
  achieved by bounding the consequences of any output and never letting the control proxy certify
  its own diagnostic success, not by claiming the model is well-behaved. `[pull: H] [cmte: PRED]`
- **Parameters here.** The hard uncertainty cutoff is `[A1-given]`. `[pull: J] [cmte: METRIC]`

`[Figure A and Figure C both carry pieces of this story; no separate predictability figure is
proposed, matching the proposal-stage preference for design over results figures.]`

---

## 4. Expected outcomes

**Write to cover:**
- **Primary endpoint:** attainment success rate, the fraction of trials reaching sustained
  attainment within the search-window cap. The integration benefit is declared only if the lower
  bound of the 95% confidence interval for the integrated-minus-pose-only difference exceeds a
  pre-specified minimum meaningful difference (10 percentage points, the smallest gain that would
  justify the added force-coupling complexity). `[cur: outcomes] [cmte: METRIC]`
- **Supporting efficiency contrast:** time-to-view against the same comparator. `[cur: outcomes]`
- **Diagnostic-quality guardrail:** blinded diagnostic-quality rate at attainment, counted as
  preserved only if the lower bound of its 95% confidence interval stays above a pre-specified
  negative margin (about -15 percentage points), read from the interval, not a powered equivalence
  test. Guards against trading quality for speed. `[cur: outcomes] [cmte: METRIC]`
- **Closing the loop-latency budget:** Aim 2 measures the actuator-and-execution latency leg here,
  from controller-ready signal to commanded actuation, completing the full-loop budget that Aim 1's
  sensor-to-signal half left open. `[cur: latency leg] [pull: J] [cmte: METRIC]`
- **Force-safety descriptors as a within-bounds constraint (not a non-inferiority test):** peak
  normal force, contact-force variance, and dwell within the force band. `[cur: outcomes] [pull: J] [cmte: METRIC, OVER]`
- **Secondary endpoints:** trial-to-trial repeatability and the contact-force descriptors above. `[cur: outcomes]`
- **Primary prediction:** image-guided pose refinement supports bounded attainment on a static
  phantom, with the integrated contrast deciding the force-coupling benefit. `[cur: outcomes]`

**Use-driven target metrics (the committee's "quantify and bound" ask).** Weave a compact table of
the values Aim 2 measures or decides; reference, do not re-tabulate, the Aim 1 inheritances.
`[pull: J] [cmte: METRIC]`

| Metric | Target / rule | Source |
|---|---|---|
| Actuator-and-execution latency leg | measured to close the full-loop budget | Aim 2 bench |
| Attainment success rate | integrated over pose-only, lower 95% bound clears +10 pp | Aim 2 experiment |
| Time-to-view | supporting efficiency contrast | Aim 2 experiment |
| Diagnostic-quality rate at attainment | lower 95% bound stays above -15 pp | Aim 2 experiment, blinded readers |
| Peak force, contact-force variance, dwell in band | within-bounds constraint | Aim 2 experiment; band literature-anchored |

`[Aim 1 inheritances referenced, not re-tabulated: the Q attainment threshold, the dwell, the hard
uncertainty cutoff, the direction-score quiescence bound, the minimum meaningful Q change, the
adequacy clip floor, the per-DOF translation and rotation caps, the frame-window length, and the
ensemble size. Mark each as A1-given on first mention.]` `[pull: J] [cmte: METRIC]`

`[skeleton note: experimental-design counts (~50 matched start-pose blocks across the selected
views, all arms per block, ~200 arm-trials; the search-window cap) are [cur] and stay. Decide
whether they live here or in Rigor once the prose is written; the Aim 1 skeleton kept fairness and
counts in Rigor.]`

---

## 5. Potential problems and alternatives

**Write to cover:**
- **The main falsifying result:** pose-only image feedback matches the integrated loop on
  attainment. That would show runtime force coupling adds no demonstrable static-attainment benefit
  in the tested regime, a bounded negative finding independent of Aim 3. If the lower confidence
  bound does not clear the minimum meaningful difference, Aim 2 narrows the attainment claim to pose
  refinement and passes force coupling to Aim 3. `[cur: problems] [cmte: METRIC]`
- **Scalar-quality divergence:** Q reaches its threshold and holds but blinded review fails the view
  on the same criteria. Scored as controller attainment with diagnostic-quality failure; if
  frequent, the interpretation narrows to a failure of the control proxy, not a success. `[cur: problems] [pull: H] [cmte: PRED]`
- **No phantom reproduces the full acoustic-window stack:** the static partial-rib phantom is an
  attainment substrate, not a substitute for the dynamic and volunteer stages (which are Aim 3).
  `[cur: problems] [pull: scope]`
- **Elevated inter-trial variance** is handled by modeling trial heterogeneity, not by collapsing
  the primary contrast to a point estimate. `[cur: problems]`
- **Scope-narrowing rules (narrow scope without changing endpoints):** `[cur: problems] [pull: D, scope]`
  - if mid-papillary PSAX proves unsupported and Aim 1's two-view fallback has not already fired,
    the subset narrows to PLAX and A4C; the PSAX decision is inherited from Aim 1, not re-opened
    here. `[A1-given]`
  - if the Aim 1 direction scores resolve only coarse local response, a bounded scripted local
    sweep with image-quality stopping replaces direction-guided refinement; controller form follows
    the Aim 1 result. `[A1-given]`
- **Controller-side failure handling** (near-singularity, stale normal, ambiguous degradation) is
  not a separate problem here; it is built into D1, D4, and D6 as routing, not as an open risk. `[pull: B, E, F]`

---

## 6. Rigor

**Write to cover:**
- **Pre-specification:** the primary contrast, the attainment threshold rule, the quality
  guardrail, and the failed-trial accounting are fixed before data collection, so they cannot be
  reshaped to fit the data. `[cur: rigor]`
- **Independent unit:** the matched start-pose block, with within-block repeats nested; run order
  randomized and block sequence counterbalanced across arms. The primary contrast is powered
  through matched-block pairing, not an unpaired per-arm guarantee. `[cur: rigor]`
- **Blinded diagnostic adjudication:** two independent readers, the same across all arms and
  blinded to arm assignment, score each acquired view against society-anchored criteria (correct
  plane and orientation, complete chamber anatomy, no foreshortening, correct mid-papillary PSAX
  level); agreement reported. The control proxy never adjudicates its own target. `[cur: rigor] [cmte: METRIC]`
- **Matched hardware and identical safety limits across arms,** so attainment differences trace to
  the control law, not the platform, the safety architecture, or unequal search opportunity. `[cur: rigor]`
- **Failed trials stay in the denominator:** a search-window timeout and a force-safety abort are
  attainment failures kept in the analysis and tabulated per arm, so no arm wins by excluding
  timeouts, low-quality attainments, or aborts. `[cur: rigor]`
- **Every characterized quantity reported with its uncertainty** (a confidence interval or
  equivalent), and the force-safety descriptors kept as a within-bounds constraint rather than a
  non-inferiority test. `[cur: rigor] [cmte: METRIC]`
- **Close (kept modest):** Aim 2 establishes static-phantom attainment under pre-specified rules
  with blinded quality adjudication, and carries the latency leg, comparators, and force-control
  behavior forward; it does not claim maintenance, recovery, dynamic robustness, or clinical
  validation. `[cur: rigor] [pull: scope]`

---

## Figures to add (committee asked for real pictures / own designs, not sterile AI icons)

Propose three design figures, all the author's own schematics, with self-contained captions and
minimal on-figure text. At the proposal stage, design figures earn more than results-shaped ones.

1. **Control-loop block diagram with the hybrid split and the input role map (for D5).** Panel
   layout: the closed loop drawn left to right (perceive, fuse, form Q and reliability, propose the
   twelve-direction step, trust-region clip, surface projection, command through the supervisor
   gate, settle, measured Q-change verdict, three stop exits), with the fast normal-force admittance
   loop drawn as an always-on inner ring on the probe-face-normal axis and the supervisor as a gate
   between propose and execute; a small side inset sorts every input into Drive, Gate, Inform-stop,
   and Project lanes converging on one bounded image step plus one force action. Draft caption:
   "The runtime control loop. Five pose degrees of freedom are image-guided through one bounded,
   re-imaged step (outer loop); the probe-face normal is force-controlled by a faster admittance
   loop (inner ring). The image signal proposes a direction and gates step size, but motion is kept
   only after a measured rise in the view-quality index Q. Force regulates contact safety on the
   normal axis while image evidence steers pose along the surface." `[cmte: FIG, FB, HYB, PRED, OVER]`
2. **Kinematics and frames with the force decomposition (for D1).** Panel layout: the arm holding
   the probe against the phantom, with the five frames labeled (world/base, a representative link
   frame, wrist sensor frame, probe frame with its in-plane, in-face-perpendicular, and outward-
   normal axes, and the contact frame at the contact point); an arrow chain for forward kinematics
   from joints to probe pose, the damped inverse-kinematics path from a small probe-frame step to
   joint commands, and the wrist wrench decomposed into a normal (compression) force along the
   surface normal and a tangential force in the surface. Draft caption: "Frames and force
   decomposition. Forward kinematics maps joint angles to the probe pose; a small desired probe-
   frame step is resolved to joint commands by a damped inverse, which keeps joint motion bounded
   near a singularity. The measured wrist wrench is split into a normal force (regulated for contact
   safety) and a tangential force (a contact-stability witness only)." Note: replace the schematic
   arm with a real photo of the built arm, probe, and phantom once available. `[cmte: FIG, KIN, HYB, FB]`
3. **Anti-overshoot schematic (for D3 and D4).** Two small panels: (1) the trust-region budget (the
   radius of trusted motion) as a concave curve that stays large while the view is poor and
   contracts sharply only as Q approaches attainment, with the nonzero floor marked; (2) the normal-
   force response sliding from compliant intercostal tissue onto a stiff rib, the scheduled gain
   dropping and the per-cycle motion clipping to the force-rate limit so force does not overshoot,
   shown against an unscheduled fixed-gain trace that overshoots. Draft caption: "Two overshoot
   bounds. Left: the image-axis step budget shrinks near attainment, so refinement cannot overshoot
   the optimal window while never freezing. Right: on stiff tissue the force gain is reduced and the
   per-cycle motion is force-rate-limited, so contact force ramps without overshoot under a hard
   ceiling." `[cmte: FIG, OVER, ADAPT]`

`[Open decision: Aim 1 committed two figures. Figure 3 can be dropped (or its two panels folded
into Figures 1 and 2) to land at two for symmetry. Decide once the section drafts exist.]`

---

## Terms to define in plain language on first use (committee LANG concern)

From the pull-list [LANG] flags: probe-frame axes; forward kinematics; Jacobian; damped pseudo-
inverse; manipulability / singularity; wrench; surface normal; tangent plane; curvature;
exponential map; admittance control; trust region; fused reliability; derivative-free / surrogate
gradient. Add the obvious pair: inverse kinematics (gloss briefly, since forward kinematics is
defined). Keep general-engineering terms undefined (closed-loop control, feedback control, force
sensor). Gloss only the specialized ones, and define each at its first appearance, not in a
glossary block.

---

## Legacy reconciliation: current Aim 2 wording to reword in the later editing pass

Do not rewrite or delete this text now; flag only. Removal is a separate editing pass. The
load-bearing change is the same as Aim 1's: the old single scalar `s` with threshold `s*` is
replaced by the structured packet, the view-quality index Q, and the ten direction scores.

- **The scalar `s` and the hill-climb description.** "The controller consumes the temporally
  aggregated Aim 1 signal s and that wrench. Because s is a scalar with magnitude but no direction,
  the controller cannot follow a pose gradient; it samples s at small bounded probe-frame moves and
  keeps those that raise it." Replace with: the controller reads the packet and Q, uses the ten
  direction scores as a surrogate gradient, and validates each bounded step by a measured Q change
  (D5). The old "sample s and keep what raises it" is superseded by the trust-region cycle.
- **The `s*` stopping rule.** "a single threshold s*", "s to cross and hold at or above s*", and
  the "s* stopping rule" -> the Q attainment threshold `[A1-given]`, sustained over the inherited
  dwell.
- **The 0.7-as-joint-bar framing.** "because s is the product of view identity and adequacy, the
  near-0.7 placeholder is a joint bar on both factors, not a single-adequacy 0.7" -> Q is the
  clipped product p_target times the conjunctive adequacy A; the threshold comes from the Aim 1
  curve, not a hand-set 0.7. This sentence defended the old scalar and should go.
- **The hard-coded dwell.** "a 2 s interval" and "2 s sustained-attainment interval" -> the dwell
  inherited from Aim 1 (set from Aim 1 stability and cardiac-cycle literature), not a fixed 2 s.
- **"impedance or admittance control."** "running all four arms under software-configurable
  impedance or admittance control" -> admittance control is committed; drop "impedance or."
- **"Compliance control regulates contact force on a separate channel."** Reword to the gain-
  scheduled normal-force admittance loop on the estimated normal axis (the hybrid split), which is
  more than a "separate channel."
- **The loose force-modulation sentence.** "in the integrated arm a low signal can adjust commanded
  force within the envelope to recover coupling" -> the bounded, upward-only, evidence-gated force-
  reference increment under the permission predicate (coupling impairment, under-press, stable
  contact, degradation uncertainty not high), clipped to the band (D4).
- **Bare "inverse kinematics."** "Accepted end-effector increments are converted through inverse
  kinematics into joint-space commands" -> the damped (Levenberg-Marquardt) inverse with the near-
  singularity floor (D1). Keep the sentence, sharpen the resolver.
- **Cross-aim note (do not edit here).** Aim 3's `s*` references (maintenance and recovery) also
  need the same `s` -> Q update in a later cross-aim pass. Flagged so it is not forgotten; out of
  scope for this Aim 2 skeleton.

---

## Open decisions to confirm (genuine forks only)

1. **Six-DOF default arm versus a seven-DOF redundant arm.** The pull-list commits six DOF but
   flags that a seventh joint would let the near-singularity floor be served by internal (null-
   space) motion rather than by rejecting a step. Default if unspecified: a six-DOF collaborative
   arm with a wrist force/torque sensor and joint-torque estimation as a fallback wrench source.
2. **Which figures to commit to.** Three design figures are proposed; Aim 1 committed two. Decide
   whether to keep three or fold the anti-overshoot schematic into the other two.
3. **Which metric value(s) to fix earlier rather than leave to bench characterization.** Candidates
   the author may want to pin in the proposal text: the conservative force band and force-rate cap
   (currently obstetric-literature-anchored placeholders, and per the design spec a clinical/scope
   decision the advisor or IRB sets), and a placeholder Q attainment threshold and dwell carried
   from Aim 1 so the experimental section reads concretely. The control law is written so no number
   is hard-coded into its correctness, so fixing these earlier is presentational, not structural.

`[note: PSAX two-view versus three-view scope is inherited from Aim 1 (its expert-agreement and
pose-response fallback), not a new Aim 2 fork; the narrowing simply propagates here. Listed so it
is not mistaken for an open Aim 2 decision.]`

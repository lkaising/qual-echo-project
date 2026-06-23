# Aim 2 Revised Skeleton (build scaffold)

**What this is.** The structural scaffold for the revised Aim 2. Each section lists the content to
write, where it comes from, and which committee concern it answers. Write prose into this; do not
treat the bullets as final wording. No em-dashes anywhere.

**Tightening pass.** Each body section is sized to one tight paragraph: roughly 100 to 175 words,
the densest (D1 and D4) capping near 225, matching the locked Aim 1 sections. Supporting and
background content is cut unless a core proposal-facing point needs it, and it is never left
standing on its own. Notation is reserved for the few results and the one contrast a reviewer
genuinely needs (the no-overshoot condition, stiffness as force over displacement, and the
single-node difference between the two arms); derivations and operators stay in plain language.
Symbols are glossed in plain language on first use (this also satisfies the committee LANG ask).
See "Density pass" near the end for the cuts.

**The load-bearing ideas Aim 2 must make legible.**
- **Hybrid 5+1 DOF split (locked given).** Five pose DOF are image-guided through one bounded step;
  the probe-face normal is force-controlled; plus one scalar normal-force reference. This resolves
  the committee's "eight free parameters." (Full split in D1.)
- **Propose, never commit.** The signal proposes a direction and gates step size; motion commits
  only after a bounded, reversible step validated by a measured change in Q. This is Aim 2's
  controller-side and safety-side share of the predictability answer; Aim 1 holds the perception side.
- **The primary contrast.** Integrated and pose-only arms share the whole engine and differ in one
  node: whether Q may modulate the normal-force reference.
- **Anti-overshoot and hybrid force/motion.** The shrinking trust-region budget and the force caps
  are the overshoot story; force on the normal axis, image on the tangent plane, is the hybrid story.

**Tag key.**
`[cur: ...]` content already in the current Aim 2 draft (reuse / adapt).
`[pull: X]` source is pull-list cluster X (A through J).
`[cmte: TAG]` answers a committee concern (FB, KIN, ADAPT, OVER, OWGL, PRED, HYB, METRIC, OP, LANG).
`[A1-given]` inheritance marker: an Aim 1 output Aim 2 consumes as a locked given. Reference it, do
not re-derive it. Aim 1 internals (CNN, ResNet, FiLM, ensemble, datasets, splits, preprocessing,
augmentation, transfer, label procedure) are never restated here.

---

## At-a-glance: committee concern -> where it now lives

| Committee concern (tag) | Where it is answered in revised Aim 2 |
|---|---|
| Eight free parameters resolved; how the signal drives position, orientation, force `[FB]` | D1 (the 5+1 split), D5 (input role map) |
| Arm kinematics, force-sensor integration, derivative-free optimization on a static phantom `[KIN]` | D1 |
| Adaptive law for changing chest-wall stiffness; couple and decouple compliance and force `[ADAPT]` | D4 |
| Hybrid force/motion control (force on the normal axis, image on the tangent plane) `[HYB]` | D1 (split), D4 (force law) |
| Preventing overshoot of the acoustic window and of unsafe force `[OVER]` | D3 (image budget), D4 (force caps, the stability condition), D1 (near-singularity floor) |
| Off-window vs gel-loss vs penetration discrimination `[OWGL]` | D4 (when not to press) |
| Predictability of a jump-prone ML signal in the loop `[PRED]` | D6 (gates also in D3, D5) |
| Surface elasticity across chest, ribs, intercostal spaces `[ADAPT] [KIN]` | D2 (rib edge), D4 (stiffness schedule) |
| Target metrics driven by use, with ranges `[METRIC]` | woven through D1 to D6 and Expected outcomes |
| The operator's functional role `[OP]` | woven into D5 (not its own section) |
| Dense / jargon language; define specialized terms `[LANG]` | Terms list at end; flagged inline |
| Real figures / own designs | Figures list at end |

**Deliberately not in Aim 2 (noted so it is not lost, and not crammed in).**
- **Cost-efficiency, alternative imaging modality, long-term-versus-short-term cost,** and the
  **semi-automatic-versus-fully-automatic comparison and its cost/benefit:** all live in
  **Significance / Problem statement**. Only the operator's functional role is an Aim 2 item (D5).
- **Database non-uniformity, missing quality labels, the label-generation procedure, cross-device
  preprocessing:** answered in **Aim 1**, inherited here as a given.
- **Aim 3 material** (respiratory dynamics, motion phantom and disturbances, view maintenance and
  recovery, survival endpoints, the volunteer stage): stays out.

---

## Section map

1. Title and opening framing
2. Rationale
3. Design and methods
   - D1. The arm and its sensing: the hybrid 5+1 split, kinematics, force sensing
   - D2. The bounded local surface model
   - D3. Image-guided motion and anti-overshoot
   - D4. Adaptive force control on the normal axis (and when not to press)
   - D5. Controller integration and the primary contrast
   - D6. Predictability and safety of the ML signal in the loop
4. Expected outcomes
5. Potential problems and alternatives
6. Rigor

---

## 1. Title and opening framing  (target ~120 words)

**Title.** Keep the current sense: "Test whether bounded image-guided force-pose control can
reliably and efficiently attain diagnostic-quality selected TTE views." Add a plainer gloss if
useful. `[cur: title] [cmte: LANG]`

**Write to cover:**
- Aim 2 couples the qualified Aim 1 signal to bounded derivative-free pose refinement and adaptive
  force-pose control, and tests whether they attain a diagnostic-quality selected view. `[cur: intro] [A1-given]`
- **Scope, stated up front:** a static phantom; **attainment only**. The robot does bounded fine
  refinement in a local neighborhood of an operator-placed window, with no global search; no
  diagnosis, no sonographer replacement, no clinical deployment. Maintenance, recovery, disturbances,
  the motion phantom, and the volunteer stage are **Aim 3**. `[cur: phantom] [pull: A, scope]`
- The probe's free parameters resolve as **five image-guided pose DOF, one force-controlled normal
  axis, and one normal-force reference**, the real count behind the committee's "eight" (D1). `[pull: A] [cmte: FB]`
- The primary contrast is **integrated control versus pose-only image feedback**. The qualified
  signal drives control; blinded expert review, not the signal, judges diagnostic adequacy. `[cur: intro] [pull: G]`

---

## 2. Rationale  (target ~150 words)

**Write to cover:**
- **Co-regulation is the premise.** Diagnostic-quality acquisition co-regulates image quality, pose,
  and contact force, shown individually but not coupled at runtime; the prediction is that the
  integrated loop, not pose or force alone, drives attainment. The static phantom gives clean
  attribution. `[cur: rationale]`
- **The predictability concern, controller-side share.** ML view and adequacy outputs are nonlinear
  and can jump between frames. Aim 2's answer is not to claim the model is well-behaved but to
  **bound the consequences of any output**: the signal proposes, a measured Q change disposes. `[pull: H] [cmte: PRED]`
- **Why force coupling matters even on a static phantom.** Pressing changes the chest contour and
  shifts the optimal pose, and stiffness varies across ribs and intercostal spaces with no motion.
  Force tracking of breathing is Aim 3. `[pull: E, scope] [cmte: ADAPT]`
- Field baseline for the pose-only arm: a prior cardiac robotic system reached roughly 78% A4C
  attainment from a randomized-start zone; the integrated arm must exceed it by the pre-specified
  minimum meaningful difference. `[cur: rationale] [cmte: METRIC]`

---

## 3. Design and methods

### D1. The arm and its sensing: the hybrid 5+1 split, kinematics, force sensing  (target ~225 words)

**Open with the DOF split, then kinematics, then force sensing, then name the optimizer. D1 owns
the 5+1 split in full; other sections reference it.**

- **The hybrid 5+1 split (state first; it sets the DOF accounting before any control law).** Two
  in-face translations and all three rotations (five DOF) are image-guided through one bounded step;
  the probe-face normal into tissue is force-controlled; one scalar normal-force reference completes
  the set. Image evidence never sets a depth on the normal axis. `[pull: A] [cmte: FB, HYB]`
- **Arm and sensing.** A seven-DOF redundant serial collaborative arm holds the probe; the extra
  joint beyond the six a pose needs lets the arm reconfigure without moving the probe (null-space
  motion). A wrist force/torque sensor reports the compensated contact wrench (the combined force and
  torque at the wrist), with joint-torque estimation as a fallback. The force loop runs well above the
  roughly 10 Hz image loop, so it is the faster inner loop. Define "wrench." `[cur: wrench sensing] [pull: A] [cmte: KIN, HYB, LANG]`
- **Forward kinematics** maps joint angles to probe pose by composing a joint-dependent transform
  with a fixed sensor-to-probe calibration found once. Define "forward kinematics," "probe-frame
  axes," "surface normal." `[pull: B] [cmte: KIN, LANG]`
- **Damped inverse kinematics** resolves each small probe-frame step to joint commands through the
  geometric Jacobian (joint speeds to end-effector speed) and a damped inverse. The damping bounds
  joint rates near a singularity (a pose where the arm cannot move freely in some direction), so a
  small step cannot explode into a large joint motion: the kinematic overshoot guard. The redundant
  joint is used first to steer away from a low-manipulability pose by null-space motion that holds the
  probe pose fixed; the manipulability floor stays the hard backstop, so a command that would still
  drop below it is rejected to a hold and correctness never depends on the redundancy. Define
  "Jacobian," "damped pseudo-inverse," "manipulability." `[cur: inverse kinematics] [pull: B] [cmte: KIN, OVER, LANG]`
- **Force-sensor integration.** Rotate the wrench into the base frame, then split it into a normal
  (compression) force along the surface normal and a tangential force. The normal force is the
  scalar the loop regulates; the tangential force is a contact-stability witness only. `[pull: B] [cmte: KIN, FB]`
- **The derivative-free optimizer, named.** No analytic gradient of image quality over pose is ever
  computed. The Aim 1 image direction scores `[A1-given]` are a **learned surrogate gradient**: take one
  small bounded step, re-image, and validate by the measured change in Q. This is derivative-free
  trust-region search (cycle in D5). Define "derivative-free / surrogate gradient." `[cur: derivative-free search] [pull: B, G] [cmte: KIN, FB, LANG]`

`[Figure B (kinematics and frames) belongs here.]` `[cmte: FIG]`

### D2. The bounded local surface model  (target ~130 words)

**Write to cover:**
- **No global chest model; only the touched spot.** A global mesh is rejected: it would need a
  registration subsystem the image-only signal cannot provide and would claim a chest model the
  scope forbids. This is the direct answer to "surface elasticity across the chest was not
  considered": the controller carries a local description, not an assumption. `[pull: C] [cmte: KIN, ADAPT]`
- **The local patch.** A point-normal-curvature fit valid within a few centimeters: contact point,
  outward normal, a small curvature descriptor (how the surface bends in two directions), and a
  validity radius. The compact interface the rest of the controller reads is (outward normal, tangent
  plane, validity flag). Define "tangent plane," "curvature." `[pull: C] [cmte: KIN, LANG]`
- **Maintained online at no extra sensing cost:** each new contact point and force-derived normal is
  a fresh sample; the patch is refit by recursive weighted least squares over recent samples inside
  the validity radius, and curvature emerges once two non-collinear slides are seen. `[pull: C] [cmte: KIN]`
- **Rib edge (the spatial-stiffness case that is Aim 2, not Aim 3).** A rib violates bounded
  curvature; handle it by inflating curvature and normal uncertainty and letting constant-force
  contact ride over it, with the online stiffness estimate (D4) flagging the stiff region. `[pull: C] [cmte: KIN, OVER, ADAPT]`

### D3. Image-guided motion and anti-overshoot  (target ~200 words)

**Write to cover:**
- **The five image DOF** are the two in-face translations and the three rotations; the normal axis
  is force-controlled (D4) and excluded here. `[pull: D] [cmte: FB]`
- **Net signed score and the literal millimeter answer.** The Aim 1 direction head emits ten image
  direction scores, an opposed plus/minus pair per image DOF `[A1-given]`. Collapse each pair to a
  net signed score, then scale by a per-DOF translation or rotation cap, so one ungated DOF at full
  score moves exactly one cap (the committee's millimeter question, answered). Subtraction cancels
  contradictory evidence, so a step can only shrink, never inflate. Caps are `[A1-given]`. `[cur: bounded moves] [pull: D] [cmte: FB, OVER, METRIC]`
- **A probe-frame direction is not a world displacement:** a translation maps to the world through
  the probe's current orientation; a rotation is applied in the probe's own frame through the
  exponential map (the rule turning a rotation vector into a rotation). Define "exponential map." `[pull: C] [cmte: FB, KIN, LANG]`
- **The shared trust-region budget (the core anti-overshoot idea).** The combined multi-DOF step
  must fit one shared budget, a trust region: if the raw step exceeds it, the whole step scales down
  uniformly, preserving direction, so a multi-DOF move does not grow with the number of firing axes.
  Define "trust region." `[cur: bounded local search] [pull: D] [cmte: FB, OVER, LANG]`
- **Three gates contract the budget toward a nonzero floor:** a view-quality gate that shrinks near
  attainment (the anti-overshoot mechanism: large while the view is poor, contracting sharply only
  as Q approaches the threshold); an uncertainty gate that shrinks when the Aim 1 ensemble disagrees;
  and a history gate that shrinks after a rejected or oscillating step. `[pull: D] [cmte: OVER, PRED]`
- **Surface projection.** The direction head was trained as if the chest were flat, so map the gated
  slide to the world and add the patch's analytic along-normal correction, so contact is preserved
  while the image-plane move still looks like the intended slide; orientation is re-referenced to
  the surface normal before the gated tilt is applied. `[pull: C, D] [cmte: KIN, OVER]`

`[Figure C, panel 1 (budget shrinking near attainment) belongs here.]` `[cmte: FIG]`

### D4. Adaptive force control on the normal axis (and when not to press)  (two short paragraphs)

**Paragraph A: the force law, stiffness adaptation, and overshoot  (target ~225 words).**
- **Force, not position, on the normal axis** (the force-controlled axis of the 5+1 split). One force
  setpoint gives safe, repeatable contact across tissues of different stiffness without commanding an
  unsafe depth on a stiff region. `[pull: E] [cmte: HYB, FB]`
- **Admittance control:** a measured force error commands a bounded normal motion, proportional to
  the error and saturated per cycle. If the surface rises into the probe the law retracts; if it
  falls away it presses. Define "admittance control." `[cur: compliance control] [pull: E] [cmte: ADAPT, LANG]`
- **The no-overshoot condition, as one inequality.** The force loop is non-oscillatory exactly when
  the loop gain (the force gain times the tissue stiffness) stays below one; the schedule holds that
  product at a constant κ, so the whole force-overshoot guarantee reduces to `κ < 1`, not a vague
  "use a lower gain on stiff tissue." `[pull: E] [cmte: OVER, ADAPT]`
- **The adaptive law for changing stiffness.** Estimate local stiffness online from the loop's own
  data, `k̂ = ΔF / Δz` (force change over displacement) by recursive least squares, with no separate
  probing motion. The identifiability guard is load-bearing: at constant-force steady state both
  differences vanish, so update only under adequate excitation, hold the last value otherwise, and
  seed stiff. Schedule the gain inversely to the estimate and clip it: on stiff tissue the gain drops
  and the step shrinks; on soft tissue it rises so contact re-establishes. `[pull: E] [cmte: ADAPT, OVER]`
- **Reconciled per-cycle cap.** Clip the normal motion by the more restrictive of a position bound
  and the force-rate cap divided by the stiffness estimate, so on stiff tissue the force-rate cap
  binds first, exactly where overshoot is most dangerous. With the absolute ceiling (a breach is a
  safety-stop), pressing on a thick or stiff chest becomes a slow, bounded, reversible ramp, never a
  lunge. `[pull: E] [cmte: OVER, ADAPT]`
- **The pinned force band, anchored to [17].** No validated transthoracic force limit exists, so
  anchor the normal-force band to the obstetric contact-force measurements in [17] as a conservative
  reference: a sonographer mean axial force of 9.05 N and an observed maximum of 37.63 N. Set the
  baseline normal force near the literature mean (about 9 N) and the absolute ceiling conservatively
  below the literature maximum (about 20 N), with a light seating minimum. The force-rate cap is not
  measured by [17], which reports static contact force only, so it stays sourced to contact-safety
  literature and the bench. These are conservative references, not a claimed TTE range. `[pull: E] [cmte: OVER, METRIC]`

**Paragraph B: coupling, the evidence-gated reference, and when not to press  (target ~200 words).**
- **Coupling and decoupling.** Decoupling comes from the hybrid split and the two-rate loops.
  Controlled coupling comes from a bounded interleave in time: the force change is rate-limited so
  the pose shift it induces stays within one trust-region step, and the system runs as a slow
  adjust-force-then-re-steer loop rather than two controllers fighting the same instant. `[pull: E] [cmte: ADAPT, OVER]`
- **The evidence-gated reference (how image evidence reaches force without entering the model).** In
  the integrated arm the reference is the baseline plus a bounded, upward-only increment, clipped to
  the hard band; the clip is structural, so no logic can drive the reference outside the safe band.
  The increment is proportional to the coupling evidence times the measured under-press, and active
  only under a permission predicate: coupling is the impairment, the probe is under-pressed, contact
  is stable, and degradation uncertainty is not high. (The reference expression itself is the two-arm
  contrast, shown in D5.) `[cur: force modulation] [pull: E] [cmte: FB, HYB]`
- **When the force loop should not press.** Off-window, gel-loss, and penetration all look like
  signal loss to an image-only model, so the controller discriminates them by fusing coupling
  evidence, the measured normal force, and recent action history, and routes each differently:
  gel-loss to a bounded press or a gel request, off-window to pose re-steering, penetration (the
  thick-chest case, not force-remediable since depth, focus, and frequency are not actuated here) to
  handoff. The ambiguous case holds and lets the measured Q change adjudicate. `[Resolve the
  per-case decision rules in the draft.]` `[pull: F] [cmte: OWGL, OVER]`

`[Figure C, panel 2 (stiffness scheduling across a rib) belongs here.]` `[cmte: FIG]`

### D5. Controller integration and the primary contrast  (target ~220 words)

**Lead with the contrast; the rest is the shared engine that makes it runnable, plus the operator.**

- **The primary contrast (the experimental spine).** Both arms run an identical control engine and
  differ in exactly one node: whether Q may modulate the normal-force reference. Integrated:
  `F* = clip(F_base + ΔF)`. Pose-only: `F* ≡ F_base`. The two no-image arms (open-loop, force-only)
  are floor references. Trials run in matched start-pose blocks from a randomized in-basin start
  `[A1-given]`, all arms from the same start, so any attainment difference is the force-coupling
  mechanism alone. `[cur: integration variable, four arms] [pull: G] [cmte: FB, HYB]`
- **The shared engine, fused state.** Each update assembles the image packet `[A1-given]`, the probe
  pose, the base-frame wrench, the contact interface, recent action history, and a fused reliability
  vector; fusion time-aligns the streams and checks mutual consistency. `[pull: G] [cmte: FB]`
- **The input role map (the explicit answer to how the signal drives the free parameters).** Drive
  (choose direction): the twelve-direction proposal, the ten image direction scores plus two
  normal-axis force pseudo-scores. Gate (scale or permit): Q, the ensemble uncertainty, the fused
  reliability, the history, degradation routing. Inform-stop: Q, uncertainty, the net score
  magnitudes, the force band. Project (shape geometry): the contact interface and the patch. View
  probabilities and adequacy steer nothing except through Q. `[pull: G] [cmte: FB, PRED]`
- **The derivative-free cycle.** Propose the budget-projected step, gate through the supervisor
  (command only on an ACT verdict), execute and settle, then accept, reject, or reverse the step on
  the measured Q change (validation logic in D6). `[cur: keep-if-raises search] [pull: G] [cmte: KIN, FB, PRED]`
- **Fused reliability versus model uncertainty.** Fused reliability gauges physical coherence the
  model cannot see (contact stability, agreement between the force-derived and geometry normals,
  alignment freshness), combined conjunctively with the Aim 1 ensemble uncertainty, never traded off.
  Define "fused reliability." `[pull: G] [cmte: PRED, LANG]`
- **Operator role (woven in).** The operator selects the view, places the probe near the window, and
  authorizes assistance; keeps final authority at every update; and hands off on a cause tag when
  the bounded search stalls. `[cur: operator handoff] [pull: I] [cmte: OP]`

`[Figure A (control-loop block diagram with the hybrid split and the role map) belongs here.]` `[cmte: FIG]`

### D6. Predictability and safety of the ML signal in the loop  (target ~200 words)

**Aim 2's controller-side and safety-side share of the predictability answer. D6 owns
propose-never-commit and the accept/reject/reverse validation in full; D5 references them.**

- **Propose, never commit, and let a measured change decide.** The model proposes a direction and
  gates step size but never commits a motion. A completed step is validated by its measured Q change:
  accept if Q rose by at least the minimum meaningful change; reject (keep the pose, shrink the next
  step) if the change is negligible; reverse if Q fell. So a confident wrong proposal costs at most
  one small, reversed step. `[pull: H] [cmte: PRED]`
- **Conservative by default.** The robot acts only on an affirmative ACT verdict, so a hung
  supervisor produces no motion. The rule is that **model uncertainty is not action validity**: a
  confident packet can still be rejected (stale frame, force near cap), and an uncertain packet never
  silently produces a large move. `[pull: H] [cmte: PRED]`
- **Three independent barriers a jump must clear at once, none trusting the packet's value:** temporal
  (a persistent net direction, and attainment only on Q sustained over a dwell, so one spike cannot
  declare success), epistemic (the uncertainty gate plus a hard cutoff, and the fused-reliability
  block), and physical (the per-DOF caps, the shrinking budget, and the force, force-rate, and
  workspace limits). `[pull: H] [cmte: PRED, OVER]`
- **Verdict states (the supervisor's attainment-stage responses):** ACT; HOLD (the default safe rest,
  where a stale-frame burst lands); UNLOAD; RETRACT or SAFETY-STOP (force ramped down, not dropped,
  to avoid a release transient); HANDOFF (cause-tagged, when the bounded search cannot make progress).
  `[pull: H] [cmte: OVER, OP]` `[scope guard: phrase HANDOFF as "search cannot make progress," not
  "recovery fails," to avoid colliding with the Aim 3 recovery endpoint.]`
- **Two asymmetries:** the normal-force loop is never gated off by image uncertainty (safe contact
  must always hold; only UNLOAD, RETRACT, and SAFETY-STOP touch it, and they only ramp force down);
  and the force loop is faster and higher priority than the image loop. `[pull: H] [cmte: HYB, OVER]`
- **The residual risk, stated honestly.** The barriers defeat transient and uncertain jumps but not a
  persistent, confident, correlated model error (low uncertainty, survives persistence). That case is
  caught only by the post-step Q reversal and by two backstops outside the ML signal: the blinded
  diagnostic-quality endpoint and operator supervision. The posture to keep: bound consequences,
  never let the control proxy certify its own diagnostic success. `[pull: H] [cmte: PRED]`

---

## 4. Expected outcomes  (target ~150 words plus the table)

**Write to cover:**
- **Primary endpoint:** attainment success rate (the fraction of trials reaching sustained
  attainment within the search-window cap). The integration benefit is declared only if the lower
  bound of the 95% confidence interval for the integrated-minus-pose-only difference clears the
  minimum meaningful difference of 10 percentage points. `[cur: outcomes] [cmte: METRIC]`
- **Supporting:** time-to-view. **Quality guardrail:** the blinded diagnostic-quality rate at
  attainment, preserved only if its lower 95% bound stays above -15 percentage points, read from the
  interval, not a powered equivalence test. `[cur: outcomes] [cmte: METRIC]`
- **Closing the loop budget:** Aim 2 measures the actuator-and-execution latency leg here,
  completing the full-loop budget that Aim 1's sensor-to-signal half left open. `[cur: latency leg] [pull: J] [cmte: METRIC]`
- **Primary prediction:** image-guided refinement supports bounded attainment, with the integrated
  contrast deciding the force-coupling benefit. `[cur: outcomes]`

**Use-driven target metrics (the committee's quantify-and-bound ask).** Reference, do not
re-tabulate, the Aim 1 inheritances. `[pull: J] [cmte: METRIC]`

| Metric | Target / rule | Source |
|---|---|---|
| Actuator-and-execution latency leg | measured to close the full-loop budget | Aim 2 bench |
| Attainment success rate | integrated over pose-only, lower 95% bound clears +10 pp | Aim 2 experiment |
| Diagnostic-quality rate at attainment | lower 95% bound above -15 pp | Aim 2, blinded readers |
| Peak force, contact-force variance, dwell in band | within-bounds constraint | Aim 2; band literature-anchored |

`[A1-given, referenced not re-tabulated: the Q attainment threshold, the dwell, the uncertainty
cutoff, the quiescence bound, the minimum meaningful Q change, the adequacy clip floor, the per-DOF
caps, the frame-window length, the ensemble size. Mark each A1-given on first mention.]`

`[skeleton note: trial counts (~50 matched blocks, all arms per block, ~200 arm-trials, the
search-window cap) are [cur]; the Aim 1 skeleton kept counts in Rigor. Decide once prose exists.]`

---

## 5. Potential problems and alternatives  (target ~150 words)

**Write to cover:**
- **Main falsifier:** pose-only matches integrated on attainment. That is a bounded negative,
  independent of Aim 3; the attainment claim narrows to pose refinement and force coupling passes to
  Aim 3. `[cur: problems] [cmte: METRIC]`
- **Scalar-quality divergence:** Q reaches threshold and holds but blinded review fails the view.
  Scored as controller attainment with diagnostic-quality failure; if frequent, a proxy failure, not
  a success. `[cur: problems] [pull: H] [cmte: PRED]`
- **Phantom limits:** no static phantom reproduces the full acoustic-window stack, so it is an
  attainment substrate only; dynamic and volunteer stages are Aim 3. `[cur: problems] [pull: scope]`
- **Scope-narrowing (no endpoint change):** PSAX narrows to PLAX and A4C if Aim 1's fallback fired
  (inherited, not re-opened); a bounded scripted sweep with image-quality stopping replaces
  direction-guided refinement if Aim 1 resolved only coarse local response. `[cur: problems] [A1-given]`

## 6. Rigor  (target ~150 words)

**Write to cover:**
- **Pre-specification:** the primary contrast, the threshold rule, the quality guardrail, and the
  failed-trial accounting are fixed before data collection. Elevated inter-trial variance is modeled,
  not collapsed to a point estimate. `[cur: rigor]`
- **Independent unit:** the matched start-pose block, within-block repeats nested; run order
  randomized and counterbalanced; the contrast powered through matched-block pairing. `[cur: rigor]`
- **Blinded adjudication:** two independent readers, the same across all arms and blinded to arm,
  score each view against society-anchored criteria; the proxy never grades its own target. `[cur: rigor] [cmte: METRIC]`
- **Attribution and accounting:** matched hardware and identical safety limits, so differences trace
  to the control law; failed trials (timeout, force-safety abort) stay in the denominator and are
  tabulated per arm. Every quantity is reported with its uncertainty, and the force-safety
  descriptors stay a within-bounds constraint. `[cur: rigor] [cmte: METRIC]`

---

## Figures to add (real pictures / own designs, self-contained captions, minimal on-figure text)

Three design figures, all the author's own schematics. Design figures earn more than results-shaped
ones at the proposal stage.

1. **Control-loop block diagram with the hybrid split and the input role map (D5).** Left to right:
   perceive, fuse, form Q and reliability, the direction proposal, trust-region clip, surface
   projection, supervisor gate, settle, accept/reject/reverse on measured Q, three stop exits; the
   fast normal-force loop drawn as an always-on inner ring; a small inset sorts inputs into Drive,
   Gate, Inform-stop, Project. Draft caption: "The runtime loop. Five pose DOF are image-guided
   through one bounded, re-imaged step (outer loop); the probe-face normal is force-controlled by a
   faster inner loop. The image signal proposes a direction and gates step size, but motion is kept
   only after a measured rise in the view-quality index Q." `[cmte: FIG, FB, HYB, PRED, OVER]`
2. **Kinematics and frames with the force decomposition (D1).** The arm holding the probe against the
   phantom, the five frames labeled (world, a link frame, wrist sensor, probe with its three axes,
   contact), the forward-kinematics chain, the damped inverse path from a probe-frame step to joints,
   and the wrist wrench split into a normal force and a tangential force. Draft caption: "Frames and
   force decomposition. Forward kinematics maps joint angles to probe pose; a small step is resolved
   to joints by a damped inverse that keeps joint motion bounded near a singularity. The measured
   wrench splits into a regulated normal force and a tangential witness." Replace the schematic arm
   with a real photo once built. `[cmte: FIG, KIN, HYB, FB]`
3. **Anti-overshoot schematic (D3, D4).** Panel 1: the trust-region budget as a concave curve that
   stays large while the view is poor and contracts sharply only near attainment, floor marked.
   Panel 2: the normal force across a stiff rib versus compliant intercostal tissue, the scheduled
   gain dropping and the per-cycle motion clipping to the force-rate limit, against an overshooting
   fixed-gain trace. Draft caption: "Two overshoot bounds. Left: the image-axis budget shrinks near
   attainment without freezing. Right: on stiff tissue the gain is reduced and the motion is
   force-rate-limited, so contact force ramps without overshoot under a hard ceiling." `[cmte: FIG, OVER, ADAPT]`

`[Open decision: Aim 1 committed two figures. Figure 3 can be dropped or folded into 1 and 2.]`

---

## Terms to define in plain language on first use (committee LANG concern)

From the pull-list [LANG] flags: probe-frame axes; forward kinematics; Jacobian; damped
pseudo-inverse; manipulability / singularity; wrench; surface normal; tangent plane; curvature;
exponential map; admittance control; trust region; fused reliability; derivative-free / surrogate
gradient. Gloss inverse kinematics briefly (it pairs with forward kinematics). Keep
general-engineering terms undefined (closed-loop control, feedback control, force sensor). Define
each at first appearance, not in a glossary block. Where a symbol is used (Q; the loop-gain constant
κ; the stiffness estimate k̂; the force reference F* and baseline F_base), gloss it in the same
sentence.

---

## Legacy reconciliation: current Aim 2 wording to reword in the later editing pass

Flag only; do not rewrite or delete now. The load-bearing change matches Aim 1's: the old single
scalar `s` with threshold `s*` becomes the structured packet, the index Q, and the ten image
direction scores.

- **Scalar `s` and the hill-climb.** "the controller... samples s at small bounded probe-frame moves
  and keeps those that raise it" -> the controller reads the packet and Q, uses the image direction
  scores as a surrogate gradient, and validates each bounded step by a measured Q change (D5).
- **The `s*` rule.** "a single threshold s*", "s to cross and hold at or above s*" -> the Q attainment
  threshold `[A1-given]`, sustained over the inherited dwell.
- **The 0.7-as-joint-bar framing.** "the near-0.7 placeholder is a joint bar on both factors" -> Q is
  the clipped product `p_target × A`; the threshold comes from the Aim 1 curve. This sentence
  defended the old scalar and should go.
- **The hard-coded dwell.** "a 2 s interval" -> the dwell inherited from Aim 1 `[A1-given]`.
- **"impedance or admittance control."** Admittance is committed; drop "impedance or."
- **"Compliance control... on a separate channel."** -> the gain-scheduled normal-force admittance
  loop on the estimated normal axis (the hybrid split), more than a separate channel.
- **The loose force-modulation sentence.** "a low signal can adjust commanded force within the
  envelope" -> the bounded, upward-only, evidence-gated reference (the integrated arm's
  `F* = clip(F_base + ΔF)`, D5) under the permission predicate (D4).
- **Bare "inverse kinematics."** -> the damped inverse with the near-singularity floor (D1).
- **Cross-aim note (do not edit here).** Aim 3's `s*` references also need the `s` -> Q update in a
  later cross-aim pass.

---

## Density pass: what was condensed or cut (so the calls are visible)

- **Moved to keep sections single-job:** the hardware/scope detail sits in Section 1 (framing); "a
  probe-frame direction is not a world displacement" and the along-normal correction live in D3
  (where surface projection uses them).
- **Cut as supporting (recoverable from the pull-list):** the five-frame enumeration (compressed to
  the FK composition and the normal/tangential split), the sign convention, the patch-seeding
  procedure, the report-only-force-axis bookkeeping, and the temporal-alignment mechanics.
- **Notation reduced to three objects a reviewer needs:** the no-overshoot condition `κ < 1`,
  stiffness as force over displacement `k̂ = ΔF / Δz`, and the single-node two-arm contrast
  `F* = clip(F_base + ΔF)` versus `F* ≡ F_base`. The forward-kinematics, damped-inverse,
  manipulability, trust-region, concave-gate, along-normal, and force-recursion expressions were
  cut; their plain-language gloss already carried the point.
- **Altitude pulled back from finished prose:** the Rationale co-regulation bullet, D4's
  when-not-to-press, the D3 trust-region bullet (the 0.7 worked example removed), and D6's
  residual-risk bullet, each back to claim plus move.
- **D5 reordered:** the primary contrast leads as the experimental spine; the fused state, role map,
  and cycle follow as the shared engine that makes the contrast runnable.
- **Ownership assigned:** D1 owns the 5+1 split in full; D6 owns propose-never-commit and the
  accept/reject/reverse validation; elsewhere these are one-line references. The ten image direction
  scores and the twelve-direction proposal (ten image plus two force pseudo-scores) are named
  distinctly.
- **Subsection word budgets:** ~120 (Section 1), ~150 (Rationale, Outcomes, Problems, Rigor), ~130
  (D2), ~200 to 220 (D3, D5, D6), ~225 (D1, and each of D4's two paragraphs). D4 stays two
  paragraphs because it carries the committee's heaviest cluster (adaptive law, coupling, overshoot,
  when not to press).

---

## Open decisions to confirm (genuine forks only)

1. **Resolved: seven-DOF redundant arm.** The baseline is a seven-DOF arm; the redundant joint serves
   the near-singularity floor by null-space motion, with the manipulability floor and reject-to-hold
   kept as the hard backstop (D1). Degrades gracefully to six-DOF reject-to-hold.
2. **Two figures or three.** Three design figures are proposed; Aim 1 committed two. Keep three, or
   fold the anti-overshoot schematic into the other two.
3. **Resolved: pin only the externally-set values.** The conservative force band is pinned in D4 from
   the obstetric contact-force reference [17] (mean about 9 N, observed maximum about 38 N); the
   force-rate cap is left to contact-safety literature and the bench, since [17] reports static force
   only. The Q threshold, the dwell, and the other Aim-1-set parameters stay symbolic and `[A1-given]`,
   unchanged.

`[note: PSAX two-view versus three-view is inherited from Aim 1, not a new Aim 2 fork; the narrowing
simply propagates.]`

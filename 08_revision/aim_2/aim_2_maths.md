### Aim 1. Establish a control-relevant image-quality feedback signal and pose-response envelope for runtime TTE acquisition.

Aim 1 qualifies the image-quality signal before any controller uses it. The work uses recorded echocardiography clips and benchtop tests, not closed-loop control.
A deep-learning model emits a structured per-frame packet rather than one score.
Its main runtime summary is the view-quality index, $Q = p_{\mathrm{target}} \times A$: the selected view’s probability times its adequacy score.
In Aims 2 and 3, direction scores guide probe motion, while $Q$ gates step size and contributes to attainment and stopping logic.
Diagnostic adequacy is evaluated separately by blinded expert review.

**Rationale.** Deep-learning echo quality scoring is well developed for offline assessment and real-time operator guidance [4, 13], but its output is not established as control-ready.
Even reaching a target view on a phantom [12] does not prove the signal has the properties a controller needs.
The signal must update with a short, predictable delay, stay stable under held conditions, respond in a graded way as acoustic coupling degrades, and provide usable local structure as the probe’s position and angle change.
These scores can also be nonlinear and jump between frames.
The main risk is a flat-then-cliff response: nearly flat across small probe adjustments, then falling sharply, so the local image evidence may not distinguish improving from worsening moves.
Aim 1 therefore treats the packet as a sensor to qualify, not as a classifier to trust on accuracy alone.

**Design and methods.** At each model update, the packet reports view probabilities (PLAX, PSAX, A4C, other), adequacy components, degradation indicators (coupling, shadowing, penetration), ten direction scores (five opposed $+/-$ pairs over five image-guided probe degrees of freedom), and four uncertainty values.
The direction scores suggest how to nudge the probe.
For the view-quality index, $p_{\mathrm{target}}$ comes from the view probabilities, and $A$ comes from the adequacy components: anatomic visibility, correct plane and level, and correct proportions without foreshortening.
$A$ is the geometric mean of these components, each clipped to a small floor.
This makes $A$ a soft-AND: high only when all three components are high, so a correctly classified but distorted view receives a low score.
$Q$ is therefore the model's runtime adequacy proxy for the selected view.

The model is a multi-head convolutional neural network (CNN).
An ImageNet-pretrained ResNet-50 serves as the shared feature extractor, chosen because B-mode echocardiography has limited data and depends on local texture and shape.
At each update, the network reads either one grayscale frame or a short frame window; each frame is copied into three channels for ResNet-50.
For a window, their features are averaged, reducing speckle and single-frame jumps.
The shared features feed four heads (Figure 1).
The view and degradation heads are image-only.
The adequacy and direction heads are conditioned on the operator-selected target view through feature-wise linear modulation (FiLM), which maps the target to per-feature scale and shift values.
By design, the target reaches only these two heads, and the view head is trained to report the visible view, not the requested one.
Aim 1 tests this firewall by holding the image fixed, changing only the target, and requiring the view probabilities to stay the same.

![Figure 1. Shared CNN packet architecture for Aim 1](aim_1/figures/figure1.png)

**Figure 1.** The shared CNN separates image-only view/degradation outputs from target-conditioned adequacy/direction outputs, so $Q$ combines $p_{\mathrm{target}}$ and $A$ without letting the target bias the view estimate.

No single public dataset contains all needed views and labels, so four are combined: CAMUS provides expert quality grades for adequacy scoring, TMED-2 supplies view labels and examples outside the target views, EchoNet-Dynamic adds many A4C clips, and Unity Imaging adds graded PLAX clips.
PSAX is included only if enough reliable examples are available.
Each patient, or each study when patient identity is unavailable, goes into one training, validation, or test set, so its frames are never split across sets.
The test set is used only for final evaluation.
The same preprocessing runs in training and at runtime (Figure 2): it removes scanner text and graphics, puts anatomy on a common pixel scale, and normalizes image brightness.
This reduces the chance the model learns scanner appearance instead of cardiac anatomy.

![Figure 2. Preprocessing standardizes frames across devices](aim_1/figures/figure2.png)

**Figure 2.** Raw frames from two different scanners are masked, rescaled, and normalized into comparable network inputs.

During training, frames are augmented with gain shifts, speckle, blur, and small shifts or scale changes that imitate scanner settings and operator framing.
This reduces reliance on scanner appearance and exact probe placement.
An augmentation is used only if it preserves the view, adequacy, and direction labels; left-right flips are excluded because they reverse anatomy and direction-label signs.
Transfer learning runs in two stages.
Stage 1 trains the output heads and FiLM conditioning while the shared ResNet feature extractor is frozen, protecting pretrained filters from unstable early gradients.
Stage 2 unfreezes the feature extractor with smaller updates in early layers than later layers, adapting the model to echocardiography and packet outputs.

When a dataset lacks adequacy grades, blinded echocardiography readers supply them by scoring the same three adequacy components predicted by the adequacy head, so the labels match the structure the model must learn.
Benchtop pose-response tests supply the direction labels: a small, known probe move that improves the image identifies the corrective direction for the starting frame.
The model learns this relationship from before-and-after image pairs and never receives probe pose at runtime.
During training, each head learns only from clips that carry its label.
A missing label is ignored for that head, not filled with zero, because zero is a real negative label, not a placeholder for an unknown value.

Uncertainty is not produced by a separate uncertainty head in the model.
Instead, the model is run as an ensemble: several networks with the same architecture, trained separately, so their outputs can differ on the same input.
For each value in the packet, the reported number is the average across the networks, and its uncertainty is the spread across them.
Each output group reports its largest component uncertainty, so one unstable component is not hidden by stable ones.
A small spread means the networks largely agree; a large spread means weaker agreement, so later stages place less confidence in that output.
Agreement among the networks, however, does not prove the output is correct, the image diagnostically adequate, or a probe motion safe.

Each model head is evaluated on reserved test data against its own labels, but that does not settle the central question: can the assembled packet and view-quality index $Q$ behave like a usable sensor before a controller acts on them?
This characterization step therefore tests the signal-level properties that no single head reports and that training does not guarantee.
It asks whether the signal updates quickly and often, stays steady when the scene holds still, shows higher uncertainty when outputs are less reliable, and gives usable guidance over a local region near a known-good acoustic window.
That region is the capture basin: the nearby probe positions and orientations where the direction scores point toward better images and $Q$ changes consistently with image quality.
Two settings supply these measurements.
A live benchtop rig measures end-to-end latency and clean stability, then sweeps probe pose to map the capture basin's extent.
Offline replay adds patient and device diversity to test the model at scale and to calibrate $Q$ against blinded reader adequacy.

| Property                    | Metric                                                                        | Acceptance target                                                                           |
| --------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Latency                     | Image-to-packet delay and update rate                                         | Median $\le 100~\mathrm{ms}$; $95$ th percentile $\le 150~\mathrm{ms}$; $\ge 10~\mathrm{Hz}$ |
| Stability                   | Median absolute deviation of $Q$ ($0$ to $1$ scale), static probe and phantom | $\le 0.05$                                                                                  |
| Uncertainty informativeness | Ensemble disagreement vs. prediction reliability                              | Disagreement separates reliable from unreliable predictions                                 |

**Expected outcomes.** Aim 1 produces three operating curves, relating latency to stability, $Q$ to blinded-reader adequacy, and ensemble disagreement to reliability, plus a mapped capture basin.
From these, Aim 1 measures rather than assumes the values later control needs: when uncertainty blocks action, when $Q$ counts as attained, the smallest meaningful $Q$ change, and how large each local step may be.
Inside the resulting envelope, $Q$ serves as a bounded image-quality input for Aims 2 and 3; outside it, the signal does not drive motion.
Aim 1 predicts the packet meets control-eligible targets, the firewall holds, and off-target views are rejected.

**Potential problems and alternatives.** Aim 1 could fail to produce a control-ready signal in four ways: the packet updates too slowly, $Q$ is too unstable when the probe is held still, ensemble disagreement does not flag unreliable predictions, or the capture basin is too small or absent to guide refinement.
One specific instability is a sharp $Q$ jump when one adequacy component drops toward zero; an adequacy floor keeps the value used in $Q$ above zero and bounds the jump.
The alternatives are set before testing, so the aim's endpoints do not change.
If PSAX lacks enough data or reliable reader agreement, the target set narrows to PLAX and A4C.
If the direction scores do not reliably point toward improvement, a bounded scripted probe sweep with image-quality stopping replaces direction-guided refinement.
If no usable operating envelope emerges, the signal is not passed forward, and Aim 1 instead reports a negative offline and benchtop characterization.

**Rigor.** Aim 1's operating envelope is measured fairly because its analysis rules are fixed before any results are seen, not adjusted afterward to fit them.
Repeated measurements from the same recording session are not counted as if they came from fully separate tests, so the evidence is not overstated.
Each characterized quantity is reported with a confidence interval or equivalent, not a single number.
A triggered fallback narrows the scope or produces a negative result without relaxing the success criteria.
Diagnostic adequacy is judged by blinded echocardiography readers, not by the model's own output.
Together, these rules establish an offline and benchtop operating envelope before any closed-loop performance is tested.

### Aim 2. Test whether bounded image-guided force-pose control can reliably and efficiently attain diagnostic-quality selected TTE views.

Aim 2 is the static-phantom closed-loop attainment test.
From a near-window probe pose set by the operator, it uses the qualified Aim 1 signal to guide bounded local refinement and attain selected TTE views.
It evaluates attainment only, without global window search; maintenance and recovery under disturbance are Aim 3.
The comparison is integrated control versus pose-only image feedback.
Both arms use the same image-guided pose refinement and force control; only the integrated arm lets the image-derived coupling evidence modulate the normal-force reference within bounded limits.
The runtime signal drives control, while blinded expert review judges whether attained views are diagnostically adequate.

**Rationale.** A prior robotic cardiac system reached roughly $78%$ A4C attainment from randomized starts [15], establishing a pose-only attainment benchmark.
The open question is whether letting the image-derived coupling evidence adjust the target normal force within limits, rather than holding it fixed, improves attainment under the same image-guided pose refinement.
Pose refinement can attain views, but contact force also changes the image [5], so force and pose may need to be coordinated for better attainment.
A static phantom gives repeatable starts, and the matched-arm design focuses the comparison on the added value of force adaptation rather than differences in starting pose.

**Design and methods.** The robot's control is split into three parts.
Image guidance proposes bounded pose corrections in five directions: two in-plane slides and all three rotations.
Measured force regulates the sixth motion, the probe's pressing into the surface.
The robotic arm turns these corrections into bounded joint motion.
A force/torque sensor at the probe connection lets the controller regulate pressing force to a target, not to an image-inferred depth.
This force loop runs faster than the image loop, so contact force stays regulated while pose corrections happen more slowly.
The arm has seven joints, and the controller maps their positions to the probe's pose.
The extra joint allows more than one arm configuration for a given probe pose, leaving room to avoid poorly conditioned postures without moving the contact point.
Inverse kinematics maps each small probe motion to joint commands.
Damping limits the joint response, and commands that would put the arm in a poorly conditioned posture are not executed.
The controller does not compute an analytic gradient of image quality.
Instead, direction scores estimate which way to move; the arm takes one bounded step, checks the next image, and the measured change in the view-quality index $Q$ indicates whether it helped.
This propose-and-check loop is derivative-free.

![Figure 3. Kinematics, Frames, and the Force Decomposition](aim_2/figures/figure1_generated_example.png)

**Figure 3.** The robotic arm and its sensing: image-guided pose directions, force-regulated normal pressing, and bounded contact behavior across stiff and compliant regions.

The controller does not model the whole chest.
A full model would require registration and would claim more chest geometry than local refinement needs.
Instead, the controller carries a small surface patch where the probe touches, giving the local surface normal, tangent plane, and curvature used to keep contact as the probe slides.
The patch is refined from each new contact point and force-derived normal, using only motion and force information the controller already has.
It is trusted only while recent contact evidence still fits a single smooth surface.
A rib-like transition breaks that assumption, so the controller lowers confidence in the estimate rather than smoothing the edge over.

From image direction evidence, the controller forms bounded probe corrections aimed at improving the view without overshoot.
For each axis, the model gives positive and negative direction scores; their difference is one signed value, so conflicting evidence reduces or cancels motion on that axis.
Each value becomes a capped move: millimeters for a slide, degrees for a rotation.
These moves are checked against one shared step budget; if their combined size is too large, all shrink by the same factor, keeping their relative sizes.
The budget shrinks as $Q$ nears attainment, when the model's ensemble disagrees, or after failed or oscillating steps, toward a small floor.
Scores are in the probe’s coordinates, so the controller converts each slide to world motion using the current probe orientation, and each rotation to a small probe turn.
The local surface estimate shapes the slide to follow the curved surface, so the probe keeps contact while still producing the image-suggested slide or tilt.

The probe's pressing axis is driven by force, not by the image direction scores that move the other axes.
The controller holds measured contact force to a target, not a commanded depth, because no single depth keeps contact firm across changing stiffness: too hard on a rib, too light between ribs.
Admittance control holds this target: it turns the gap between measured and target force into a small, capped move, pressing when force is low and retracting when high, only enough to close it.
Because the axis is regulated to a force, the target can stay fixed or shift.
On a stiff rib a small move raises force sharply, so a responsiveness suited to soft tissue would overshoot the target there...
* The controller estimates how stiff the local surface is from the force and motion changes it already measures.
* The controller makes smaller pressing adjustments on stiff regions and allows larger recovery adjustments on softer regions.
* The system updates its stiffness estimate only when recent motion gives enough useful information.
* Each pressing move is limited by both a movement cap and a force-change cap.
* The allowed force range is anchored to conservative literature-based contact-force values, not claimed as a proven TTE force standard.

*When Image Evidence Is Allowed to Change the Pressing Force Target...*
* Explains when the integrated arm is allowed to change the pressing-force target, and when it must hold instead.
* The adaptive force target can only rise by a small bounded amount above the baseline force.
* That force increase is clipped inside the same safe force band used by the normal force controller.
* Low image quality alone does not tell the robot to press harder because many different problems can make the image look bad.
* A force increase is allowed only when poor coupling, measured under-pressing, stable contact, and low uncertainty all agree.
* If the problem looks like wrong window, poor angle, shadowing, or penetration limit, the system does not treat it as a reason to press harder.
* Force changes happen slowly enough that the probe can re-steer after each adjustment instead of force and pose fighting each other.

*How the Full Controller Runs and What Exactly Is Being Compared...*
* Explains how the separate image, force, surface, safety, and operator pieces run together as one controller.
* The main comparison is fair because both image-guided arms use the same pose-refinement engine and the same normal-force loop.
* The key tested difference is that the pose-only arm keeps the force target fixed, while the integrated arm can adapt it through the adaptive force gate.
* $Q$ is used to check whether a completed action helped, but $Q$ does not directly choose the force change.
* Each trial starts from a matched near-window pose, so differences between arms can be traced to the control strategy rather than the starting position.
* Each update combines the image packet, probe pose, force sensing, contact information, recent history, and reliability checks into one controller state.
* The controller keeps signal roles separate: some signals suggest action, some limit action, some help stop, and some shape motion along the surface.
* Model uncertainty and physical reliability are treated as separate checks, so image confidence cannot override poor contact or stale physical information.
* The operator chooses the target view, places the probe near the window, authorizes assistance, and remains the final authority if the bounded search stalls.

*How the System Limits Risk from a Jumpy or Wrong Image Signal...*
* Explains how the controller limits what the image model can cause when its output is jumpy, uncertain, or wrong.
* The image signal can propose an action, but the system tests that action before treating it as useful.
* Each pose move or force change is small, bounded, and reversible.
* A completed action is kept only if the next measured $Q$ change shows that it helped; otherwise the system holds, rejects, or reverses it.
* A confident image prediction is still not enough to act if the frame is stale, force is near a limit, contact is unreliable, or safety checks fail.
* The system blocks risky action through timing checks, uncertainty checks, and physical limits.
* A sudden $Q$ spike cannot declare success because attainment must persist over a required dwell time.
* The normal-force loop keeps safe contact even when image-guided motion is paused or blocked.
* The supervisor can choose safe states such as hold, unload, retract, safety stop, or operator handoff.
* Admits that a persistent, confident model error cannot be fully prevented by uncertainty checks alone.

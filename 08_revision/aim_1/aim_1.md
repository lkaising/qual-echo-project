### Aim 1. Establish a control-relevant image-quality feedback signal and pose-response envelope for runtime TTE acquisition.

Aim 1 qualifies the image-quality signal before any controller uses it. The work uses recorded echocardiography clips and benchtop tests, not closed-loop control.
A deep-learning model emits a structured per-frame packet rather than one score.
Its main runtime summary is the view-quality index, Q = p_target × A: the selected view’s probability times its adequacy score.
In Aims 2 and 3, direction scores guide probe motion, while Q gates step size and contributes to attainment and stopping logic.
Diagnostic adequacy is evaluated separately by blinded expert review.

**Rationale.** Deep-learning echo quality scoring is well developed for offline assessment and real-time operator guidance [4, 13], but its output is not established as control-ready.
Even reaching a target view on a phantom [12] does not prove the signal has the properties a controller needs.
The signal must update with a short, predictable delay, stay stable under held conditions, respond in a graded way as acoustic coupling degrades, and provide usable local structure as the probe’s position and angle change.
These scores can also be nonlinear and jump between frames.
The main risk is a flat-then-cliff response: nearly flat across small probe adjustments, then falling sharply, so the local image evidence may not distinguish improving from worsening moves.
Aim 1 therefore treats the packet as a sensor to qualify, not as a classifier to trust on accuracy alone.

**Design and methods.** At each model update, the packet reports view probabilities (PLAX, PSAX, A4C, other), adequacy components, degradation indicators (coupling, shadowing, penetration), ten direction scores (five opposed plus/minus pairs over five image-guided probe degrees of freedom), and four uncertainty values.
The direction scores suggest how to nudge the probe.
For the view-quality index, p_target comes from the view probabilities, and A comes from the adequacy components: anatomic visibility, correct plane and level, and correct proportions without foreshortening.
A is the geometric mean of these components, each clipped to a small floor.
This makes A a soft-AND: high only when all three components are high, so a correctly classified but distorted view receives a low score.
Q is therefore the model's runtime adequacy proxy for the selected view.

The model is a multi-head convolutional neural network (CNN).
An ImageNet-pretrained ResNet-50 serves as the shared feature extractor, chosen because B-mode echocardiography has limited data and depends on local texture and shape.
At each update, the network reads either one grayscale frame or a short frame window; each frame is copied into three channels for ResNet-50.
For a window, their features are averaged, reducing speckle and single-frame jumps.
The shared features feed four heads (Figure 1).
The view and degradation heads are image-only.
The adequacy and direction heads are conditioned on the operator-selected target view through feature-wise linear modulation (FiLM), which maps the target to per-feature scale and shift values.
By design, the target reaches only these two heads, and the view head is trained to report the visible view, not the requested one.
Aim 1 tests this firewall by holding the image fixed, changing only the target, and requiring the view probabilities to stay the same.

![Figure 1. Shared CNN packet architecture for Aim 1](figures/figure1.png)

**Figure 1.** The shared CNN separates image-only view/degradation outputs from target-conditioned adequacy/direction outputs, so Q combines p_target and A without letting the target bias the view estimate.

No single public dataset contains all needed views and labels, so four are combined: CAMUS provides expert quality grades for adequacy scoring, TMED-2 supplies view labels and examples outside the target views, EchoNet-Dynamic adds many A4C clips, and Unity Imaging adds graded PLAX clips.
PSAX is included only if enough reliable examples are available.
Each patient, or each study when patient identity is unavailable, goes into one training, validation, or test set, so its frames are never split across sets.
The test set is used only for final evaluation.
The same preprocessing runs in training and at runtime (Figure 2): it removes scanner text and graphics, puts anatomy on a common pixel scale, and normalizes image brightness.
This reduces the chance the model learns scanner appearance instead of cardiac anatomy.

![Figure 2. Preprocessing standardizes frames across devices](figures/figure2.png)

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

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

**Design and methods.** For each frame the packet reports view probabilities (PLAX, PSAX, A4C, and other), three adequacy components, three degradation indicators, ten direction scores (five opposed plus/minus pairs over the five image-guided probe degrees of freedom), and four uncertainty values.
The view-quality index takes p_target from the view probabilities and A from the three adequacy components: anatomic visibility, correct plane and level (including mid-papillary level for PSAX), and correct proportions without foreshortening.
A is their geometric mean, each component clipped to a small floor.
This acts as a soft-AND: A is high only when all three are high, so a correctly classified but distorted view cannot produce a high adequacy score.
Q serves as the runtime adequacy proxy; the direction scores indicate how to nudge the probe.

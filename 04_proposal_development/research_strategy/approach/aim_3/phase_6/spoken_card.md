# Aim 3 — Spoken Card

*Spoken-defense summary, ~30–60 seconds. Plain language, meant to be spoken.*

---

Aim 3 predicts that closing the perception-control loop lets the robot hold a good cardiac view better than a loop that steers by the image but does not regulate contact force — holding the view longer, recovering it faster after a disturbance, and degrading less as disturbance grows, all within safe force bounds.

We measure three things: how long the view stays above a diagnostic-quality threshold, how fast it is recovered after a loss, and whether contact force stays inside a safe envelope.

The prediction can fail. If the simpler image-driven loop — the one without force regulation — holds and recovers the view just as well, the prediction is wrong, and we report a clean negative, not a failed aim.

We test this in two stages. First, a programmable motion phantom, where the same disturbance can be imposed over and over, with breathing motion as the anchor. Then a small, supervised feasibility study in healthy volunteers, on real anatomy.

Aim 3 completes the proposal's arc. Aim 1 characterized the image-quality signal as a control signal; Aim 2 used it to reach a view; Aim 3 asks whether it can hold that view under realistic disturbance — the harder capability our central hypothesis predicts — without claiming clinical validation.

---

*Word count: ~204 words.*

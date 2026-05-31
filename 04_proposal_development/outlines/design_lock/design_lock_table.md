# Design-Lock Table
### Authoritative Record of Locked Core Design Choices for the Closed-Loop Robotic TTE Acquisition Proposal

## Purpose

This is the single authoritative table required by item 1 of the *Proposal Finalization Specification*. It locks every core design choice before prose editing begins, so downstream items inherit fixed values rather than provisional ones. Until a row is locked here, the corresponding choice in the proposal reads as provisional.

## How to Use This Table

This artifact has two roles: a working ledger now and a final deliverable at the end. Fill one row each time its decision is locked, and leave the rest marked `Pending`. Finalize the table last, once every dependent item is committed, so no decision is held un-recorded.

The four columns are fixed by specification item 1 and are not extended:
- **Item.** The core design choice, with the governing specification item in parentheses.
- **Locked choice.** The committed value or rule.
- **Justification.** The brief reason the choice is defensible.
- **Location in proposal.** Where the choice is stated in `proposal_working_draft.md`.

Locked values are mirrored into the proposal prose; this table is the source of record if the two ever drift.

---

## Locked Core Design Choices

| Item | Locked choice | Justification | Location in proposal |
|---|---|---|---|
| Model (item 3) | Deep-learning view-adequacy estimator, fine-tuned from a pretrained backbone (not de novo, not frozen). Per-frame B-mode input with optional short-window temporal aggregation; continuous 0-to-1 adequacy score. One shared, view-conditioned model class across PLAX, mid-papillary PSAX, and A4C. Architecture and vendor deferred. | Public-dataset anchoring (item 23) makes fine-tuning the sample-efficient, low-overfit posture; continuous real-time TTE quality scoring has precedent in [M55]; a class-level lock with deferred architecture preserves the scope-mandated platform neutrality. | Aim 1 Design and methods (estimator definition). |
| Dataset (item 23) | Train and validate on four public, expert-annotated echo datasets: CAMUS (apical good/medium/poor quality grades, primary adequacy anchor), TMED-2 (view-type labels plus unlabeled pool), EchoNet-Dynamic (large-scale A4C), Unity Imaging (PLAX plus quality). Inherit each dataset's published labeling level, categories, rater counts, and disagreement rule. Endpoint rating of robot-acquired views is separate (item 25). | Anchors the signal to externally validated expert labels rather than a single in-house rater; spans both target acoustic windows; datasets carry published protocols and splits. Mid-papillary PSAX lacks a public quality-grade source, absorbed by the PLAX+A4C fallback. | Aim 1 Design and methods (training and validation data). |
| Controller (item 5) | Pending | Pending | Pending |
| Robot platform (item 11) | Collaborative manipulator capable of multi-axis software-configurable force/impedance or admittance control, with contact-force/wrench sensing by either a wrist-mounted six-axis force/torque sensor or joint-torque-based estimation. Probe held in a rigid custom end-effector holder, driven over a standard robot-control middleware stack (for example ROS 2 / MoveIt 2) whose high-rate control interface exceeds the perception loop, so the perception signal sets loop bandwidth. Multi-axis force control is the load-bearing requirement, letting the four-arm ablation run as internal controller variants on one platform. Specific arm and sensor vendor deferred. | Six- and seven-axis collaborative arms with end-effector or joint-torque force sensing are the field-standard robotic-ultrasound vehicle [M30], [M42], [M97], [M98]. Multi-axis software-configurable force control is the decisive feasibility lever: single-axis compliance forecloses the image-coupled force-pose ablation Aim 2 commits to, whereas multi-axis impedance/admittance supports it [M30], [M42], [M97]. A class-level lock with deferred vendor preserves the scope-mandated platform neutrality and matches the Model-row posture. | Aim 2 Design and methods (collaborative manipulator holding the probe; multi-axis software-configurable force/impedance control); inherited as a build-time cross-aim lock by Aim 3 Design and methods. |
| Phantom (item 12) | Commercial off-the-shelf adult TTE training phantom presenting chest-wall and rib context with standard PLAX, mid-papillary PSAX, and A4C windows (for example CAE Blue Phantom, Kyoto Kagaku, or CIRS), used as-is for the static stage. Dynamic stage: the same phantom mounted on a programmable single-axis motion stage imposing the respiratory-displacement severity axis, with rib-shadow, restricted-window, and coupling-loss disturbances added as modular, build-contingent fixtures rather than a fully dynamic cardiac phantom. Realistic standard views are stated as supporting the blinded diagnostic-quality endpoints. Vendor deferred. | Static and semi-static cardiac phantoms are the established substrate for repeatable, trial-based attainment testing [M30], [M42], [M98]; a programmable rig imposing respiratory displacement is the precedented route to maintenance and recovery testing [M97], [M78]. Realistic standard views anchor the diagnostic-quality endpoints [M45]; the simplified-substrate and build-feasibility limits are stated transparently in Aims 2 and 3 [M78]. | Aim 2 Design and methods (static chest-and-heart phantom with partial rib and intercostal constraint); Aim 3 Design and methods (programmable single-axis motion stage; modular disturbance fixtures). |
| Target views (item 8) | Pending | Pending | Pending |
| Thresholds (items 4, 14) | Pending | Pending | Pending |
| Trial counts (item 7) | Pending | Pending | Pending |
| Statistical margins (items 26, 27) | Pending | Pending | Pending |
| Safety limits (item 13) | Pending | Pending | Pending |
| Volunteer scope (item 31) | Pending | Pending | Pending |

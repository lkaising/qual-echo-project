# Aim 1 Integration Pull-List

**Purpose.** A self-contained list of the design decisions to fold into Aim 1 so it answers the committee. Each item carries the depth the committee asked for. This is the source of record; nothing here points back to another document.

**Scope note.** Aim 1 is the offline-plus-benchtop characterization aim. It qualifies the signal and trains the model. It does not run the closed loop. Items below stay on the perception and signal-characterization side. The controller, force law, surface handling, and safety supervisor belong to Aims 2 and 3 and are not pulled here.

**One structural change to be aware of.** The current Aim 1 is written around a single scalar `s = P(view) x adequacy`. The integration replaces that with a structured per-frame packet and a view-quality index `Q`. Removal and rewording of the old `s` text is a later editing pass, per your instruction. This list is only what to pull in.

**Committee-concern tags used below:**
- **[CNN]** demonstrate CNN technical knowledge: data and splits, preprocessing, model design, transfer learning.
- **[DEV]** handle non-uniformity across ultrasound devices and operators.
- **[QLABEL]** propose a procedure to generate quality assessments where databases lack them.
- **[PRED]** predictability of a non-linear, jump-prone ML signal in a closed loop (Aim 1 carries the perception-side share only).
- **[METRIC]** target metrics driven by intended use and literature, with acceptable ranges.
- **[LANG]** specialized term to define in plain language on first use.

---

## A. Signal definition: structured packet plus a view-quality index

- The model emits a structured per-frame packet, not a single scalar. The packet has five groups: **view probabilities** over {PLAX, PSAX, A4C, other} summing to one; **three adequacy components**; **three degradation indicators** (coupling, shadow, penetration); **ten direction scores** (five opposed plus/minus pairs over five probe degrees of freedom); and **four uncertainty values**. Aim 1 characterizes this packet. Downstream control consumes it and never re-reads pixels. **[CNN]**
- The runtime signal Aim 1 qualifies is the **view-quality index** `Q = p_target x A`. `p_target` is the probability the operator-selected target view is present. `A` is a conjunctive aggregate of the three adequacy components. This supersedes the single scalar `s`. **[PRED] [LANG: view-quality index]**
- `A` is the **clipped geometric mean** of three target-conditioned adequacy components: anatomic visibility and completeness (`a_vis`), correct plane and level including mid-papillary for PSAX (`a_plane`), and correct proportions without foreshortening (`a_geom`). Each component is clipped to `[a_floor, 1]` before the mean. **[QLABEL] [METRIC]**
- The geometric mean is a **conjunctive soft-AND**: if any one adequacy component collapses, `A` goes to zero regardless of the others, so a correctly classified but geometrically distorted view cannot score adequate. **[LANG: conjunctive / soft-AND]**
- `Q` is reserved for attainment, stopping, and the survival endpoints. It never selects a probe direction. Direction comes from the direction scores, not from `Q`.
- The clip floor `a_floor` exists to tame `Q` sensitivity near marginal adequacy: a geometric mean's gradient grows without bound as a component approaches zero, which would make `Q` jittery exactly where adequacy is marginal. The residual `Q` sensitivity near marginal adequacy is a named Aim-1 calibration item and bears directly on the predictability question. **[PRED] [METRIC]**

## B. Model architecture (the CNN the committee asked you to specify)

- **Backbone:** a **ResNet-50-class residual CNN**, ImageNet-pretrained, used as a single shared feature extractor. One forward pass feeds all heads. The 2048-dimensional embedding is a fixed ResNet-50 architectural constant, not a tuned value. Rationale to state: B-mode echo is a small-data, texture-and-shape regime where ImageNet convolutional features transfer well, and convolutional locality matches the local image cue behind a direction score. **[CNN]**
- **Temporal handling:** the input is a short stack of `K` grayscale frames. Encode each frame separately, replicating it to three channels for the pretrained stem, and aggregate in feature space by a parameter-free **mean pool**. Reject channel-stacking the `K` frames into the first convolution, which would force relearning the pretrained stem and tie the model to a fixed `K`. **[CNN]**
- Mean pooling over a short window damps frame-to-frame speckle and cardiac-phase flicker, attenuating a one-frame jump by roughly `1/K`. This is the perception-side contribution to predictability. `K` trades stability against group delay of about `(K-1)/(2 * f_acq)` and is selected in Aim 1 from the latency-versus-stability curve, not asserted. **[PRED] [METRIC]**
- **Heads:** four small multilayer-perceptron heads on the shared embedding.
  - **View head:** softmax over the four view classes, image-only.
  - **Degradation head:** three independent sigmoids (coupling, shadow, penetration can co-occur, so sigmoid not softmax), image-only.
  - **Adequacy head:** three independent sigmoids, target-conditioned. Independence is what lets any one component drive `A` to zero.
  - **Direction head:** ten independent sigmoids (the five opposed plus/minus pairs), target-conditioned, unnormalized so zero, one, or several adjustments can be supported. **[CNN]**
- **Target conditioning with a leakage firewall:** the operator-selected target is a task condition, not an image input. Use **FiLM** (Feature-wise Linear Modulation): a small network maps the one-hot target to a per-feature scale and shift applied to the shared embedding. Only the adequacy and direction heads consume the modulated embedding. The view and degradation heads read the unmodulated embedding. Reason: adequacy and direction are target-relative and must be conditioned; view and degradation must not be, or the model could collapse to confirming whatever view was requested. **[CNN] [PRED] [LANG: FiLM conditioning]**
- **Leakage closed three ways:** an architectural firewall (no path from the target into the view head, so the view output is invariant to the target by construction); label separation (the view head is trained on the visible-view label, never on the requested target); and a conditioning-invariance audit at evaluation (hold the image fixed, sweep the target, require the view probabilities to stay invariant while adequacy and direction change). The audit is a hard acceptance gate for Aim 1. **[CNN] [PRED]**

## C. Data, splits, and leakage control

- **Four public corpora, each under its own labeling protocol, with what each anchors:** CAMUS (apical sequences with expert image-quality grades, the primary adequacy anchor); TMED-2 (multi-view labels for the view head, a large unlabeled pool, and the "other" class); EchoNet-Dynamic (large-scale A4C breadth); Unity Imaging (PLAX coverage and quality grades). PSAX is thinnest in public data, which is the stated reason for the pre-specified two-view fallback (PLAX plus A4C) as a scope hedge. **[CNN]**
- **Keep visible-view labels and requested-target conditioning strictly separate.** The visible-view label supervises the view head and is intrinsic to the clip. The requested target is a conditioning input that drives only the adequacy and direction heads, and only where the clip carries matching labels. They never share a label tensor. **[CNN]**
- **Patient-level, leakage-free splits.** The atomic split unit is the patient, or the recording/study where patient identity is unavailable, never the frame or clip, because frames from one clip are near-duplicates that inflate every metric if split across train and test. All clips of a patient go to exactly one of train, validation, or test. A patient appearing in more than one corpus is forced into one subset by a global identity-reconciliation pass before splitting. The test set is held out and touched once, at the end of Aim 1. All ensemble members share the same partition. **[CNN]**

## D. Cross-device and cross-operator handling

- **Cross-device preprocessing, applied identically at training and runtime:** detect the active ultrasound sector and **mask everything outside it**, removing interface chrome, ECG strips, logos, and burned-in text the backbone would otherwise exploit as a device shortcut; **resample to a common physical pixel spacing** so a centimeter of myocardium subtends the same pixel count on every scanner; **resize and pad to the fixed input preserving aspect ratio**, with no anatomy-distorting stretch; **intensity-normalize** to a common dynamic range; and **standardize depth and gain** where metadata exist, folding the residual into augmentation where they do not. This is the direct answer to device and operator non-uniformity. **[DEV] [CNN]**
- Operator and source variation is further absorbed by the multi-corpus training set, which spans different devices, sites, and operators, and by the sector masking that prevents any device-specific overlay from acting as a shortcut. **[DEV]**

## E. Augmentation

- **Safe, committed augmentations, training stream only:** small intensity, contrast, and gamma jitter and simulated gain shift; speckle-consistent noise and mild blur, which also stress the degradation head; small in-plane rotations and translations and mild scale jitter within the sector, relevant to the direction head's locality; and sector-edge and depth crop jitter. **[CNN]**
- **Forbidden augmentations, with reasons:** lateral (left-right) flips, because chamber laterality is diagnostic and a flip swaps the left and right heart in A4C and inverts the sign of the x-axis direction labels, silently corrupting both the view label and the direction labels; large rotations that would relabel the imaging plane; and elastic or anatomy-warping deformations that invalidate the geometry-adequacy label. **[CNN]**

## F. Transfer learning

- Initialize the backbone from ImageNet weights and the heads and FiLM generator randomly. **[CNN]**
- **Stage 1:** freeze the backbone and train only the heads and FiLM until they stabilize, so random heads do not backpropagate destructive gradients into the pretrained filters. **[CNN]**
- **Stage 2:** unfreeze the backbone top-down with layer-wise (discriminative) learning rates, so general-purpose early layers move little while task-specific late layers adapt more. Rates, epochs, and decay are fixed on validation. **[CNN] [LANG: discriminative learning rates]**
- Optional self-supervised pretraining on the large unlabeled echo pool may initialize the backbone, but the committed, characterizable model is the supervised multi-head ensemble, and the warm start changes no interface.

## G. Generating quality labels where databases lack them

- **Expert adequacy rubric grounded in ASE and BSE minimum-dataset criteria**, mapping anatomic completeness to `a_vis`, correct plane and level (including mid-papillary for PSAX) to `a_plane`, and absence of foreshortening with correct proportions to `a_geom`. A blinded expert pass applies the rubric to a sampled subset of the unlabeled data. This is the requested procedure for generating quality assessments, and it is a real annotation cost the experimental plan must budget. **[QLABEL]**
- **Masked, branch-specific loss:** train each head only where its label exists, with the head's mask set to one only when the clip carries that head's label. Use cross-entropy for the view head and per-component binary cross-entropy for adequacy, degradation, and direction. **Mask, do not zero-fill:** zero-filling a missing adequacy label would teach the model that an unlabeled adequate clip is inadequate. **[QLABEL] [CNN]**
- **Direction labels come from the Aim-1 benchtop pose-response sweeps.** A before-and-after pair around a known probe-frame offset that improved quality supplies a positive direction-score target. This is how an image-only model learns what would help without ever seeing pose, and it ties the training set to the benchtop protocol, which must therefore log those sweeps in label-usable form. **[CNN] [QLABEL]**

## H. Ensemble and uncertainty (perception-side predictability)

- Uncertainty is not a head; it is **disagreement across a deep ensemble**. Train `N` independently initialized copies with independent seeds for head initialization, shuffling, and augmentation, sharing identical architecture and the identical patient-level split. At runtime all `N` run the same input. **[PRED] [LANG: deep ensemble]**
- For each scalar output the reported value is the ensemble mean and the uncertainty is twice the population standard deviation, bounded to `[0,1]`. Each group's uncertainty is the maximum component uncertainty in the group, a worst-case read so one unstable component is not hidden by averaging. **[PRED] [METRIC]**
- Whether high uncertainty actually flags unreliable predictions, that is its **calibration**, is an Aim-1 measurement, not an assumption. Ensemble disagreement is the honest detector of out-of-distribution input and instability, which is the perception-side half of the predictability answer: an output prone to jumps can be flagged unreliable when members disagree. **[PRED]**
- Inference cost scales with `N` and is embarrassingly parallel. `N` is chosen against the marginal stability gain and the latency budget. **[METRIC]**

## I. Pose-response, operating curves, and target metrics

- The local pose-response endpoint becomes **characterization of the direction head**: whether the direction scores give usable, locally monotone structure over probe pose within a bounded envelope, plus a capture basin where improving and worsening moves separate above the stability noise floor. **[METRIC] [LANG: capture basin, pose-response envelope]**
- The per-degree-of-freedom step caps used downstream (translation cap and rotation cap) are **sized from the Aim-1 pose-response envelope**, specifically the region where the direction head is locally monotone. The number follows from the measured envelope rather than being asserted. **[METRIC]**
- The attainment threshold on `Q` is **set from an Aim-1 operating curve relating `Q` to blinded two-reader diagnostic adequacy**, not asserted. Producing this curve is an Aim-1 deliverable, and it drives the threshold from the intended diagnostic use. **[METRIC] [PRED]**
- Aim 1 sets, from its own curves and the literature, the remaining values used downstream: the dwell the view must hold (from stability and cardiac-cycle literature), the hard uncertainty cutoff (from uncertainty calibration), the direction-score quiescence bound at the optimum (from pose-response near the optimum), the minimum meaningful change in `Q` at the stability noise floor, the adequacy clip floor `a_floor`, and the frame-window length `K` and ensemble size `N` from the latency-versus-stability curve and the latency budget. **[METRIC]**

---

## What stays out of Aim 1 (do not pull here)

- The controller fusion, the trust-region step engine, surface-patch geometry, the normal-force admittance and adaptive-force law, and the safety supervisor with its verdict states. These are Aims 2 and 3.
- The full predictability answer is a closed-loop story: persistence and dwell, the uncertainty and reliability gates, the physical caps, and the post-step quality-change validation. Aim 1 carries only its share: temporal pooling that damps per-frame jumps, ensemble uncertainty that detects instability, and the calibration that proves the uncertainty is informative. Keep the rest in Aims 2 and 3 so Aim 1 stays the signal-characterization aim.

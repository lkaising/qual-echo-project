# Aim 1 — Revised Skeleton (build scaffold)

**What this is.** The structural scaffold for the revised Aim 1. Each section lists the
content to write, where it comes from, and which committee concern it answers. Write prose
into this; do not treat the bullets as final wording.

**The one structural change driving the rewrite.** The old Aim 1 qualified a single scalar
`s = P(view) x adequacy`. The revision qualifies a **structured per-frame packet** plus a
**view-quality index `Q = p_target x A`**. The model also becomes a fully specified multi-head
CNN. This is what expands "Design and methods" from one block into seven subsections.

**Tag key.**
`[cur: ...]` content already in the current Aim 1 draft (reuse / adapt).
`[pull: X]` source is pull-list section X.
`[cmte: TAG]` answers a committee concern (CNN, DEV, QLABEL, PRED, METRIC, LANG, FIG).

---

## At-a-glance: committee concern -> where it now lives

| Committee concern | Where it is answered in revised Aim 1 |
|---|---|
| CNN under-specified (data, splits, preprocessing, model, transfer) | D2 (model), D3 (data + preprocessing), D4 (augmentation + transfer) |
| Predictability of jump-prone ML signal (perception-side share) | Rationale, D1 (Q + conjunctive A), D2 (temporal pooling, FiLM firewall), D6 (ensemble + calibration) |
| Cross-device / cross-operator non-uniformity | D3 (sector masking, common pixel spacing, intensity norm, multi-corpus) |
| Quality-label procedure missing from databases | D5 (expert rubric, masked branch-specific loss, benchtop direction labels) |
| Target metrics driven by use + literature, with ranges | D7 (metric table + operating curves), Expected outcomes |
| Dense, jargon-heavy language; define specialized terms | "Terms to define" list at end; flagged inline with [cmte: LANG] |
| Use real figures / own designs | "Figures to add" list at end |

Control-theory, force-law, hybrid force/motion, cost-benefit, and human-operator-role items
from the committee live in Significance and Aims 2/3, not here. Noted so they are not lost.

---

## Section map (new Aim 1 structure)

1. Title + opening framing
2. Rationale
3. Design and methods
   - D1. Signal definition: per-frame packet + view-quality index `Q`
   - D2. The model: multi-head CNN with target conditioning
   - D3. Data, splits, and cross-device preprocessing
   - D4. Augmentation and transfer learning
   - D5. Generating quality labels where databases lack them
   - D6. Ensemble and uncertainty (perception-side predictability)
   - D7. Characterization protocol: qualifying the signal as a sensor
4. Expected outcomes
5. Potential problems and alternatives
6. Rigor

---

## 1. Title + opening framing

**Title.** Keep: "Establish a control-relevant image-quality feedback signal and pose-response
envelope for runtime TTE acquisition." Consider a plainer subtitle gloss for the reader. `[cmte: LANG]`

**Opening paragraph — write to cover:**
- Aim 1 qualifies the perception signal before any controller consumes it. `[cur: intro]`
- Scope boundary stated up front: offline + benchtop characterization only; Aim 1 does **not**
  run the closed loop; controller, force law, surface handling, safety supervisor are Aims 2/3. `[pull: scope note]`
- The model emits a structured packet; the qualified runtime signal is the view-quality index
  `Q`. Define "view-quality index" in one plain sentence on first use. `[pull: A] [cmte: LANG]`
- The separation that holds proposal-wide: `Q` drives controller actions and stopping logic in
  Aims 2/3; blinded expert review, not `Q`, judges diagnostic adequacy. `[cur: intro]`

---

## 2. Rationale

**Write to cover:**
- A controller needs more than a correct label: bounded latency, stability under held
  conditions, a graded (monotone) response as coupling degrades, and usable local structure as
  probe pose changes. `[cur: rationale]`
- Reaching a view on a phantom (e.g. DRL visual servoing) does not establish any of these. `[cur: rationale]`
- The predictability problem named directly: ML view scores are non-linear, can jump, and are
  not self-evidently safe to close a loop on. Aim 1 makes that risk **testable** rather than
  assumed. This is the perception-side share of the predictability answer; the closed-loop
  share is Aims 2/3. `[pull: H, scope] [cmte: PRED]`
- The flat-then-cliff failure: if the signal is near-binary across pose, "image-guided
  refinement" silently degrades into bounded search until it hits the slope. Aim 1 tests this
  before the signal closes any loop. `[cur: rationale]`

---

## 3. Design and methods

### D1. Signal definition: per-frame packet + view-quality index `Q`

**Write to cover:**
- The model emits a **structured per-frame packet**, not a scalar. Five groups: `[pull: A] [cmte: CNN]`
  - view probabilities over {PLAX, PSAX, A4C, other}, summing to one;
  - three adequacy components;
  - three degradation indicators (coupling, shadow, penetration);
  - ten direction scores (five opposed plus/minus pairs over five probe degrees of freedom);
  - four uncertainty values.
- The runtime signal Aim 1 qualifies is `Q = p_target x A`. `p_target` is the probability the
  operator-selected target view is present; `A` aggregates adequacy. Supersedes `s`. `[pull: A] [cmte: PRED, LANG]`
- `A` is the **clipped geometric mean** of `a_vis` (anatomic visibility/completeness),
  `a_plane` (correct plane/level, incl. mid-papillary for PSAX), `a_geom` (correct proportions,
  no foreshortening). Each clipped to `[a_floor, 1]` before the mean. `[pull: A] [cmte: QLABEL, METRIC]`
- Geometric mean = **conjunctive soft-AND**: any one component collapsing drives `A` to zero,
  so a correctly classified but distorted view cannot score adequate. Define "conjunctive /
  soft-AND" plainly. `[pull: A] [cmte: LANG]`
- `Q` is reserved for attainment, stopping, and survival endpoints. It never selects a probe
  direction; direction comes from the direction scores. `[pull: A]`
- `a_floor` exists to tame `Q` sensitivity near marginal adequacy (a geometric mean's gradient
  blows up as a component approaches zero). Residual sensitivity near marginal adequacy is a
  named Aim 1 calibration item tied to predictability. `[pull: A] [cmte: PRED, METRIC]`

### D2. The model: multi-head CNN with target conditioning

**Write to cover:**
- **Backbone:** ResNet-50, ImageNet-pretrained, single shared feature
  extractor; one forward pass feeds all heads. It is the reference instantiation, swappable for
  a comparable residual CNN if validation favors it. 2048-dim embedding is a fixed architectural
  constant. Rationale: B-mode echo is a small-data, texture-and-shape regime where ImageNet
  convolutional features transfer well, and convolutional locality matches the local cue behind
  a direction score. `[pull: B] [cmte: CNN]`
- **Temporal handling:** input is a short stack of `K` grayscale frames; encode each separately
  (replicate to three channels for the pretrained stem); aggregate in feature space by
  parameter-free **mean pool**. Reject channel-stacking `K` frames into the first conv (forces
  relearning the stem, ties model to fixed `K`). Mean pooling damps speckle and cardiac-phase
  flicker, attenuating a one-frame jump by ~`1/K`: the perception-side contribution to
  predictability. `K` trades stability vs group delay ~`(K-1)/(2 f_acq)` and is selected in Aim
  1 from the latency-vs-stability curve, not asserted. `[pull: B] [cmte: CNN, PRED, METRIC]`
- **Four heads on the shared embedding:** `[pull: B] [cmte: CNN]`
  - view head: softmax over four classes, image-only;
  - degradation head: three independent sigmoids (can co-occur), image-only;
  - adequacy head: three independent sigmoids, target-conditioned (independence is what lets one
    component drive `A` to zero);
  - direction head: ten independent sigmoids, target-conditioned, unnormalized (zero, one, or
    several adjustments can be supported).
- **Target conditioning via FiLM, with a leakage firewall:** the operator-selected target is a
  task condition, not an image input. A small network maps the one-hot target to per-feature
  scale and shift on the shared embedding. Only adequacy and direction heads consume the
  modulated embedding; view and degradation heads read the unmodulated embedding. Reason: view
  and degradation must not be target-conditioned, or the model could collapse to confirming
  whatever view was requested. Define "FiLM" plainly. `[pull: B] [cmte: CNN, PRED, LANG]`
- **Leakage closed three ways:** architectural firewall (no path from target into view head);
  label separation (view head trained on visible-view label, never on requested target);
  conditioning-invariance audit at evaluation (hold image fixed, sweep target, require view
  probabilities invariant while adequacy/direction change). The audit is a **hard acceptance
  gate** for Aim 1. `[pull: B] [cmte: CNN, PRED]`

**Figure:** multi-head architecture diagram (backbone -> embedding -> FiLM -> four heads),
your own schematic. `[cmte: FIG]`

### D3. Data, splits, and cross-device preprocessing

**Write to cover:**
- **Four public corpora, each under its own labeling protocol, with what each anchors:** `[pull: C] [cmte: CNN]`
  - CAMUS: apical sequences with expert image-quality grades; primary adequacy anchor;
  - TMED-2: multi-view labels for the view head, a large unlabeled pool, and the "other" class;
  - EchoNet-Dynamic: large-scale A4C breadth;
  - Unity Imaging: PLAX coverage and quality grades.
  - Target is all three views (PLAX, PSAX, A4C). PSAX is thinnest in public data, so it is
    conditional on a dual gate, data sufficiency plus inter-rater agreement; the subset narrows
    to PLAX + A4C only if that gate fails. `[pull: C]`
- Keep visible-view label and requested-target conditioning strictly separate; they never share
  a label tensor. `[pull: C] [cmte: CNN]`
- **Patient-level, leakage-free splits:** atomic unit is the patient (or recording/study where
  identity is unavailable), never the frame/clip; all clips of a patient go to one of
  train/val/test; a global identity-reconciliation pass forces cross-corpus duplicates into one
  subset; held-out test touched once, at the end of Aim 1; all ensemble members share the same
  partition. `[pull: C] [cmte: CNN]`
- **Cross-device preprocessing, identical at train and runtime (direct answer to non-uniformity):**
  detect active ultrasound sector and mask everything outside it (removes chrome, ECG strips,
  logos, burned-in text the backbone would exploit as a device shortcut); resample to a common
  physical pixel spacing (so a cm of myocardium subtends the same pixel count on every scanner);
  resize and pad to fixed input preserving aspect ratio; intensity-normalize to a common dynamic
  range; standardize depth/gain where metadata exist, fold residual into augmentation where they
  do not. Multi-corpus training plus sector masking absorb operator/source variation. `[pull: D] [cmte: DEV, CNN]`

**Figure:** preprocessing pipeline with a real echo frame before/after sector masking. `[cmte: FIG]`

### D4. Augmentation and transfer learning

**Write to cover:**
- **Committed augmentations (training stream only):** small intensity/contrast/gamma jitter and
  simulated gain shift; speckle-consistent noise and mild blur (also stress the degradation
  head); small in-plane rotations/translations and mild scale jitter within the sector (relevant
  to the direction head's locality); sector-edge and depth crop jitter. `[pull: E] [cmte: CNN]`
- **Forbidden augmentations, with reasons:** lateral (left-right) flips, because chamber
  laterality is diagnostic and a flip swaps left/right heart in A4C and inverts the sign of the
  x-axis direction labels; large rotations that relabel the imaging plane; elastic or
  anatomy-warping deformations that invalidate the geometry-adequacy label. `[pull: E] [cmte: CNN]`
- **Transfer learning, two stages:** initialize backbone from ImageNet, heads and FiLM
  generator random. Stage 1: freeze backbone, train heads and FiLM until stable (random heads do
  not backprop destructive gradients into pretrained filters). Stage 2: unfreeze backbone
  top-down with layer-wise (discriminative) learning rates (early general layers move little,
  late task-specific layers adapt more); rates/epochs/decay fixed on validation. Optional
  self-supervised warm start on the unlabeled pool changes no interface. Define "discriminative
  learning rates" plainly. `[pull: F] [cmte: CNN, LANG]`

### D5. Generating quality labels where databases lack them

**Write to cover:**
- **Expert adequacy rubric grounded in ASE/BSE minimum-dataset criteria**, mapping anatomic
  completeness -> `a_vis`, correct plane/level (incl. mid-papillary PSAX) -> `a_plane`, absence
  of foreshortening / correct proportions -> `a_geom`. A blinded expert pass applies it to a
  sampled subset of the unlabeled data. This is the requested label-generation procedure and a
  real annotation cost the plan must budget. `[pull: G] [cmte: QLABEL]`
- **Masked, branch-specific loss:** train each head only where its label exists (mask = 1 only
  when the clip carries that head's label). Cross-entropy for the view head; per-component binary
  cross-entropy for adequacy, degradation, direction. **Mask, do not zero-fill** (zero-filling a
  missing adequacy label would teach the model an unlabeled adequate clip is inadequate). `[pull: G] [cmte: QLABEL, CNN]`
- **Direction labels come from the Aim 1 benchtop pose-response sweeps:** a before/after pair
  around a known probe-frame offset that improved quality supplies a positive direction-score
  target. This is how an image-only model learns what would help without ever seeing pose; it
  ties the training set to the benchtop protocol, which must log those sweeps in label-usable
  form. `[pull: G] [cmte: CNN, QLABEL]`

### D6. Ensemble and uncertainty (perception-side predictability)

**Write to cover:**
- Uncertainty is not a head; it is **disagreement across a deep ensemble**. Train `N`
  independently initialized copies (independent seeds for head init, shuffling, augmentation),
  identical architecture and identical patient-level split; all `N` run the same input at
  runtime. Define "deep ensemble" plainly. `[pull: H] [cmte: PRED, LANG]`
- Reported value per scalar output = ensemble mean; uncertainty = twice the population standard
  deviation, bounded `[0,1]`; each group's uncertainty = the maximum component uncertainty
  (worst-case read, so one unstable component is not hidden by averaging). `[pull: H] [cmte: PRED, METRIC]`
- **Calibration is measured, not assumed:** whether high uncertainty actually flags unreliable
  predictions is an Aim 1 measurement. Ensemble disagreement is the honest out-of-distribution /
  instability detector; this is the perception-side half of the predictability answer. `[pull: H] [cmte: PRED]`
- Inference cost scales with `N`, embarrassingly parallel; `N` chosen against marginal stability
  gain and the latency budget. `[pull: H] [cmte: METRIC]`

### D7. Characterization protocol: qualifying the signal as a sensor

**What D7 characterizes.** The individual heads (view, adequacy, degradation, direction)
are validated as ordinary model evaluation: held-out accuracy against their labels, reported
compactly, with no pre-committed numeric boundary. What Aim 1 *characterizes* are the
properties of the formed signal that no single head outputs and that training does not
guarantee: timing, stability, whether the uncertainty signal is informative at all, and the
spatial region where the packet as a whole can be trusted to drive bounded refinement. These
four are the sensor-qualification work; the heads are not re-litigated as control endpoints.
`[cur: design] [pull: H, I] [cmte: METRIC, PRED]`

**Properties measured:**
- **Latency:** full sensor-to-formed-signal time and update rate. A system property, not a
  head output. Benchtop only. `[cur] [pull: I] [cmte: METRIC]`
- **Stability:** median absolute deviation of `Q` under held-constant conditions; this is the
  noise floor the capture-basin criterion references. Clean floor from benchtop; physiological
  variation from offline replay, reported separately. `[cur] [pull: I] [cmte: METRIC]`
- **Uncertainty informativeness:** whether ensemble disagreement separates reliable from
  unreliable predictions at all. Treated as pass/fail, not a catalog of what raises
  disagreement; the operational cutoff is a downstream value set from the calibration curve,
  not characterized here. `[pull: H] [cmte: PRED, METRIC]`
- **Capture basin (operating envelope):** the pose region around a known-good window where the
  packet as a whole (direction usable, `Q` rising, view stable, uncertainty low) is trustworthy
  enough for bounded local refinement. This replaces the old per-scalar pose-response endpoint:
  the controller no longer hill-climbs `Q`, so the question is not whether `Q` has a gradient
  but whether the assembled packet gives reliable local guidance over a measurable region.
  Emergent and measured, which is why it stays in D7. Define "capture basin" plainly.
  `[cur: design] [pull: I] [cmte: METRIC, LANG]`

**Two substrates (each carries what the other physically cannot):** `[cur: design]`
- **Benchtop (live, dual-host, timestamped end to end):** the full sensor-to-formed-signal
  latency; the clean stability noise floor; the pose sweep that maps the capture basin out to
  the committed search bound. The pose sweep also generates the direction-head labels (link to
  D5). Manipulations stay within a logged, bounded contact regime so they are representative
  `[optional half-clause; cut if it reads as force-adjacent, force proper is Aim 2]`.
  `[cur: design] [pull: G, I]`
- **Offline replay (archival clips):** the inference-and-aggregation latency leg only;
  physiological stability variation; and the model-facing checks that need scale and patient
  diversity, namely secondary agreement of the adequacy head with blinded expert grades,
  off-target view rejection via TMED-2, the conditioning-invariance audit (the hard gate
  established in D2), uncertainty calibration, and the `Q`-to-blinded-two-reader-adequacy
  operating curve that sets the downstream attainment threshold. `[cur: design] [pull: B, H, I]`

**Metric table (qualification thresholds only; scannable).** Downstream-set values (`Q`
attainment threshold, per-DOF step caps, `K`, `N`, `a_floor`, dwell, uncertainty cutoff) are
not here; they live in Expected Outcomes. `[cur: table] [pull: I] [cmte: METRIC]`

| Property | Target (use-driven) |
|---|---|
| Latency | median <= 100 ms; 95th pct <= 150 ms; >= 10 Hz update |
| Stability | median absolute deviation of `Q` <= 0.05 in held-constant windows |
| Uncertainty | ensemble disagreement separates reliable from unreliable predictions |

`[skeleton note: if the uncertainty row reads awkwardly beside the two numeric rows, drop it to
one line of prose and keep a two-row numeric table. Column header "Target" can also be
"Acceptance target." Decide once the surrounding prose is written.]`

**Feeds (no standalone operating-curves block).** These measurements produce the operating
curves and fix the downstream values enumerated in Expected Outcomes; D7 does not re-list them.
The old "Operating curves Aim 1 produces" block is removed for this reason, folding into
Expected Outcomes. `[pull: I]`

---

## 4. Expected outcomes

**Write to cover:**
- Deliverables: latency-stability operating curve; graded coupling/degradation curve; direction
  head / pose-response map with capture basin; uncertainty-calibration curve. `[cur: outcomes] [pull: I]`
- The control-eligible operating envelope: inside it `Q` (and the packet) serve as the bounded
  image-quality input for Aims 2/3; outside it the signal is not used for closed-loop control. `[cur: outcomes]`
- The set of downstream values Aim 1 fixes from its own curves + literature: frame-window `K`,
  ensemble size `N`, clip floor `a_floor`, dwell the view must hold, hard uncertainty cutoff,
  direction-score quiescence bound at the optimum, minimum meaningful change in `Q` at the
  stability noise floor, per-DOF step caps, and the `Q` attainment threshold. `[pull: I] [cmte: METRIC]`
- Primary prediction: the model meets all control-eligible criteria, retains secondary
  agreement with expert-rated adequacy, correctly rejects off-target views, and passes the
  conditioning-invariance audit. `[cur: outcomes] [pull: B]`

---

## 5. Potential problems and alternatives

**Write to cover:**
- Failure modes: signal too slow, too unstable, binary-not-graded under coupling loss, or flat
  across pose. Subtler: no more control-relevant than a simpler non-integrated signal. `[cur: problems]`
- Baselines for the "is it actually better" test: binary contact gate; offline-classifier-only
  output (same model on archived clips); feature-engineered image-entropy scalar. The
  runtime-control justification fails only if a baseline matches on every downstream-relevant
  property; a single-property match narrows the claim. `[cur: problems]`
- Scope-narrowing rules (narrow scope without changing endpoints): `[cur: problems] [pull: C]`
  - narrow to PLAX + A4C if the PSAX dual gate fails (data sufficiency, or expert-agreement below the reference band);
  - bounded scripted local sweep with image-quality stopping if pose-response is only coarse;
  - withdraw the runtime-control claim if no usable pose-response range exists (Aim 1 stands as
    a defensible benchtop + offline negative characterization).
- `Q`-sensitivity near marginal adequacy named as a calibration item, mitigated by `a_floor`. `[pull: A] [cmte: PRED]`

---

## 6. Rigor

**Write to cover:**
- Pre-specified analysis plan; primary contrast is the runtime signal vs the strongest
  non-integrated baseline; effect sizes and confidence intervals alongside p-values; trend
  estimator (Spearman / ordinal / mixed-effects slope) fixed in advance by decision rule. `[cur: rigor]`
- Independent units per property: session (latency), windowed segment (stability),
  coupling-level-by-traversal cell (graded response), pose-offset-by-session cell (pose
  response); within-session repeats modeled as nested. `[cur: rigor]`
- Conditioning-invariance audit as a hard acceptance gate. `[pull: B] [cmte: PRED]`
- Patient-level leakage-free splits restated as a rigor commitment; test touched once. `[pull: C]`
- Expert agreement reported as Cohen's kappa under a pre-specified blinded two-reader rubric;
  off-target rejection as target-vs-off-target discrimination on view-labeled clips. `[cur: rigor]`
- Handoff: the signal carries into Aim 2 only if it satisfies the operating-envelope criteria
  and is re-confirmed at the Aim 1 -> Aim 2 handoff, where a single operating point on the
  latency-stability-pose-response curve is selected to drive the controller within the capture
  basin. `[cur: rigor]`

---

## Figures to add (committee asked for real pictures / own designs, not sterile AI icons)

1. Multi-head CNN architecture (backbone -> embedding -> FiLM -> four heads). Own schematic. (D2)
2. Cross-device preprocessing pipeline, with a real CAMUS frame before/after sector masking. (D3)

Two figures only. The `Q`-composition idea folds into Figure 1. The pose-response / capture-basin
visual is dropped for Aim 1 and handled by plain-language definition; it can be revisited for a
later aim once a measured basin exists. Use a real public-dataset frame for Figure 2 and cite it.

---

## Terms to define in plain language on first use (committee LANG concern)

view-quality index (`Q`); conjunctive / soft-AND; FiLM conditioning; discriminative learning
rates; deep ensemble; capture basin; pose-response envelope. Keep general-engineering terms
(closed-loop control, CNN, transfer learning) undefined; gloss only the specialized ones.

---

## Legacy reconciliation: old `s` text to remove/reword in the later editing pass

Per the pull-list, deletion of old-`s` wording is a separate pass. Spots to revisit once the
skeleton is filled:
- the single-scalar `s = P(target view) x adequacy` definition and every later reference to `s`;
- "the runtime control scalar is their product" framing -> structured packet + `Q`;
- the four-behavior characterization framing -> five behaviors (adds uncertainty calibration);
- the `s*` threshold language in Aims 2/3 -> `Q` threshold from the Aim 1 operating curve
  (cross-aim, flag for the editing pass, do not change here).

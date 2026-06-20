# Figure 1 — Design Spec: Multi-Head Image Model Architecture

**For the designer.** You do not need to have read the proposal. This spec gives you
everything: what the figure must say, a layout wireframe, every box and label, the styling, and
a caption. If anything here is ambiguous, follow the "What the figure must land" section first;
that is the point of the whole image.

---

## 1. Purpose and audience

This figure shows the design of a neural network that looks at heart-ultrasound images and
reports several scores about them. The audience is a technical review committee that wants proof
the system is thought through. The figure replaces a dense paragraph, so it must be readable in
about ten seconds at a glance and reward a longer look.

## 2. What the figure must land (the three takeaways)

1. **One shared network, many outputs.** A single image network processes the picture once, and
   several small "heads" each read its output to answer a different question. It is not four
   separate networks.
2. **The leakage firewall.** The operator tells the system which heart view they are trying to
   get. That choice is allowed to influence some outputs but is deliberately blocked from
   others, so the system cannot simply agree that it sees whatever view was asked for. This is
   the most important idea in the figure and must be visually obvious.
3. **One headline number, `Q`.** Two of the outputs combine into a single quality score, `Q`,
   which is what the rest of the system actually uses.

## 3. 30-second primer (plain language, so the labels make sense)

- The input is a short burst of grayscale ultrasound frames (think of a few consecutive
  black-and-white images of a beating heart).
- A standard image-recognition network (called ResNet-50) turns those pictures into a list of
  numbers that summarize what is in them. This is the "backbone." It is the same backbone for
  everything (weight-shared).
- Four small add-on networks ("heads") each read that summary and answer one question:
  which view is this, is the image degraded, is the chosen view captured well, and which way
  should the probe move.
- "The operator-selected target view" means: before scanning, a person picks which of three
  standard heart views they want (named PLAX, PSAX, A4C). The system should judge adequacy
  relative to that goal, but it must not let the goal bias what view it reports seeing.

---

## 4. Overall layout

Left-to-right flow, landscape orientation. Five zones across: Inputs, Shared encoder,
Conditioning and split, Heads, Readout. Use two clearly separated horizontal lanes after the
encoder: an upper "image-only" lane and a lower "target-conditioned" lane.

Rough wireframe (layout only, not final styling):

```
  INPUTS                ENCODER                 SPLIT (FIREWALL)            HEADS                      READOUT

                                                ┌──── IMAGE-ONLY LANE ───────────────────────┐
  K grayscale  ──►  ResNet-50 backbone  ──►  shared │  ──►  VIEW head   -> PLAX/PSAX/A4C/other │
  echo frames       (shared, ImageNet       image   │      DEGRADATION  -> coupling/shadow/pen │──┐
  (short stack)     pretrained) + mean pool features│                                          │  │
                                                ─────┘                                          ─┘  │
                                                ┌──── TARGET-CONDITIONED LANE ────────────────┐    ├─► full per-frame
  target view  ──►  FiLM conditioning  ────────►│  ──►  ADEQUACY  -> visibility/plane/geometry │    │   PACKET
  (operator picks   (turns the chosen target    │      DIRECTION -> 10 probe-nudge scores      │──┘
   PLAX/PSAX/A4C)    into a scale + shift)       └─────────────────────────────────────────────┘

  Firewall note: the target view enters ONLY the lower lane. It never reaches VIEW or DEGRADATION.

  Readout:  Q = p_target × A
            p_target = VIEW head's probability for the chosen target view
            A        = clipped geometric mean of the three ADEQUACY scores
```

---

## 5. Element-by-element spec

Each element below lists: the on-figure label (use this wording), the shape, and a one-line
gloss of what it represents. Keep labels short on the figure; the caption carries the detail.

**Zone 1: Inputs (far left)**

- **Echo-frame stack.** Label: "K grayscale echo frames (short stack)". Shape: 2 or 3 small
  overlapping image rectangles to suggest a stack. Show them as simple grayscale placeholders, a
  fan/cardioid ultrasound shape if easy. This is the picture input.
- **Target selector.** Label: "Operator-selected target view". Shape: a small control showing
  three options "PLAX / PSAX / A4C" with one highlighted. This is the human's stated goal.

**Zone 2: Shared encoder**

- **Backbone.** Label: "Shared CNN backbone: ResNet-50 (pretrained on ImageNet)". Shape: one
  prominent block. Keep the words "shared" and "pretrained on ImageNet"; they carry meaning the
  committee is looking for. A small "runs on each frame" sub-note is fine.
- **Mean pool + features.** Label: "Mean pool over frames -> shared image features (2048 values)".
  Shape: a small merge node then a features block. This is the one summary every head reads.

**Zone 3: Conditioning and the split (the firewall lives here)**

- **FiLM block.** Label: "FiLM target conditioning (turns the target into a scale + shift)".
  Shape: a block that takes two inputs: the shared image features and the target selector. Its
  output is the conditioned features. The arrow from the target selector goes INTO this block and
  nowhere else.
- **Conditioned features.** Label: "Target-adjusted features". Shape: a features block in the
  lower lane only.
- **The split.** The shared image features fan out into two lanes. Upper lane carries the plain
  shared features. Lower lane carries the target-adjusted features.

**Zone 4: The four heads**

Draw four small head blocks, two per lane. Each shows its name and its outputs.

- **View head** (upper, image-only). Label: "View head -> PLAX / PSAX / A4C / other
  (probabilities, add to 1)". Gloss: which standard view is in the image.
- **Degradation head** (upper, image-only). Label: "Degradation head -> coupling / shadow /
  penetration (each 0 to 1)". Gloss: flags common image-quality problems; more than one can be
  on at once.
- **Adequacy head** (lower, target-conditioned). Label: "Adequacy head -> visibility /
  plane and level / geometry (each 0 to 1)". Gloss: how well the chosen target view is captured.
- **Direction head** (lower, target-conditioned). Label: "Direction head -> 10 probe-nudge
  scores (each 0 to 1)". Gloss: one score for each way the probe could move (5 motions, each in
  two directions).

**Zone 5: Readout (far right)**

- **Packet.** Label: "Per-frame packet (all outputs together)". Shape: a bracket or container
  grouping the four heads' outputs. Optional, light: a small "+ uncertainty values" tag if you
  include the ensemble element (see Section 7).
- **Q readout.** Label: "View-quality index  Q = p_target × A". Shape: a highlighted box pulling
  one arrow from the View head and one from the Adequacy head. Add a small gloss line:
  "p_target = probability of the chosen target view;  A = combined adequacy". This is the
  headline output, so make it the visual endpoint the eye lands on.

---

## 6. The leakage firewall (make this unmistakable)

This is the figure's centerpiece. The reader must see at a glance that the operator's target
influences the lower lane and is blocked from the upper lane.

Do all three:
1. **Color the target path as one traceable color** (see styling). The target selector, the
   FiLM block, the target-adjusted features, and the lower lane share this accent color. The eye
   should be able to follow that color and confirm it never reaches the upper lane.
2. **Physically separate the lanes** with whitespace or a light divider line running between
   them.
3. **Add a short callout** on or near the divider: "Leakage firewall: the chosen target never
   reaches the view or degradation outputs, so the model cannot just confirm the requested view."

Do not let any target-colored arrow, box, or tint cross into the upper lane. If it does, the
figure says the opposite of what it should.

---

## 7. Optional element: the ensemble (include only if space allows)

If there is room without crowding, show that the whole network is run as several independent
copies, and their disagreement is how the system knows when to distrust a prediction.

- Treatment: draw the main network once in full, then 2 or 3 faded duplicate outlines stacked
  behind it, with a label "Run as N independent copies (deep ensemble)".
- Add one small note near the packet: "Disagreement across copies -> the packet's uncertainty
  values".
- Keep it secondary and low-contrast. If it competes with the firewall for attention, drop it.

---

## 8. Styling guidance

- **Overall feel:** clean, technical, flat. Simple rectangles with lightly rounded corners, thin
  connectors, generous whitespace, one clear left-to-right reading direction.
- **Do not** use brain icons, glowing "AI" clip art, 3D bevels, or gradients-as-decoration. The
  committee specifically dislikes sterile icon-driven figures. Plain labeled boxes read as more
  competent here.
- **Color, colorblind-safe (blue/orange family, not red/green):**
  - Image-only lane and its heads: a cool neutral (slate or blue-gray).
  - Target path (selector, FiLM, conditioned features, lower lane and its heads): a warm accent
    (amber or orange). This is the "target influence" color and must be traceable.
  - Backbone and shared features: dark neutral.
  - `Q` readout box: a single distinct highlight (e.g., a green or teal outline) so it stands out
    as the endpoint.
  - Reinforce color with position and labels so the figure still works in grayscale.
- **Type:** one clean sans-serif. Head names slightly larger or bold; output lists smaller.
  Keep all on-figure text terse; the caption explains.
- **Arrows:** thin, single-headed, consistent. Show the data flowing left to right. The only
  arrow entering FiLM from below/left is the target selector.

---

## 9. Exact on-figure label text (so wording stays precise)

- "K grayscale echo frames (short stack)"
- "Operator-selected target view"  with options  "PLAX / PSAX / A4C"
- "Shared CNN backbone: ResNet-50 (pretrained on ImageNet)"
- "Mean pool over frames"
- "Shared image features (2048 values)"
- "FiLM target conditioning (scale + shift)"
- "Target-adjusted features"
- "View head -> PLAX / PSAX / A4C / other (add to 1)"
- "Degradation head -> coupling / shadow / penetration (each 0 to 1)"
- "Adequacy head -> visibility / plane and level / geometry (each 0 to 1)"
- "Direction head -> 10 probe-nudge scores (each 0 to 1)"
- "Per-frame packet"
- "View-quality index  Q = p_target × A"
- Firewall callout: "Leakage firewall: the target never reaches the view or degradation outputs"

Render the "->" marks as small arrows on the figure.

---

## 10. Suggested caption (self-contained, edit to taste)

> **Figure 1. The multi-head image model that produces the runtime quality signal.** A short
> stack of grayscale echocardiography frames passes through one shared convolutional network
> (ResNet-50, pretrained on ImageNet) and is pooled into a single set of image features. Four
> small heads read these features. Two read them directly: the view head reports which standard
> view is present, and the degradation head flags image-quality problems such as loss of probe
> contact, shadowing, or poor penetration. The other two are conditioned on the operator-chosen
> target view through FiLM, which converts the chosen target into a scale-and-shift on the
> features: the adequacy head rates how well that target view is captured, and the direction head
> indicates which way to move the probe. The chosen target never reaches the view or degradation
> heads (the leakage firewall), so the model cannot simply confirm whatever view was requested.
> The view-quality index Q, the single number the control stages later use, is the probability of
> the target view multiplied by the combined adequacy score.

---

## 11. Pitfalls to avoid (quick checklist)

- One shared backbone feeds all heads. Do not draw four separate networks.
- The target color must never touch the upper (image-only) lane.
- Show each head's actual outputs; do not draw four identical blank boxes.
- `Q` is the endpoint. Make sure it draws from the View head and the Adequacy head, not from all four.
- Keep "shared", "pretrained on ImageNet", and "FiLM" on the figure; they each signal something
  the reviewer is checking for.
- No decorative AI iconography. Labeled boxes only.

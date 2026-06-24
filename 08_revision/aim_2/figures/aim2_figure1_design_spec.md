# Aim 2 Figure 2 — Design Spec: The Runtime Control Loop

**For the designer.** You do not need to have read the proposal. This spec gives you everything: what the figure must say, a layout wireframe, every box and label, the styling, and a caption. If anything here is ambiguous, follow the “What the figure must land” section first. The single most important rule: **two ideas must be unmistakable at a glance: the two-speed loop and the propose-check-keep cycle. Everything else is secondary and should be drawn smaller.**

---

## 1. Purpose and audience

This figure shows how the system steers the ultrasound probe in a repeating loop: it looks at the image, suggests a small move, checks whether the move actually helped, and repeats. The audience is a technical review committee that asked, in plain terms, what the basic elements of the feedback control are and how the image signal drives the probe. This figure is the direct answer. The two things it exists to make clear are hard to explain in words and easy to show as a diagram, which is exactly why this is a figure and not a paragraph. It must read in about ten seconds and reward a longer look.

---

## 2. What the figure must land

These two are the whole point. If a reader leaves with only these, the figure succeeded.

1. **Two loops at two speeds.** A fast inner loop continuously regulates normal contact force by tracking the current force reference. A slower outer loop uses the image to nudge the probe toward a better view. The fast force loop is never switched off, even when the image is uncertain.

2. **Propose, check, keep.** The image model proposes a direction and gates step size, but the system never blindly commits to the model output. It takes one small, bounded step, re-images, and keeps the move only if the measured view-quality score improves. If the score does not improve, the move is rejected, reversed, or followed by a smaller next step. A confident wrong suggestion therefore costs at most one small, reversible step.

Supporting context the figure carries but should not lead with: a safety checker decides each cycle whether the robot may move at all, defaulting to no, and there are safe exits when it should not move.

The two-build comparison should be shown as a small side tag at the force-reference input: both builds share the same fast force loop, but pose-only tracks a fixed baseline reference while integrated control may track an evidence-gated adaptive reference.

---

## 3. 30-second primer

- A **control loop** is a cycle the system repeats many times: sense, decide, act, check, repeat.
- **Q** is a single view-quality score for the current target view, produced from the image model output. Higher Q means a better selected view.
- The **outer loop** is the slower image loop. Once per cycle it forms Q, proposes a small probe move, and later checks whether Q went up.
- The **inner loop** is the fast force loop. It tracks the current normal-force reference by making small capped motions along the probe/contact normal. It runs faster than the outer loop and is not switched off while the probe is in contact.
- **Q validates actions; it does not directly command force.** Q is used to decide whether a completed pose step or force-reference change helped. It is not a “press harder when image quality is low” command.
- **Propose, check, keep:** the model suggests which way and how far to move. The system makes that one small bounded move, re-images, then **accepts** it if Q rose, **rejects** it if Q did not change, or **reverses** it if Q fell.
- **Trust-region clip** is a cap on how big one step can be, so the probe never lunges. Show it as a label on the “propose” box.
- **Supervisor gate** is a safety check that, every cycle, says whether the robot is allowed to move. Its default answer is no, so if anything is wrong the robot simply does not move.
- The few **exits** off that gate are: **HOLD** (sit still safely), **HANDOFF** (give control back to the human operator when the system is stuck), and **RETRACT / SAFETY-STOP** (ease the pressing force back down). These are safety side-doors, not the main story.
- **The two versions:** the study compares two builds that share the same image-guided pose refinement and the same fast normal-force loop. They differ only at the force-reference input: pose-only uses a fixed baseline reference, while integrated control may use a bounded adaptive reference permitted by coupling-specific evidence and measured under-press.

---

## 4. Overall layout

Landscape, one single panel. Do not split this into multiple panels; its strength is that the whole loop is one clean picture.

- The **outer loop** is the spine: about six boxes in a cycle, drawn left to right with a return arrow from the last box back to the first, so it clearly reads as a repeating loop.
- The **inner fast force loop** is a small, tight, always-on ring near the “execute” end, visually distinct from the outer boxes, so the two-speed idea is obvious.
- The **force-reference input** should be shown as a small tag or input label attached to the fast force loop. This is where the two-build difference belongs.
- The **safety exits** branch down off the supervisor gate, drawn small and quiet.
- The **two-version tag** sits beside the force-reference input, not beside Q.

Rough wireframe, layout only:

```text
   ┌───────────────────────── outer image loop (slower) ─────────────────────────────────┐
   │                                                                                       │
   ▼                                                                                       │
[PERCEIVE]─►[FUSE]─►[PROPOSE]─►[ SUPERVISOR GATE ]─►[EXECUTE & SETTLE]─►[ VALIDATE ]───────┘
 image      one state  bounded     may we move?        make the small      accept / reject /
 packet in  +          step          (default: no)       move, let it        reverse on the
            reliability ("trust-                          settle             measured Q change
            (forms Q)   region clip")
                                          │
                          ┌───────────────┼───────────────┐        small, quiet, to the side
                          ▼               ▼               ▼
                        HOLD          HANDOFF      RETRACT / SAFETY-STOP
                     (sit still)   (to operator)    (ease force down)

         near EXECUTE:   ╭──────────────────────────────────────╮
                         │  fast force loop:                    │
                         │  track force reference               │
                         │  always on, faster                   │
                         ╰──────────────────────────────────────╯
                                      ▲
                                      │
                       force reference: fixed or adaptive
                                      │
            two-build tag:
            "two builds differ here: fixed force reference vs
             evidence-gated adaptive reference"
```

The two boxes that must look heaviest are **SUPERVISOR GATE** and **VALIDATE**. They are the control payload: propose-never-commit and keep-only-if-Q-rose. Draw them prominently; draw the others lighter.

---

## 5. Element-by-element spec

Each element lists the on-figure label, the shape, and a one-line gloss. Keep on-figure text terse; the caption carries the detail.

### Outer loop, six boxes in a cycle

- **Perceive.**
  Label: “perceive: image packet in”
  Shape: small entry box.
  Meaning: the latest image information arrives.

- **Fuse.**
  Label: “fuse: one state + reliability (forms Q)”
  Shape: box where several inputs come together.
  Meaning: combines the image packet, probe pose, measured force, contact information, and recent history into one fused state. Q is formed here. Do not draw a separate box just for Q.

- **Propose.**
  Label: “propose: bounded step (trust-region clip)”
  Shape: box.
  Meaning: proposes a bounded pose step. The words “trust-region clip” must stay on this box because this is where the figure shows that the move is capped.

- **Supervisor gate, prominent.**
  Label: “supervisor gate: may we move? (default: no)”
  Shape: emphasized box or diamond, heavier than its neighbors.
  Meaning: safety decision made every cycle. Safety exits branch from here.

- **Execute and settle.**
  Label: “execute & settle”
  Shape: box.
  Meaning: the small move is made and allowed to settle before it is judged.

- **Validate, prominent.**
  Label: “validate: accept / reject / reverse on measured Q change”
  Shape: emphasized box, heavier than its neighbors, with the arrow returning to “perceive.”
  Meaning: the system keeps an action only if the measured Q change shows that it helped.

### Inner loop

- **Fast force loop.**
  Label: “fast force loop: track force reference (always on, faster)”
  Shape: small tight ring with its own cycle arrow, placed near “execute.”
  Meaning: the fast loop continuously regulates normal force by tracking the current force reference. It must look separate from the outer boxes and obviously faster and continuous. A short note “not switched off by image uncertainty” may sit beside it if there is room.

- **Force-reference input.**
  Label: “force reference: fixed or adaptive”
  Shape: small input tag or small side label pointing into the fast force loop.
  Meaning: this is the point where the two study builds differ. Pose-only uses the fixed baseline reference. Integrated control may use an evidence-gated adaptive reference.

### Safety exits, small and quiet, off the supervisor gate

- “HOLD (sit still)”
- “HANDOFF (to operator)”
- “RETRACT / SAFETY-STOP (ease force down)”

Draw these as three short branches downward from the gate, small and low-contrast. They are side-doors.

### The two-version tag

- Label: “two builds differ here: fixed force reference vs evidence-gated adaptive reference”
  Shape: small tag with a thin pointer to the force-reference input of the fast force loop.
  Meaning: this replaces the older, incorrect framing that Q adjusts press force. The tag should point to the force-reference input, not to Q. No second loop, no second diagram.

### Outer-loop banner

- Label: “outer image loop (slower)”
  Shape: thin label along the big return arrow.
  Meaning: makes the slow-versus-fast contrast with the inner ring explicit.

---

## 6. What is deliberately not in this figure

Do not add these. They were considered and intentionally left out to keep the figure clean.

- **No input role map / no four-lane sorter.** A separate list of which signals do what lives in the surrounding text, not on this diagram. Adding it here is the main way this figure becomes dense.
- **No second panel.** Resist pairing this with another small diagram. One clean loop is the goal.
- **No equations on the figure.** Plain boxes and arrows only. The caption can mention fixed versus adaptive force reference, but on-figure labels should stay verbal.
- **No degradation-head subdiagram.** The adaptive reference is evidence-gated, but the full degradation-head logic belongs in the text, not in this figure.
- **No arrow from Q directly to force.** Q validates completed actions. It does not directly command pressing.

---

## 7. Styling guidance

- **Overall feel:** clean, technical, flat. Simple boxes with lightly rounded corners, thin connectors, generous whitespace, one clear cyclic reading direction.
- **Do not** use robot mascots, glowing “AI” clip art, 3D bevels, or decorative gradients. Plain labeled boxes read as more competent here.
- **Color, colorblind-safe and consistent with the other figure:**
  - Outer-loop boxes: cool neutral, such as slate or blue-gray.
  - The two prominent boxes, supervisor gate and validate: same cool family but with a heavier border or slightly deeper fill, so they read as the load-bearing pair without introducing a new color.
  - The fast force loop and force-reference input: warm accent, such as amber or orange, matching the force color in the other Aim 2 figure.
  - Q wherever it appears, formed at fuse and used at validate: one distinct highlight, matching how Q is highlighted in the model figure.
  - Safety exits and the two-version tag: low-contrast gray, clearly secondary.
  - Reinforce every color with position, line weight, and labels so the figure still works in grayscale.
- **Two-speed contrast:** make the inner force ring visibly different from the outer boxes, smaller and tighter, with its own loop arrow, so “fast inner, slow outer” is legible without reading a word.
- **Force-reference contrast:** the force-reference input tag should be visible but not dominant. It should not compete with the supervisor gate or validate box.
- **Type:** one clean sans-serif. Box names small; the two prominent boxes may be slightly larger or bold. Nothing on the figure is a full sentence unless it is the small two-build tag.
- **Arrows:** thin, single-headed, consistent, flowing around the loop. The return arrow from validate to perceive should clearly close the loop.

---

## 8. Exact on-figure label text

Use this wording unless a layout constraint requires a minor abbreviation.

- “perceive: image packet in”
- “fuse: one state + reliability (forms Q)”
- “propose: bounded step (trust-region clip)”
- “supervisor gate: may we move? (default: no)”
- “execute & settle”
- “validate: accept / reject / reverse on measured Q change”
- “fast force loop: track force reference (always on, faster)”
- “force reference: fixed or adaptive”
- “outer image loop (slower)”
- “HOLD (sit still)”
- “HANDOFF (to operator)”
- “RETRACT / SAFETY-STOP (ease force down)”
- “two builds differ here: fixed force reference vs evidence-gated adaptive reference”

Render any slashes cleanly. The slashes in “accept / reject / reverse” and “RETRACT / SAFETY-STOP” are fine as written.

---

## 9. Suggested caption

> **Figure 2. The runtime control loop.** The probe is steered by two loops at two speeds. A fast inner loop tracks the current normal-force reference and runs continuously, never switched off by image uncertainty. A slower outer loop uses the image: each cycle it forms a view-quality score Q, proposes one small bounded probe move, and keeps that move only after re-imaging shows that Q actually rose, otherwise rejecting or reversing it. A supervisor checks every cycle whether the robot may move at all, defaulting to no, with safe exits to hold, hand control back to the operator, or ease the force down. The two study builds are identical except at the force-reference input: pose-only tracks a fixed baseline reference, whereas integrated control can track a bounded adaptive reference permitted by coupling-specific evidence and later validated by measured change in Q.

---

## 10. Pitfalls to avoid

- The two-speed split must be obvious: a big slow outer loop and a small, tight, always-on inner force ring. If a reader cannot see two speeds at a glance, the figure has missed its main job.
- The propose-check-keep cycle must be obvious: the supervisor gate and the validate box are the heaviest elements, and the loop visibly closes from validate back to perceive.
- Keep the outer loop to about six boxes. Do not re-add a separate “form Q” box, because it lives inside fuse. Do not add a separate “surface projection” box, because it lives inside propose.
- Do not add the input role map or any four-lane sorter. It belongs in the text, not on this figure.
- Keep the safety exits and the two-version tag small and low-contrast. They are side information, not the story. If they draw the eye first, shrink them.
- The fast force loop is force-colored and must look continuous and faster, clearly not one of the outer sequence boxes.
- The force-reference input should be shown as the place where the two builds differ.
- Q should be the same highlight color here as in the model figure, so the two figures visibly share the same quantity.
- Do not draw Q as directly commanding press force.
- Do not use the old Q-adjusts-force wording.
- Do not imply that the pose-only arm lacks force control.
- Do not imply that the fast force loop always tracks one fixed value in both arms. It tracks the current reference: fixed in pose-only, adaptive when permitted in integrated control.
- One panel only, no second diagram, no equations on the figure, no AI iconography.
- Keep on-figure text terse. If a label is becoming a sentence, move it to the caption.

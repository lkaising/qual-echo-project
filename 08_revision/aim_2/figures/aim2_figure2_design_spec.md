# Aim 2 Figure 2 — Design Spec: The Runtime Control Loop

**For the designer.** You do not need to have read the proposal. This spec gives you everything: what
the figure must say, a layout wireframe, every box and label, the styling, and a caption. If anything
here is ambiguous, follow the "What the figure must land" section first. The single most important
rule: **two ideas must be unmistakable at a glance, the two-speed loop and the propose-check-keep
cycle. Everything else is secondary and should be drawn smaller.**

---

## 1. Purpose and audience

This figure shows how the system steers the ultrasound probe in a repeating loop: it looks at the
image, suggests a small move, checks whether the move actually helped, and repeats. The audience is a
technical review committee that asked, in plain terms, what the basic elements of the feedback control
are and how the image signal drives the probe. This figure is the direct answer. The two things it
exists to make clear are hard to explain in words and easy to show as a diagram, which is exactly why
this is a figure and not a paragraph. It must read in about ten seconds and reward a longer look.

## 2. What the figure must land (the two takeaways, plus context)

These two are the whole point. If a reader leaves with only these, the figure succeeded.

1. **Two loops at two speeds.** A fast inner loop just keeps the probe pressed against the body with
   the right force, and it runs constantly. A slower outer loop uses the image to nudge the probe
   toward a better view. The fast force loop is never switched off, even when the image is uncertain.
2. **Propose, check, keep (never just commit).** The image model proposes a direction and a step size,
   but the system never blindly moves. It takes one small, bounded step, re-images, and keeps the move
   only if a quality score actually went up. If the score did not improve, it undoes or shrinks the
   move. A confident wrong suggestion therefore costs at most one tiny, reversible step.

Supporting context the figure carries but should not lead with: a safety checker decides each cycle
whether the robot may move at all (default: no), and there are a few safe exits when it should not.

## 3. 30-second primer (plain language, so the labels make sense)

- A **control loop** is a cycle the system repeats many times a second: sense, decide, act, check,
  repeat.
- **Q** is a single **quality score** for the current view, produced by the image model (the subject
  of the other figure). Higher Q means a better view. Q is the number the loop is trying to raise.
- The **outer loop** is the slower image loop. Once per cycle it forms Q, proposes a small probe move,
  and later checks whether Q went up.
- The **inner loop** is the fast force loop. Its only job is to keep the probe pressing with a safe,
  steady contact force. It runs faster than the outer loop and never stops while the probe is on the
  body.
- **Propose, check, keep:** the model suggests which way and how far to move. The system makes that
  one small move, re-images, then **accepts** it if Q rose, **rejects** it (stays put, takes a smaller
  next step) if Q did not change, or **reverses** it if Q fell.
- **Trust-region clip** is just a cap on how big one step can be, so the probe never lunges. You only
  need to show it as a label on the "propose" box.
- **Supervisor gate** is a safety check that, every cycle, says whether the robot is allowed to move.
  Its default answer is no, so if anything is wrong the robot simply does not move.
- The few **exits** off that gate are: **HOLD** (sit still safely), **HANDOFF** (give control back to
  the human operator when the system is stuck), and **RETRACT / SAFETY-STOP** (ease the pressing force
  back down). These are safety side-doors, not the main story.
- **The two versions:** the study compares two builds that are identical except at one spot, whether Q
  is allowed to adjust the pressing force. That single difference is marked with a small tag, not a
  second diagram.

---

## 4. Overall layout

Landscape, one single panel. Do not split this into multiple panels; its strength is that the whole
loop is one clean picture.

- The **outer loop** is the spine: about six boxes in a cycle, drawn left to right with a return arrow
  from the last box back to the first, so it clearly reads as a repeating loop.
- The **inner fast force loop** is a small, tight, always-on ring near the "execute" end, visually
  distinct from the outer boxes, so the two-speed idea is obvious.
- The **safety exits** branch down off the supervisor gate, drawn small and quiet.
- The **two-version tag** sits near where Q could reach the pressing force, as a small label.

Rough wireframe (layout only, not final styling):

```
   ┌───────────────────────── outer image loop (slower) ─────────────────────────────────┐
   │                                                                                       │
   ▼                                                                                       │
[PERCEIVE]─►[FUSE]─►[PROPOSE]─►[ SUPERVISOR GATE ]─►[EXECUTE & SETTLE]─►[ VALIDATE ]───────┘
 image      one state  bounded     may we move?        make the small      accept / reject /
 packet in  +          step          (default: no)       move, let it        reverse on the
            reliability ("trust-                          settle             measured Q change
            (forms Q)   region clip")
                                          │
                          ┌───────────────┼───────────────┐        (small, quiet, to the side)
                          ▼               ▼               ▼
                        HOLD          HANDOFF      RETRACT / SAFETY-STOP
                     (sit still)   (to operator)    (ease force down)

         near EXECUTE:   ╭───────────────────────────╮
                         │  fast force loop:         │   <- small tight ring, always on,
                         │  hold contact force       │      faster than the outer loop,
                         ╰───────────────────────────╯      never switched off by image uncertainty

         two-version tag (at the pressing-force input):
            "the two builds differ only here: whether Q may adjust the press force"
```

The two boxes that must look heaviest are **SUPERVISOR GATE** and **VALIDATE**. They are the
control-theory payload (propose-never-commit, and keep-only-if-Q-rose). Draw them prominently; draw
the others lighter.

---

## 5. Element-by-element spec

Each element lists the on-figure label (use this wording), the shape, and a one-line gloss. Keep
on-figure text terse; the caption carries the detail.

**Outer loop, six boxes in a cycle**

- **Perceive.** Label: "perceive: image packet in". Shape: a small entry box. This is where the latest
  image information arrives.
- **Fuse.** Label: "fuse: one state + reliability (forms Q)". Shape: a box where several inputs come
  together. Gloss for you: it combines the image packet, the probe pose, the measured force, the
  contact information, and recent history into one state, and it is also where the quality score Q is
  formed. Do not draw a separate box just for Q; it is formed here.
- **Propose.** Label: "propose: bounded step (trust-region clip)". Shape: a box. The "trust-region
  clip" words must stay on this box, because this is the one place in the figure that shows the move is
  capped so the probe cannot lunge.
- **Supervisor gate (prominent).** Label: "supervisor gate: may we move? (default: no)". Shape: a
  clearly emphasized box or diamond, heavier than its neighbors. This is the safety decision made every
  cycle. The safety exits branch from here.
- **Execute and settle.** Label: "execute & settle". Shape: a box. The small move is made and allowed
  to settle before anything is judged.
- **Validate (prominent).** Label: "validate: accept / reject / reverse on measured Q change". Shape: a
  clearly emphasized box, heavier than its neighbors, with the arrow that returns to "perceive". This
  is the keep-only-if-it-helped step.

**Inner loop**

- **Fast force loop.** Label: "fast force loop: hold contact force (always on, faster)". Shape: a small
  tight ring with its own little cycle arrow, placed near "execute". It must look separate from the
  outer boxes and obviously faster and continuous. A short note "not switched off by image uncertainty"
  may sit beside it if there is room.

**Safety exits (small, quiet, off the supervisor gate)**

- "HOLD (sit still)"
- "HANDOFF (to operator)"
- "RETRACT / SAFETY-STOP (ease force down)"

Draw these as three short branches downward from the gate, small and low-contrast. They are side-doors.

**The two-version tag**

- Label: "the two builds differ only here: whether Q may adjust the press force". Shape: a small tag
  with a thin pointer to the place where Q would feed the pressing-force input. No second loop, no
  second diagram; one tag only.

**Outer-loop banner**

- Label: "outer image loop (slower)". A thin label along the big return arrow, so the slow-versus-fast
  contrast with the inner ring is explicit.

---

## 6. What is deliberately NOT in this figure

Do not add these. They were considered and intentionally left out to keep the figure clean.

- **No input role map / no four-lane sorter.** A separate list of which signals do what lives in the
  surrounding text, not on this diagram. Adding it here is the main way this figure becomes the dense,
  sterile thing the committee warned against.
- **No second panel.** Resist pairing this with another small diagram. One clean loop is the goal.
- **No equations.** Plain boxes and arrows only.

---

## 7. Styling guidance

- **Overall feel:** clean, technical, flat. Simple boxes with lightly rounded corners, thin
  connectors, generous whitespace, one clear cyclic reading direction.
- **Do not** use robot mascots, glowing "AI" clip art, 3D bevels, or decorative gradients. The
  committee specifically dislikes sterile icon-driven figures. Plain labeled boxes read as more
  competent here.
- **Color, colorblind-safe (blue/orange family, not red/green), and consistent with the other figure:**
  - Outer-loop boxes: a cool neutral (slate or blue-gray).
  - The two prominent boxes (supervisor gate, validate): the same cool family but with a heavier border
    or a slightly deeper fill, so they read as the load-bearing pair without introducing a new color.
  - The fast force loop: the warm accent (amber or orange), the same color used for force in the other
    Aim 2 figure, so "force" stays one consistent color across both figures.
  - Q wherever it appears (formed at fuse, used at validate, referenced in the two-version tag): a
    single distinct highlight (teal or green), matching how Q is highlighted in the model figure, so a
    reader who saw that figure recognizes Q here.
  - Safety exits and the two-version tag: low-contrast gray, clearly secondary.
  - Reinforce every color with position, line weight, and labels so the figure still works in grayscale.
- **Two-speed contrast:** make the inner force ring visibly different from the outer boxes, smaller and
  tighter, with its own loop arrow, so "fast inner, slow outer" is legible without reading a word.
- **Type:** one clean sans-serif. Box names small; the two prominent boxes may be slightly larger or
  bold. Nothing on the figure is a full sentence; the caption explains.
- **Arrows:** thin, single-headed, consistent, flowing around the loop. The return arrow from validate
  to perceive should be clearly the loop-closing arrow.

---

## 8. Exact on-figure label text (so wording stays precise)

- "perceive: image packet in"
- "fuse: one state + reliability (forms Q)"
- "propose: bounded step (trust-region clip)"
- "supervisor gate: may we move? (default: no)"
- "execute & settle"
- "validate: accept / reject / reverse on measured Q change"
- "fast force loop: hold contact force (always on, faster)"
- "outer image loop (slower)"
- "HOLD (sit still)"
- "HANDOFF (to operator)"
- "RETRACT / SAFETY-STOP (ease force down)"
- "the two builds differ only here: whether Q may adjust the press force"

Render any "->" or "/" marks cleanly; the slashes in "accept / reject / reverse" and
"RETRACT / SAFETY-STOP" are fine as written.

---

## 9. Suggested caption (self-contained, edit to taste)

> **Figure 2. The runtime control loop.** The probe is steered by two loops at two speeds. A fast inner
> loop holds a safe, steady contact force and runs continuously, never switched off even when the image
> is uncertain. A slower outer loop uses the image: each cycle it forms a view-quality score Q, proposes
> one small bounded probe move, and only keeps that move after re-imaging shows Q actually rose,
> otherwise rejecting or reversing it. A supervisor checks every cycle whether the robot may move at
> all, defaulting to no, with safe exits to hold, hand control back to the operator, or ease the force
> down. The two study builds are identical except at one point, marked on the figure: whether Q is
> allowed to adjust the contact force.

---

## 10. Pitfalls to avoid (quick checklist)

- The two-speed split must be obvious: a big slow outer loop and a small, tight, always-on inner force
  ring. If a reader cannot see two speeds at a glance, the figure has missed its main job.
- The propose-check-keep cycle must be obvious: the supervisor gate and the validate box are the
  heaviest elements, and the loop visibly closes from validate back to perceive.
- Keep the outer loop to about six boxes. Do not re-add a separate "form Q" box (it lives inside fuse)
  or a separate "surface projection" box (it lives inside propose). More boxes is the main crowding
  risk.
- Do not add the input role map or any four-lane sorter. It belongs in the text, not on this figure.
- Keep the safety exits and the two-version tag small and low-contrast. They are side information, not
  the story; if they draw the eye first, shrink them.
- The fast force loop is force-colored (warm accent) and must look continuous and faster, clearly not
  one of the outer sequence boxes.
- Q should be the same highlight color here as in the model figure, so the two figures visibly share
  the same quantity.
- One panel only, no second diagram, no equations, no AI iconography.
- Keep on-figure text terse. If a label is becoming a sentence, move it to the caption.

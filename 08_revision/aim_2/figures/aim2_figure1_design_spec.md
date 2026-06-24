# Aim 2 Figure 1 — Design Spec: Kinematics, Frames, and the Force Decomposition

**For the designer.** You do not need to have read the proposal. This spec gives you everything:
what the figure must say, a layout wireframe, every element and label, the styling, and a caption.
If anything here is ambiguous, follow the "What the figure must land" section first; that is the
point of the whole image. The single most important rule: **keep physical drawing and data-flow
arrows visually distinct, and let the force split at the bottom be the thing the eye lands on.**

---

## 1. Purpose and audience

This figure shows a robot arm holding an ultrasound probe against a body surface, the coordinate
frames that describe where the probe is, and how the contact force the probe feels is split into two
parts: one part the system actively controls, and one part it only watches. The audience is a
technical review committee that asked, in plain terms, to see the arm's kinematics stated clearly
and to see how the force sensor is integrated. The figure is the direct visual answer to both. It
replaces a dense paragraph, so it must be readable in about ten seconds at a glance and reward a
longer look.

## 2. What the figure must land (the three takeaways)

1. **Joint angles become a probe pose (kinematics).** The arm's joints determine where the probe is
   and how it is angled. One clearly marked arrow shows this relationship as a calculation, not as
   the arm physically swinging.
2. **The contact force splits into one regulated part and one watched part (force integration).** A
   wrist sensor measures the force at the probe. That force is separated into a push straight into
   the tissue (the part the system controls to keep contact safe) and a sideways part (which the
   system only monitors). **This split is the centerpiece and must be the visual focus.**
3. **Five directions are image-guided, one is force-controlled (the 5+1 split).** Of the six ways
   the probe can be positioned and angled, five are steered by the image and the sixth, the push
   into tissue, is controlled by force.

A small secondary panel adds a fourth point: the system presses gently on hard ribs and more firmly
in the soft gaps between them, with a hard upper limit on force, so it never pushes too hard.

## 3. 30-second primer (plain language, so the labels make sense)

- A **robot arm** holds an **ultrasound probe** and presses it against a body surface. In this work
  the surface is a **phantom**, a practice model of a chest, not a real person.
- A **frame** is just a little set of three arrows (x, y, z) that marks a position and orientation in
  space. Engineers attach frames to parts of the system to describe where things are.
- The **probe frame** has three axes. Two lie flat in the face of the probe (the directions it can
  slide along the skin). The third points straight into the tissue. That third axis is the
  **normal axis**, and it matters most, so it is drawn so it stands out.
- **Forward kinematics** is the calculation that takes the arm's joint angles and works out where the
  probe ends up. It is math, not motion. The figure shows it as one labeled arrow.
- A **wrench** is the engineering word for the combined push-and-twist the wrist sensor measures. You
  do not need to draw a twist; just treat it as the measured contact force at the probe.
- That measured force is split into the **normal force** (straight into the tissue, the part the
  system controls) and the **tangential force** (sideways along the surface, which the system only
  watches as a stability check).
- **Ribs are hard; the gaps between ribs (intercostal spaces) are soft.** When the probe crosses a
  hard rib, the controller eases off and limits how fast it can change force; in the soft gaps it can
  press a little more. A fixed hard ceiling is never crossed.

---

## 4. Overall layout

Landscape orientation. Two panels of very unequal size:

- **Main panel (dominant, about 70 percent of the width, left and center):** the arm, probe, frames,
  the forward-kinematics arrow, and the force split at the contact. This is the figure.
- **Companion panel (small, about 30 percent, framed off to the right or lower-right):** the rib
  versus soft-gap force schematic. It is clearly subordinate. If it ever competes with the main
  panel for attention, shrink it further or drop it and move its content to the caption.

Rough wireframe (layout only, not final styling):

```
  MAIN PANEL                                                  COMPANION PANEL (small, framed)

     [base]  (thin schematic, one labeled origin)            ┌───────────────────────────┐
        \                                                     │  probe over hard rib vs    │
         \   seven-DOF arm (simple serial chain)              │  soft gap between ribs     │
          \                                                   │                            │
        [wrist force/torque sensor]                           │   [probe]      [probe]     │
            |                                                  │   ╱‾rib‾╲   ∪ intercostal  │
        [ PROBE ] --- probe frame: two in-face axes           │                            │
            |          + NORMAL axis (into tissue, stands out) │  rib: ease off, limit      │
   =========●========= tissue / phantom surface               │  force-rate; soft gap:     │
         contact frame                                         │  press a little more;      │
            ├──►  NORMAL FORCE  (regulated)   [BOLD/ACCENT]    │  hard ceiling never crossed│
            └──►  tangential force (watched only) [muted]      └───────────────────────────┘

     - - ->  forward kinematics: joint angles -> probe pose   (dashed/tinted, drawn as a calculation)

     tag:  5 pose directions = image-guided   |   normal axis = force-controlled
```

The eye should travel down the arm to the probe, then land on the two force arrows at the contact.
Everything above the contact is there to set up that split.

---

## 5. Element-by-element spec

Each element lists the on-figure label (use this wording), the shape, and a one-line gloss. Keep
on-figure text terse; the caption carries the detail.

**Main panel**

- **Body surface.** Label: "phantom surface" (small, optional). Shape: a simple horizontal surface
  the probe presses against. A slight contour is fine; it does not need to look anatomical.
- **Arm.** Label: "seven-DOF arm". Shape: a simple serial chain of a few links from a base down to
  the wrist. Keep it schematic, not a rendered robot. The base is a thin schematic with one small
  labeled origin, "base frame". Do not draw full coordinate triads on the base or the mid-arm links.
- **Wrist force/torque sensor.** Label: "wrist force/torque sensor". Shape: a small distinct block
  between the last link and the probe. This is where the contact force is measured, so it must be
  identifiable, but it stays small.
- **Probe.** Label: "probe". Shape: a simple probe touching the surface.
- **Probe frame.** Label: "probe frame". Shape: a full set of three axes at the probe. Two axes lie
  in the probe face; label them lightly as "in-face axes (slide)". The third points into the tissue
  and is the **normal axis**; draw it thicker or in the accent color and label it "normal axis (into
  tissue)". The reader must be able to tell the normal axis apart from the two in-face axes at a
  glance.
- **Contact frame.** Label: "contact" (small). Shape: a marked point where the probe meets the
  surface, with its own short normal axis along the surface normal. This is where the force split is
  drawn.
- **The force split (the centerpiece).** Two arrows leaving the contact point:
  - **Normal force.** Label: "normal force (regulated)". Shape: a bold arrow along the surface normal
    (into the tissue). This is the most visually prominent element in the whole figure. Use the
    accent color and the heaviest arrow weight here.
  - **Tangential force.** Label: "tangential force (watched, not controlled)". Shape: a lighter,
    muted arrow along the surface, clearly secondary to the normal-force arrow.
- **Forward-kinematics arrow.** Label: "forward kinematics: joint angles -> probe pose". Shape: a
  single arrow drawn in a clearly different style from the physical arm and from the force arrows
  (dashed or tinted), so no one reads it as the arm moving. It connects the idea of the joints to the
  idea of the probe pose. It is information, not motion.
- **The 5+1 tag.** Label: "5 pose directions: image-guided    |    normal axis: force-controlled".
  Shape: a small one-line tag near the probe or contact. No box, no arrows; just a quiet label that
  states the division.

**Companion panel (small, framed, subordinate)**

- Two small probe sketches side by side on a simple chest-wall cross-section: one pressing on a hard
  rib (a convex bump), one pressing in the soft gap between ribs.
- Annotations, kept to a few words each: on the rib, "stiff: ease off, limit force-rate"; in the gap,
  "compliant: press a little more"; across the whole inset, "hard force ceiling, never crossed".
- **No plotted curve.** This is a labeled schematic of the probe on tissue, not a force-versus-time
  graph. The schematic is what keeps it reading as a design choice rather than a pre-drawn result.

---

## 6. The abstraction-level rule (make physical and informational arrows look different)

This figure mixes two kinds of thing: a literal picture (arm, probe, surface) and information flow
(the forward-kinematics arrow). If they look the same, a reader can misread the calculation arrow as
the arm physically moving, which is wrong. So:

1. **Physical things** (arm links, probe, surface, the two force arrows, which are real measured
   forces) are solid.
2. **The forward-kinematics arrow** (a calculation) is visually distinct: dashed, or tinted, or both,
   and clearly captioned as a mapping. It must never look like a motion path of the arm.

This one rule prevents the most likely misreading of the figure.

---

## 7. Styling guidance

- **Overall feel:** clean, technical, flat. Simple shapes, thin connectors, generous whitespace, one
  clear top-to-bottom-then-out reading direction down the arm to the contact.
- **Do not** use robot mascots, glowing "AI" or "force" clip art, 3D bevels, or decorative gradients.
  The committee specifically dislikes sterile icon-driven figures. Plain labeled schematics read as
  more competent here.
- **Color, colorblind-safe (blue/orange family, not red/green):**
  - Arm, probe, surface, and frames: a cool neutral (slate or blue-gray).
  - The normal axis and the normal-force arrow: a single warm accent (amber or orange), the one
    thing that should pop. Reinforce with the heaviest line weight.
  - The tangential-force arrow: a muted gray, clearly lighter than the normal-force arrow.
  - The forward-kinematics arrow: a thin dashed line in a third, quiet tint, so it reads as
    information, not motion.
  - The companion panel: low-contrast throughout, so it stays subordinate.
  - Reinforce every color choice with line weight, position, and labels so the figure still works in
    grayscale.
- **Type:** one clean sans-serif. Frame and element names small; the 5+1 tag small. Nothing on the
  figure should be a sentence; the caption explains.
- **Arrows:** thin and single-headed for flow; the two force arrows are the exception and carry
  weight, with the normal-force arrow heaviest.

---

## 8. Exact on-figure label text (so wording stays precise)

- "phantom surface" (optional)
- "seven-DOF arm"
- "base frame"
- "wrist force/torque sensor"
- "probe"
- "probe frame"
- "in-face axes (slide)"
- "normal axis (into tissue)"
- "contact"
- "normal force (regulated)"
- "tangential force (watched, not controlled)"
- "forward kinematics: joint angles -> probe pose"
- "5 pose directions: image-guided    |    normal axis: force-controlled"
- Companion panel: "stiff: ease off, limit force-rate", "compliant: press a little more", "hard force
  ceiling, never crossed"

Render the "->" marks as small arrows on the figure.

---

## 9. Suggested caption (self-contained, edit to taste)

> **Figure 1. The arm, the probe frames, and the contact-force split.** A collaborative arm holds the
> ultrasound probe against the surface. Forward kinematics maps the arm's joint angles to the probe's
> position and orientation; the reverse step, resolving a small commanded probe move back into joint
> motion, is kept bounded near awkward arm configurations, and a redundant joint lets the arm change
> shape without moving the probe. The force measured at the wrist is split into a regulated normal
> force, the push straight into the tissue that the system controls to keep safe contact, and a
> tangential force along the surface that is only monitored. Of the probe's six spatial degrees of
> freedom, five are guided by the image and the sixth, the normal axis, is force-controlled. Inset:
> on a stiff rib the system eases off and limits how fast force can change, while pressing a little
> more in the compliant gaps between ribs, always under a fixed force ceiling.

**Build note (not caption text, do not place on the figure):** the schematic arm can be replaced with
a real photograph of the built rig later, with the frames and force arrows overlaid on the photo.

---

## 10. Pitfalls to avoid (quick checklist)

- The force split at the contact must dominate. If the arm or the frames draw the eye first, rebalance
  so the normal-force arrow is the clear visual endpoint.
- Draw full three-axis frames only on the probe and the contact. The base and mid-arm get a thin
  schematic and at most one small origin label, not full triads. Too many drawn axes is the main
  clutter risk.
- The normal axis must look different from the two in-face axes. If all three probe axes look alike,
  the central idea (which direction is force-controlled) is lost.
- The normal force is regulated and heavy; the tangential force is watched-only and light. Do not give
  them equal visual weight; that would imply the system controls both.
- The forward-kinematics arrow must read as a calculation, not as the arm moving. Keep it dashed or
  tinted and unlike every physical line.
- The companion panel stays small and low-contrast. It is a schematic, never a force-versus-time plot.
  If it crowds the main panel, cut it and let the caption's last sentence carry it.
- No robot mascots or AI iconography. Clean labeled schematic only.
- Keep on-figure text terse. If a label is becoming a sentence, move it to the caption.

**Section 03 Design Decision**

Keep this as a **5-slide funnel**. The section should move from clinical need to engineering gap without becoming defensive or literature-heavy.

The visual strategy is: **2 major visuals, 3 lightweight supports**.

Major visuals:
- `03-02`: active acquisition/control schematic
- `03-04`: prior-work capability matrix

Lightweight supports:
- `03-01`: simple workflow strip
- `03-03`: restrained statistic callouts
- `03-05`: simple three-part gap diagram, visually derived from the matrix

Do **not** over-frontload the capture-basin/local-refinement defense here. Save that for Aim 2, Aim 3, and backup.

---

## 03-01 — Why TTE Acquisition Matters

**Point:**
TTE is frontline cardiac imaging, but its diagnostic value depends on acquiring usable views.

**Slide job:**
Establish the clinical premise: interpretation, AI, and clinical decision-making all depend on image acquisition happening well first.

**Visual:**
Lightweight workflow strip:
`patient → probe acquisition → diagnostic image → clinical decision`

This should be simple, not a custom illustrated scene.

**Takeaway:**
Interpretation only matters if the image is acquired well.

**Source basis:**
`PROJECT_BRIEF.md` frames Background as a funnel from clinical need to engineering gap.

---

## 03-02 — Acquisition Is an Active Control Task

**Point:**
TTE acquisition is not “place the probe once.” The operator continuously regulates pose, contact force, coupling, ribs, respiratory motion, and cardiac motion.

**Slide job:**
Reframe TTE acquisition as the engineering problem: a physical, iterative, feedback-driven control task.

**Visual:**
Major visual. Probe/chest schematic with labeled elements:
`pose`, `contact force`, `acoustic coupling`, `rib shadowing`, `respiratory motion`, `cardiac motion`.

This is the first slide where the visual really matters.

**Takeaway:**
The core acquisition problem is physical, iterative, and feedback-driven.

**Source basis:**
Proposal language on continuous regulation of probe pose, contact force, and coupling on a moving compliant chest wall.

---

## 03-03 — Operator Dependence Becomes an Access Bottleneck

**Point:**
Skilled acquisition is scarce; workforce limits make bedside acquisition the bottleneck.

**Slide job:**
Land the significance argument without implying replacement or overclaiming autonomy.

**Visual:**
Lightweight statistic graphic with 2–3 restrained callouts:
`demand ↑`, `graduates slower ↑`, `vacancy rate`.

Avoid a busy workforce chart.

**Required sentence:**
“This is acquisition-side assistance, not autonomous diagnosis or sonographer replacement.”

Say it once, cleanly, then move on.

**Takeaway:**
Robotic assistance is significant because it targets acquisition access, not because it replaces sonographers.

**Source basis:**
Proposal workforce/vacancy framing and advisor feedback to state bounded claims once.

---

## 03-04 — The Field Has Pieces, But Not the Full Runtime Loop

**Point:**
Prior work demonstrates important ingredients, but they are spread across different systems, anatomies, and evaluation settings.

**Slide job:**
Show that the field is not empty while avoiding a paper-by-paper literature review.

**Visual:**
Major visual. Capability matrix.

Rows should be prior-work classes, not individual papers:
- Telerobotic / robot-mediated echo
- Runtime AI guidance to human scanners
- Non-cardiac autonomous robotic ultrasound
- Cardiac robotic-view acquisition
- Force-aware robotic ultrasound / image servoing

Columns:
`robot manipulation`, `image feedback`, `force control`, `diagnostic evaluation`, `maintenance/recovery`, `disturbance testing`.

**Takeaway:**
The gap is not “nobody has tried robotic ultrasound.” The gap is integration plus evaluation.

**Source basis:**
`PROJECT_BRIEF.md` explicitly recommends a capability matrix over a paper-by-paper review.

---

## 03-05 — The Unresolved Gap

**Point:**
Existing systems do not jointly establish three things: a control-ready signal, independent diagnostic quality, and maintenance/recovery under realistic disturbance.

**Slide job:**
Convert the prior-work matrix into the project’s precise opening for Innovation.

**Visual:**
Lightweight three-part gap diagram:

`Signal not qualified` → `Success not externally judged` → `Maintenance/recovery not tested`

This should feel like the conclusion of `03-04`, not a brand-new complex figure.

**Takeaway:**
The project contributes a characterized signal, an external diagnostic standard, and a disturbance-tested maintenance claim.

**Source basis:**
Proposal gap language: the barrier is what prior integration leaves unestablished.

---

**Final Call**

This is the right structure. Keep **5 slides**, but treat only **2 slides as visual-development heavy**. The section should feel confident and efficient: enough background to make the gap inevitable, not so much background that you start defending the whole proposal before the aims arrive.

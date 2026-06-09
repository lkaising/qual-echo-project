# 04 Innovation: Outline

**Section 04 Design Decision**

Keep this as a **short bridge**, not a full section expansion.

Recommended structure:

- `09`: Innovation divider
- `10`: closed-loop concept figure
- `11`: one concise innovation claim slide

The section should answer: **what is the new conceptual move?**

Not: what is the gap?
Not: what are the aims?
Not: how will each experiment work?

## 04-01 — The Proposed Loop

**Point:**
The project treats image quality as a runtime feedback variable inside a closed acquisition loop.

**Slide job:**
Give the committee the anchor diagram they can return to for the rest of the talk.

**Visual:**
Simple loop:

`image → quality score → controller → robot motion → new image`

The only visual emphasis should be on the score entering the controller. Force-pose coupling can appear inside the controller node, but should not become a second diagram.

**Takeaway:**
The score is not just a label or display; it is the feedback signal the robot acts on.

**Scope note:**
Do not add the three innovation pillars here. Let this slide stay clean.

## 04-02 — What Makes This Loop New

**Point:**
The innovation is not closing a loop in the abstract; it is making the loop scientifically testable for TTE acquisition.

**Slide job:**
Name the three design commitments that distinguish the project.

**Visual:**
Three compact phrases, likely arranged around or beneath a small version of the loop:

- Characterize the signal before trusting it
- Separate controller feedback from diagnostic judgment
- Measure holding and recovery, not just reaching

**Takeaway:**
The contribution is a control-ready signal, an externally judged loop, and a disturbance-tested acquisition claim.

**Important adjustment:**
Do **not** title these as Aim 1 / Aim 2 / Aim 3. At most, use tiny forward tags if needed later. The main slide logic should be innovation logic, not aim logic.

## What This Solves

This avoids overlap with slide 08 because slide 08 says:

> Prior work leaves these requirements open.

Section 04 says:

> This project’s innovation is to build the loop around those requirements.

It avoids overlap with Section 5 because Section 5 will say:

> Here is the formal hypothesis and the Aim sequence that tests it.

So the missing middle is: **conceptual contribution before experimental decomposition**.

## Final Call

Keep the section to **two content slides**. Make `concept-loop` the memorable visual. Make the second slide a sparse “what makes the loop new” slide, not an Aim-mapping slide.

# Figure 2 — Design Spec: Preprocessing Standardizes Across Devices

**For the designer.** You do not need to have read the proposal. The key rule for this figure:
**let the real images carry the message, and keep words off the figure.** Explanation goes in the
caption, not on the picture. If you are unsure whether to add a label, leave it off.

---

## 1. Purpose and the single takeaway

Different ultrasound machines produce images that look different (different scale, layout, and
on-screen clutter). This figure shows that a fixed preprocessing pipeline turns those varied
inputs into one clean, comparable image the network sees. That is the answer to a committee
question about handling device and operator variation.

One takeaway, and the whole figure should land it in a glance:
**different-looking frames go in on the left; near-identical clean frames come out on the right.**

## 2. 20-second primer (so the steps make sense)

The pipeline does three things, in order:
- **Mask:** keep only the fan-shaped ultrasound region, black out everything else (vendor logos,
  on-screen text, ECG strip). This stops the network from leaning on machine-specific clutter.
- **Rescale:** resample so the same amount of anatomy covers the same number of pixels on every
  machine, then fit to a fixed square size without stretching.
- **Normalize:** put brightness and contrast on one common range.

---

## 3. Recommended layout: two rows that converge

Two short horizontal rows, one real frame each, from two visibly different sources. Identical
pipeline applied to both. The eye should see difference at the left edge and sameness at the
right edge. That convergence is the entire argument, made with images, not words.

Wireframe (layout only):

```
  Source A   [ raw A ] --mask--> [ masked A ] --rescale--> [ scaled A ] --normalize--> [ clean A ]

  Source B   [ raw B ] --mask--> [ masked B ] --rescale--> [ scaled B ] --normalize--> [ clean B ]

             look different  ----------------------------------------->  look the same
```

Use real frames, actually run through the real steps. Do not fake or hand-paint the
transformations; the credibility comes from these being genuine outputs.

**Simpler fallback (if you prefer one frame only):** a single row, same four-to-five panels,
one real CAMUS frame. It shows the steps cleanly but does not show the cross-device payoff, so
the caption has to claim it instead of the picture proving it. The two-row version is stronger
for this specific committee point; the one-row version is the most minimal.

---

## 4. What each panel shows (images, almost no labels)

Per row, left to right:
1. **Raw frame.** The real source image as the scanner produced it, including the surrounding
   area and any on-screen content. Pick a frame where there is visibly something outside the
   ultrasound fan, or the masking step will look like nothing happened.
2. **Masked.** Same frame with everything outside the ultrasound fan set to solid black (this is
   literally what the network sees). Optional, subtle: a thin dashed outline on the raw panel
   marking the region that will be kept. One dashed line only.
3. **Rescaled.** Resampled to the common scale and fit to a fixed square canvas, no stretching.
4. **Normalized.** Final brightness-and-contrast-normalized image. This is the network input.

You can merge panels 3 and 4 if four panels per row feels tight; three panels (raw, masked,
final) still tells the story.

---

## 5. Text budget (keep this tiny)

On the figure, allow only:
- Three small lowercase step verbs between panels: "mask", "rescale", "normalize". These may be
  dropped entirely if the caption lists the steps.
- Two short anchor phrases, one under the far-left column and one under the far-right column,
  for example "raw frames" and "network inputs". Drop the row tags ("Source A / B") unless the
  rows are otherwise hard to tell apart.

That is the ceiling. No paragraph text, no per-step explanations, no callout boxes on the image.
Everything else lives in the caption.

---

## 6. Styling

- Let the images be large and dominant; connective tissue (arrows, verbs) thin and quiet.
- Light or white background, generous whitespace, thin single-headed arrows, one clean
  sans-serif at small size.
- Grayscale images carry the figure, so avoid adding accent colors. The only acceptable color is
  a single subtle highlight (for the optional dashed sector outline), and even that is optional.
- No device logos or brand names. The point is removing device dependence, not naming machines.
- No decorative icons, no glow, no 3D. Match the clean, flat style of Figure 1.

---

## 7. Suggested caption (self-contained, carries the explanation)

> **Figure 2. A fixed pipeline standardizes images from different sources into one common input.**
> Each row is a real ultrasound frame from a different source. Left to right, the pipeline masks
> everything outside the ultrasound sector so on-screen text and vendor overlays cannot act as
> shortcuts, resamples so that equal anatomy spans equal pixels on every machine, and normalizes
> brightness to a common range. The raw frames differ in scale, layout, and on-screen content,
> but the processed inputs on the right are comparable. This is how the model is prevented from
> depending on the specific device or operator.

---

## 8. Sourcing notes

- Source A: a real CAMUS frame (the planned primary source).
- Source B (for the two-row version): a visibly different real frame from a second public set,
  for example EchoNet-Dynamic or Unity Imaging, so the left-edge difference is obvious. Cite both.
- If you stay CAMUS-only with the one-row fallback, choose a frame that still shows the sector
  boundary and some surround, so the masking step reads.
- Run the actual masking, resampling, and normalization in code on the chosen frames; these are
  real outputs, not mockups.

## 9. Pitfalls to avoid

- Over-labeling. If in doubt, remove the word.
- Left frames that already look similar, or right frames that still look different. If that
  happens the figure fails; pick sources with an obvious left-edge difference.
- A masked region that is blurred or faded instead of solid black. It should match what the
  network truly receives.
- Faked transformations. Use genuine code output.

---

## One thing to confirm

Two-row convergence (recommended, because it lets the picture prove the cross-device point) or
the single-row CAMUS-only pipeline (most minimal, but the caption has to assert the payoff)? Your
call, and it only changes whether we source a second public frame.

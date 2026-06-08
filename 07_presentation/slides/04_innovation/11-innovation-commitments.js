// 11-innovation-commitments.js

const GEO = {
  // Framing line under the title.
  frameY: 1.52, frameH: 0.34, frameSize: 14,
  // Three commitment bands (commitment -> contribution), stacked and co-equal.
  bandTop: [2.02, 3.30, 4.58], bandH: 1.18,
  hairlineY: [3.24, 4.52], hairlineW: 1,
  // Left: one restrained semantic glyph (no badge, no number).
  glyphX: 1.04, glyphSize: 0.46, glyphStroke: 1.6,
  // Center: commitment heading + explanatory statement.
  textX: 1.95, textW: 6.95,
  headDY: 0.18, headH: 0.30, headSize: 16.5,
  explDY: 0.52, explH: 0.62, explSize: 13, explLine: 1.1,
  // Right: contribution payoff in a lightly accented chip.
  chipX: 9.05, chipW: 3.38, chipH: 0.62, chipRadius: 0.1,
  chipSize: 14, chipLine: 1.04,
  takeawayY: 6.14, takeawaySize: 16,
};

module.exports = {
  id: "innovation-commitments",
  notes:
    "Prior work has already shown that a perception-and-control loop can reach " +
    "cardiac views, so the contribution here is not loop closure by itself, but " +
    "three commitments that make the acquisition claim scientifically testable. " +
    "First, the signal is characterized before it is treated as a control input: " +
    "the project establishes whether the score is timely, stable, graded when " +
    "coupling deteriorates, and locally informative as probe pose changes. Those " +
    "properties are measured rather than assumed, producing a control-ready " +
    "signal. Second, controller feedback is separated from diagnostic judgment: " +
    "the runtime score guides controller action and stopping logic, but " +
    "independent blinded readers separately judge whether the acquired view is " +
    "diagnostically adequate, so the loop never defines and grades its own " +
    "success. Third, the project does not stop when a view is first reached; it " +
    "measures whether quality can be maintained and whether the system can recover " +
    "after an imposed loss under controlled disturbance. Integration is the " +
    "vehicle; testability is the contribution. (~55 s.)\n\n" +
    "Transition: \"The next section turns these commitments into a central " +
    "hypothesis and a sequence of tests.\"\n\n" +
    "Note: the conceptual synthesis of Section 04 (F1 #6, F2 Q10): the innovation " +
    "is image quality as a characterized, externally judged, disturbance-tested " +
    "control variable, not robotic ultrasound or loop closure itself. Distinct " +
    "from bg-unresolved-gap by framing deliberate commitments and their " +
    "contribution payoffs, not open gaps. Deliberately omits Aim labels, row " +
    "numbers, numbered badges, vertical sequence arrows, and decision gates; the " +
    "forward map to the aims stays implicit and is reserved for Section 05. No " +
    "thresholds, latency cutoffs, capture-basin detail, or controller methods. " +
    "Does not reuse the slide 10 loop. No new autonomy/replacement disclaimer " +
    "(stated once on bg-workforce). Cobalt reserved for the contribution chips and " +
    "the takeaway payoff. Cite [9] = Zakeri 2026, matching bg-prior-work-matrix.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const right = SLIDE.W - mx;

    const c = {
      section: "Innovation",
      title: "Three commitments make the acquisition loop testable",
      rows: [
        {
          icon: "activity",
          head: "Characterize the signal before control",
          expl:
            "Establish that the image-quality score is timely, stable, graded under " +
            "coupling loss, and locally informative across bounded pose changes before " +
            "allowing it to drive control.",
          give: "Control-ready signal",
        },
        {
          icon: "eye",
          head: "Separate control from diagnostic judgment",
          expl:
            "Use the runtime score to guide controller action and stopping logic, while " +
            "independent blinded readers separately determine whether the acquired view " +
            "is diagnostically adequate.",
          give: "Externally judged loop",
        },
        {
          icon: "rotate-ccw",
          head: "Measure maintenance and recovery",
          expl:
            "Evaluate whether the system can sustain quality and recover after an imposed " +
            "loss, using maintenance duration and recovery behavior under controlled " +
            "disturbance as explicit outcomes.",
          give: "Disturbance-tested acquisition claim",
        },
      ],
      takeaway: [
        ["Integration is the vehicle; ", 0],
        ["testability is the contribution", 1],
        [".", 0],
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // Framing line: concede loop closure, name what this slide establishes.
    h.text(slide, [
      { text: "Closing the loop has been shown ", options: { fontFace: FONTS.body, italic: true, color: PALETTE.muted } },
      { text: "[9]", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      { text: "; these commitments make the acquisition claim testable.", options: { fontFace: FONTS.body, italic: true, color: PALETTE.muted } },
    ], {
      x: mx, y: GEO.frameY, w: cw, h: GEO.frameH,
      align: "left", valign: "top", fontSize: GEO.frameSize,
    });

    const icons = await Promise.all(
      c.rows.map((r) => h.rasterizeIcon(r.icon, PALETTE.muted, undefined, GEO.glyphStroke))
    );

    // Thin dividers keep the rows parallel and co-equal (no sequence cue).
    GEO.hairlineY.forEach((y) => h.addLine(slide, mx, y, right, y, { color: PALETTE.hairline, width: GEO.hairlineW }));

    c.rows.forEach((r, i) => {
      const top = GEO.bandTop[i];
      const mid = top + GEO.bandH / 2;

      slide.addImage({
        data: icons[i], x: GEO.glyphX, y: mid - GEO.glyphSize / 2,
        w: GEO.glyphSize, h: GEO.glyphSize,
      });

      h.text(slide, r.head, {
        x: GEO.textX, y: top + GEO.headDY, w: GEO.textW, h: GEO.headH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headSize,
        bold: true, color: PALETTE.ink,
      });
      h.text(slide, r.expl, {
        x: GEO.textX, y: top + GEO.explDY, w: GEO.textW, h: GEO.explH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.explSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.explLine,
      });

      h.rect(slide, GEO.chipX, mid - GEO.chipH / 2, GEO.chipW, GEO.chipH, {
        round: true, radius: GEO.chipRadius, fill: PALETTE.accentSoft,
      });
      h.text(slide, r.give, {
        x: GEO.chipX + 0.12, y: mid - GEO.chipH / 2, w: GEO.chipW - 0.24, h: GEO.chipH,
        align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.chipSize,
        bold: true, color: PALETTE.accent, lineSpacingMultiple: GEO.chipLine,
      });
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

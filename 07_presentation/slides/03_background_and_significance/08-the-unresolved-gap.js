// 08-the-unresolved-gap.js

const GEO = {
  gutterW: 1.85,
  anchorY: 1.98, anchorH: 0.35, anchorSize: 12, anchorSpacing: 1.5,
  gapMarkY: 2.74,
  gapTextY: 2.98, gapTextH: 0.62, gapTextSize: 14, gapLineSpacing: 1.08,
  dividerY: 3.95, dividerW: 1.25,
  cueY1: 3.72, cueY2: 4.28, cueW: 1,
  contribMarkY: 4.6,
  contribTextY: 4.84, contribTextH: 0.72, contribTextSize: 14, contribLineSpacing: 1.08,
  markD: 0.24, markRingW: 1.4,
  regTopY: 2.78, regTopH: 0.7,
  regBotY: 4.55, regBotH: 0.95,
  regSize: 12, regSpacing: 1.5, regLineSpacing: 1.12, regGap: 0.08,
  takeawayY: 6.05, takeawaySize: 16,
};

module.exports = {
  id: "bg-unresolved-gap",
  notes:
    "The closest cardiac systems already close perception and control to reach " +
    "target views, so integration itself is not the gap. What remains " +
    "unestablished is three specific things. First, whether the image signal has " +
    "actually been qualified as a control-ready input, rather than consumed as a " +
    "black box. Second, whether success is confirmed independently rather than " +
    "defined by the same internal target that drives the controller; this is the " +
    "external diagnostic standard, the runtime signal drives the controller and " +
    "the stopping logic, while independent blinded readers judge diagnostic " +
    "adequacy. Third, whether the view can be maintained and recovered under " +
    "realistic transthoracic disturbance, rather than reached and then left. " +
    "These three unresolved requirements define the innovation that follows. " +
    "(~55 s.)\n\n" +
    "Note: closes Background by naming the gap precisely; the three faces carry " +
    "into the Innovation section and, in turn, map to Aims 1-3. Concedes that " +
    "integration already exists (F1 #6, F2 Q10). The filled cobalt marks are what " +
    "the project places under test, not established results; the THIS PROJECT " +
    "TESTS register keeps that meaning. No non-replacement disclaimer (stated on " +
    "bg-workforce), no capture-basin defense (reserved for Aim 2/3).",
  async render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const gridX = mx + GEO.gutterW;
    const gridRight = SLIDE.W - mx;
    const gridW = gridRight - gridX;
    const colW = gridW / 3;
    const x = (i) => gridX + (i + 0.5) * colW;

    const c = {
      section: "Background & Significance",
      title: "What integration leaves unestablished",
      registers: {
        top: [{ text: "PRIOR", options: { breakLine: true } }, { text: "WORK" }],
        bottom: [{ text: "THIS PROJECT", options: { breakLine: true } }, { text: "TESTS" }],
      },
      cols: [
        { anchor: "Control signal", gap: "consumed as a black box", give: ["a characterized signal"] },
        { anchor: "Success criterion", gap: "internal target defines success", give: ["blinded readers judge", "diagnostic adequacy"] },
        { anchor: "Robustness", gap: "view reached, then stopped", give: ["disturbance-tested", "maintenance & recovery"] },
      ],
      takeaway: [
        ["Not a missing component—", 0],
        ["three precise, testable requirements.", 1],
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // Marks: a muted open ring (the gap, carried from the matrix's open right
    // half) above a solid cobalt dot (what this project places under test).
    const mark = (cx, cy, kind) => {
      const r = GEO.markD / 2;
      slide.addShape(pptx.ShapeType.ellipse, {
        x: cx - r, y: cy - r, w: GEO.markD, h: GEO.markD,
        fill: kind === "filled" ? { color: PALETTE.accent } : { type: "none" },
        line: kind === "filled" ? { type: "none" } : { color: PALETTE.muted, width: GEO.markRingW },
      });
    };

    // Register labels in the left gutter, right-aligned toward the grid.
    const regW = GEO.gutterW - GEO.regGap;
    const regBase = {
      x: mx, w: regW, align: "right", valign: "middle",
      fontFace: FONTS.body, fontSize: GEO.regSize, bold: true,
      charSpacing: GEO.regSpacing, lineSpacingMultiple: GEO.regLineSpacing,
    };
    h.text(slide, c.registers.top, { ...regBase, y: GEO.regTopY, h: GEO.regTopH, color: PALETTE.muted });
    h.text(slide, c.registers.bottom, { ...regBase, y: GEO.regBotY, h: GEO.regBotH, color: PALETTE.accent });

    // Horizontal accent divider between the two registers (the matrix's vertical
    // accent divider, rotated).
    h.addLine(slide, gridX, GEO.dividerY, gridRight, GEO.dividerY, {
      color: PALETTE.accent, width: GEO.dividerW,
    });

    c.cols.forEach((col, i) => {
      const colX = gridX + i * colW;
      const cx = x(i);

      // Face anchor (muted scaffolding label).
      h.text(slide, col.anchor.toUpperCase(), {
        x: colX, y: GEO.anchorY, w: colW, h: GEO.anchorH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.anchorSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.anchorSpacing,
      });

      // Gap: open ring + muted phrase.
      mark(cx, GEO.gapMarkY, "open");
      h.text(slide, col.gap, {
        x: colX, y: GEO.gapTextY, w: colW, h: GEO.gapTextH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.gapTextSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.gapLineSpacing,
      });

      // Subtle vertical transition cue (gap flows down into what is tested).
      h.vArrow(slide, cx, GEO.cueY1, GEO.cueY2, { color: PALETTE.muted, width: GEO.cueW });

      // Contribution: solid cobalt dot + accent phrase (explicit line breaks).
      mark(cx, GEO.contribMarkY, "filled");
      const giveRuns = col.give.map((ln, k) => ({
        text: ln, options: { breakLine: k < col.give.length - 1 },
      }));
      h.text(slide, giveRuns, {
        x: colX, y: GEO.contribTextY, w: colW, h: GEO.contribTextH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.contribTextSize,
        color: PALETTE.accent, lineSpacingMultiple: GEO.contribLineSpacing,
      });
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

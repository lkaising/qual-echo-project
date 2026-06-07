// 10-concept-loop.js

const path = require("path");

const GEO = {
  // Header: compact selected-target-views cluster, upper-right (opposite title).
  eyebrowY: 0.8, eyebrowH: 0.22, eyebrowSize: 10, eyebrowSpacing: 1.2,
  thumb: 0.78, thumbY: 1.12, thumbGap: 0.22, viewFrameW: 1,
  chipY: 1.96, chipH: 0.22, chipSize: 11,

  // Loop nodes (icon + label, no boxes). Score node is modestly larger.
  spacing: 3.15, iconScore: 0.92, icon: 0.84, lucideStroke: 1.4,
  yTop: 3.2, yRobot: 5.05,
  labelTopY: 3.78, nameH: 0.3, nameSize: 15, subH: 0.28, subSize: 15, labelW: 2.5,

  // Connectors: one continuous clockwise path, consistent neutral weight.
  neutralW: 1.75, heroW: 3.0, edgeGap: 0.12,
  fwdLabelY: 2.9, fwdLabelH: 0.26, fwdLabelSize: 12,
  rightEdgeTop: 4.18,
  actionX: 10.05, actionY: 4.02, actionW: 1.75, actionH: 0.82, actionSize: 13, actionSubSize: 11,
  gutterX: 2.2, newFrameSize: 12, newFrameW: 2.4, newFrameH: 0.24,

  // Takeaway.
  takeawayY: 6.15, takeawaySize: 16,
};

module.exports = {
  id: "concept-loop",
  notes:
    "This is the anchor diagram for the proposed system. At any instant, the " +
    "probe produces a current echo frame. That frame is converted at runtime " +
    "into a scalar quality score, s(t). The key point is what that score is used " +
    "for: it is not merely displayed as a label or examined afterward. It enters " +
    "the controller as feedback. The controller generates small pose and force " +
    "adjustments, the robot moves the probe, and that movement produces the next " +
    "frame. The three selected targets are PLAX, PSAX, and A4C. The aims that " +
    "follow test the requirements needed to make this loop credible as a robotic " +
    "TTE acquisition strategy. (~55 s.)\n\n" +
    "Transition: \"The next question is what must be established before we can " +
    "trust this loop scientifically.\"\n\n" +
    "Note: the closed-loop concept figure (F1 #2); return-to anchor for " +
    "control-theory questions (Theme B). Cobalt is reserved for the runtime-score " +
    "node, s(t), the score-to-controller arrow, and the takeaway accent. " +
    "Deliberately omits the s(t) definition (Aim 1), the external diagnostic " +
    "standard, Aim labels, the three innovation commitments (slide 11), " +
    "capture-basin language, and disturbance outcomes. No numeric score value.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const clusterRight = SLIDE.W - mx;

    const c = {
      section: "Innovation",
      title: "The runtime score is the control input",
      eyebrow: "Selected target views",
      views: [
        { file: "0412_plax.gif", chip: "PLAX" },
        { file: "0411_psax.gif", chip: "PSAX" },
        { file: "0413_a4c.gif", chip: "A4C" },
      ],
      takeaway: [
        ["Each new frame updates the runtime score, and ", 0],
        ["the score drives the next pose or force adjustment", 1],
        [".", 0],
      ],
    };

    const cxScore = SLIDE.W / 2;
    const cxFrame = cxScore - GEO.spacing;
    const cxCtrl = cxScore + GEO.spacing;
    const nodes = [
      { cx: cxFrame, cy: GEO.yTop, size: GEO.icon, lucide: "scan-heart", name: "Current echo frame" },
      { cx: cxScore, cy: GEO.yTop, size: GEO.iconScore, lucide: "gauge", name: "Runtime quality score", sub: "s(t)", accent: true },
      { cx: cxCtrl, cy: GEO.yTop, size: GEO.icon, lucide: "move-3d", name: "Force-pose controller" },
      { cx: cxCtrl, cy: GEO.yRobot, size: GEO.icon, asset: "04_innovation/04172_robot_plus_probe.svg", name: "Robot + probe" },
    ];

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // --- Header cluster: selected target views (upper-right, subordinate) ---
    h.text(slide, c.eyebrow.toUpperCase(), {
      x: clusterRight - 4.5, y: GEO.eyebrowY, w: 4.5, h: GEO.eyebrowH,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.eyebrowSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.eyebrowSpacing,
    });

    const stripW = c.views.length * GEO.thumb + (c.views.length - 1) * GEO.thumbGap;
    const stripX = clusterRight - stripW;
    const thumbX = (i) => stripX + i * (GEO.thumb + GEO.thumbGap);
    c.views.forEach((v, i) => {
      const x = thumbX(i);
      slide.addImage({
        path: path.join(__dirname, "..", "..", "assets", "04_innovation", v.file),
        x, y: GEO.thumbY, w: GEO.thumb, h: GEO.thumb,
      });
      h.rect(slide, x, GEO.thumbY, GEO.thumb, GEO.thumb, { line: PALETTE.hairline, lineW: GEO.viewFrameW });
      h.text(slide, v.chip, {
        x: x - 0.25, y: GEO.chipY, w: GEO.thumb + 0.5, h: GEO.chipH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.chipSize, color: PALETTE.muted,
      });
    });

    // --- Loop node icons + labels (icons share the yTop centerline) ---
    const iconData = await Promise.all(
      nodes.map((n) => {
        const color = n.accent ? PALETTE.accent : PALETTE.ink;
        return n.lucide
          ? h.rasterizeIcon(n.lucide, color, undefined, GEO.lucideStroke)
          : h.rasterizeAsset(n.asset, color);
      })
    );
    nodes.forEach((n, i) => {
      slide.addImage({
        data: iconData[i],
        x: n.cx - n.size / 2, y: n.cy - n.size / 2, w: n.size, h: n.size,
      });
      const labelY = n.cy === GEO.yTop ? GEO.labelTopY : n.cy + n.size / 2 + 0.1;
      h.text(slide, n.name, {
        x: n.cx - GEO.labelW / 2, y: labelY, w: GEO.labelW, h: GEO.nameH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize,
        bold: !!n.accent, color: n.accent ? PALETTE.accent : PALETTE.ink,
      });
      if (n.sub) {
        h.text(slide, n.sub, {
          x: n.cx - GEO.labelW / 2, y: labelY + GEO.nameH, w: GEO.labelW, h: GEO.subH,
          align: "center", valign: "top", fontFace: FONTS.mono, fontSize: GEO.subSize,
          bold: true, color: PALETTE.accent,
        });
      }
    });

    // --- Forward (top edge): frame -> score ==feedback signal==> controller ---
    h.hArrow(slide, cxFrame + GEO.icon / 2 + GEO.edgeGap, cxScore - GEO.iconScore / 2 - GEO.edgeGap, GEO.yTop, {
      color: PALETTE.muted, width: GEO.neutralW,
    });
    const heroFrom = cxScore + GEO.iconScore / 2 + GEO.edgeGap;
    const heroTo = cxCtrl - GEO.icon / 2 - GEO.edgeGap;
    h.hArrow(slide, heroFrom, heroTo, GEO.yTop, { color: PALETTE.accent, width: GEO.heroW });
    h.text(slide, "feedback signal", {
      x: (heroFrom + heroTo) / 2 - 1.25, y: GEO.fwdLabelY, w: 2.5, h: GEO.fwdLabelH,
      align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.fwdLabelSize, color: PALETTE.accent,
    });

    // --- Right edge: controller -> robot (control action) ---
    h.vArrow(slide, cxCtrl, GEO.rightEdgeTop, GEO.yRobot - GEO.icon / 2, { color: PALETTE.muted, width: GEO.neutralW });
    h.text(slide, [
      { text: "Δpose", options: { fontFace: FONTS.body, fontSize: GEO.actionSize, color: PALETTE.muted, breakLine: true } },
      { text: "Δforce", options: { fontFace: FONTS.body, fontSize: GEO.actionSize, color: PALETTE.muted, breakLine: true } },
      { text: "control action", options: { fontFace: FONTS.body, fontSize: GEO.actionSubSize, color: PALETTE.muted, italic: true } },
    ], {
      x: GEO.actionX, y: GEO.actionY, w: GEO.actionW, h: GEO.actionH,
      align: "left", valign: "top", lineSpacingMultiple: 1.08,
    });

    // --- Return: robot -> (new frame) -> up the left -> into current frame ---
    const robotLeft = cxCtrl - GEO.icon / 2;
    h.addLine(slide, robotLeft, GEO.yRobot, GEO.gutterX, GEO.yRobot, { color: PALETTE.muted, width: GEO.neutralW });
    h.addLine(slide, GEO.gutterX, GEO.yRobot, GEO.gutterX, GEO.yTop, { color: PALETTE.muted, width: GEO.neutralW });
    h.hArrow(slide, GEO.gutterX, cxFrame - GEO.icon / 2, GEO.yTop, { color: PALETTE.muted, width: GEO.neutralW });
    h.text(slide, "new frame", {
      x: (GEO.gutterX + robotLeft) / 2 - GEO.newFrameW / 2, y: GEO.yRobot - 0.28, w: GEO.newFrameW, h: GEO.newFrameH,
      align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.newFrameSize, color: PALETTE.muted,
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });
    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

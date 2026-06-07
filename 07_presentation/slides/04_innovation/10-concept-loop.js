// 10-concept-loop.js

const path = require("path");

const GEO = {
  // Selected-target-views strip (subordinate header band).
  eyebrowY: 1.45, eyebrowH: 0.24, eyebrowSize: 12, eyebrowSpacing: 2,
  thumb: 0.66, thumbY: 1.72, thumbGap: 0.6, viewFrameW: 1,
  chipY: 2.42, chipH: 0.24, chipSize: 12,

  // Loop nodes (icon + label, no boxes).
  icon: 0.7, lucideStroke: 1.4,
  topIconY: 2.95, robotIconY: 4.86,
  nameGap: 0.06, nameH: 0.3, nameSize: 15,
  subGap: 0.0, subH: 0.28, subSize: 15,
  labelW: 2.7,

  // Arrows.
  fwdInset: 0.55, fwdW: 1.5, heroW: 2.75,
  arrowLabelY: 3.02, arrowLabelH: 0.26, arrowLabelSize: 12,
  rightEdgeY1: 4.15, rightEdgeY2: 4.8,
  actionX: 10.9, actionY: 4.2, actionW: 1.5, actionH: 0.6,
  actionSize: 13, actionSubSize: 11,
  leftGutterX: 1.5, newFrameSize: 12, newFrameW: 2.6,

  // Takeaway.
  takeawayY: 6.05, takeawaySize: 16,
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
    "Note: this is the closed-loop concept figure (F1 #2) and the return-to " +
    "anchor for control-theory questions (Theme B). Cobalt is reserved for the " +
    "runtime-score node, s(t), the score-to-controller arrow, and the takeaway " +
    "accent. Deliberately omits the s(t) definition (Aim 1), the external " +
    "diagnostic standard, Aim labels, the three innovation commitments " +
    "(slide 11), capture-basin language, and disturbance outcomes. No numeric " +
    "score value, to avoid implying a validated scale before Aim 1.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Innovation",
      title: "Image quality closes the acquisition loop",
      eyebrow: "Selected target views",
      views: [
        { file: "0412_plax.gif", chip: "PLAX" },
        { file: "0411_psax.gif", chip: "PSAX" },
        { file: "0413_a4c.gif", chip: "A4C" },
      ],
      takeaway: [
        ["The runtime score is the ", 0],
        ["feedback signal the controller acts on", 1],
        [", not merely a displayed quality readout.", 0],
      ],
    };

    // Loop node x-centers: inset from the margins so the return path has a left
    // gutter to wrap through. Robot sits directly under the controller (right).
    const cxFrame = 2.6;
    const cxScore = SLIDE.W / 2;
    const cxCtrl = SLIDE.W - 2.6;
    const nodes = [
      { cx: cxFrame, iconY: GEO.topIconY, lucide: "scan-heart", name: "Current echo frame" },
      { cx: cxScore, iconY: GEO.topIconY, lucide: "gauge", name: "Runtime quality score", sub: "s(t)", accent: true },
      { cx: cxCtrl, iconY: GEO.topIconY, lucide: "move-3d", name: "Force-pose controller" },
      { cx: cxCtrl, iconY: GEO.robotIconY, asset: "04_innovation/04172_robot_plus_probe.svg", name: "Robot + probe" },
    ];

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // --- Selected-target-views strip (small, grayscale, restrained framing) ---
    h.text(slide, c.eyebrow.toUpperCase(), {
      x: mx, y: GEO.eyebrowY, w: cw, h: GEO.eyebrowH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.eyebrowSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.eyebrowSpacing,
    });

    const stripW = c.views.length * GEO.thumb + (c.views.length - 1) * GEO.thumbGap;
    const stripX = (SLIDE.W - stripW) / 2;
    const thumbX = (i) => stripX + i * (GEO.thumb + GEO.thumbGap);
    c.views.forEach((v, i) => {
      const x = thumbX(i);
      // GIFs are embedded as-is (animate in PowerPoint; first frame in PDF).
      slide.addImage({
        path: path.join(__dirname, "..", "..", "assets", "04_innovation", v.file),
        x, y: GEO.thumbY, w: GEO.thumb, h: GEO.thumb,
      });
      h.rect(slide, x, GEO.thumbY, GEO.thumb, GEO.thumb, { line: PALETTE.hairline, lineW: GEO.viewFrameW });
      h.text(slide, v.chip, {
        x: x - 0.3, y: GEO.chipY, w: GEO.thumb + 0.6, h: GEO.chipH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.chipSize, color: PALETTE.muted,
      });
    });

    // --- Loop node icons ---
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
        x: n.cx - GEO.icon / 2, y: n.iconY, w: GEO.icon, h: GEO.icon,
      });
      const nameY = n.iconY + GEO.icon + GEO.nameGap;
      h.text(slide, n.name, {
        x: n.cx - GEO.labelW / 2, y: nameY, w: GEO.labelW, h: GEO.nameH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize,
        bold: !!n.accent, color: n.accent ? PALETTE.accent : PALETTE.ink,
      });
      if (n.sub) {
        h.text(slide, n.sub, {
          x: n.cx - GEO.labelW / 2, y: nameY + GEO.nameH + GEO.subGap, w: GEO.labelW, h: GEO.subH,
          align: "center", valign: "top", fontFace: FONTS.mono, fontSize: GEO.subSize,
          bold: true, color: PALETTE.accent,
        });
      }
    });

    // --- Forward path (top edge): frame -> score == feedback ==> controller ---
    const iconMid = GEO.topIconY + GEO.icon / 2;
    h.hArrow(slide, cxFrame + GEO.fwdInset, cxScore - GEO.fwdInset, iconMid, {
      color: PALETTE.muted, width: GEO.fwdW,
    });
    h.hArrow(slide, cxScore + GEO.fwdInset, cxCtrl - GEO.fwdInset, iconMid, {
      color: PALETTE.accent, width: GEO.heroW,
    });

    const arrowLabel = (cxA, cxB, txt, color) =>
      h.text(slide, txt, {
        x: (cxA + cxB) / 2 - GEO.newFrameW / 2, y: GEO.arrowLabelY, w: GEO.newFrameW, h: GEO.arrowLabelH,
        align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.arrowLabelSize, color,
      });
    arrowLabel(cxFrame, cxScore, "image", PALETTE.muted);
    arrowLabel(cxScore, cxCtrl, "feedback signal", PALETTE.accent);

    // --- Right edge: controller -> robot (control action) ---
    h.vArrow(slide, cxCtrl, GEO.rightEdgeY1, GEO.rightEdgeY2, { color: PALETTE.muted, width: GEO.fwdW });
    h.text(slide, [
      { text: "Δpose · Δforce", options: { fontFace: FONTS.body, fontSize: GEO.actionSize, color: PALETTE.muted, breakLine: true } },
      { text: "control action", options: { fontFace: FONTS.body, fontSize: GEO.actionSubSize, color: PALETTE.muted, italic: true } },
    ], {
      x: GEO.actionX, y: GEO.actionY, w: GEO.actionW, h: GEO.actionH,
      align: "left", valign: "top", lineSpacingMultiple: 1.1,
    });

    // --- Return path: robot -> (new frame) -> wrap up the left gutter -> frame ---
    const returnY = GEO.robotIconY + GEO.icon / 2;
    const robotLeft = cxCtrl - GEO.icon / 2;
    h.addLine(slide, robotLeft, returnY, GEO.leftGutterX, returnY, { color: PALETTE.muted, width: GEO.fwdW });
    h.addLine(slide, GEO.leftGutterX, returnY, GEO.leftGutterX, iconMid, { color: PALETTE.muted, width: GEO.fwdW });
    h.hArrow(slide, GEO.leftGutterX, cxFrame - GEO.icon / 2, iconMid, { color: PALETTE.muted, width: GEO.fwdW });
    h.text(slide, "new frame", {
      x: (GEO.leftGutterX + robotLeft) / 2 - GEO.newFrameW / 2, y: returnY - 0.3, w: GEO.newFrameW, h: GEO.arrowLabelH,
      align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.newFrameSize, color: PALETTE.muted,
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });
    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

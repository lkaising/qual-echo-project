// 02-presentation-roadmap.js

const GEO = {
  colGap: 0.45,
  actSize: 12, actSpacing: 2.5, actH: 0.3,
  frameActY: 1.86,
  frameItemY: 2.22, frameItemH: 0.4, frameItemSize: 15,
  panelY: 2.96, panelH: 2.08, panelRadius: 0.12,
  aimActY: 3.38,
  aimTagY: 3.80, aimTagSize: 12, aimTagSpacing: 2.5,
  aimTitleY: 4.08, aimTitleH: 0.62, aimTitleSize: 15, aimTitleSpacing: 1.08,
  impactHairY: 5.48,
  impactActY: 5.60,
  impactTextY: 5.88, impactTextH: 0.42, impactSize: 15,
  navSize: 0.3,
  chevDown1CY: 2.74,
  chevDown2CY: 5.26,
};

module.exports = {
  id: "presentation-roadmap",
  notes:
    "Roadmap for the talk. I will first establish why TTE acquisition remains " +
    "an operator-dependent control problem and identify the unresolved " +
    "integration gap, then introduce the project's innovation, central " +
    "hypothesis, and three sequential aims. Aim 1 asks whether the " +
    "image-derived signal is suitable for runtime control. Aim 2 tests whether " +
    "that signal can guide diagnostic-view attainment and whether adaptive " +
    "force coupling adds benefit. Aim 3 tests whether the integrated system can " +
    "maintain and recover those views under disturbance. I will close with the " +
    "overall contribution, limitations, and future direction. (~25 s; this is a " +
    "roadmap, not the Specific Aims slide.)\n\n" +
    "Transition: \"I'll begin with why acquiring a diagnostic-quality " +
    "transthoracic echocardiographic view is fundamentally an active " +
    "perception-and-control problem.\"",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const cxMid = SLIDE.W / 2;
    const colW = (cw - 2 * GEO.colGap) / 3;
    const colX = [0, 1, 2].map((i) => mx + i * (colW + GEO.colGap));

    const c = {
      title: "Presentation Roadmap",
      frameAct: "Frame the project",
      frame: ["Background & Significance", "Innovation", "Central Hypothesis & Specific Aims"],
      aimAct: "Test the hypothesis",
      aims: [
        { tag: "Aim 1", title: "Qualify the\nruntime signal" },
        { tag: "Aim 2", title: "Diagnostic-view\nattainment" },
        { tag: "Aim 3", title: "Maintenance &\nrecovery" },
      ],
      impactAct: "Interpret the contribution",
      impact: "Overall Impact & Future Directions",
    };

    const actLabel = (str, y, color = PALETTE.muted) =>
      h.text(slide, str.toUpperCase(), {
        x: mx, y, w: cw, h: GEO.actH, align: "center", valign: "top",
        fontFace: FONTS.body, fontSize: GEO.actSize, bold: true,
        color, charSpacing: GEO.actSpacing,
      });

    const ACT_COLORS = {
      frame: PALETTE.accent,
      aim: PALETTE.accent,
      impact: PALETTE.accent,
    };

    const chevDown = await h.rasterizeIcon("chevron-down", PALETTE.muted);
    const placeIcon = (data, cx, cy) =>
      slide.addImage({ data, x: cx - GEO.navSize / 2, y: cy - GEO.navSize / 2, w: GEO.navSize, h: GEO.navSize });

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    actLabel(c.frameAct, GEO.frameActY, ACT_COLORS.frame);
    c.frame.forEach((item, i) => {
      h.text(slide, item, {
        x: colX[i], y: GEO.frameItemY, w: colW, h: GEO.frameItemH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.frameItemSize, color: PALETTE.ink,
      });
    });

    placeIcon(chevDown, cxMid, GEO.chevDown1CY);

    h.rect(slide, mx, GEO.panelY, cw, GEO.panelH, { fill: PALETTE.panel, round: true, radius: GEO.panelRadius });
    actLabel(c.aimAct, GEO.aimActY, ACT_COLORS.aim);
    c.aims.forEach((a, i) => {
      h.text(slide, a.tag.toUpperCase(), {
        x: colX[i], y: GEO.aimTagY, w: colW, h: GEO.actH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.aimTagSize, bold: true, color: PALETTE.muted, charSpacing: GEO.aimTagSpacing,
      });
      h.text(slide, a.title, {
        x: colX[i], y: GEO.aimTitleY, w: colW, h: GEO.aimTitleH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.aimTitleSize, color: PALETTE.ink, lineSpacingMultiple: GEO.aimTitleSpacing,
      });
    });

    placeIcon(chevDown, cxMid, GEO.chevDown2CY);

    actLabel(c.impactAct, GEO.impactActY, ACT_COLORS.impact);
    h.text(slide, c.impact, {
      x: mx, y: GEO.impactTextY, w: cw, h: GEO.impactTextH,
      align: "center", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.impactSize, color: PALETTE.ink,
    });

    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

// 02-presentation-roadmap.js
//
// Light content slide. Full-width three-band roadmap: a restrained project-
// framing band and a concluding impact resolution bracket a tonally dominant
// Aim band (light panel fill). One shared 3-column grid; the framing items and
// the three Aim blocks align to the same column centers, then converge into a
// single full-width impact bar under a hairline. Reading direction is clarified
// by small muted lucide outline chevrons (down between acts, right between
// aims) sized to sit within the transition space, not to create it. No cobalt,
// no boxes, no cards: neutral tone, spacing, and a single rule carry the
// hierarchy so the slide stays a roadmap, not a system diagram.
//
// render() is async because rasterizeIcon is async; build.js awaits it, so the
// two chevrons are resolved up front and then placed.

const GEO = {
  colGap: 0.45,                 // gutter in the shared 3-column grid

  // Shared act-label (kicker) style.
  actSize: 12, actSpacing: 2.5, actH: 0.3,

  // Frame band (no fill) — restrained; label hugs its items.
  frameActY: 1.86,
  frameItemY: 2.22, frameItemH: 0.4, frameItemSize: 15,

  // Aim band (panel fill) — dominant, ~15% shorter than before, contents
  // vertically centered; label hugs the tag/title units.
  panelY: 2.96, panelH: 2.08,
  aimActY: 3.38,                            // "TEST THE HYPOTHESIS"
  aimTagY: 3.80, aimTagSize: 12, aimTagSpacing: 2.5,
  aimTitleY: 4.08, aimTitleH: 0.62, aimTitleSize: 18, aimTitleSpacing: 1.08,

  // Impact band — full-width hairline, then label + resolution drawn close.
  impactHairY: 5.48,
  impactActY: 5.60,
  impactTextY: 5.88, impactTextH: 0.42, impactSize: 18,

  // Navigation chevrons (muted lucide outlines, subordinate).
  navSize: 0.3,
  chevDown1CY: 2.74,            // frame -> aims
  chevRightCY: 4.34,           // centered on the two-line aim titles
  chevDown2CY: 5.26,           // aims -> impact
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

    // Shared 3-column grid: column x-starts and the two gap centers.
    const colW = (cw - 2 * GEO.colGap) / 3;
    const colX = [0, 1, 2].map((i) => mx + i * (colW + GEO.colGap));
    const gapC = [
      (colX[0] + colW + colX[1]) / 2,
      (colX[1] + colW + colX[2]) / 2,
    ];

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

    // Centered muted act label spanning the full content width.
    const actLabel = (str, y) =>
      h.text(slide, str.toUpperCase(), {
        x: mx, y, w: cw, h: GEO.actH, align: "center", valign: "top",
        fontFace: FONTS.body, fontSize: GEO.actSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.actSpacing,
      });

    // Resolve the two nav chevrons up front (muted, structural), then reuse.
    const [chevDown, chevRight] = await Promise.all([
      h.rasterizeIcon("chevron-down", PALETTE.muted),
      h.rasterizeIcon("chevron-right", PALETTE.muted),
    ]);
    const placeIcon = (data, cx, cy) =>
      slide.addImage({ data, x: cx - GEO.navSize / 2, y: cy - GEO.navSize / 2, w: GEO.navSize, h: GEO.navSize });

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title); // no kicker per spec

    // --- Band 1: frame the project (restrained, no fill) -------------------
    actLabel(c.frameAct, GEO.frameActY);
    c.frame.forEach((item, i) => {
      h.text(slide, item, {
        x: colX[i], y: GEO.frameItemY, w: colW, h: GEO.frameItemH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.frameItemSize, color: PALETTE.ink,
      });
    });

    placeIcon(chevDown, cxMid, GEO.chevDown1CY);

    // --- Band 2: test the hypothesis (dominant, panel fill) ----------------
    h.rect(slide, mx, GEO.panelY, cw, GEO.panelH, { fill: PALETTE.panel });
    actLabel(c.aimAct, GEO.aimActY);
    c.aims.forEach((a, i) => {
      h.text(slide, a.tag.toUpperCase(), {
        x: colX[i], y: GEO.aimTagY, w: colW, h: GEO.actH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.aimTagSize, bold: true, color: PALETTE.muted, charSpacing: GEO.aimTagSpacing,
      });
      h.text(slide, a.title, {
        x: colX[i], y: GEO.aimTitleY, w: colW, h: GEO.aimTitleH,
        align: "center", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.aimTitleSize, bold: true, color: PALETTE.ink, lineSpacingMultiple: GEO.aimTitleSpacing,
      });
    });
    gapC.forEach((cx) => placeIcon(chevRight, cx, GEO.chevRightCY));

    placeIcon(chevDown, cxMid, GEO.chevDown2CY);

    // --- Band 3: interpret the contribution (full-width resolution) --------
    h.addLine(slide, mx, GEO.impactHairY, mx + cw, GEO.impactHairY, { color: PALETTE.hairline, width: 0.75 });
    actLabel(c.impactAct, GEO.impactActY);
    h.text(slide, c.impact, {
      x: mx, y: GEO.impactTextY, w: cw, h: GEO.impactTextH,
      align: "center", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.impactSize, bold: true, color: PALETTE.ink,
    });

    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

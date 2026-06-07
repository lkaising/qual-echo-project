// 02-presentation-roadmap.js
//
// Light content slide. Full-width three-band roadmap: a restrained project-
// framing band and a concluding impact destination bracket a tonally dominant
// Aim band (light panel fill). One shared 3-column grid; the framing items and
// the three Aim blocks align to the same column centers, then converge into a
// single full-width impact bar. Progression reads down the page (a thin muted
// arrow between acts) and across the Aim band (small muted chevrons between
// aims). No cobalt, no boxes, no cards: neutral tone and spacing carry the
// hierarchy so the slide stays a roadmap, not a system diagram.

const GEO = {
  colGap: 0.45,        // gutter in the shared 3-column grid

  // Shared act-label (kicker) style.
  actSize: 12, actSpacing: 2.5, actH: 0.3,

  // Framing band (no fill) — restrained.
  frameActY: 1.42,
  frameItemY: 1.86, frameItemH: 0.66, frameItemSize: 15,

  // Down arrow: framing -> aims.
  arrow1: [2.58, 2.84],

  // Aim band (panel fill). Heights are a starting point, tuned by eye.
  panelY: 2.90, panelH: 2.46,
  aimActY: 3.35,                         // "TEST THE HYPOTHESIS"
  aimTagY: 3.93, aimTagSize: 12, aimTagSpacing: 2.5,
  aimTitleY: 4.28, aimTitleH: 0.9, aimTitleSize: 20,
  chevCY: 4.40,                          // vertical center of the right chevrons

  // Down arrow: aims -> impact.
  arrow2: [5.46, 5.72],

  // Impact destination band (full width).
  impactActY: 5.84,
  impactTextY: 6.24, impactTextH: 0.5, impactSize: 18,

  // Progression-cue geometry (thin, muted, subordinate).
  arrowW: 1.25,
  chevDX: 0.07, chevDY: 0.11, chevW: 1.5,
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
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const cxMid = SLIDE.W / 2;

    // Shared 3-column grid: column x-starts, centers, and the two gap centers.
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
        { tag: "Aim 1", title: "Qualify the runtime signal" },
        { tag: "Aim 2", title: "Diagnostic-view attainment" },
        { tag: "Aim 3", title: "Maintenance & recovery" },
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

    // Small right-pointing chevron ">" centered on (cx, cy): two thin lines.
    const chevron = (cx, cy) => {
      h.addLine(slide, cx - GEO.chevDX, cy - GEO.chevDY, cx + GEO.chevDX, cy, { color: PALETTE.muted, width: GEO.chevW });
      h.addLine(slide, cx + GEO.chevDX, cy, cx - GEO.chevDX, cy + GEO.chevDY, { color: PALETTE.muted, width: GEO.chevW });
    };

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

    h.vArrow(slide, cxMid, GEO.arrow1[0], GEO.arrow1[1], { color: PALETTE.muted, width: GEO.arrowW });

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
        fontSize: GEO.aimTitleSize, bold: true, color: PALETTE.ink, lineSpacingMultiple: 1.1,
      });
    });
    gapC.forEach((cx) => chevron(cx, GEO.chevCY));

    h.vArrow(slide, cxMid, GEO.arrow2[0], GEO.arrow2[1], { color: PALETTE.muted, width: GEO.arrowW });

    // --- Band 3: interpret the contribution (full-width destination) -------
    actLabel(c.impactAct, GEO.impactActY);
    h.text(slide, c.impact, {
      x: mx, y: GEO.impactTextY, w: cw, h: GEO.impactTextH,
      align: "center", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.impactSize, bold: true, color: PALETTE.ink,
    });

    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

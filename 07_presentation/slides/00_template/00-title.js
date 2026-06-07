const GEO = {
  kickerY: 2.05, kickerSize: 13, kickerSpacing: 2.5,
  orgY: 2.39,
  titleY: 3.05, titleH: 1.5,
  subtitleY: 4.55, subtitleInset: 1.5, subtitleH: 0.9,
  bylineY: 6.45, bylineSize: 14,
};

module.exports = {
  id: "tpl-title",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      kicker: "PHD QUALIFYING EXAMINATION",
      org: "Rutgers Biomedical Engineering  ·  Spring 2026",
      title: "Closing the Loop in Robotic Echocardiography",
      subtitle: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
      presenter: "Logan Kaising",
      advisor: "Advisor: [Advisor Name]",
    };

    // Dark title surface: cobalt kicker, near-white headline + presenter, and
    // supporting lines (org/date, subtitle, advisor) in DARK.secondary — the
    // same token hierarchy the production title slide uses.
    slide.background = { color: DARK.bg };
    if (c.kicker) {
      h.text(slide, c.kicker, {
        x: mx, y: GEO.kickerY, w: cw, h: 0.3, fontFace: FONTS.body,
        fontSize: GEO.kickerSize, color: DARK.accent, charSpacing: GEO.kickerSpacing, bold: true,
      });
    }
    if (c.org) {
      h.text(slide, c.org, {
        x: mx, y: GEO.orgY, w: cw, h: 0.3,
        fontFace: FONTS.body, fontSize: TYPE.kicker, color: DARK.secondary,
      });
    }
    h.text(slide, c.title, {
      x: mx, y: GEO.titleY, w: cw, h: GEO.titleH, fontFace: FONTS.header,
      fontSize: TYPE.titleSlide, bold: true, color: DARK.ink, valign: "top",
    });
    if (c.subtitle) {
      h.text(slide, c.subtitle, {
        x: mx, y: GEO.subtitleY, w: cw - GEO.subtitleInset, h: GEO.subtitleH,
        fontFace: FONTS.body, fontSize: TYPE.subtitle, color: DARK.secondary, valign: "top",
      });
    }
    if (c.presenter || c.advisor) {
      h.text(slide, [
        { text: (c.presenter || "") + (c.advisor ? "    " : ""), options: { color: DARK.ink, bold: true } },
        { text: c.advisor || "", options: { color: DARK.secondary } },
      ], { x: mx, y: GEO.bylineY, w: cw, h: 0.4, fontFace: FONTS.body, fontSize: GEO.bylineSize });
    }
  },
};

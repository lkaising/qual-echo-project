// 01-title.js

const GEO = {
  kickerY: 2.05, kickerSize: 13, kickerSpacing: 2.5,
  orgY: 2.39,
  titleY: 3.05, titleH: 1.5,
  subtitleY: 4.55, subtitleInset: 0.2, subtitleH: 0.9,
  bylineY: 6.15, bylineSize: 14,
};

module.exports = {
  id: "title",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, TYPE, SLIDE, DECK_TITLE, PRESENTER } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      kicker: "PHD QUALIFYING EXAMINATION",
      org: "Rutgers Biomedical Engineering  ·  June 10, 2026",
      title: DECK_TITLE,
      subtitle: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
      presenter: PRESENTER,
      advisor: "Advisor: Dr. Martin Yarmush",
    };

    slide.background = { color: DARK.bg };
    h.text(slide, c.kicker, {
      x: mx, y: GEO.kickerY, w: cw, h: 0.3, fontFace: FONTS.body,
      fontSize: GEO.kickerSize, color: DARK.accent, charSpacing: GEO.kickerSpacing, bold: true,
    });
    h.text(slide, c.org, {
      x: mx, y: GEO.orgY, w: cw, h: 0.3,
      fontFace: FONTS.body, fontSize: TYPE.kicker, color: DARK.secondary,
    });
    h.text(slide, c.title, {
      x: mx, y: GEO.titleY, w: cw, h: GEO.titleH, fontFace: FONTS.header,
      fontSize: TYPE.titleSlide, bold: true, color: DARK.ink, valign: "top",
    });
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw - GEO.subtitleInset, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: TYPE.subtitle, color: DARK.secondary, valign: "top",
    });
    h.text(slide, [
      { text: c.presenter + "    ", options: { color: DARK.ink, bold: true } },
      { text: c.advisor, options: { color: DARK.secondary } },
    ], { x: mx, y: GEO.bylineY, w: cw, h: 0.4, fontFace: FONTS.body, fontSize: GEO.bylineSize });
  },
};

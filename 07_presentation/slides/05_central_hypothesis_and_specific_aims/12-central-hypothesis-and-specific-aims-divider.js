// 12-central-hypothesis-and-specific-aims-divider.js

const GEO = {
  titleY: 3.3, titleW: 10.5, titleH: 1.3,
  orientY: 4.85, orientW: 10.0, orientH: 1.0, orientSize: 17,
};

module.exports = {
  id: "hypothesis-aims-divider",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;

    const c = {
      section: "Central Hypothesis and Specific Aims",
      title: "Central Hypothesis and Specific Aims",
      orient: "A two-part hypothesis, three sequential aims: qualify the signal, attain the view, then hold and recover it under disturbance",
    };

    slide.background = { color: DARK.bg };
    h.text(slide, c.title, {
      x: mx, y: GEO.titleY, w: GEO.titleW, h: GEO.titleH, fontFace: FONTS.header,
      fontSize: TYPE.sectionTitle, bold: true, color: DARK.ink, valign: "top",
    });
    if (c.orient) {
      h.text(slide, c.orient, {
        x: mx, y: GEO.orientY, w: GEO.orientW, h: GEO.orientH, fontFace: FONTS.body,
        fontSize: GEO.orientSize, italic: true, color: DARK.secondary, valign: "top",
      });
    }
    h.addFooter(slide, { right: ctx.slideNumber, color: DARK.muted });
  },
};

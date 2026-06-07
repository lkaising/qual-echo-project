// 03-background-and-significance-divider.js
//
// Section divider for Background & Significance. Follows the locked E-Minimal
// dark divider convention (see slides/00_template/01-aim-divider.js): flat
// DARK.bg, no images/cards, a small cobalt uppercase label, a large Optima
// title, an optional muted orienting line, and a muted footer slide number.
// Label uses the title slide's kicker treatment (size 13, spacing 2.5) so the
// title and divider slides read as one dark system.

const GEO = {
  labelY: 2.85, labelW: 8, labelSize: 13, labelSpacing: 2.5,
  titleY: 3.3, titleW: 10.5, titleH: 1.3,
  orientY: 4.85, orientW: 10.0, orientH: 1.0, orientSize: 17,
};

module.exports = {
  id: "bg-divider",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;

    const c = {
      label: "BACKGROUND & SIGNIFICANCE",
      title: "Background & Significance",
      orient: "The bottleneck is acquisition, not interpretation; the barrier is integration, not invention",
    };

    slide.background = { color: DARK.bg };
    if (c.label) {
      h.text(slide, c.label, {
        x: mx, y: GEO.labelY, w: GEO.labelW, h: 0.4, fontFace: FONTS.body,
        fontSize: GEO.labelSize, color: DARK.accent, charSpacing: GEO.labelSpacing, bold: true,
      });
    }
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

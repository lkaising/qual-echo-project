// 03-background-and-significance-divider.js
//
// Section divider for Background & Significance. Follows the locked E-Minimal
// dark divider convention (see slides/00_template/01-aim-divider.js): flat
// DARK.bg, no images/cards, a large Optima title, an optional muted orienting
// line, and a muted footer carrying the section label (uppercased by addFooter)
// plus the slide number. The section name lives only in the title and footer, so
// it is not repeated as a body eyebrow. Title baseline matches the aim-divider
// so the dividers read as one dark system.

const GEO = {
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
      section: "Background & Significance",
      title: "Background & Significance",
      orient: "The bottleneck is acquisition, not interpretation; the barrier is integration, not invention",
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
    h.addFooter(slide, { center: c.section, right: ctx.slideNumber, color: DARK.muted });
  },
};

const { BACKDROP } = require("./_placeholder");

const GEO = {
  labelY: 2.85, labelW: 6, labelSize: 16, labelSpacing: 3,
  titleY: 3.3, titleW: 9.6, titleH: 1.3,
  questionY: 4.85, questionW: 8.8, questionH: 1.0, questionSize: 17,
  backdropTransparency: 64,
};

module.exports = {
  id: "tpl-aim-divider",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;

    const c = {
      label: "AIM 2",
      title: "Closed-loop attainment of diagnostic-quality views",
      question: "Can image-guided force-pose control reliably and efficiently attain selected TTE views on a static phantom?",
      backdrop: BACKDROP,
    };

    slide.background = { color: DARK.bg };
    if (c.backdrop) {
      slide.addImage({ data: c.backdrop, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H, transparency: GEO.backdropTransparency });
    }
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
    if (c.question) {
      h.text(slide, c.question, {
        x: mx, y: GEO.questionY, w: GEO.questionW, h: GEO.questionH, fontFace: FONTS.body,
        fontSize: GEO.questionSize, italic: true, color: DARK.muted, valign: "top",
      });
    }
    h.addFooter(slide, { right: ctx.slideNumber, color: DARK.muted });
  },
};

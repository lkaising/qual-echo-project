// Production title slide — E-Minimal title master.
//
// Muted cobalt kicker (the one accent on this slide) over a muted org line,
// a large Optima headline, a muted subtitle inset from the right margin, and
// a presenter/advisor byline anchored low. Deck identity (title, presenter)
// comes from theme constants; no footer on the title slide.
//
// Geometry mirrors the tuned title template (slides/template/00-title.js); the
// real content is the same headline and subtitle, so the layout carries over.
const GEO = {
  kickerY: 2.05, kickerSize: 13, kickerSpacing: 2.5,
  orgY: 2.39,
  titleY: 3.05, titleH: 1.5,
  subtitleY: 4.55, subtitleInset: 1.5, subtitleH: 0.9,
  bylineY: 6.45, bylineSize: 14,
};

module.exports = {
  id: "title",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, TYPE, SLIDE, DECK_TITLE, PRESENTER } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      kicker: "PHD QUALIFYING EXAMINATION",
      org: "Rutgers Biomedical Engineering  ·  June 10th, 2026",
      title: DECK_TITLE,
      subtitle: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
      presenter: PRESENTER,
      advisor: "Advisor: Dr. Martin Yarmush",
    };

    slide.background = { color: PALETTE.bg };

    // Cobalt kicker — the only accent on the title slide.
    h.text(slide, c.kicker, {
      x: mx, y: GEO.kickerY, w: cw, h: 0.3, fontFace: FONTS.body,
      fontSize: GEO.kickerSize, color: PALETTE.accent, charSpacing: GEO.kickerSpacing, bold: true,
    });

    // Muted org / term line under the kicker.
    h.text(slide, c.org, {
      x: mx, y: GEO.orgY, w: cw, h: 0.3,
      fontFace: FONTS.body, fontSize: TYPE.kicker, color: PALETTE.muted,
    });

    // Optima headline (ink, no accent).
    h.text(slide, c.title, {
      x: mx, y: GEO.titleY, w: cw, h: GEO.titleH, fontFace: FONTS.header,
      fontSize: TYPE.titleSlide, bold: true, color: PALETTE.ink, valign: "top",
    });

    // Muted subtitle, inset from the right margin so it wraps cleanly.
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw - GEO.subtitleInset, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: TYPE.subtitle, color: PALETTE.muted, valign: "top",
    });

    // Presenter (ink, bold) + advisor (muted) byline, anchored low.
    h.text(slide, [
      { text: c.presenter + "    ", options: { color: PALETTE.ink, bold: true } },
      { text: c.advisor, options: { color: PALETTE.muted } },
    ], { x: mx, y: GEO.bylineY, w: cw, h: 0.4, fontFace: FONTS.body, fontSize: GEO.bylineSize });
  },
};

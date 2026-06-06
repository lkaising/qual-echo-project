const GEO = {
  bulletsTopGap: 0.35, bulletStep: 0.92, bulletW: 9.8,
  takeawayY: 6.5, takeawayW: 10,
};

module.exports = {
  id: "tpl-text-bullets",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;

    const c = {
      kicker: "SCOPE",
      title: "What this work claims, and what it does not",
      bullets: [
        "Establishes a characterized, control-ready image-quality signal.",
        "Tests closed-loop attainment and maintenance on phantoms, then volunteers.",
        "Holds the controller to a blinded, independent diagnostic-quality standard.",
        "Claims no sonographer replacement, autonomous diagnosis, or clinical deployment.",
      ],
      takeaway: [["An ", 0], ["acquisition-side foundation", 1], [", not a deployable system.", 0]],
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title, { kicker: c.kicker });
    h.bullets(slide, mx, top + GEO.bulletsTopGap, GEO.bulletW, c.bullets, { step: GEO.bulletStep, size: TYPE.body });
    if (c.takeaway) h.takeaway(slide, mx, GEO.takeawayY, GEO.takeawayW, c.takeaway, { size: TYPE.subtitle });
    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

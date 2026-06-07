// Three-up icon row: an icon over a short header over a one-line description,
// repeated across N evenly-spaced columns. The only template that exercises
// h.rasterizeIcon (lucide-static recolored + rasterized through sharp).
//
// Accent discipline: lucide icons are STRUCTURAL here, so they rasterize in ink
// (PALETTE.ink), not cobalt. Cobalt stays semantic — reserved for the signal s
// inside the descriptions and for the takeaway. Recoloring icons cobalt would
// turn the accent into decoration; don't.
//
// render() is async because rasterizeIcon is async; build.js awaits mod.render,
// so the icons are resolved up front (Promise.all) and then placed.

const GEO = {
  colGap: 0.7,        // gutter between columns
  rowTopGap: 0.55,    // title block -> icon top
  iconSize: 1.05,     // square icon edge (in)
  headerGap: 0.24,    // icon bottom -> header top
  headerH: 0.45, headerSize: 17,
  descGap: 0.06,      // header bottom -> description top
  descH: 1.5, descSize: 14, descLineSpacing: 1.22,
  takeawayY: 6.5,
};

module.exports = {
  id: "tpl-icon-row",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      kicker: "APPROACH",
      title: "One signal, three jobs",
      caption: "The runtime signal s is characterized, then consumed by the loop, then held under motion.",
      cards: [
        {
          icon: "activity",
          header: "Characterize the signal",
          desc: [["Qualify ", 0], ["s", 1], [" against explicit control-eligibility boundaries.", 0]],
        },
        {
          icon: "target",
          header: "Close the loop",
          desc: [["Image-guided force-pose control attains selected TTE views on a phantom.", 0]],
        },
        {
          icon: "repeat",
          header: "Hold under motion",
          desc: [["Integrated control adapts force to ", 0], ["s", 1], [" to hold views through respiration.", 0]],
        },
      ],
      takeaway: [["One characterized signal ", 0], ["s", 1], [", reused across every aim.", 0]],
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title, { kicker: c.kicker, caption: c.caption });

    const n = c.cards.length;
    const colW = (cw - (n - 1) * GEO.colGap) / n;
    const iconY = top + GEO.rowTopGap;
    const headerY = iconY + GEO.iconSize + GEO.headerGap;
    const descY = headerY + GEO.headerH + GEO.descGap;

    // Resolve every icon up front (ink, structural) so placement is a plain loop.
    const icons = await Promise.all(c.cards.map((card) => h.rasterizeIcon(card.icon, PALETTE.ink)));

    c.cards.forEach((card, i) => {
      const colX = mx + i * (colW + GEO.colGap);
      slide.addImage({ data: icons[i], x: colX + (colW - GEO.iconSize) / 2, y: iconY, w: GEO.iconSize, h: GEO.iconSize });
      h.text(slide, card.header, {
        x: colX, y: headerY, w: colW, h: GEO.headerH,
        fontFace: FONTS.header, fontSize: GEO.headerSize, bold: true, color: PALETTE.ink,
        align: "center", valign: "top",
      });
      h.text(slide, h.runs(card.desc, { color: PALETTE.muted }), {
        x: colX, y: descY, w: colW, h: GEO.descH,
        fontFace: FONTS.body, fontSize: GEO.descSize, align: "center", valign: "top",
        lineSpacingMultiple: GEO.descLineSpacing,
      });
    });

    if (c.takeaway) h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway);
    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

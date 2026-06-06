const { FIGURE } = require("./_placeholder");

const GEO = {
  imgW: 4.5, imgH: 3.42, imgTopGap: 0.85,
  colGap: 0.6,    // image -> bullets gutter (image-left variant)
  bulletGap: 0.5, // bullets -> image gutter (image-right variant)
  bulletStep: 1.0, bulletSize: 19, takeawayY: 6.5,
};

module.exports = {
  id: "tpl-two-column-left",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;

    const c = {
      kicker: "AIM 3",
      title: "Integrated force-pose control should hold views under motion",
      side: "left",
      bullets: [
        "Respiration moves the acoustic window, not just the probe.",
        "Pose-only feedback corrects geometry but not contact coupling.",
        [["Integrated control adapts force to ", 0], ["s", 1], [" to track the moving window.", 0]],
      ],
      caption: "Apical four-chamber view under respiratory motion (representative).",
      figure: FIGURE,
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title, { kicker: c.kicker });

    const side = c.side === "left" ? "left" : "right";
    const imgY = top + GEO.imgTopGap;
    const imgX = side === "right" ? right - GEO.imgW : mx;
    const bx = side === "right" ? mx : mx + GEO.imgW + GEO.colGap;
    const bw = side === "right" ? imgX - GEO.bulletGap - mx : right - bx;

    h.framedImage(slide, c.figure, imgX, imgY, GEO.imgW, GEO.imgH, { caption: c.caption });
    h.bullets(slide, bx, imgY, bw, c.bullets, { step: GEO.bulletStep, size: GEO.bulletSize });
    if (c.takeaway) h.takeaway(slide, bx, GEO.takeawayY, bw, c.takeaway);
    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

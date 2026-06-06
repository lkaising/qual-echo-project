const GEO = {
  gap: 0.42, boxH: 1.25, boxTopGap: 0.6, boxPad: 0.12, radius: 0.06,
  boxTitleSize: 13, boxSubSize: 9.5,
  boxLineW: 1, signalLineW: 1.5, arrowWidth: 1.5,
  returnDrop: 1.05, returnLabelSize: 11,
};

module.exports = {
  id: "tpl-system-diagram",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      kicker: "ARCHITECTURE",
      title: "A single runtime signal closes the perception-control loop",
      caption: "Image-derived feedback and adaptive force-pose control as one acquisition loop.",
      boxes: [
        { title: "Acoustic window", sub: [["probe on chest wall", 0]] },
        { title: "B-mode + estimator", sub: [["identity & adequacy", 0]] },
        { title: "Runtime signal  s", sub: [["s = P(view) × adequacy", 1]], signal: true },
        { title: "Controller", sub: [["bounded pose,  ", 0], ["force adapts to s", 1]] },
        { title: "Collaborative arm", sub: [["pose & contact force", 0]] },
      ],
      returnLabel: "probe pose & contact force  (physical loop)",
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title, { kicker: c.kicker, caption: c.caption });

    const boxes = c.boxes;
    const n = boxes.length;
    const boxW = (cw - (n - 1) * GEO.gap) / n;
    const boxY = top + GEO.boxTopGap;
    const cx = [];
    boxes.forEach((b, i) => {
      const x = mx + i * (boxW + GEO.gap);
      cx.push(x + boxW / 2);
      h.rect(slide, x, boxY, boxW, GEO.boxH, {
        round: true, radius: GEO.radius,
        line: b.signal ? PALETTE.accent : PALETTE.hairline,
        lineW: b.signal ? GEO.signalLineW : GEO.boxLineW,
      });
      const titleRun = {
        text: b.title + "\n",
        options: { fontFace: FONTS.header, fontSize: GEO.boxTitleSize, bold: true, color: b.signal ? PALETTE.accent : PALETTE.ink },
      };
      const subRuns = h.runs(b.sub, {
        mono: b.signal, color: PALETTE.muted,
        accentOpts: { fontSize: GEO.boxSubSize, fontFace: b.signal ? FONTS.mono : FONTS.body },
        inkOpts: { fontSize: GEO.boxSubSize },
      });
      h.text(slide, [titleRun, ...subRuns], {
        x: x + GEO.boxPad, y: boxY + GEO.boxPad, w: boxW - 2 * GEO.boxPad, h: GEO.boxH - 2 * GEO.boxPad,
        align: "center", valign: "middle", lineSpacingMultiple: 1.2,
      });
      // 0.05 = a small inset so the arrow doesn't touch the rounded corners.
      if (i < n - 1) {
        h.hArrow(slide, x + boxW + 0.05, mx + (i + 1) * (boxW + GEO.gap) - 0.05, boxY + GEO.boxH / 2, { color: PALETTE.muted, width: GEO.arrowWidth });
      }
    });

    const retY = boxY + GEO.boxH + GEO.returnDrop;
    h.vArrow(slide, cx[n - 1], boxY + GEO.boxH, retY, { color: PALETTE.muted, width: GEO.arrowWidth });
    h.addLine(slide, cx[n - 1], retY, cx[0], retY, { color: PALETTE.muted, width: GEO.arrowWidth });
    h.vArrow(slide, cx[0], retY, boxY + GEO.boxH, { color: PALETTE.muted, width: GEO.arrowWidth });
    if (c.returnLabel) {
      h.text(slide, c.returnLabel, {
        x: cx[0], y: retY + 0.08, w: cx[n - 1] - cx[0], h: 0.35,
        fontFace: FONTS.body, fontSize: GEO.returnLabelSize, color: PALETTE.muted, align: "center",
      });
    }
    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

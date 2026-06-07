const GEO = {
  topGap: 0.3, propW: 3.6, valueGap: 3.9,
  headerSize: 11, headerSpacing: 1.5, ruleGap: 0.45,
  firstRowGap: 0.6, rowH: 0.95, valueSize: 14,
};

module.exports = {
  id: "tpl-table",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, TYPE, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;

    const c = {
      kicker: "AIM 1",
      title: "Control-eligibility boundaries qualify s before any loop consumes it",
      caption: "The signal is characterized as a sensor, not a label.",
      columns: ["PROPERTY", "CONTROL-ELIGIBILITY BOUNDARY"],
      rows: [
        ["Latency", [["median ≤ ", 0], ["100 ms", 1], ["  ·  p95 ≤ ", 0], ["150 ms", 1], ["  ·  update ≥ ", 0], ["10 Hz", 1]]],
        ["Stability", [["MAD of s ≤ ", 0], ["0.05", 1], [" within held-constant windows", 0]]],
        ["Coupling response", [["monotone decline,  |ρ| ≥ ", 0], ["0.7", 1], ["  (p < 0.05)", 0]]],
        ["Pose response", [["ordered decline to search bound + resolvable capture basin", 0]]],
      ],
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title, { kicker: c.kicker, caption: c.caption });

    const t0 = top + GEO.topGap;
    const c1x = mx, c1w = GEO.propW;
    const c2x = mx + GEO.valueGap, c2w = right - (mx + GEO.valueGap);
    const headerOpts = { y: t0, h: 0.4, fontFace: FONTS.body, fontSize: GEO.headerSize, color: PALETTE.muted, charSpacing: GEO.headerSpacing, bold: true };
    h.text(slide, c.columns[0], { ...headerOpts, x: c1x, w: c1w });
    h.text(slide, c.columns[1], { ...headerOpts, x: c2x, w: c2w });
    h.addLine(slide, mx, t0 + GEO.ruleGap, right, t0 + GEO.ruleGap, { color: PALETTE.muted, width: 1 });

    c.rows.forEach((row, i) => {
      const y = t0 + GEO.firstRowGap + i * GEO.rowH;
      h.text(slide, row[0], { x: c1x, y, w: c1w, h: GEO.rowH, fontFace: FONTS.body, fontSize: TYPE.bodyDense, bold: true, color: PALETTE.ink, valign: "middle" });
      h.text(slide, h.runs(row[1], {
        mono: true,
        accentOpts: { fontSize: GEO.valueSize, fontFace: FONTS.mono },
        inkOpts: { fontSize: GEO.valueSize },
      }), { x: c2x, y, w: c2w, h: GEO.rowH, valign: "middle", lineSpacingMultiple: 1.05 });
      if (i < c.rows.length - 1) h.addLine(slide, mx, y + GEO.rowH, right, y + GEO.rowH, { color: PALETTE.hairline });
    });
    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

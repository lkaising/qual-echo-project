// 06-workforce-access-bottleneck.js
// Addresses F1 #7 (translational / access vision) and states the bounded claim
// once (F1 #9). See ADVISOR_FEEDBACK.md and PROJECT_BRIEF.md section 3.3.

const GEO = {
  subY: 1.55, subH: 0.45, subSize: 14,

  groupHeaderY: 2.65, groupHeaderH: 0.3, groupHeaderSize: 12, groupHeaderSpacing: 2,

  // Left group: the matched 2011-to-2021 comparison, two stacked proportional bars.
  labelX: 0.9, labelW: 2.2, labelSize: 13.5, labelLineSpacing: 1.04,
  barOriginX: 3.3, barMaxW: 2.3, barH: 0.17,
  row1Y: 3.45, rowGap: 0.78, // bar-top of each row
  valueGap: 0.14, valueW: 1.5, valueSize: 21,

  // Subtle divider between the comparison and the current-pressure figure.
  dividerX: 7.4, dividerY1: 2.8, dividerY2: 4.5,

  // Right group: the single accented current-pressure indicator.
  vacX: 7.75, vacW: 4.68,
  vacNumY: 3.0, vacNumH: 1.05, vacNumSize: 46,
  vacLabelY: 4.1, vacLabelH: 0.34, vacLabelSize: 15,
  vacSubY: 4.46, vacSubH: 0.3, vacSubSize: 12,

  // Bounded-scope line: quieter than a takeaway so it does not read as the conclusion.
  scopeY: 5.78, scopeSize: 14,
  citeY: 6.42, citeGap: 0.17, citeSize: 9, citeH: 0.2,
};

module.exports = {
  id: "bg-workforce",
  notes:
    "That skill is exactly what is in short supply. Sonographer demand has " +
    "outpaced the training pipeline: from 2011 to 2021, open positions grew " +
    "substantially faster than the number of new graduates, 36.3% against 23.5%. " +
    "And that gap does not close on its own: by 2025 the vacancy rate reached " +
    "12.4%. This is a structural shortage, not a temporary dip, and it reaches " +
    "the patient, because a timely, diagnostic-quality cardiac study can hinge on " +
    "whether a skilled operator is available to acquire it. Better interpretation " +
    "tools, scheduling, or telehealth do not remove the bedside acquisition step. " +
    "So the opportunity is acquisition-side: this is acquisition-side assistance, " +
    "not autonomous diagnosis or sonographer replacement, meant to extend access " +
    "and support trained sonographers. (~50 s.)\n\n" +
    "Transition: \"So the question becomes what the robotics field has already " +
    "demonstrated toward closing that loop.\"",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Background & Significance",
      title: "Skilled acquisition is the access bottleneck",
      subtitle: "Open positions are growing faster than the training pipeline.",
      groupHeader: "2011 to 2021",
      vacHeader: "Current pressure",
      comparison: [
        { label: "Open positions", value: "+36.3%", pct: 36.3, color: PALETTE.ink },
        { label: "New graduates", value: "+23.5%", pct: 23.5, color: PALETTE.muted },
      ],
      vacancy: { num: "12.4%", label: "Vacancy rate", sub: "2025" },
      takeaway: [
        ["This is ", 0],
        ["acquisition-side assistance", 1],
        [", not autonomous diagnosis or sonographer replacement.", 0],
      ],
      cite: [
        "Position growth, 2011 to 2021: D. Won et al., “Sound the Alarm: The Sonographer Shortage Is Echoing Across Healthcare,” Journal of Ultrasound in Medicine, 2024 [3].",
        "Vacancy rate, 2025: American Society of Radiologic Technologists, Radiologic Sciences Workplace and Staffing Survey, 2025 [4].",
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subY, w: cw, h: GEO.subH,
      fontFace: FONTS.body, fontSize: GEO.subSize, italic: true, color: PALETTE.ink, valign: "top",
    });

    // --- Left group: matched 2011-to-2021 comparison ---------------------------
    h.text(slide, c.groupHeader.toUpperCase(), {
      x: GEO.labelX, y: GEO.groupHeaderY, w: GEO.dividerX - GEO.labelX, h: GEO.groupHeaderH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.groupHeaderSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.groupHeaderSpacing,
    });

    const maxPct = Math.max(...c.comparison.map((r) => r.pct));
    c.comparison.forEach((r, i) => {
      const barTop = GEO.row1Y + i * GEO.rowGap;
      const barW = GEO.barMaxW * (r.pct / maxPct);

      h.text(slide, r.label, {
        x: GEO.labelX, y: barTop - 0.26, w: GEO.labelW, h: 0.69,
        align: "right", valign: "middle", fontFace: FONTS.body, fontSize: GEO.labelSize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.labelLineSpacing,
      });

      h.rect(slide, GEO.barOriginX, barTop, barW, GEO.barH, { fill: r.color });

      h.text(slide, r.value, {
        x: GEO.barOriginX + barW + GEO.valueGap, y: barTop - 0.15, w: GEO.valueW, h: 0.47,
        align: "left", valign: "middle", fontFace: FONTS.mono, fontSize: GEO.valueSize, bold: true, color: r.color,
      });
    });

    // --- Divider ---------------------------------------------------------------
    h.addLine(slide, GEO.dividerX, GEO.dividerY1, GEO.dividerX, GEO.dividerY2, {
      color: PALETTE.hairline, width: 1,
    });

    // --- Right group: current-pressure indicator (accented) --------------------
    h.text(slide, c.vacHeader.toUpperCase(), {
      x: GEO.vacX, y: GEO.groupHeaderY, w: GEO.vacW, h: GEO.groupHeaderH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.groupHeaderSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.groupHeaderSpacing,
    });
    h.text(slide, c.vacancy.num, {
      x: GEO.vacX, y: GEO.vacNumY, w: GEO.vacW, h: GEO.vacNumH,
      align: "center", valign: "middle", fontFace: FONTS.mono, fontSize: GEO.vacNumSize,
      bold: true, color: PALETTE.accent,
    });
    h.text(slide, c.vacancy.label, {
      x: GEO.vacX, y: GEO.vacLabelY, w: GEO.vacW, h: GEO.vacLabelH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.vacLabelSize, color: PALETTE.ink,
    });
    h.text(slide, c.vacancy.sub, {
      x: GEO.vacX, y: GEO.vacSubY, w: GEO.vacW, h: GEO.vacSubH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.vacSubSize, color: PALETTE.muted,
    });

    // --- Bounded-scope statement + citations -----------------------------------
    h.takeaway(slide, mx, GEO.scopeY, cw, c.takeaway, { label: "Scope:  ", size: GEO.scopeSize });

    c.cite.forEach((line, i) => {
      h.text(slide, line, {
        x: mx, y: GEO.citeY + i * GEO.citeGap, w: cw, h: GEO.citeH,
        align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted,
      });
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

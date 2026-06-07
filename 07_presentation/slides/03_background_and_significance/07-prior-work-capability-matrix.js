// 07-prior-work-capability-matrix.js

const GEO = {
  legendY: 1.5, legendH: 0.3, legendSize: 11, legendMarkD: 0.16,

  gutterW: 3.0,
  groupHeaderY: 2.12, groupHeaderH: 0.3, groupHeaderSize: 12, groupHeaderSpacing: 1.5,
  colHeaderY: 2.5, colHeaderH: 0.5, colHeaderSize: 11, colHeaderLineSpacing: 1.04,
  headerRuleY: 3.04,

  row0Mid: 3.42, rowGap: 0.6,
  labelSize: 14.5, descSize: 11, labelBoxH: 0.54, labelLineSpacing: 1.05,
  markD: 0.2, markRingW: 1.1,

  dividerY1: 2.0, dividerY2: 6.05, dividerW: 1.25,

  citeY: 6.42, citeGap: 0.2, citeSize: 9, citeH: 0.22,
};

module.exports = {
  id: "bg-prior-work-matrix",
  notes:
    "The field here is not empty; it is unconsolidated. Read it in two halves. " +
    "On the left are the ingredients a runtime loop needs: robotic manipulation, " +
    "a runtime image signal, and force regulation. Across these classes they are " +
    "largely demonstrated. Non-cardiac autonomous systems already combine all " +
    "three, though in anatomies with broader acoustic access and less rib and " +
    "cardiopulmonary interference than the transthoracic cardiac window. Force " +
    "regulation and image servoing are well demonstrated in adjacent settings, " +
    "but not yet coupled to the same independently evaluated cardiac-view " +
    "objective. And the closest cardiac systems, like Echo-Robot, reach standard " +
    "views with image-driven control.\n\n" +
    "The right half asks three different questions: has the image signal been " +
    "qualified as a control input, with characterized latency, stability, and " +
    "pose response; is the acquired view judged against an external diagnostic " +
    "standard rather than the controller's own target; and is the view maintained " +
    "and recovered under disturbance. Here the matrix is mostly open. The one " +
    "class judged by blinded experts, AI scan guidance, drives a person, not a " +
    "robot; and the closest cardiac systems reach a view and then stop, with " +
    "patient motion left as future work. (~60 s.)\n\n" +
    "Transition: \"So the gap is not component invention; it is a qualified " +
    "runtime signal, an externally judged integrated loop, and disturbance-tested " +
    "maintenance.\"\n\n" +
    "Note: rows are representative capability classes, not exhaustive or mutually " +
    "exclusive. Supports the \"hasn't this already been done?\" answer " +
    "(ADVISOR_FEEDBACK.md §5) and F2 Q10; kept class-level, not paper-level.",
  async render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const gridX = mx + GEO.gutterW;
    const gridW = cw - GEO.gutterW;
    const colW = gridW / 6;
    const x = (i) => gridX + (i + 0.5) * colW; // cell center
    const dividerX = gridX + 3 * colW; // boundary between ingredients and closure

    const c = {
      section: "Background & Significance",
      title: "The barrier is integration, not invention",
      groups: [
        { label: "Demonstrated ingredients", color: PALETTE.muted },
        { label: "Runtime closure & evaluation", color: PALETTE.accent },
      ],
      cols: [
        ["Robot", "manipulation"],
        ["Runtime", "image signal"],
        ["Force", "regulation"],
        ["Signal qualified", "for control"],
        ["Independent", "diagnostic eval"],
        ["Disturbance-tested", "maintenance"],
      ],
      // marks: full = demonstrated, half = partial/adjacent, open = not established
      rows: [
        {
          label: "Telerobotic echo", desc: "robot-mediated, human-controlled",
          marks: ["full", "open", "half", "open", "half", "open"],
        },
        {
          label: "AI scan guidance", desc: "signal to a human operator",
          marks: ["open", "full", "open", "half", "full", "open"],
        },
        {
          label: "Non-cardiac autonomy", desc: "thyroid · carotid · aorta",
          marks: ["full", "full", "full", "open", "half", "half"],
        },
        {
          label: "Cardiac view acquisition", desc: "PLAX / A4C robotic",
          marks: ["full", "full", "half", "open", "half", "open"],
        },
        {
          label: "Force / image servoing", desc: "contact-aware control",
          marks: ["full", "full", "full", "half", "open", "half"],
        },
      ],
      legend: [
        ["full", "demonstrated"],
        ["half", "partial or adjacent evidence"],
        ["open", "not established in the reviewed class"],
      ],
      cite: [
        "Representative systems by class. Telerobotic echo: Arbeille 2014 [5]. AI scan guidance: Narang 2021 [6]. Non-cardiac autonomy: Su 2024 [7].",
        "Cardiac view acquisition: Laurent (Echo-Robot) 2025 [8], Zakeri 2026 [9]. Force / image servoing: Tang 2024 [10].",
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // Status mark: full disc (ink), half Harvey-ball (muted left semicircle +
    // ring), or open ring. The half's filled left semicircle is what separates
    // partial from open at projection scale.
    const statusMark = (cx, cy, state, d) => {
      const r = d / 2;
      if (state === "full") {
        slide.addShape(pptx.ShapeType.ellipse, {
          x: cx - r, y: cy - r, w: d, h: d,
          fill: { color: PALETTE.ink }, line: { type: "none" },
        });
        return;
      }
      if (state === "half") {
        slide.addShape(pptx.ShapeType.pie, {
          x: cx - r, y: cy - r, w: d, h: d,
          angleRange: [90, 270],
          fill: { color: PALETTE.muted }, line: { type: "none" },
        });
      }
      slide.addShape(pptx.ShapeType.ellipse, {
        x: cx - r, y: cy - r, w: d, h: d,
        fill: { type: "none" }, line: { color: PALETTE.muted, width: GEO.markRingW },
      });
    };

    // Legend (drawn marks + labels), left-aligned under the title.
    const legSpots = [mx, mx + 1.6, mx + 4.7];
    const legMid = GEO.legendY + GEO.legendH / 2;
    c.legend.forEach(([state, text], i) => {
      const sx = legSpots[i];
      statusMark(sx + GEO.legendMarkD / 2, legMid, state, GEO.legendMarkD);
      h.text(slide, text, {
        x: sx + GEO.legendMarkD + 0.12, y: GEO.legendY, w: 3.6, h: GEO.legendH,
        fontFace: FONTS.body, fontSize: GEO.legendSize, color: PALETTE.muted, valign: "middle",
      });
    });

    // Column-group headers + the cobalt divider that separates the two halves.
    c.groups.forEach((g, gi) => {
      h.text(slide, g.label.toUpperCase(), {
        x: gridX + gi * 3 * colW, y: GEO.groupHeaderY, w: 3 * colW, h: GEO.groupHeaderH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.groupHeaderSize,
        bold: true, color: g.color, charSpacing: GEO.groupHeaderSpacing,
      });
    });
    h.addLine(slide, dividerX, GEO.dividerY1, dividerX, GEO.dividerY2, {
      color: PALETTE.accent, width: GEO.dividerW,
    });

    // Column headers (two-line, stacked) + the hairline rule beneath them.
    c.cols.forEach((lines, i) => {
      h.text(slide, [
        { text: lines[0], options: { breakLine: true } },
        { text: lines[1], options: {} },
      ], {
        x: x(i) - colW / 2, y: GEO.colHeaderY, w: colW, h: GEO.colHeaderH,
        align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.colHeaderSize,
        bold: true, color: PALETTE.muted, lineSpacingMultiple: GEO.colHeaderLineSpacing,
      });
    });
    h.addLine(slide, gridX, GEO.headerRuleY, gridX + gridW, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // Rows: a two-line class label in the gutter + six status marks.
    c.rows.forEach((r, ri) => {
      const rowMid = GEO.row0Mid + ri * GEO.rowGap;
      h.text(slide, [
        { text: r.label, options: { fontFace: FONTS.body, fontSize: GEO.labelSize, color: PALETTE.ink, breakLine: true } },
        { text: r.desc, options: { fontFace: FONTS.body, fontSize: GEO.descSize, color: PALETTE.muted } },
      ], {
        x: mx, y: rowMid - GEO.labelBoxH / 2, w: GEO.gutterW - 0.15, h: GEO.labelBoxH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.labelLineSpacing,
      });
      r.marks.forEach((state, i) => statusMark(x(i), rowMid, state, GEO.markD));
    });

    c.cite.forEach((line, i) => {
      h.text(slide, line, {
        x: mx, y: GEO.citeY + i * GEO.citeGap, w: cw, h: GEO.citeH,
        align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted,
      });
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

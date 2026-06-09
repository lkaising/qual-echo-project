// 19-aim1-study-design-and-comparators.js

// Compact 4-row capability matrix (templated on slide 07). The signal under
// test sits in the accent row; three simpler baselines sit below. Columns are
// the properties each signal can support, split into two substrate groups by a
// single hairline divider (the slide-07 idiom). Harvey balls are drawn as flat
// pptxgenjs shapes (ellipse + pie), so there is no baked SVG and no shadow.
const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Row-label gutter (left of the grid) and grid geometry.
  gutterW: 3.35,
  legendY: 1.92, legendH: 0.3, legendSize: 11,
  legendMarkGap: 0.1, legendInterGap: 0.32,

  // Two substrate group headers spanning their column blocks.
  groupHeaderY: 2.42, groupHeaderH: 0.3, groupHeaderSize: 12, groupHeaderSpacing: 1.5,
  // Per-column stacked headers.
  colHeaderY: 2.76, colHeaderH: 0.78, colHeaderSize: 11, colHeaderLineSpacing: 1.02,
  headerRuleY: 3.62,

  // Four data rows.
  row0Mid: 4.04, rowGap: 0.6,
  labelSize: 14.5, descSize: 11, labelBoxH: 0.56, labelLineSpacing: 1.04,
  markD: 0.22, markRingW: 1.4,

  // Group divider between the live-path and offline-replay column blocks
  // (stops above the decision-rule line so it never crosses text).
  dividerY1: 2.36, dividerY2: 6.0, dividerW: 1.25,

  // Decision-rule line (left) then the takeaway (left), stacked at the bottom.
  ruleY: 6.14, ruleSize: 12, ruleH: 0.3,
  takeawayY: 6.5, takeawaySize: 15,
};

module.exports = {
  id: "aim1-study-design",
  notes:
    "Aim 1 does not assume the runtime score is the best signal; it earns that " +
    "by comparison. The candidate is the runtime signal s, view-identity times " +
    "adequacy. We test it against the three strongest simpler alternatives a " +
    "skeptic would propose: a binary contact gate that only knows touch / no- " +
    "touch, the same classifier run offline on archived clips, and a hand- " +
    "engineered image-entropy scalar. Each is compared on every property it can " +
    "actually support, grouped by substrate. On the benchtop live path that " +
    "means latency, held-condition stability, a graded response as acoustic " +
    "coupling is lost, and a local pose-response; on offline replay it means " +
    "physiologic stability, agreement with expert-rated adequacy, and off-target " +
    "view rejection. The runtime signal can support all seven. The contact gate " +
    "is blind to view content. The offline classifier, by construction, has no " +
    "live latency, coupling, or pose behavior to measure. The entropy scalar is " +
    "partial almost everywhere and cannot tell views apart. The decision rule is " +
    "deliberately demanding on us, not on the baselines: the runtime-control " +
    "claim fails only if a baseline matches s on every property it can support; a " +
    "single-property match narrows the claim, it does not defeat it. (~45 s.)\n\n" +
    "Transition in (from Slide 18): \"With the signal defined, the next question " +
    "is how it compares against simpler alternatives.\"\n\n" +
    "Transition out (to Slide 20): \"Whatever the comparator, every property is " +
    "decided by a pre-specified, measurable rule, which is the next slide.\"\n\n" +
    "Note: the comparator-framing slide (outline 06-04). Kept lighter than the " +
    "slide-07 prior-work matrix (4 rows, relabeled legend) on purpose. Citation- " +
    "free face by design: the comparators and the every-property-it-can-support " +
    "framing are the proposal's own construction, not external claims. The two " +
    "baseline anchors are cited only in notes: the binary contact / force gate " +
    "as a contact-state baseline [18], and the feature-engineered image-entropy " +
    "scalar as a classical image-quality proxy [10]. Glyph judgments are honest " +
    "and conservative: the offline classifier shows empty across the entire live- " +
    "path block because latency, controlled coupling loss, and controlled pose " +
    "offsets cannot be exercised on archived clips at all (latency is excluded by " +
    "construction); the contact gate supports the live-path contact-adjacent " +
    "columns coarsely but is N/A on every view-content property. Deliberately " +
    "carries NO numeric thresholds, datasets, statistical machinery, or signal- " +
    "validity disentanglement: those are Slide 20 (envelope rules) and backup. " +
    "Cobalt reserved for s (row label + glyph legend cue), the one accented " +
    "decision-rule clause, and the takeaway phrase. Addresses Theme B (the signal " +
    "is not assumed superior) and the committee's strongest-alternative challenge.",
  render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    // Grid spans the area right of the label gutter; 7 columns total, split
    // 4 (live path) + 3 (offline replay) with a divider between them.
    const gridX = mx + GEO.gutterW;
    const gridW = cw - GEO.gutterW;
    const nCols = 7;
    const colW = gridW / nCols;
    const colMid = (i) => gridX + (i + 0.5) * colW;
    const dividerX = gridX + 4 * colW;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Study Design and Comparators",
      subtitle: "Bench and replay tests compare the runtime score against simpler signals.",
      groups: [
        { label: "Benchtop live path", span: [0, 4] },
        { label: "Offline replay", span: [4, 7] },
      ],
      cols: [
        ["Latency"],
        ["Stability"],
        ["Graded", "coupling", "response"],
        ["Local", "pose-", "response"],
        ["Physiologic", "stability"],
        ["Expert-", "adequacy", "agreement"],
        ["Off-target", "rejection"],
      ],
      rows: [
        {
          label: "Runtime signal s", desc: "view-identity × adequacy", accent: true,
          marks: ["full", "full", "full", "full", "full", "full", "full"],
        },
        {
          label: "Binary contact gate", desc: "contact / no-contact",
          marks: ["full", "half", "half", "open", "open", "open", "open"],
        },
        {
          label: "Offline classifier only", desc: "same model · archived clips",
          marks: ["open", "open", "open", "open", "full", "full", "full"],
        },
        {
          label: "Image-entropy scalar", desc: "feature-engineered",
          marks: ["full", "half", "half", "half", "half", "half", "open"],
        },
      ],
      legend: [
        { state: "full", text: "property this signal can support", w: 2.85 },
        { state: "half", text: "partial / coarse", w: 1.45 },
        { state: "open", text: "not applicable", w: 1.45 },
      ],
      rule: [
        ["The runtime-control claim fails only if a baseline matches ", false],
        ["s", true],
        [" on ", false],
        ["every property it can support", true],
        ["; a single-property match narrows the claim, it does not defeat it.", false],
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // Harvey-ball glyph: full = solid ink disk; half = muted left-half pie
    // inside a muted ring; open = muted ring only. (Slide-07 idiom.)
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

    // --- legend -------------------------------------------------------------
    const legMid = GEO.legendY + GEO.legendH / 2;
    let lx = mx;
    c.legend.forEach(({ state, text, w }) => {
      statusMark(lx + GEO.markD / 2, legMid, state, GEO.markD);
      h.text(slide, text, {
        x: lx + GEO.markD + GEO.legendMarkGap, y: GEO.legendY, w, h: GEO.legendH,
        fontFace: FONTS.body, fontSize: GEO.legendSize, color: PALETTE.muted, valign: "middle",
      });
      lx += GEO.markD + GEO.legendMarkGap + w + GEO.legendInterGap;
    });

    // --- substrate group headers + divider ----------------------------------
    c.groups.forEach((g) => {
      const [a, b] = g.span;
      h.text(slide, g.label.toUpperCase(), {
        x: gridX + a * colW, y: GEO.groupHeaderY, w: (b - a) * colW, h: GEO.groupHeaderH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.groupHeaderSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.groupHeaderSpacing,
      });
    });
    h.addLine(slide, dividerX, GEO.dividerY1, dividerX, GEO.dividerY2, {
      color: PALETTE.hairline, width: GEO.dividerW,
    });

    // --- column headers + header rule ---------------------------------------
    c.cols.forEach((lines, i) => {
      const stacked = lines.map((ln, k) => ({ text: ln, options: { breakLine: k < lines.length - 1 } }));
      h.text(slide, stacked, {
        x: colMid(i) - colW / 2, y: GEO.colHeaderY, w: colW, h: GEO.colHeaderH,
        align: "center", valign: "bottom", fontFace: FONTS.body, fontSize: GEO.colHeaderSize,
        bold: true, color: PALETTE.muted, lineSpacingMultiple: GEO.colHeaderLineSpacing,
      });
    });
    h.addLine(slide, gridX, GEO.headerRuleY, gridX + gridW, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- rows ---------------------------------------------------------------
    c.rows.forEach((r, ri) => {
      const rowMid = GEO.row0Mid + ri * GEO.rowGap;
      h.text(slide, [
        {
          text: r.label,
          options: {
            fontFace: r.accent ? FONTS.mono : FONTS.body, fontSize: GEO.labelSize,
            color: r.accent ? PALETTE.accent : PALETTE.ink, bold: r.accent === true, breakLine: true,
          },
        },
        { text: r.desc, options: { fontFace: FONTS.body, fontSize: GEO.descSize, color: PALETTE.muted } },
      ], {
        x: mx, y: rowMid - GEO.labelBoxH / 2, w: GEO.gutterW - 0.18, h: GEO.labelBoxH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.labelLineSpacing,
      });
      r.marks.forEach((state, i) => statusMark(colMid(i), rowMid, state, GEO.markD));
    });

    // --- decision rule (muted, one accented clause) -------------------------
    h.text(slide, h.runs(c.rule), {
      x: mx, y: GEO.ruleY, w: cw, h: GEO.ruleH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.ruleSize,
      color: PALETTE.muted,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["The runtime signal is ", 0],
      ["not assumed superior", 1],
      [", it is tested against the strongest simpler alternatives.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

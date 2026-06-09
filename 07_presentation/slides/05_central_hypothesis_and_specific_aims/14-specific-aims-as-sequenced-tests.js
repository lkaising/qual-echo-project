// 14-specific-aims-as-sequenced-tests.js

// Column 3 ("why it comes here") sits at a mid-tone between ink and muted:
// clearly secondary to the column-2 questions, but dark enough to read as an
// integral part of each aim's logic rather than a lightly styled side note.
const WHY_INK = "3A4453";

const GEO = {
  // Column zones (x, width). The test column stays the widest; it carries the
  // scientific questions. Column 2 is trimmed slightly and column 3 pulled left
  // so the question and its sequencing rationale read as one connected row.
  spineX: 1.15,
  aimX: 1.5, aimW: 2.0,
  testX: 3.7, testW: 4.75,
  whyX: 8.6, whyW: 3.5,

  // Column-header row.
  headerY: 2.0, headerH: 0.3, headerSize: 12, headerSpacing: 1.5,
  headerRuleY: 2.42,

  // Three bands (one per aim), positioned by their mid-lines.
  bandMid: [3.18, 4.38, 5.58],
  aimSize: 16, stageSize: 13, aimBoxH: 0.72, aimLine: 1.08,
  testSize: 15, testBoxH: 0.92, testLine: 1.13,
  whySize: 14, whyBoxH: 0.72, whyLine: 1.13,

  // Continuity spine + nodes (no arrowheads, by design).
  nodeD: 0.12, spineW: 1,

  // Restrained closing line.
  bottomY: 6.42, bottomH: 0.4, bottomSize: 15,
};

module.exports = {
  id: "aims-overview",
  notes:
    "Slide 13's two coupled mechanisms become three ordered tests; this slide " +
    "is the dependency structure, not a project schedule. Aim 1 asks a prior " +
    "question about the signal itself: is the image-quality score timely, " +
    "stable, graded when acoustic coupling degrades, and locally informative " +
    "about pose, in short, is it control-ready? We do not assume that; we " +
    "characterize it before it ever drives the loop. Only if the signal " +
    "qualifies does Aim 2 ask the first acquisition question: can that signal " +
    "guide bounded pose refinement to a diagnostically adequate view on a " +
    "static phantom, and does adaptive force provide an additional benefit over " +
    "pose-only image feedback? Aim 3 then asks the main integration and " +
    "robustness question: once a view is attained, does integrated force-pose " +
    "control hold it and recover it under disturbance, again against pose-only " +
    "image feedback. The order is not just project sequencing; each aim tests a " +
    "dependency the next would otherwise have to assume, which is why the " +
    "signal comes first, static attainment second, and maintenance and recovery " +
    "under disturbance third. Because each aim is a test, a negative result is " +
    "still a result: it narrows where the hypothesis holds. (~45 s.)\n\n" +
    "Transition in (from Slide 13): \"Those two mechanisms become three tests, " +
    "and they run in a deliberate order.\"\n\n" +
    "Transition out (to Aim 1): \"So we begin where the loop begins, with the " +
    "signal. Aim 1.\"\n\n" +
    "Note: establishes the logic behind F2 Q15 (each aim tests an idea, not just " +
    "a build step) and makes F1 #1 visible as a testable structure; the detailed " +
    "outcome-dependent conclusions (what we conclude if Aim 2 or Aim 3 fails) " +
    "stay in the individual aim sections and backup, not here. Addresses F1 #1 / " +
    "F2 Q15. \"What the aim tests\" language by design, never \"Aim hypotheses\"; " +
    "the four sub-hypotheses live in backup `backup-subhypotheses` (F2 Q14). " +
    "Comparator on-slide is compressed to \"pose-only feedback\"; the full " +
    "\"pose-only image feedback\" stays on Slide 13 and in narration. The left " +
    "spine with three nodes carries continuity; arrowheads are omitted on " +
    "purpose so the slide reads as three scientific tests, not a build workflow. " +
    "Cobalt is reserved for the single closing phrase. Deliberately omits formal " +
    "signal notation, the capture-basin / near-view-start defense (reserved for " +
    "Aim 2/3 and the rehearse-hard backup), methods, thresholds, endpoints, " +
    "statistics, comparator-arm enumeration, the Slide 10 loop redraw, " +
    "view-anatomy graphics, and branch-by-branch negative-result logic.",
  render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Central Hypothesis and Specific Aims",
      title: "The aims test the hypothesis in sequence",
      headers: ["AIM", "WHAT THE AIM TESTS", "WHY IT COMES HERE"],
      rows: [
        {
          aim: "Aim 1",
          stage: "Signal qualification",
          test:
            "Is the image-quality signal timely, stable, graded under coupling " +
            "loss, and locally pose-informative enough for runtime control?",
          why: "Establishes the prerequisite before the signal drives control.",
        },
        {
          aim: "Aim 2",
          stage: "Static attainment",
          test:
            "Can the Aim 1 signal guide bounded diagnostic-view attainment, and " +
            "does adaptive force improve attainment over pose-only feedback?",
          why: "Tests the first closed-loop consequence under static conditions.",
        },
        {
          aim: "Aim 3",
          stage: "Maintenance & recovery",
          test:
            "Does integrated force-pose control improve maintenance and recovery " +
            "under disturbance relative to pose-only feedback?",
          why: "Tests whether that capability persists under disturbance.",
        },
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // Column headers + separating rule.
    const headerCols = [
      { x: GEO.aimX, w: GEO.aimW },
      { x: GEO.testX, w: GEO.testW },
      { x: GEO.whyX, w: GEO.whyW },
    ];
    c.headers.forEach((label, i) => {
      h.text(slide, label, {
        x: headerCols[i].x, y: GEO.headerY, w: headerCols[i].w, h: GEO.headerH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headerSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
      });
    });
    h.addLine(slide, mx, GEO.headerRuleY, right, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // Continuity spine through the three band mid-lines, with filled nodes.
    h.addLine(slide, GEO.spineX, GEO.bandMid[0], GEO.spineX, GEO.bandMid[2], {
      color: PALETTE.hairline, width: GEO.spineW,
    });
    GEO.bandMid.forEach((mid) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: GEO.spineX - GEO.nodeD / 2, y: mid - GEO.nodeD / 2,
        w: GEO.nodeD, h: GEO.nodeD,
        fill: { color: PALETTE.muted }, line: { type: "none" },
      });
    });

    // Bands: aim label + stage (left), the aim test (center), why-here (right).
    c.rows.forEach((r, i) => {
      const mid = GEO.bandMid[i];

      h.text(slide, [
        { text: r.aim, options: { fontFace: FONTS.body, fontSize: GEO.aimSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: r.stage, options: { fontFace: FONTS.body, fontSize: GEO.stageSize, color: PALETTE.muted } },
      ], {
        x: GEO.aimX, y: mid - GEO.aimBoxH / 2, w: GEO.aimW, h: GEO.aimBoxH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.aimLine,
      });

      h.text(slide, r.test, {
        x: GEO.testX, y: mid - GEO.testBoxH / 2, w: GEO.testW, h: GEO.testBoxH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.testSize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.testLine,
      });

      h.text(slide, r.why, {
        x: GEO.whyX, y: mid - GEO.whyBoxH / 2, w: GEO.whyW, h: GEO.whyBoxH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.whySize,
        color: WHY_INK, lineSpacingMultiple: GEO.whyLine,
      });
    });

    // Restrained closing line: one semantic cobalt phrase, no "Takeaway" label.
    h.text(slide, [
      { text: "Each aim isolates a dependency; together, they define ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
      { text: "where the hypothesis holds", options: { fontFace: FONTS.body, color: PALETTE.accent, bold: true } },
      { text: ".", options: { fontFace: FONTS.body, color: PALETTE.ink } },
    ], {
      x: mx, y: GEO.bottomY, w: cw, h: GEO.bottomH,
      align: "center", valign: "middle", fontSize: GEO.bottomSize,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

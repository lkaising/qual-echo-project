// 28-aim2-expected-outcomes-and-fallback-logic.js

// Outcome-lane geometry (inches & pt). The slide is an EXPECTED result band on
// top, then a left spine threading four outcome lanes (PASS / NARROW / PROXY-
// FAIL / inherited fallback), each a condition -> downstream-consequence row in
// the slide-16 claim-boundary idiom. No baked overlay is needed: the spine is a
// single hairline rule with muted nodes (pptxgenjs ellipses), like slide 14.
const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Expected-result band (panel) across the content width.
  expLabelY: 1.9, labelH: 0.3, labelSize: 12, labelSpacing: 1.5,
  expPanelY: 2.22, expPanelH: 1.0, expPanelRadius: 0.1,
  expPadX: 0.42, expTextSize: 16, expTextLine: 1.22,
  expAnchorSize: 11.5, expAnchorY: 2.96,

  // Outcome-lane spine + bands.
  laneLabelY: 3.46,
  spineX: 1.18, spineW: 1, nodeD: 0.12,
  bandTop: 3.86, bandStep: 0.78,
  laneNameX: 1.55, laneNameW: 3.55,
  laneNameSize: 15, laneSubSize: 12, laneNameLine: 1.08,
  condX: 5.25, condW: 7.18,
  condSize: 13.5, condLine: 1.14,
  arrowGlyph: "→",

  // Transition line + takeaway + reference.
  transY: 6.04, transSize: 12.5, transH: 0.3,
  takeawayY: 6.4, takeawaySize: 15,
  citeY: 6.92, citeSize: 9, citeH: 0.2,
};

// The small fourth lane (inherited re-confirmation fallback) sits as a slim
// muted row beneath the three primary lanes; it carries no spine node so it
// reads as a contingency, not a peer outcome.
const SUB_LANE = { y: 5.62, size: 11.5, nameW: 3.55 };

module.exports = {
  id: "aim2-outcomes",
  notes:
    "This is the fallback-logic slide that closes Aim 2, and it follows the same " +
    "pass / narrow / fail structure the committee already saw at the end of Aim 1. " +
    "The expected result, stated up top, is that integrated control improves static " +
    "attainment over pose-only image feedback while preserving diagnostic quality. " +
    "We anchor that against a concrete field number: a recent autonomous cardiac " +
    "system, Echo-Robot, reaches the apical four-chamber view about 78 percent of " +
    "the time with z-axis-only force and terminates on acquisition, which sets the " +
    "pose-only level the integrated arm has to beat. Then three outcomes, each of " +
    "them interpretable. First, force benefit shown: the lower bound of the 95 " +
    "percent confidence interval on integrated minus pose-only clears the " +
    "pre-specified plus-ten-percentage-point minimum, and we conclude that adaptive " +
    "force coupling adds a static attainment benefit. Second, pose-only matches: the " +
    "interval does not clear that minimum, so there is no phantom-stage force " +
    "benefit, and we narrow the claim to image-guided pose refinement and carry the " +
    "force-coupling question forward to Aim 3, where the window is in motion. Third, " +
    "scalar-quality divergence: the signal crosses its threshold but the blinded " +
    "readers still fail the view, which is a control-proxy failure, and if it is " +
    "frequent the interpretation of the signal narrows. And a small fourth branch: " +
    "if the inherited Aim 1 signal fails re-confirmation on the phantom, we route to " +
    "the Aim 1 fallback rather than reporting a controller result on an unqualified " +
    "signal. The point is that none of these is a dead end. Attainment alone, " +
    "though, does not prove a view can be held or recovered once it is disturbed, " +
    "and that is Aim 3. (~50 s.)\n\n" +
    "Transition in (from Slide 27): \"With both endpoints defined, what do we expect " +
    "to find, and what does each possible result mean?\"\n\n" +
    "Transition out (to Slide 29): \"Attaining a view is not holding one. Aim 3 puts " +
    "the window in motion.\"\n\n" +
    "Note: the Aim 2 expected-outcomes / fallback slide (outline 07-07), built as the " +
    "Slide 21 outcome-lane twin so the two aim sections rhyme. Carries the one allowed " +
    "Aim 2/3 visible anchor, the Echo-Robot field baseline, rendered as Echo-Robot [8] " +
    "in DECK numbering (Laurent 2025; ~78% A4C, z-axis-only force, terminates on " +
    "acquisition) bottom-right per the Slide 18 reference-line pattern; that is the " +
    "same source cited as [15] in the proposal. The +10 pp minimum meaningful " +
    "difference and the CI-lower-bound decision rule are restated from Slide 27 only as " +
    "the lane conditions, not re-derived; the diagnostic-quality guardrail (CI lower " +
    "bound above -15 pp), the 120 s timeout, the mixed model, power, independent-unit " +
    "detail, and the exact s* value all stay in backup. The scalar-quality-divergence " +
    "lane reinforces the cross-cutting discipline that scalar-high / quality-low is a " +
    "failure, never a success, and that s never grades its own success (blinded readers " +
    "do). The small fourth lane names the inherited Aim 1 re-confirmation gate briefly " +
    "rather than restating its mechanics. Cobalt is held to four semantic spans: the " +
    "integrated-control condition (expected band), the PASS / force-benefit lane label, " +
    "the signal token s >= s*, and the takeaway phrase; the +10 pp minimum stays muted on " +
    "the lane sub-line. Deliberately omits the four-arm comparator " +
    "detail (Slide 26), the endpoint definitions (Slide 27), and the non-replacement " +
    "disclaimer (stated once on the workforce slide; only Slide 36 restates the bounded-" +
    "claims list). Serves Theme C (each aim is a test, a negative is still a result) and " +
    "the advisor point that every outcome is informative.",
  render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "Expected Outcomes and Fallback Logic",
      subtitle:
        "Aim 2 establishes a force-coupling benefit, narrows to pose refinement, or exposes proxy failure.",
      expLabel: "EXPECTED RESULT",
      // Accent: the integrated-control condition (semantic). The +10 pp number
      // stays muted on the lane sub-line, keeping the face to four cobalt spans.
      expected: [
        { text: "Integrated control", options: { fontFace: FONTS.body, fontSize: GEO.expTextSize, bold: true, color: PALETTE.accent } },
        { text: " improves static attainment over pose-only feedback while preserving diagnostic quality.", options: { fontFace: FONTS.body, fontSize: GEO.expTextSize, color: PALETTE.ink } },
      ],
      // Anchor stays muted prose; the [8] cite is the bottom-right reference line.
      expAnchor:
        "Echo-Robot reaches the A4C view ~78% of the time and stops at acquisition: the pose-only " +
        "level the integrated arm must beat.",
      laneLabel: "EACH OUTCOME IS INTERPRETABLE",
      // Three spine-threaded primary lanes (name / sub-condition / consequence).
      lanes: [
        {
          // Accent the PASS label: the integrated-control benefit condition.
          name: "Force benefit shown",
          nameAccent: true,
          sub: "CI lower bound clears +10 pp",
          cond: "Adaptive force coupling adds a static attainment benefit over pose-only.",
        },
        {
          name: "Pose-only matches",
          nameAccent: false,
          sub: "CI does not clear the MMD",
          cond: "No phantom-stage force benefit: narrow the claim to image-guided pose refinement and pass force coupling to Aim 3.",
        },
        {
          name: "Scalar-quality divergence",
          nameAccent: false,
          // s >= s* token carries the signal accent (mono).
          subRuns: [
            ["s ≥ s*", true],
            [", but blinded review fails the view", false],
          ],
          cond: "Control-proxy failure; if frequent, the interpretation of the signal narrows.",
        },
      ],
      // Slim fourth contingency (no spine node).
      subLane: {
        name: "Signal re-confirmation fails on phantom",
        cond: "Route to the inherited Aim 1 fallback; no controller result on an unqualified signal.",
      },
      transition:
        "Attainment alone does not prove a view can be held or recovered under disturbance: that is Aim 3.",
      cite: "Field baseline: Echo-Robot [8].",
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    const label = (txt, x, y, w) =>
      h.text(slide, txt, {
        x, y, w, h: GEO.labelH,
        fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top",
      });

    // --- expected-result band ----------------------------------------------
    label(c.expLabel, mx, GEO.expLabelY, cw);
    h.rect(slide, mx, GEO.expPanelY, cw, GEO.expPanelH, {
      round: true, radius: GEO.expPanelRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, c.expected, {
      x: mx + GEO.expPadX, y: GEO.expPanelY, w: cw - 2 * GEO.expPadX, h: GEO.expPanelH - 0.34,
      align: "left", valign: "middle", lineSpacingMultiple: GEO.expTextLine,
    });
    h.text(slide, c.expAnchor, {
      x: mx + GEO.expPadX, y: GEO.expAnchorY, w: cw - 2 * GEO.expPadX, h: 0.24,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.expAnchorSize,
      italic: true, color: PALETTE.muted,
    });

    // --- outcome lanes ------------------------------------------------------
    label(c.laneLabel, mx, GEO.laneLabelY, cw);

    const lastMid = GEO.bandTop + (c.lanes.length - 1) * GEO.bandStep;
    h.addLine(slide, GEO.spineX, GEO.bandTop, GEO.spineX, lastMid, {
      color: PALETTE.hairline, width: GEO.spineW,
    });

    c.lanes.forEach((lane, i) => {
      const mid = GEO.bandTop + i * GEO.bandStep;

      slide.addShape(pptx.ShapeType.ellipse, {
        x: GEO.spineX - GEO.nodeD / 2, y: mid - GEO.nodeD / 2,
        w: GEO.nodeD, h: GEO.nodeD,
        fill: { color: PALETTE.muted }, line: { type: "none" },
      });

      // Outcome label + its triggering condition (sub-line).
      const subRuns = lane.subRuns
        ? lane.subRuns.map(([t, a]) => ({
            text: t,
            options: a
              ? { fontFace: FONTS.mono, fontSize: GEO.laneSubSize, bold: true, color: PALETTE.accent }
              : { fontFace: FONTS.body, fontSize: GEO.laneSubSize, color: PALETTE.muted },
          }))
        : [{ text: lane.sub, options: { fontFace: FONTS.body, fontSize: GEO.laneSubSize, color: PALETTE.muted } }];
      h.text(slide, [
        {
          text: lane.name,
          options: { fontFace: FONTS.body, fontSize: GEO.laneNameSize, bold: true, color: lane.nameAccent ? PALETTE.accent : PALETTE.ink, breakLine: true },
        },
        ...subRuns,
      ], {
        x: GEO.laneNameX, y: mid - GEO.bandStep / 2, w: GEO.laneNameW, h: GEO.bandStep,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.laneNameLine,
      });

      // Downstream consequence (arrow -> consequence, slide-16 idiom).
      h.text(slide, [
        { text: GEO.arrowGlyph + "   ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: lane.cond, options: { fontFace: FONTS.body, color: PALETTE.ink } },
      ], {
        x: GEO.condX, y: mid - GEO.bandStep / 2, w: GEO.condW, h: GEO.bandStep,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.condSize,
        lineSpacingMultiple: GEO.condLine,
      });
    });

    // --- slim fourth contingency lane (no spine node) -----------------------
    h.text(slide, c.subLane.name, {
      x: GEO.laneNameX, y: SUB_LANE.y, w: SUB_LANE.nameW, h: 0.34,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: SUB_LANE.size,
      bold: true, color: PALETTE.muted, lineSpacingMultiple: 1.06,
    });
    h.text(slide, [
      { text: GEO.arrowGlyph + "   ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      { text: c.subLane.cond, options: { fontFace: FONTS.body, color: PALETTE.muted } },
    ], {
      x: GEO.condX, y: SUB_LANE.y, w: GEO.condW, h: 0.34,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: SUB_LANE.size,
    });

    // --- transition + takeaway + reference ----------------------------------
    h.text(slide, c.transition, {
      x: mx, y: GEO.transY, w: cw, h: GEO.transH,
      fontFace: FONTS.body, fontSize: GEO.transSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Every outcome is ", 0],
      ["interpretable", 1],
      [": benefit, a narrowed claim, or a measured proxy failure.", 0],
    ], { size: GEO.takeawaySize });

    h.text(slide, c.cite, {
      x: mx, y: GEO.citeY, w: cw, h: GEO.citeH,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

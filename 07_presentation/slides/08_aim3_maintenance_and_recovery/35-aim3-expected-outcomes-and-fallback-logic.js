// 35-aim3-expected-outcomes-and-fallback-logic.js

// Aim 3 expected-outcomes / fallback slide — the twin of Slides 21 and 28, so
// the three aim sections rhyme. Top: an EXPECTED-result band paired with a small
// baked benefit-vs-severity sketch (two diverging curves: integrated cobalt vs
// pose-only neutral, the benefit widening as disturbance rises). Below: a left
// spine threading three outcome lanes (name / sub-condition / consequence) in the
// Slide-16 claim-boundary idiom, plus a slim fourth contingency lane with no
// spine node. Only the diverging curves + axis are baked into one opaque
// full-bleed SVG raster (no shadows); cards, the spine, and all text layer on top
// as pptxgenjs, exactly as Slide 18 / Slide 31 do.
const U = 144; // sketch raster authored at 144 px / inch

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Expected-result band (panel) on the left; sketch box on the right.
  expLabelY: 1.9, labelH: 0.3, labelSize: 12, labelSpacing: 1.5,
  expPanelY: 2.22, expPanelH: 1.32, expPanelRadius: 0.1,
  expPanelW: 7.55, expPadX: 0.34,
  expTextSize: 15.5, expTextLine: 1.2,
  expSubY: 3.08, expSubSize: 11.5, expSubH: 0.4,

  // Baked benefit-vs-severity sketch box (right of the expected band).
  sketch: { x: 8.85, y: 2.22, w: 3.58, h: 1.32 },
  sketchLabelSize: 9.5,

  // Outcome-lane spine + bands.
  laneLabelY: 3.7,
  spineX: 1.18, spineW: 1, nodeD: 0.12,
  bandTop: 4.24, bandStep: 0.56,
  laneNameX: 1.55, laneNameW: 3.7,
  laneNameSize: 15, laneSubSize: 11.5, laneNameLine: 1.06,
  condX: 5.42, condW: 7.0,
  condSize: 13.5, condLine: 1.12,
  arrowGlyph: "→",

  // Transition line + takeaway.
  transY: 6.04, transSize: 12.5, transH: 0.3,
  takeawayY: 6.42, takeawaySize: 15,
};

// The slim fourth lane (inherited re-confirmation fallback + the volunteer
// feasibility caveat) sits as a muted row beneath the three primary lanes; it
// carries no spine node so it reads as a contingency, not a peer outcome.
const SUB_LANE = { y: 5.58, size: 11.5, nameW: 3.7 };

// Benefit-vs-severity sketch geometry (local to the sketch box, in inches).
// The integrated curve rises with severity; the pose-only curve stays low; they
// coincide at low severity and diverge as severity grows.
const CURVE = {
  axisX: 0.46, axisRight: 3.44, baseY: 1.04, topY: 0.18,
  x0: 0.52, x1: 3.34,
  yStart: 0.86,   // both curves start here (low severity, matched)
  intEnd: 0.26,   // integrated ends high (large benefit)
  poseEnd: 0.74,  // pose-only ends only slightly above start (flat)
};

module.exports = {
  id: "aim3-outcomes",
  notes:
    "This closes Aim 3, and it follows the same expected-result-then-fallback " +
    "structure the committee saw at the end of Aims 1 and 2. The expected result, " +
    "stated up top, is a severity-dependent benefit: the integrated arm maintains " +
    "the view longer, recovers from an imposed loss faster, and degrades less as " +
    "disturbance severity climbs. The prediction is specifically that integrated " +
    "and pose-only look alike at low severity and pull apart as severity rises, so " +
    "the force-coupling benefit widens with disturbance rather than appearing as a " +
    "fixed offset; the small sketch on the right is just that picture, the cobalt " +
    "integrated curve separating from the neutral pose-only curve. Then the " +
    "outcomes, each interpretable. First, integration supported: the integrated arm " +
    "maintains and recovers better, which is the disturbance-tolerant force-pose " +
    "integration the proposal's main claim predicts. Second, pose-only matches: no " +
    "demonstrated force-coupling advantage in the tested regime. I want to be precise " +
    "here, because it is the takeaway. A match is a bounded negative result, lack of " +
    "demonstrated advantage, not proof of equivalence, and it is independent of " +
    "whatever Aim 2 found on the static phantom, because this is a different question " +
    "under a moving window. Third, optional modules unbuilt: if rib-like shadowing, " +
    "limited-window geometry, or coupling loss cannot be reproduced reliably, we " +
    "report them as not built rather than as failures, and the committed " +
    "respiratory-motion core claim still stands on its own. And a small fourth " +
    "branch: if the inherited signal fails re-confirmation once the window moves, we " +
    "route to the Aim 1 fallback; and the volunteer stage stays feasibility-level and " +
    "descriptive even if its results look favorable. Taken together, Aims 1 through 3 " +
    "characterize the signal, attain the view, and hold it under disturbance, which " +
    "is the acquisition-side foundation this work sets out to establish. (~55 s.)\n\n" +
    "Transition in (from Slide 34): \"With the endpoints and the survival model " +
    "defined, what do we expect to find, and what does each result mean?\"\n\n" +
    "Transition out (to Slide 36): \"So step back: across the three aims, what has " +
    "this work actually established, and where does it stop?\"\n\n" +
    "Note: the Aim 3 expected-outcomes / fallback slide (outline 08-07), built as the " +
    "Slide 21 / Slide 28 outcome-lane twin so the three aim sections rhyme. Adds the " +
    "spec's severity-vs-benefit motif as a small baked SVG (two diverging curves, " +
    "integrated cobalt vs pose-only neutral over rising severity), layered with text on " +
    "the opaque raster like Slides 18 and 31. The lead-primary / supporting / constraint " +
    "endpoint hierarchy, the hazard ratio, the RMST-to-60 s and 30 s-recovery MMDs, the " +
    "Kaplan-Meier plus shared-frailty survival model, censoring tolerances, and per-arm " +
    "trial counts are all Slide 34 and backup, kept OFF this face. The 'pose-only matches' " +
    "lane and the takeaway carry the cross-cutting discipline that a match is a bounded " +
    "negative, not equivalence, and that it is independent of Aim 2 (a distinct moving-" +
    "window question). The 'optional modules unbuilt' lane mirrors Slide 32's 'added only " +
    "if reproducible' framing: respiratory motion is the committed core, the add-ons " +
    "(rib-like shadowing, limited window geometry, coupling loss) are reported as unbuilt " +
    "if not reproducible — the core claim does not depend on them. The slim fourth lane " +
    "names the inherited Aim 1 re-confirmation gate briefly (every aim inherits only what " +
    "the prior earned) and records that the volunteer analysis stays feasibility/" +
    "descriptive and participant-level even if favorable (no clinical-validation claim; " +
    "Stage-2 detail is Slide 32). Citation-free face by design: these are the project's " +
    "own pre-committed decision rules, not external factual claims, and this slide does " +
    "NOT carry the Echo-Robot [8] anchor (that visible anchor belongs to the Aim 2 " +
    "endpoints/outcomes, Slide 28). Does NOT repeat the autonomy / non-replacement " +
    "disclaimer (stated once on the workforce slide; only Slide 36 restates the bounded-" +
    "claims list). Cobalt held to four semantic spans: the integrated-control condition " +
    "(expected band), the integrated curve in the sketch, the 'Integration supported' lane " +
    "label, and the takeaway phrase; the MMD numbers and severity values stay downstream. " +
    "Serves Theme C (each aim is a test, a negative is still a result) and the advisor " +
    "point that every outcome is informative.",
  async render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "Expected Outcomes and Fallback Logic",
      subtitle:
        "Aim 3 supports disturbance-tolerant integration or narrows the robustness claim.",
      expLabel: "EXPECTED RESULT",
      // Accent: the integrated-control condition (semantic, one span).
      expected: [
        { text: "Integrated control", options: { fontFace: FONTS.body, fontSize: GEO.expTextSize, bold: true, color: accent } },
        { text: " maintains longer, recovers faster, and degrades less as disturbance severity rises.", options: { fontFace: FONTS.body, fontSize: GEO.expTextSize, color: PALETTE.ink } },
      ],
      // The severity-dependent shape, muted prose beneath the expected line.
      expSub:
        "Matched to pose-only at low severity, diverging as severity increases: the benefit widens with disturbance.",
      sketchAxisLabel: "DISTURBANCE SEVERITY →",
      sketchIntLabel: "integrated",
      sketchPoseLabel: "pose-only",
      laneLabel: "EACH OUTCOME IS INTERPRETABLE",
      // Three spine-threaded primary lanes (name / sub-condition / consequence).
      lanes: [
        {
          // Accent the supported-integration lane label (the main-claim path).
          name: "Integration supported",
          nameAccent: true,
          sub: "integrated maintains and recovers better",
          cond: "Disturbance-tolerant force-pose integration: the proposal's main claim under a moving window.",
        },
        {
          name: "Pose-only matches",
          nameAccent: false,
          sub: "no separation across the severity sweep",
          cond: "No demonstrated force-coupling advantage in the tested regime: a bounded negative, independent of Aim 2.",
        },
        {
          name: "Optional modules unbuilt",
          nameAccent: false,
          sub: "rib, window, or coupling loss not reproducible",
          cond: "Report as unbuilt, not as failures: the respiratory-motion core claim still stands.",
        },
      ],
      // Slim fourth contingency (no spine node): inherited gate + volunteer caveat.
      subLane: {
        name: "Signal re-confirmation fails",
        cond: "Route to the inherited Aim 1 fallback; the volunteer stage stays descriptive.",
      },
      transition:
        "Together, Aims 1–3 characterize the signal, attain the view, and hold it under disturbance: the acquisition-side foundation.",
    };

    slide.background = { color: PALETTE.bg };

    // --- baked benefit-vs-severity sketch (opaque) --------------------------
    // Only the axis + two diverging curves are baked; labels layer on top.
    const SK = GEO.sketch;
    const px = (v) => (v * U).toFixed(1);          // sketch-local inches -> px
    const W = (SK.w * U).toFixed(0);
    const Ht = (SK.h * U).toFixed(0);
    const axisStroke = "C3CBD4";

    // smooth low-to-high curve from (x0,yStart) to (x1,yEnd), eased so the two
    // traces coincide at the left (low severity) and separate to the right.
    const curvePath = (yEnd) => {
      const pts = [];
      const steps = 48;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        // ease-in: flat-together at low severity, widening as severity grows.
        const e = t * t;
        const yy = CURVE.yStart - (CURVE.yStart - yEnd) * e;
        const xx = CURVE.x0 + (CURVE.x1 - CURVE.x0) * t;
        pts.push([xx, yy]);
      }
      return pts.map(([xx, yy], i) => `${i ? "L" : "M"}${px(xx)} ${px(yy)}`).join(" ");
    };

    const sketchSvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}">` +
      `<rect width="${W}" height="${Ht}" fill="#${PALETTE.bg}"/>` +
      // L-shaped axis (severity along x, benefit/robustness along y)
      `<path d="M${px(CURVE.axisX)} ${px(CURVE.topY)} L${px(CURVE.axisX)} ${px(CURVE.baseY)} L${px(CURVE.axisRight)} ${px(CURVE.baseY)}" ` +
      `fill="none" stroke="#${axisStroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
      // pose-only curve (neutral, stays low/flat)
      `<path d="${curvePath(CURVE.poseEnd)}" fill="none" stroke="#${PALETTE.poseOnly}" ` +
      `stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
      // integrated curve (cobalt, rises — the widening benefit)
      `<path d="${curvePath(CURVE.intEnd)}" fill="none" stroke="#${accent}" ` +
      `stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;

    const sketchImg = await h.rasterizeSvgString(sketchSvg);

    // --- header -------------------------------------------------------------
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    const label = (txt, x, y, w, align = "left") =>
      h.text(slide, txt, {
        x, y, w, h: GEO.labelH,
        fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top", align,
      });

    // --- expected-result band (left) ----------------------------------------
    label(c.expLabel, mx, GEO.expLabelY, GEO.expPanelW);
    h.rect(slide, mx, GEO.expPanelY, GEO.expPanelW, GEO.expPanelH, {
      round: true, radius: GEO.expPanelRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, c.expected, {
      x: mx + GEO.expPadX, y: GEO.expPanelY + 0.16, w: GEO.expPanelW - 2 * GEO.expPadX, h: 0.74,
      align: "left", valign: "top", lineSpacingMultiple: GEO.expTextLine,
    });
    h.text(slide, c.expSub, {
      x: mx + GEO.expPadX, y: GEO.expSubY, w: GEO.expPanelW - 2 * GEO.expPadX, h: GEO.expSubH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.expSubSize,
      italic: true, color: PALETTE.muted, lineSpacingMultiple: 1.12,
    });

    // --- baked sketch + its labels (right) ----------------------------------
    slide.addImage({ data: sketchImg, x: SK.x, y: SK.y, w: SK.w, h: SK.h });
    // integrated / pose-only curve labels (cobalt vs muted)
    h.text(slide, c.sketchIntLabel, {
      x: SK.x + 2.05, y: SK.y + 0.16, w: 1.3, h: 0.24,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.sketchLabelSize,
      bold: true, color: accent,
    });
    h.text(slide, c.sketchPoseLabel, {
      x: SK.x + 2.05, y: SK.y + 0.78, w: 1.3, h: 0.24,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.sketchLabelSize,
      color: PALETTE.muted,
    });
    h.text(slide, c.sketchAxisLabel, {
      x: SK.x + 0.46, y: SK.y + SK.h - 0.02, w: SK.w - 0.5, h: 0.22,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.sketchLabelSize,
      color: PALETTE.muted, charSpacing: 0.8,
    });

    // --- outcome lanes ------------------------------------------------------
    label(c.laneLabel, mx, GEO.laneLabelY, cw);

    const lastMid = GEO.bandTop + (c.lanes.length - 1) * GEO.bandStep;
    h.addLine(slide, GEO.spineX, GEO.bandTop, GEO.spineX, lastMid, {
      color: PALETTE.hairline, width: GEO.spineW,
    });

    c.lanes.forEach((lane, i) => {
      const mid = GEO.bandTop + i * GEO.bandStep;

      // The integration-supported node is cobalt (the main-claim path); others muted.
      slide.addShape(pptx.ShapeType.ellipse, {
        x: GEO.spineX - GEO.nodeD / 2, y: mid - GEO.nodeD / 2,
        w: GEO.nodeD, h: GEO.nodeD,
        fill: { color: lane.nameAccent ? accent : PALETTE.muted }, line: { type: "none" },
      });

      // Outcome label + its triggering condition (sub-line).
      h.text(slide, [
        {
          text: lane.name,
          options: { fontFace: FONTS.body, fontSize: GEO.laneNameSize, bold: true, color: lane.nameAccent ? accent : PALETTE.ink, breakLine: true },
        },
        { text: lane.sub, options: { fontFace: FONTS.body, fontSize: GEO.laneSubSize, color: PALETTE.muted } },
      ], {
        x: GEO.laneNameX, y: mid - GEO.bandStep / 2, w: GEO.laneNameW, h: GEO.bandStep,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.laneNameLine,
      });

      // Downstream consequence (arrow -> consequence, Slide-16 idiom).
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

    // --- transition + takeaway ----------------------------------------------
    h.text(slide, c.transition, {
      x: mx, y: GEO.transY, w: cw, h: GEO.transH,
      fontFace: FONTS.body, fontSize: GEO.transSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["A match is ", 0],
      ["lack of demonstrated advantage, not equivalence", 1],
      [", and still a result.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

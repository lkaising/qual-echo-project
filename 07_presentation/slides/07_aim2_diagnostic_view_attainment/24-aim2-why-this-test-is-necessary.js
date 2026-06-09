// 24-aim2-why-this-test-is-necessary.js

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // top contrast band: WHAT AIM 1 EARNED (left) vs WHAT IS STILL UNPROVEN (right)
  centerX: 6.665,
  headY: 1.98, headH: 0.26, headSize: 13, headSpacing: 1.3,

  leftX: 0.9, leftW: 5.2,
  rightX: 7.13, rightW: 5.3,

  earnedY: 2.4, earnedSize: 13.5, earnedStep: 0.46,
  unprovenY: 2.42, unprovenSize: 15, unprovenLine: 1.26, unprovenH: 1.6,

  topDivY1: 2.04, topDivY2: 3.86,

  // mid rule + hidden-risk row label
  ruleY: 4.0,
  riskLabelY: 4.18, riskLabelH: 0.26, riskLabelSize: 12, riskLabelSpacing: 1.5,

  // three hidden-risk cards (tile idiom from slide 18)
  cardY: 4.62, cardH: 1.06, cardW: 3.62, cardGap: 0.235, cardRadius: 0.1,
  cardIcon: 0.34, cardIconY: 4.78, cardPadX: 0.2, cardNumW: 0.4,
  cardNumY: 4.74,
  cardHeadY: 4.74, cardHeadSize: 13, cardHeadH: 0.5, cardHeadLine: 1.1,
  cardBodyY: 5.26, cardBodySize: 11, cardBodyH: 0.36, cardBodyLine: 1.12,

  // rationale + takeaway
  rationaleY: 5.92, rationaleSize: 11.5, rationaleH: 0.3,
  takeawayY: 6.34, takeawaySize: 15,
};

module.exports = {
  id: "aim2-why-necessary",
  notes:
    "Aim 1 earned something specific and limited: a signal that behaves well " +
    "enough to be a control input. It responds quickly, it sits on a quiet noise " +
    "floor, it degrades gracefully rather than off a cliff, and it changes with " +
    "small probe-pose offsets so that nearby positions are distinguishable. That " +
    "is necessary, but it is not the same as showing the loop works. Qualifying " +
    "the signal does not prove that a controller driven by it actually reaches a " +
    "diagnostically adequate view, reliably and efficiently. Three risks live in " +
    "that gap. First, the signal can be control-ready and the closed loop can " +
    "still be unreliable at attainment, because acting on a good signal is a " +
    "harder problem than measuring one. Second, simple pose-only feedback might " +
    "match the integrated arm on a static phantom, in which case adapting contact " +
    "force to image quality buys nothing at this stage. Third, the runtime score " +
    "can cross its threshold while independent blinded readers still fail the " +
    "view, a control-proxy failure we have to be able to catch. Diagnostic-quality " +
    "acquisition means co-regulating probe pose and contact force at the same " +
    "time, and a static phantom is the right place to test it first because it " +
    "gives clean attribution before respiratory disturbance is added in Aim 3. " +
    "So Aim 1 qualified the signal; Aim 2 asks whether a controller can act on " +
    "it. (~45 s.)\n\n" +
    "Transition in (from Slide 23): \"A qualified signal is the input to a loop, " +
    "not proof the loop closes. Here is the gap Aim 2 has to close.\"\n\n" +
    "Transition out (to Slide 25): \"To test these, we need a bench that isolates " +
    "the integration variable on a static phantom.\"\n\n" +
    "Note: the Aim 2 analogue of Slide 17, built as a clean assumption-vs-risk " +
    "contrast (top: what Aim 1 earned vs what is still unproven) over a compact " +
    "row of the three hidden risks, with a one-line rationale for the static " +
    "phantom. Serves Theme B (the signal is not assumed to carry the loop) and " +
    "Theme C (each aim is a test, not an inheritance). The three risks foreshadow " +
    "the three Aim 2 endpoints without numbers: attainment reliability (Slide 27 " +
    "primary), the integrated-vs-pose-only force-coupling contrast (Slide 26 " +
    "primary contrast; Slide 27 +10 pp MMD), and scalar-quality divergence " +
    "(Slide 27 guardrail; blinded review against BSE/ASE criteria, [21], [6]). " +
    "The Echo-Robot ~78% pose-only attainment anchor is spoken-adjacent but kept " +
    "OFF this face by design (it is the visible anchor on Slide 28; deck [8]). " +
    "Citation-free face. Deliberately omits comparator mechanics and arm counts " +
    "(Slide 26), the bench / capture-basin detail and the latency-leg closure " +
    "(Slide 25), endpoints and decision rules (Slide 27), and pass/narrow/stop " +
    "fallback logic (Slide 28). The static-phantom-for-attribution rationale " +
    "previews Aim 3's added disturbance without claiming robustness here. Cobalt " +
    "reserved for the signal glyph s, the threshold s* in the third risk, and the " +
    "takeaway accent.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "Why This Test Is Necessary",
      subtitle: "A qualified signal does not yet prove closed-loop acquisition.",

      earnedHead: "WHAT AIM 1 EARNED",
      earnedItems: [
        "A control-ready signal:",
        "timely, stable, graded,",
        "and pose-informative.",
      ],

      unprovenHead: "WHAT IS STILL UNPROVEN",
      unproven: [
        ["That driving a controller with it produces ", false],
        ["reliable, efficient, diagnostically adequate attainment", false],
        [".", false],
      ],

      riskLabel: "THREE RISKS LIVE IN THAT GAP",
      risks: [
        {
          icon: "gauge",
          head: "Control-ready, still unreliable",
          body: [["Acting on a good signal is harder than measuring one.", 0]],
        },
        {
          icon: "shield-check",
          head: "No static force benefit",
          body: [["Pose-only feedback may match the integrated arm.", 0]],
        },
        {
          icon: "crosshair",
          head: "Scalar crosses, reader fails",
          body: [
            ["s", 1], [" ≥ ", 0], ["s*", 1],
            [", but blinded readers still fail the view.", 0],
          ],
        },
      ],

      rationale:
        "Diagnostic-quality acquisition requires co-regulating probe pose and " +
        "contact force; a static phantom gives attribution before disturbance is added.",
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- top contrast band: section headings -------------------------------
    const heading = (txt, x, w, color) =>
      h.text(slide, txt, {
        x, y: GEO.headY, w, h: GEO.headH,
        fontFace: FONTS.body, fontSize: GEO.headSize, bold: true,
        color, charSpacing: GEO.headSpacing, valign: "top",
      });
    heading(c.earnedHead, GEO.leftX, GEO.leftW, PALETTE.muted);
    heading(c.unprovenHead, GEO.rightX, GEO.rightW, PALETTE.ink);

    // left: what Aim 1 earned (three quiet lines, no ticks — a settled fact)
    c.earnedItems.forEach((line, i) => {
      h.text(slide, line, {
        x: GEO.leftX, y: GEO.earnedY + i * GEO.earnedStep, w: GEO.leftW, h: GEO.earnedStep,
        fontFace: FONTS.body, fontSize: GEO.earnedSize, color: PALETTE.muted, valign: "top",
      });
    });

    // right: the open question (ink, the unproven clause carries the weight)
    h.text(slide, h.runs(c.unproven), {
      x: GEO.rightX, y: GEO.unprovenY, w: GEO.rightW, h: GEO.unprovenH,
      fontFace: FONTS.body, fontSize: GEO.unprovenSize, valign: "top",
      lineSpacingMultiple: GEO.unprovenLine,
    });

    h.addLine(slide, GEO.centerX, GEO.topDivY1, GEO.centerX, GEO.topDivY2, {
      color: PALETTE.hairline, width: 1,
    });

    // --- mid rule + hidden-risk row ----------------------------------------
    h.addLine(slide, mx, GEO.ruleY, SLIDE.W - mx, GEO.ruleY, {
      color: PALETTE.hairline, width: 1,
    });
    h.text(slide, c.riskLabel, {
      x: mx, y: GEO.riskLabelY, w: cw, h: GEO.riskLabelH,
      fontFace: FONTS.body, fontSize: GEO.riskLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.riskLabelSpacing, valign: "top",
    });

    const riskIcons = await Promise.all(
      c.risks.map((r) => h.rasterizeIcon(r.icon, PALETTE.muted, undefined, 1.7))
    );
    c.risks.forEach((r, i) => {
      const tx = mx + i * (GEO.cardW + GEO.cardGap);
      h.rect(slide, tx, GEO.cardY, GEO.cardW, GEO.cardH, {
        round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
      });
      // muted ordinal at left, neutral icon at right of the head row
      h.text(slide, String(i + 1), {
        x: tx + GEO.cardPadX, y: GEO.cardNumY, w: GEO.cardNumW, h: 0.3,
        align: "left", valign: "top", fontFace: FONTS.mono, fontSize: 13,
        bold: true, color: PALETTE.muted,
      });
      slide.addImage({
        data: riskIcons[i], x: tx + GEO.cardW - GEO.cardPadX - GEO.cardIcon, y: GEO.cardIconY,
        w: GEO.cardIcon, h: GEO.cardIcon,
      });
      h.text(slide, r.head, {
        x: tx + GEO.cardPadX + GEO.cardNumW, y: GEO.cardHeadY,
        w: GEO.cardW - GEO.cardPadX - GEO.cardNumW - GEO.cardIcon - 0.28, h: GEO.cardHeadH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.cardHeadSize,
        bold: true, color: PALETTE.ink, lineSpacingMultiple: GEO.cardHeadLine,
      });
      h.text(slide, h.runs(r.body, { mono: true }), {
        x: tx + GEO.cardPadX, y: GEO.cardBodyY, w: GEO.cardW - 2 * GEO.cardPadX, h: GEO.cardBodyH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.cardBodySize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.cardBodyLine,
      });
    });

    // --- rationale + takeaway ----------------------------------------------
    h.text(slide, c.rationale, {
      x: mx, y: GEO.rationaleY, w: cw, h: GEO.rationaleH,
      fontFace: FONTS.body, fontSize: GEO.rationaleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Aim 1 qualified the signal; Aim 2 tests whether a controller ", 0],
      ["can act on it", 1],
      [".", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

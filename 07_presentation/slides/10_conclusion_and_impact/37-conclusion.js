// 37-conclusion.js

// Text-forward closing slide (templated on Slide 13's typographic calm and
// Slide 16's labelled structure). No diagram, no cards beyond a thin left rule:
// a short lead returns to the bedside acquisition bottleneck, three short
// stacked lines name the earned contribution against a muted left rule, and one
// recitable closing line lands the scope. Cobalt is spent only on the three
// earned noun phrases plus the single accented phrase in the closing line.
const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // opening lead — returns to the central problem
  leadY: 2.16, leadW: 11.2, leadH: 0.96, leadSize: 19, leadLine: 1.3,

  // "the contribution" label + the three earned things
  earnedLabelY: 3.34, earnedLabelH: 0.3, earnedLabelSize: 12, earnedLabelSpacing: 1.5,
  ruleX: 0.96, ruleY1: 3.80, ruleY2: 5.02, ruleW: 1.5,
  earnedX: 1.32, earnedW: 10.8,
  earnedY: 3.80, earnedStep: 0.44, earnedSize: 18, earnedH: 0.42,

  // closing sentence
  closeY: 5.38, closeW: 11.2, closeH: 0.86, closeSize: 16, closeLine: 1.26,

  // single centered closing line (replaces the takeaway bar)
  takeawayY: 6.46, takeawayW: 11.533, takeawayH: 0.4, takeawaySize: 16,
};

module.exports = {
  id: "conclusion",
  notes:
    "This is the close, so it should land calmly and confidently, not as a new " +
    "argument. I return to where the talk began: operator dependence is the " +
    "bedside acquisition bottleneck, and the missing precondition for closing the " +
    "loop on it is feedback that is not just accurate offline but trustworthy as a " +
    "runtime control signal. Then I state the contribution as three earned things " +
    "the work delivers: a characterized image signal, an externally judged " +
    "force-pose controller, and a measured account of its behavior under " +
    "disturbance. I name them as deliverables, not promises, because each is the " +
    "output of a falsifiable aim. Finally the scope line, which is the one " +
    "sentence I want the committee to carry out of the room: this work does not " +
    "seek a deployable autonomous echocardiography system; it establishes the " +
    "acquisition-side foundation required to study one responsibly, and a " +
    "generalizable framework for future shared-autonomy ultrasound. (~35 s.)\n\n" +
    "Transition in (from Slide 36): \"So to close, let me bring the whole " +
    "proposal back to a single line.\"\n\n" +
    "Transition out (to Slide 38): \"Thank you — I'm happy to take questions.\"\n\n" +
    "Note: the recitable close (Theme A, the central framing; serves the advisor " +
    "point that the contribution is a responsibly-bounded foundation, not a " +
    "product). The three earned things map one-to-one to the aims: characterized " +
    "image signal = Aim 1; externally judged force-pose controller = Aim 2 " +
    "(diagnostic adequacy judged by independent blinded readers, not by the " +
    "signal); measured account under disturbance = Aim 3 (maintenance/recovery). " +
    "Deliberately text-only, mirroring Slide 13: no diagram, no future-direction " +
    "list (that is Slide 36's job and is not repeated here), and the bounded-claims " +
    "list is NOT restated (it lives once on Slide 36). Citation-free on the face " +
    "by design — every clause is the project's own framing, not an external claim; " +
    "the workforce / operator-dependence premise traces to [2] (ASRT 2025 vacancy " +
    "12.4%) and the recognition-to-action acquisition framing to [5] Han, both " +
    "spoken if pressed but kept off the slide. The closing scope sentence is the " +
    "advisor close verbatim in intent. Cobalt is held to four spans: the three " +
    "earned noun phrases and the one accented phrase in the closing line " +
    "(\"characterized as a control signal\").",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Conclusion",
      title: "From Classifier to Control Signal",
      subtitle: "From a classification output to a control-relevant signal.",

      // opening lead — back to the central problem, plainly
      lead: [
        { text: "Operator dependence is the ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
        { text: "bedside acquisition bottleneck", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
        {
          text: ". Closing the loop on it requires feedback that is not merely " +
            "accurate offline, but trustworthy as a runtime control signal.",
          options: { fontFace: FONTS.body, color: PALETTE.ink },
        },
      ],

      earnedLabel: "WHAT THIS WORK DELIVERS",
      // the three earned things — cobalt on the noun phrases (Aims 1 / 2 / 3)
      earned: [
        [
          ["A ", false],
          ["characterized image signal", true],
          [", qualified before any controller depends on it,", false],
        ],
        [
          ["an ", false],
          ["externally judged force-pose controller", true],
          [", scored by blinded readers, not by the signal,", false],
        ],
        [
          ["and a ", false],
          ["measured account of its behavior under disturbance", true],
          [".", false],
        ],
      ],

      // recitable scope close
      close: [
        { text: "This work does not seek a deployable autonomous echocardiography system. ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
        {
          text: "It establishes the acquisition-side foundation required to study one " +
            "responsibly, and a generalizable framework for future shared-autonomy ultrasound.",
          options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true },
        },
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- opening lead -------------------------------------------------------
    h.text(slide, c.lead, {
      x: mx, y: GEO.leadY, w: GEO.leadW, h: GEO.leadH,
      align: "left", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.leadSize, lineSpacingMultiple: GEO.leadLine,
    });

    // --- the three earned things --------------------------------------------
    h.text(slide, c.earnedLabel, {
      x: mx, y: GEO.earnedLabelY, w: cw, h: GEO.earnedLabelH,
      fontFace: FONTS.body, fontSize: GEO.earnedLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.earnedLabelSpacing, valign: "top",
    });
    // single muted left rule spanning the three lines (the "small left tick")
    h.addLine(slide, GEO.ruleX, GEO.ruleY1, GEO.ruleX, GEO.ruleY2, {
      color: PALETTE.hairline, width: GEO.ruleW,
    });
    c.earned.forEach((pairs, i) => {
      h.text(slide, h.runs(pairs), {
        x: GEO.earnedX, y: GEO.earnedY + i * GEO.earnedStep, w: GEO.earnedW, h: GEO.earnedH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.earnedSize,
      });
    });

    // --- recitable scope close ----------------------------------------------
    h.text(slide, c.close, {
      x: mx, y: GEO.closeY, w: GEO.closeW, h: GEO.closeH,
      align: "left", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.closeSize, lineSpacingMultiple: GEO.closeLine,
    });

    // --- single centered closing line (in lieu of a takeaway bar) -----------
    h.text(slide, [
      { text: "Image-derived feedback, ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
      { text: "characterized as a control signal", options: { fontFace: FONTS.body, color: PALETTE.accent, bold: true } },
      { text: ": the precondition for everything downstream.", options: { fontFace: FONTS.body, color: PALETTE.ink } },
    ], {
      x: mx, y: GEO.takeawayY, w: GEO.takeawayW, h: GEO.takeawayH,
      align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.takeawaySize,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

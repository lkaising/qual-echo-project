// 30-aim3-what-this-aim-tests.js

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  labelH: 0.3, labelSize: 12, labelSpacing: 1.5,
  aimLabelY: 1.9,
  panelY: 2.24, panelH: 1.0, panelRadius: 0.09,
  aimPadX: 0.42, aimSize: 18, aimLine: 1.22,
  bodyLabelY: 4.0,
  bodyTextY: 4.48,
  leftW: 4.0,
  dividerX: 5.3, dividerY1: 4.05, dividerY2: 5.92,
  rightX: 5.7,
  objSize: 15, objH: 1.7, objLine: 1.3,
  boundStep: 0.66, boundSize: 14, boundH: 0.42, boundLine: 1.12,
  boundTermW: 2.7, boundGlossDX: 2.8,
  takeawayY: 6.18, takeawaySize: 16,
};

module.exports = {
  id: "aim3-what-tests",
  notes:
    "This is the formal opening of Aim 3, and it is the most consequential aim " +
    "of the three: it is where the proposal's central integration claim is " +
    "actually decided. The formal aim is to evaluate whether integrated " +
    "closed-loop control improves view maintenance, perturbation recovery, and " +
    "robustness, across a staged validation. The experimental object is the " +
    "integration claim itself. Notice the shift from Aim 2: Aim 2 asked whether " +
    "the loop can reach a diagnostic-quality view from a near-view start. Aim 3 " +
    "asks the harder question, which is whether that view can be held, and " +
    "recovered, once the acoustic window moves under the probe. So the claim " +
    "boundary is deliberately tight: Aim 3 begins after attainment, because first " +
    "acquisition was Aim 2; it operates within the attained-view and capture-basin " +
    "regime, not a whole-chest search; and the volunteer leg is staged feasibility, " +
    "not a clinical-validation study. I want to be explicit that this is the slide " +
    "that carries the proposal's main integration claim, under disturbance: if " +
    "adaptive force coupling earns its keep anywhere, it is here, where the wall is " +
    "compliant and moving. (~40 s.)\n\n" +
    "Transition in (from Slide 29): the divider framed reaching a view versus " +
    "holding one; this slide turns that into the formal aim, object, and claim " +
    "boundary.\n" +
    "Transition out (to Slide 31): \"Why isn't static attainment already enough? " +
    "Because once the acoustic window starts moving, maintenance becomes tracking, " +
    "not holding, and pose correction alone may not pass that test.\"\n\n" +
    "Note: this is the Aim 3 contract, mirroring the Slide 16 / Slide 23 'what " +
    "this aim tests' pattern (FORMAL AIM panel, OBJECT UNDER TEST, CLAIM BOUNDARY " +
    "two-column) so the three aims read as parallel tests. Deliberately defers all " +
    "rig, phantom, and volunteer detail to Slide 32, comparators to Slide 33, and " +
    "the endpoint hierarchy (maintenance lead-primary, recovery supporting, force " +
    "safety as a within-bounds constraint) to Slide 34. The claim boundary is " +
    "phrased as positive handoffs, not a defensive 'not' list, and avoids " +
    "re-stating the autonomy / non-replacement disclaimer (it appears once, on " +
    "Slide 36). The signal s and its capture basin are re-confirmed per stage under " +
    "respiratory motion, since the static Aim 1 characterization can shift once the " +
    "window moves; the mechanics of that re-confirmation are spoken, not on the " +
    "face, and are detailed on Slides 32 and 34. Prior cardiac work typically " +
    "reaches a view and stops, so maintenance and recovery under disturbance are " +
    "rarely the measured outcome (Slide 31; cite [15] Laurent/Echo-Robot and the " +
    "broader review [5] Han in notes). Citation-free face by design. Cobalt is " +
    "reserved for the two formal-aim phrases (integrated closed-loop control; the " +
    "maintenance / recovery / robustness triad) and the one takeaway phrase; the " +
    "OBJECT and CLAIM-BOUNDARY emphases stay ink so cobalt does not creep.",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "What This Aim Tests",
      subtitle:
        "Can integrated force-pose control maintain and recover diagnostic-quality views under disturbance?",
      aim: [
        ["Evaluate whether ", false],
        ["integrated closed-loop control", true],
        [" improves view ", false],
        ["maintenance, perturbation recovery, and robustness", true],
        [" across staged validation.", false],
      ],
      object: [
        { text: "The integration claim itself, not first acquisition, but whether the attained view is ", options: { color: PALETTE.ink } },
        { text: "held and recovered", options: { color: PALETTE.ink, bold: true } },
        { text: " once the acoustic window moves.", options: { color: PALETTE.ink } },
      ],
      bounds: [
        ["Begins after attainment", "first acquisition is Aim 2"],
        ["Attained-view / capture-basin regime", "not a whole-chest search"],
        ["Volunteers = staged feasibility", "not clinical validation"],
      ],
      takeaway: [
        ["Aim 3 carries the proposal's ", false],
        ["main integration claim", true],
        [", under disturbance.", false],
      ],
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

    label("FORMAL AIM", mx, GEO.aimLabelY, cw);
    h.rect(slide, mx, GEO.panelY, cw, GEO.panelH, {
      round: true, radius: GEO.panelRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, h.runs(c.aim), {
      x: mx + GEO.aimPadX, y: GEO.panelY, w: cw - 2 * GEO.aimPadX, h: GEO.panelH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.aimSize,
      lineSpacingMultiple: GEO.aimLine,
    });

    const rightW = SLIDE.W - mx - GEO.rightX;

    label("OBJECT UNDER TEST", mx, GEO.bodyLabelY, GEO.leftW);
    h.text(slide, c.object, {
      x: mx, y: GEO.bodyTextY, w: GEO.leftW, h: GEO.objH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.objSize,
      lineSpacingMultiple: GEO.objLine,
    });

    h.addLine(slide, GEO.dividerX, GEO.dividerY1, GEO.dividerX, GEO.dividerY2, {
      color: PALETTE.hairline, width: 1,
    });

    label("CLAIM BOUNDARY", GEO.rightX, GEO.bodyLabelY, rightW);
    const glossX = GEO.rightX + GEO.boundGlossDX;
    const glossW = SLIDE.W - mx - glossX;
    c.bounds.forEach(([term, handoff], i) => {
      const y = GEO.bodyTextY + i * GEO.boundStep;
      h.text(slide, term, {
        x: GEO.rightX, y, w: GEO.boundTermW, h: GEO.boundH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.boundSize,
        bold: true, color: PALETTE.ink,
      });
      h.text(slide, [
        { text: "→", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "   " + handoff, options: { fontFace: FONTS.body, color: PALETTE.muted } },
      ], {
        x: glossX, y, w: glossW, h: GEO.boundH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.boundSize,
        lineSpacingMultiple: GEO.boundLine,
      });
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

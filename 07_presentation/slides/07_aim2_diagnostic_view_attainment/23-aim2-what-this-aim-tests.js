// 23-aim2-what-this-aim-tests.js

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  labelH: 0.3, labelSize: 12, labelSpacing: 1.5,
  aimLabelY: 1.86,
  panelY: 2.2, panelH: 1.0, panelRadius: 0.09,
  aimPadX: 0.42, aimSize: 18, aimLine: 1.22,
  bodyLabelY: 3.66,
  bodyTextY: 4.12,
  leftW: 4.0,
  dividerX: 5.3, dividerY1: 3.71, dividerY2: 5.52,
  rightX: 5.7,
  objSize: 15, objH: 1.7, objLine: 1.3,
  boundStep: 0.6, boundSize: 14, boundH: 0.42, boundLine: 1.12,
  boundTermW: 2.18, boundGlossDX: 2.28,
  inheritY: 5.78, inheritH: 0.4, inheritSize: 13,
  takeawayY: 6.4, takeawaySize: 16,
};

module.exports = {
  id: "aim2-what-tests",
  notes:
    "This is the formal opening of Aim 2, the first aim where the loop is " +
    "actually closed. The aim asks one question: can the signal we qualified in " +
    "Aim 1 actually guide a controller to attain a diagnostic-quality view? The " +
    "formal aim names two things it must do, reliably and efficiently: bounded " +
    "image-guided force-pose control, and attaining diagnostic-quality selected " +
    "views. The experimental object is no longer the score in isolation, it is " +
    "the closed loop itself: the qualified signal s driving bounded pose " +
    "refinement, with contact force adapting to image quality in the integrated " +
    "arm. The aim is deliberately bounded. It tests static attainment only, " +
    "reaching a view, not holding or recovering it under disturbance, which is " +
    "Aim 3. It starts from near-view poses inside the capture basin, so global " +
    "chest search is out of scope. And diagnostic adequacy is judged by " +
    "independent blinded readers against view criteria, never by the signal " +
    "itself, so a scalar that crosses threshold while readers fail the view is a " +
    "failure, not a success. Aim 2 inherits only what Aim 1 earned: the " +
    "qualified signal and its capture basin, both re-confirmed on the phantom " +
    "before the controller is allowed to run. (~45 s.)\n\n" +
    "Transition in (from Slide 22): the divider has just framed Aim 2 as the " +
    "step from a qualified signal to a closed loop; this slide states the formal " +
    "contract for that step.\n\n" +
    "Transition out (to Slide 24): \"So if Aim 1 already qualified the signal, " +
    "why is a separate attainment test necessary? Because a control-ready signal " +
    "is not yet proof that a controller driven by it can reach an adequate view.\"\n\n" +
    "Note: the formal Aim 2 contract, mirroring the Slide 16 structure (FORMAL " +
    "AIM panel, OBJECT UNDER TEST, CLAIM BOUNDARY) so the three aims read as one " +
    "consistent series. Citation-free by design: the content is the proposal's " +
    "formal aim, experimental object, internal claim boundaries, and the " +
    "inheritance gate, not external factual claims. The Echo-Robot ~78% A4C " +
    "attainment field baseline (proposal [15]; deck [8]) is deliberately held " +
    "for the endpoints/outcomes slides (27/28) where it anchors the expected " +
    "pose-only level, so the single allowed visible anchor is not spent here. " +
    "Methods, endpoints, and the four arms are deferred to Slides 25-28; the " +
    "blinded-reader adequacy criteria trace to BSE/ASE references ([21],[6]) " +
    "named in the endpoints notes, not here. Claim boundary is phrased as " +
    "positive handoffs, not a defensive series of 'not' statements, and avoids " +
    "the autonomy/replacement disclaimer (stated once on the impact slide, 36). " +
    "Cobalt reserved for the two formal-aim deliverables, the signal glyph s as " +
    "the experimental object, and the takeaway phrase; the inherited signal in " +
    "the muted footnote line stays neutral to hold the accent count at four.",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "What This Aim Tests",
      subtitle: "Can the qualified signal guide bounded diagnostic-view attainment?",
      aim: [
        ["Test whether ", false],
        ["bounded image-guided force-pose control", true],
        [" can reliably and efficiently ", false],
        ["attain diagnostic-quality selected TTE views", true],
        [".", false],
      ],
      object: [
        { text: "The closed loop itself: the qualified Aim 1 signal ", options: { color: PALETTE.ink } },
        { text: "s", options: { fontFace: FONTS.mono, color: PALETTE.accent, bold: true } },
        {
          text: " driving bounded pose refinement, with contact force adapting to image quality in the integrated arm.",
          options: { color: PALETTE.ink },
        },
      ],
      bounds: [
        ["Static attainment", "held and recovered in Aim 3"],
        ["Near-view starts", "global chest search is out of scope"],
        ["Diagnostic adequacy", "judged by blinded readers, not the signal"],
      ],
      inherit: [
        { text: "Inherits  ", options: { fontFace: FONTS.body, color: PALETTE.muted, bold: true } },
        { text: "the qualified Aim 1 signal ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "s", options: { fontFace: FONTS.mono, color: PALETTE.muted } },
        {
          text: " and its capture basin, re-confirmed on the phantom before the controller runs.",
          options: { fontFace: FONTS.body, color: PALETTE.muted },
        },
      ],
      takeaway: [
        ["Aim 2 tests the ", false],
        ["first closed-loop consequence", true],
        [" of a qualified signal.", false],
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

    h.text(slide, c.inherit, {
      x: mx, y: GEO.inheritY, w: cw, h: GEO.inheritH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.inheritSize,
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

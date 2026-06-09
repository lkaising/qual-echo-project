// 16-aim1-what-this-aim-tests.js

const GEO = {
  // Section labels (FORMAL AIM / OBJECT UNDER TEST / CLAIM BOUNDARY).
  labelH: 0.3, labelSize: 12, labelSpacing: 1.5,

  // Full-width formal-aim panel.
  aimLabelY: 2.18,
  panelY: 2.52, panelH: 1.18, panelRadius: 0.09,
  aimPadX: 0.42, aimTextY: 2.78, aimTextH: 0.7, aimSize: 18, aimLine: 1.22,

  // Two compact body columns: object under test (left) | claim boundary (right).
  bodyLabelY: 3.98,
  bodyTextY: 4.34,
  leftW: 4.7,
  dividerX: 6.0, dividerY1: 4.02, dividerY2: 5.92,
  rightX: 6.42,
  objSize: 15, objH: 1.5, objLine: 1.3,
  boundStep: 0.62, boundSize: 14, boundH: 0.58, boundLine: 1.12,

  takeawayY: 6.46, takeawaySize: 16,
};

module.exports = {
  id: "aim1-what-tests",
  notes:
    "This is the formal opening of Aim 1, framed as a contract rather than a " +
    "second overview. The aim has two deliverables: a control-relevant " +
    "image-quality feedback signal, and the pose-response envelope of conditions " +
    "under which that signal can be trusted. The key point is that the " +
    "experimental object here is the score itself: before any downstream " +
    "controller is allowed to depend on it, Aim 1 characterizes it on its own " +
    "terms. The aim is bounded on purpose: it does not judge diagnostic " +
    "adequacy (blinded readers do that, independently, throughout the work), it " +
    "does not search the whole chest for a window, and it does not test " +
    "controller performance, which is Aims 2 and 3. Aim 1 establishes whether, " +
    "and where, the score is eligible to drive the loop at all. (~40 s.)\n\n" +
    "Transition: \"So why is this qualification necessary if the model already " +
    "performs well offline? Because a score can classify correctly and still " +
    "fail as a feedback signal.\"\n\n" +
    "Note: the formal Aim 1 contract (Theme C; touches F2 Q15, each aim tests an " +
    "idea). Deliberately does NOT re-list the four control-readiness properties " +
    "(named on Slides 11/14/15, motivated on Slide 17, operationalized on Slide " +
    "20) to avoid a fourth repetition. The subtitle advances past the Slide 15 " +
    "classifier-vs-control pivot to the qualification question. Citation-free by " +
    "design: content is the proposal's formal aim, experimental object, and " +
    "internal claim boundaries, not external factual claims; the offline-vs-" +
    "runtime rationale and its citation are deferred to Slide 17. Claim boundary " +
    "is phrased as positive handoffs, not a defensive series of 'not' statements, " +
    "and avoids the autonomy/replacement disclaimer (stated once on bg-workforce, " +
    "F1 #9). The score equation (target identity x adequacy) is reserved for " +
    "Slide 18. Cobalt reserved for the two aim deliverables and the takeaway " +
    "accent.",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "What This Aim Tests",
      subtitle: "What evidence qualifies the score for downstream control?",
      aim: [
        ["Establish a ", false],
        ["control-relevant image-quality feedback signal", true],
        [" and ", false],
        ["pose-response envelope", true],
        [" for runtime TTE acquisition.", false],
      ],
      object: [
        { text: "The image-derived score as a ", options: { color: PALETTE.ink } },
        { text: "candidate runtime feedback signal", options: { color: PALETTE.ink, bold: true } },
        {
          text: ", characterized before any downstream controller depends on it.",
          options: { color: PALETTE.ink },
        },
      ],
      bounds: [
        ["Diagnostic adequacy", "judged independently by blinded readers"],
        ["Global chest navigation", "outside the present search scope"],
        ["Controller performance", "tested in Aims 2 and 3"],
      ],
      takeaway: [
        ["Aim 1 establishes ", false],
        ["whether, and where, the score is eligible for downstream control", true],
        [".", false],
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title, { caption: c.subtitle });

    // Muted, letter-spaced section label in the deck's all-caps eyebrow style.
    const label = (txt, y) =>
      h.text(slide, txt, {
        x: mx, y, w: cw, h: GEO.labelH,
        fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top",
      });

    // --- Formal aim: full-width panel ---
    label("FORMAL AIM", GEO.aimLabelY);
    h.rect(slide, mx, GEO.panelY, cw, GEO.panelH, {
      round: true, radius: GEO.panelRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, h.runs(c.aim), {
      x: mx + GEO.aimPadX, y: GEO.aimTextY, w: cw - 2 * GEO.aimPadX, h: GEO.aimTextH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.aimSize,
      lineSpacingMultiple: GEO.aimLine,
    });

    // --- Object under test (left) | Claim boundary (right) ---
    label("OBJECT UNDER TEST", GEO.bodyLabelY);
    h.text(slide, c.object, {
      x: mx, y: GEO.bodyTextY, w: GEO.leftW, h: GEO.objH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.objSize,
      lineSpacingMultiple: GEO.objLine,
    });

    h.addLine(slide, GEO.dividerX, GEO.dividerY1, GEO.dividerX, GEO.dividerY2, {
      color: PALETTE.hairline, width: 1,
    });

    const rightW = SLIDE.W - mx - GEO.rightX;
    // Claim-boundary label sits above the right column (not full-width).
    h.text(slide, "CLAIM BOUNDARY", {
      x: GEO.rightX, y: GEO.bodyLabelY, w: rightW, h: GEO.labelH,
      fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top",
    });
    c.bounds.forEach(([term, handoff], i) => {
      h.text(slide, [
        { text: term, options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
        { text: "   →   ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: handoff, options: { fontFace: FONTS.body, color: PALETTE.muted } },
      ], {
        x: GEO.rightX, y: GEO.bodyTextY + i * GEO.boundStep, w: rightW, h: GEO.boundH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.boundSize,
        lineSpacingMultiple: GEO.boundLine,
      });
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

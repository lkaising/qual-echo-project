// 16-aim1-what-this-aim-tests.js

const GEO = {
  // Header: subtitle pulled up tight under the title so they read as one block.
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Section labels (FORMAL AIM / OBJECT UNDER TEST / CLAIM BOUNDARY).
  labelH: 0.3, labelSize: 12, labelSpacing: 1.5,

  // Full-width formal-aim panel. Aim text is vertically centered (valign middle)
  // inside the card, so 1- or 2-line wrap stays balanced.
  aimLabelY: 1.9,
  panelY: 2.24, panelH: 1.0, panelRadius: 0.09,
  aimPadX: 0.42, aimSize: 18, aimLine: 1.22,

  // Lower two-column block: object under test (left, narrower) | claim boundary
  // (right, wider). Divider sits in the gap, weighted toward the heavier right.
  bodyLabelY: 4.0,
  bodyTextY: 4.48,
  leftW: 4.0,
  dividerX: 5.3, dividerY1: 4.05, dividerY2: 6.1,
  rightX: 5.7,
  objSize: 15, objH: 1.7, objLine: 1.3,
  // Claim-boundary rows: fixed term column so every arrow and gloss aligns in
  // a clean vertical column (term | -> gloss), regardless of term width.
  boundStep: 0.7, boundSize: 14, boundH: 0.42, boundLine: 1.12,
  boundTermW: 2.45, boundGlossDX: 2.55,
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
    "Slide 18. No takeaway bar by design; the title plus the aim card carry the " +
    "point. Cobalt reserved for the two aim deliverables.",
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
        { text: "The image-derived score is qualified as a ", options: { color: PALETTE.ink } },
        { text: "candidate runtime feedback signal", options: { color: PALETTE.ink, bold: true } },
        {
          text: " before it is used in downstream controller experiments.",
          options: { color: PALETTE.ink },
        },
      ],
      bounds: [
        ["Diagnostic adequacy", "independent blinded review"],
        ["Global chest navigation", "outside the present search scope"],
        ["Controller performance", "tested in Aims 2 and 3"],
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // Muted, letter-spaced section label in the deck's all-caps eyebrow style.
    const label = (txt, x, y, w) =>
      h.text(slide, txt, {
        x, y, w, h: GEO.labelH,
        fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top",
      });

    // --- Formal aim: full-width panel, text vertically centered ---
    label("FORMAL AIM", mx, GEO.aimLabelY, cw);
    h.rect(slide, mx, GEO.panelY, cw, GEO.panelH, {
      round: true, radius: GEO.panelRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, h.runs(c.aim), {
      x: mx + GEO.aimPadX, y: GEO.panelY, w: cw - 2 * GEO.aimPadX, h: GEO.panelH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.aimSize,
      lineSpacingMultiple: GEO.aimLine,
    });

    // --- Object under test (left, narrower) | Claim boundary (right, wider) ---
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

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 13-central-hypothesis.js

// Render-tested starting points, not locked values. The box runs the full
// content measure (left edge aligned with the title) so the longest manual
// lines fit without an auto-wrap; top-anchored (valign:"top") at boxY so the
// gap to the title is set directly rather than floating with text height.
// splitBefore adds a subtle paragraph gap ahead of the second mechanism to
// expose the two-part claim without bullets. Tune against the QA raster.
const GEO = {
  boxX: 0.9, boxY: 2.6, boxW: 11.73, boxH: 2.8,
  size: 19, lineSpacing: 1.3, splitBefore: 10,
};

module.exports = {
  id: "hypothesis",
  notes:
    "The central hypothesis has two coupled parts. First, a characterized " +
    "image-quality signal can guide bounded pose refinement to attain the " +
    "selected views from a near-view start, and whether those views are " +
    "diagnostic is judged independently by blinded readers, not by the " +
    "controller. Second, coupling that refinement to adaptive force-pose " +
    "regulation improves how well the view is maintained and recovered under " +
    "disturbance, relative to pose-only image feedback. Each part becomes a " +
    "test in the aims that follow. (~25 s.)\n\n" +
    "Transition: \"These two mechanisms become three sequenced tests.\"\n\n" +
    "Note: the formal central hypothesis (F2 Q14 / Theme C). Addresses F2 Q14. " +
    "If asked for the scientific-hypothesis framing, lead with this one " +
    "sentence, then expand to one central statement plus four sub-hypotheses " +
    "mapped one-to-one to the aims (backup `backup-subhypotheses`); the four " +
    "sub-hypotheses are deliberately not on this slide. Comparator preserved: " +
    "the maintenance/recovery claim is relative to pose-only image feedback " +
    "(also carried on Slide 14). \"Controlled near-view starts\" stays on the " +
    "slide unaccented and unexplained; the capture-basin defense is deferred to " +
    "Aim 2/Aim 3 and the rehearse-hard backup, not opened here. Pure typography " +
    "by design: no diagram, cards, notation, aim mapping, takeaway bar, or " +
    "disclaimer. Cobalt is reserved for the two coupled control variables " +
    "(characterized image-quality signal, adaptive force-pose regulation) and " +
    "nothing else.",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS } = theme;

    const c = {
      section: "Central Hypothesis and Specific Aims",
      title: "The Central Hypothesis",
    };

    const ink = (text, opts = {}) => ({
      text, options: { fontFace: FONTS.body, color: PALETTE.ink, ...opts },
    });
    const accent = (text, opts = {}) => ({
      text, options: { fontFace: FONTS.body, color: PALETTE.accent, bold: true, ...opts },
    });

    // One grammatical sentence, broken by hand to expose the two mechanisms.
    // Only the two control-variable phrases carry cobalt. A subtle
    // paraSpaceBefore on the "while" line opens the two-part claim without
    // turning it into bullets; "maintenance and recovery under disturbance"
    // stays whole on one line, with the comparator trailing.
    const sentence = [
      ink("Within a closed-loop robotic architecture,", { breakLine: true }),
      ink("a "),
      accent("characterized image-quality signal"),
      ink(" can guide bounded pose refinement", { breakLine: true }),
      ink("to attain selected diagnostic-quality TTE views from controlled near-view starts,", { breakLine: true }),
      ink("while ", { paraSpaceBefore: GEO.splitBefore }),
      accent("adaptive force-pose regulation"),
      ink(" improves maintenance and recovery under disturbance", { breakLine: true }),
      ink("relative to pose-only image feedback."),
    ];

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    h.text(slide, sentence, {
      x: GEO.boxX, y: GEO.boxY, w: GEO.boxW, h: GEO.boxH,
      align: "left", valign: "top", fontFace: FONTS.body,
      fontSize: GEO.size, color: PALETTE.ink, lineSpacingMultiple: GEO.lineSpacing,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 02-presentation-roadmap.js
//
// Light content slide. Roadmap as a grouped numbered list: three act-labels
// (Establish -> Test -> Interpret) over their sections. No boxes, no arrows,
// no accent: the three aims are lifted only by the center grouping and a bold
// "Aim N" label, keeping cobalt reserved for its semantic uses elsewhere.

const GEO = {
  colX: 1.0,          // left edge: group labels and numerals share this column
  textIndent: 0.5,    // numeral -> item text gutter
  numW: 0.5,
  topGap: 0.18,       // title bottom -> first group label
  labelH: 0.32,       // group-label line height
  labelGap: 0.06,     // group label -> first item
  itemStep: 0.44,     // vertical pitch between items
  groupGap: 0.32,     // extra space, last item -> next group label
  labelSize: 13, labelSpacing: 2,
  numSize: 14, itemSize: 18,
  numNudge: 0.02,     // drop the smaller numeral onto the item's optical top
};

module.exports = {
  id: "presentation-roadmap",
  notes:
    "Roadmap for the talk. I will first establish why TTE acquisition remains " +
    "an operator-dependent control problem and identify the unresolved " +
    "integration gap, then introduce the project's innovation, central " +
    "hypothesis, and three sequential aims. Aim 1 asks whether the " +
    "image-derived signal is suitable for runtime control. Aim 2 tests whether " +
    "that signal can guide diagnostic-view attainment and whether adaptive " +
    "force coupling adds benefit. Aim 3 tests whether the integrated system can " +
    "maintain and recover those views under disturbance. I will close with the " +
    "overall contribution, limitations, and future direction. (~25 s; this is a " +
    "roadmap, not the Specific Aims slide.)\n\n" +
    "Transition: \"I'll begin with why acquiring a diagnostic-quality " +
    "transthoracic echocardiographic view is fundamentally an active " +
    "perception-and-control problem.\"",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const textX = GEO.colX + GEO.textIndent;
    const textW = SLIDE.W - mx - textX;

    const c = {
      title: "Presentation Roadmap",
      groups: [
        {
          label: "Establish the problem",
          items: [
            { n: 1, text: "Background & Significance" },
            { n: 2, text: "Innovation" },
            { n: 3, text: "Central Hypothesis & Specific Aims" },
          ],
        },
        {
          label: "Test the hypothesis",
          items: [
            { n: 4, aim: "Aim 1", rest: " – Qualify the runtime signal" },
            { n: 5, aim: "Aim 2", rest: " – Diagnostic-view attainment" },
            { n: 6, aim: "Aim 3", rest: " – Maintenance & recovery" },
          ],
        },
        {
          label: "Interpret the contribution",
          items: [{ n: 7, text: "Overall Impact & Future Directions" }],
        },
      ],
    };

    slide.background = { color: PALETTE.bg };
    const top = h.addTitle(slide, c.title); // no kicker per spec

    let y = top + GEO.topGap;
    c.groups.forEach((g, gi) => {
      h.text(slide, g.label.toUpperCase(), {
        x: GEO.colX, y, w: SLIDE.W - mx - GEO.colX, h: GEO.labelH,
        fontFace: FONTS.body, fontSize: GEO.labelSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.labelSpacing, valign: "top",
      });
      y += GEO.labelH + GEO.labelGap;

      g.items.forEach((it) => {
        h.text(slide, String(it.n), {
          x: GEO.colX, y: y + GEO.numNudge, w: GEO.numW, h: GEO.itemStep,
          fontFace: FONTS.mono, fontSize: GEO.numSize, color: PALETTE.muted, valign: "top",
        });
        const content = it.aim
          ? [
              { text: it.aim, options: { fontFace: FONTS.body, bold: true, color: PALETTE.ink } },
              { text: it.rest, options: { fontFace: FONTS.body, color: PALETTE.ink } },
            ]
          : it.text;
        h.text(slide, content, {
          x: textX, y, w: textW, h: GEO.itemStep,
          fontFace: FONTS.body, fontSize: GEO.itemSize, color: PALETTE.ink, valign: "top",
        });
        y += GEO.itemStep;
      });

      if (gi < c.groups.length - 1) y += GEO.groupGap;
    });

    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

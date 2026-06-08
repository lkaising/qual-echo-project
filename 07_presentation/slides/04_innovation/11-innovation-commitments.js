// 11-innovation-commitments.js

const GEO = {
  bandTop: [1.80, 3.37, 4.94], bandH: 1.45,
  hairlineY: [3.31, 4.88], hairlineW: 1,
  glyphX: 1.10, glyphSize: 0.46, glyphStroke: 1.6,
  textX: 1.95, textW: 5.95,
  headDY: 0.33, headH: 0.30, headSize: 16.5,
  explDY: 0.69, explH: 0.50, explSize: 13, explLine: 1.1,
  connX1: 8.10, connX2: 8.65, connW: 1.25,
  chipX: 8.85, chipW: 3.58, chipH: 0.5, chipRadius: 0.09, chipSize: 14,
};

module.exports = {
  id: "innovation-commitments",
  notes:
    "Prior work has already shown that a perception-and-control loop can reach " +
    "cardiac views, so the contribution here is not loop closure by itself, but " +
    "three commitments that make the acquisition claim scientifically testable. " +
    "First, the signal is characterized before it is treated as a control input: " +
    "the project establishes whether the score is timely, stable, graded when " +
    "coupling deteriorates, and locally informative as probe pose changes. Those " +
    "properties are measured rather than assumed, producing a control-ready " +
    "signal. Second, controller feedback is separated from diagnostic judgment: " +
    "the runtime score guides controller action and stopping logic, but " +
    "independent blinded readers separately judge whether the acquired view is " +
    "diagnostically adequate, so the loop never defines and grades its own " +
    "success. Third, the project does not stop when a view is first reached; it " +
    "measures whether quality can be maintained and whether the system can recover " +
    "after an imposed loss under controlled disturbance. Integration is the " +
    "vehicle; testability is the contribution. (~50 s.)\n\n" +
    "Transition: \"The next section turns these commitments into a central " +
    "hypothesis and a sequence of tests.\"\n\n" +
    "Note: the conceptual synthesis of Section 04 (F1 #6, F2 Q10): the innovation " +
    "is image quality as a characterized, externally judged, disturbance-tested " +
    "control variable, not robotic ultrasound or loop closure itself. Distinct " +
    "from bg-unresolved-gap by framing deliberate commitments and their " +
    "contribution payoffs, not open gaps. The title plus the three accented " +
    "payoffs carry the conclusion; no subtitle and no takeaway bar by design. " +
    "Deliberately omits Aim labels, row numbers, numbered badges, vertical " +
    "sequence arrows, and decision gates; the within-row connector reads as " +
    "'yields', and the forward map to the aims stays implicit, reserved for " +
    "Section 05. No thresholds, latency cutoffs, capture-basin detail, or " +
    "controller methods. Does not reuse the slide 10 loop. No new " +
    "autonomy/replacement disclaimer (stated once on bg-workforce). Cobalt " +
    "reserved for the contribution chips. Row-3 glyph is a custom dip-and-recover " +
    "mark (perturbation trough + curved return arrow), normalized to the lucide " +
    "stroke weight of the waveform and eye glyphs.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;
    const c = {
      section: "Innovation",
      title: "Three commitments make the acquisition claim testable",
      rows: [
        {
          icon: "activity",
          head: "Characterize the signal before control",
          expl:
            "Qualify the score for latency, stability, graded coupling response, and " +
            "local pose structure before it drives control.",
          give: "Control-ready signal",
        },
        {
          icon: "eye",
          head: "Separate control from diagnostic judgment",
          expl:
            "The runtime score drives action and stopping; blinded readers " +
            "independently judge diagnostic adequacy.",
          give: "External diagnostic standard",
        },
        {
          icon: "rotate-ccw",
          head: "Measure maintenance and recovery",
          expl:
            "Measure maintenance duration under disturbance and recovery after an " +
            "imposed loss as explicit outcomes.",
          give: "Disturbance-tested maintenance",
        },
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    const icons = await Promise.all(
      c.rows.map((r) => h.rasterizeIcon(r.icon, PALETTE.muted, undefined, GEO.glyphStroke))
    );

    GEO.hairlineY.forEach((y) => h.addLine(slide, mx, y, right, y, { color: PALETTE.hairline, width: GEO.hairlineW }));

    c.rows.forEach((r, i) => {
      const top = GEO.bandTop[i];
      const mid = top + GEO.bandH / 2;

      slide.addImage({
        data: icons[i], x: GEO.glyphX, y: mid - GEO.glyphSize / 2,
        w: GEO.glyphSize, h: GEO.glyphSize,
      });

      h.text(slide, r.head, {
        x: GEO.textX, y: top + GEO.headDY, w: GEO.textW, h: GEO.headH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headSize,
        bold: true, color: PALETTE.ink,
      });
      h.text(slide, r.expl, {
        x: GEO.textX, y: top + GEO.explDY, w: GEO.textW, h: GEO.explH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.explSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.explLine,
      });

      h.hArrow(slide, GEO.connX1, GEO.connX2, mid, { color: PALETTE.muted, width: GEO.connW });

      h.rect(slide, GEO.chipX, mid - GEO.chipH / 2, GEO.chipW, GEO.chipH, {
        round: true, radius: GEO.chipRadius, fill: PALETTE.accentSoft,
      });
      h.text(slide, r.give, {
        x: GEO.chipX + 0.1, y: mid - GEO.chipH / 2, w: GEO.chipW - 0.2, h: GEO.chipH,
        align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.chipSize,
        bold: true, color: PALETTE.accent,
      });
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 21-aim1-expected-outcomes-and-fallback-logic.js

// Decision-gate layout: a left spine with three outcome nodes (like Slide 14),
// three banded lanes (OUTCOME | CONDITION | DOWNSTREAM CONSEQUENCE), and a
// claim-boundary "→ consequence" idiom borrowed from Slide 16. The NARROW lane
// carries two sub-cases, so it is the tall band. No baked SVG is needed: the
// spine, nodes, and the small NARROW fork are straight hairline rules + ellipses
// drawn directly (no curves, no shadows), exactly as Slide 14 draws its spine.
const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // column geometry
  spineX: 1.18, spineW: 1, nodeD: 0.13,
  outX: 1.5, outW: 2.55,
  condX: 4.2, condW: 3.55,
  consX: 7.95, consW: 4.48,

  // header band
  headerY: 1.98, headerH: 0.3, headerSize: 12, headerSpacing: 1.5,
  headerRuleY: 2.38,

  // lane vertical layout: PASS, NARROW (2 sub-rows), STOP. Spread so the tall
  // NARROW band's second sub-case clears the STOP consequence below it.
  passMid: 3.02,
  narrowTop: 3.75, narrowMid: 4.35, narrowSubGap: 0.80,
  stopMid: 5.6,

  // outcome / condition / consequence text
  outLabelSize: 16, outLine: 1.16,
  condSize: 13.5, condLine: 1.16,
  consSize: 13.5, consLine: 1.16,
  subCaseLabelSize: 11.5, subCaseW: 0.42,

  // NARROW internal fork (small hairline)
  forkX: 4.36,

  // new-knowledge line + takeaway
  newKnowledgeY: 6.04, newKnowledgeSize: 12.5, newKnowledgeH: 0.34,
  takeawayY: 6.46, takeawaySize: 15,
};

module.exports = {
  id: "aim1-outcomes",
  notes:
    "This is the close of Aim 1, and it makes the aim falsifiable rather than a " +
    "build step. There are three ways Aim 1 can resolve, and we have committed to " +
    "an action for each before we run it. If the signal meets all four criteria, " +
    "latency, stability, graded coupling response, and local pose-response, it " +
    "qualifies: the selected temporal-aggregation operating point and the " +
    "control-eligible envelope carry forward into Aim 2, but only after we " +
    "re-confirm the signal at the handoff, because a static benchtop result can " +
    "shift once the controller and the phantom are in the loop. If it qualifies " +
    "only partially, we narrow rather than abandon: weak agreement with " +
    "expert-rated adequacy narrows the view subset, most likely to PLAX and A4C; " +
    "weak local pose structure narrows the controller itself to a bounded " +
    "scripted sweep that stops on image quality instead of servoing on the score. " +
    "And if there is simply no usable pose-response range, we withdraw the " +
    "runtime-control claim outright, and Aim 1 still stands as a defensible " +
    "benchtop-plus-offline negative characterization of the signal. The point of " +
    "the slide is that every branch is informative: a qualified signal advances " +
    "the field, and a failed one falsifies the assumption before any controller " +
    "is ever allowed to depend on it. That is what keeps Aim 2 from inheriting an " +
    "untested assumption. (~45 s.)\n\n" +
    "Transition in (from Slide 20): \"So those four properties and their rules " +
    "give us a clean way to read the result. Here is what each outcome means.\"\n\n" +
    "Transition out (to Slide 22 / Aim 2): \"Whichever branch we land on, Aim 2 " +
    "starts from a signal whose operating range we actually know, so we can ask " +
    "the first closed-loop question.\"\n\n" +
    "Note: the pass/narrow/stop fallback slide for Aim 1 (Theme C, each aim is a " +
    "test; Theme B, the signal is not assumed to work). Built as a three-lane " +
    "decision gate on a left spine, reusing Slide 14's spine/node idiom and " +
    "Slide 16's '→ consequence' claim-boundary idiom; the NARROW lane carries the " +
    "two committed sub-cases. Numeric thresholds (100/150 ms, 10 Hz, MAD ≤0.05, " +
    "|rho|>=0.7, p<0.05, the kappa band) and the full fallback mechanics are " +
    "deliberately OFF the slide; they live on Slide 20 and in backup. The " +
    "re-confirmation gate at the Aim 1->2 handoff is named here briefly because " +
    "every aim inherits only what the prior earned (cross-cutting discipline); " +
    "the expert-adequacy agreement and off-target rejection that drive the NARROW " +
    "view-subset branch are the secondary validity checks from Slide 20 (inter-" +
    "rater agreement reference [19] is spoken, kept off the face). Citation-free " +
    "by design: these are the project's own pre-committed decision rules, not " +
    "external factual claims, matching the citation-free face of Slides 16-17. " +
    "Does NOT repeat the autonomy / non-replacement disclaimer (stated once on " +
    "the workforce slide; restated only on Slide 36). Cobalt is reserved for the " +
    "PASS-qualify node, the runtime signal glyph s, and the single takeaway " +
    "phrase.",
  render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Expected Outcomes and Fallback Logic",
      subtitle:
        "Aim 1 qualifies the signal, narrows the downstream claim, or stops runtime control.",
      headers: ["OUTCOME", "CONDITION", "DOWNSTREAM CONSEQUENCE"],
      newKnowledge:
        "Every outcome is informative: a qualified signal advances the field; a " +
        "failed one falsifies the assumption before any controller depends on it.",
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- column headers + rule (Slide 14 idiom) -----------------------------
    const headerCols = [
      { x: GEO.outX, w: GEO.outW },
      { x: GEO.condX, w: GEO.condW },
      { x: GEO.consX, w: GEO.consW },
    ];
    c.headers.forEach((label, i) => {
      h.text(slide, label, {
        x: headerCols[i].x, y: GEO.headerY, w: headerCols[i].w, h: GEO.headerH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headerSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
      });
    });
    h.addLine(slide, mx, GEO.headerRuleY, right, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- left spine + three outcome nodes (Slide 14 idiom) ------------------
    const nodeMids = [GEO.passMid, GEO.narrowMid, GEO.stopMid];
    h.addLine(slide, GEO.spineX, GEO.passMid, GEO.spineX, GEO.stopMid, {
      color: PALETTE.hairline, width: GEO.spineW,
    });
    // PASS node is cobalt (the qualified path); the other two stay muted.
    nodeMids.forEach((mid, i) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: GEO.spineX - GEO.nodeD / 2, y: mid - GEO.nodeD / 2,
        w: GEO.nodeD, h: GEO.nodeD,
        fill: { color: i === 0 ? PALETTE.accent : PALETTE.muted }, line: { type: "none" },
      });
    });

    // --- shared cell renderers ----------------------------------------------
    // Outcome label cell: a bold tag over a small muted descriptor.
    const outcome = (mid, runsPairs) =>
      h.text(slide, h.runs(runsPairs), {
        x: GEO.outX, y: mid - 0.42, w: GEO.outW, h: 0.84,
        align: "left", valign: "middle", fontSize: GEO.outLabelSize,
        lineSpacingMultiple: GEO.outLine,
      });

    // Condition cell (plain, no thresholds — those are Slide 20).
    const condition = (mid, content, boxH = 0.78) =>
      h.text(slide, content, {
        x: GEO.condX, y: mid - boxH / 2, w: GEO.condW, h: boxH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.condSize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.condLine,
      });

    // Consequence cell: a muted "→" arrow + handoff text (Slide 16 idiom).
    const consequence = (mid, content, boxH = 0.9) =>
      h.text(slide, [
        { text: "→  ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        ...content,
      ], {
        x: GEO.consX, y: mid - boxH / 2, w: GEO.consW, h: boxH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.consSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.consLine,
      });

    // === Lane 1 — PASS (qualify) ============================================
    outcome(GEO.passMid, [
      ["PASS · qualify\n", true],
      ["meets the four criteria", false],
    ]);
    condition(GEO.passMid, [
      { text: "Signal ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
      { text: "s", options: { fontFace: FONTS.mono, color: PALETTE.accent, bold: true } },
      {
        text: " clears latency, stability, graded coupling response, and local pose-response.",
        options: { fontFace: FONTS.body, color: PALETTE.ink },
      },
    ]);
    consequence(GEO.passMid, [
      { text: "Selected operating point and envelope carry into ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      { text: "Aim 2", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
      { text: ", after re-confirmation at the handoff.", options: { fontFace: FONTS.body, color: PALETTE.muted } },
    ]);

    // divider between PASS and NARROW
    h.addLine(slide, GEO.outX, GEO.narrowTop - 0.2, right, GEO.narrowTop - 0.2, {
      color: PALETTE.grid, width: 0.75,
    });

    // === Lane 2 — NARROW (two committed sub-cases) ==========================
    outcome(GEO.narrowMid, [
      ["NARROW\n", false],
      ["qualify in part", false],
    ]);

    const subMids = [
      GEO.narrowMid - GEO.narrowSubGap / 2,
      GEO.narrowMid + GEO.narrowSubGap / 2,
    ];
    const subLabels = ["a", "b"];
    const subConds = [
      "Weak agreement with expert-rated adequacy.",
      "Weak local pose structure.",
    ];
    const subCons = [
      [
        { text: "Narrow the ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "view subset", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
        { text: ", likely PLAX + A4C.", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      ],
      [
        { text: "Narrow the controller to a ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "bounded scripted sweep", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
        { text: " with image-quality stopping.", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      ],
    ];

    // small fork: a short vertical hairline tying the two sub-cases together
    h.addLine(slide, GEO.forkX, subMids[0], GEO.forkX, subMids[1], {
      color: PALETTE.hairline, width: 0.75,
    });

    subMids.forEach((subMid, i) => {
      h.text(slide, `(${subLabels[i]})`, {
        x: GEO.condX, y: subMid - 0.18, w: GEO.subCaseW, h: 0.36,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.subCaseLabelSize,
        bold: true, color: PALETTE.muted,
      });
      h.text(slide, subConds[i], {
        x: GEO.condX + GEO.subCaseW, y: subMid - 0.22, w: GEO.condW - GEO.subCaseW, h: 0.44,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.condSize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.condLine,
      });
      h.text(slide, [
        { text: "→  ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        ...subCons[i],
      ], {
        x: GEO.consX, y: subMid - 0.26, w: GEO.consW, h: 0.52,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.consSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.consLine,
      });
    });

    // divider between NARROW and STOP
    h.addLine(slide, GEO.outX, GEO.stopMid - 0.42, right, GEO.stopMid - 0.42, {
      color: PALETTE.grid, width: 0.75,
    });

    // === Lane 3 — STOP ======================================================
    outcome(GEO.stopMid, [
      ["STOP\n", false],
      ["no usable range", false],
    ]);
    condition(GEO.stopMid, [
      { text: "No usable pose-response range.", options: { fontFace: FONTS.body, color: PALETTE.ink } },
    ]);
    consequence(GEO.stopMid, [
      { text: "Withdraw the runtime-control claim; ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
      { text: "Aim 1 stands as a benchtop and offline negative result", options: { fontFace: FONTS.body, color: PALETTE.ink } },
      { text: ".", options: { fontFace: FONTS.body, color: PALETTE.muted } },
    ]);

    // --- new-knowledge line (muted) -----------------------------------------
    h.text(slide, c.newKnowledge, {
      x: mx, y: GEO.newKnowledgeY, w: cw, h: GEO.newKnowledgeH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.newKnowledgeSize,
      italic: true, color: PALETTE.muted, lineSpacingMultiple: 1.1,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Aim 1 determines ", 0],
      ["where the signal is allowed to drive the loop", 1],
      ["; Aim 2 never inherits an untested assumption.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 31-aim3-why-this-test-is-necessary.js

const U = 144; // hero sketch authored at 144 px / inch

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  centerX: 6.665,

  // upper contrast band — two stacked comparison columns on one center spine
  headY: 1.96, headH: 0.26, headSize: 13, headSpacing: 1.3,
  leftX: 0.9, leftW: 5.25,
  rightX: 7.18, rightW: 5.25,
  subHeadY: 2.28, subHeadSize: 11.5, subHeadH: 0.24,
  topDivY1: 1.98, topDivY2: 3.78,

  // baked respiration sketch (one per column)
  heroL: { x: 1.05, y: 2.66, w: 4.95, h: 0.96 },
  heroR: { x: 7.33, y: 2.66, w: 4.95, h: 0.96 },
  noteY: 3.74, noteSize: 11, noteH: 0.46, noteLine: 1.16,

  // horizontal rule between the two halves of the slide
  ruleX1: 1.7, ruleX2: 11.63, ruleY: 4.28,

  // lower hidden-risk row
  riskLabelY: 4.42, riskLabelSize: 12, riskLabelSpacing: 1.5, riskLabelH: 0.26,
  riskY: 4.78, riskH: 0.92, riskRadius: 0.1,
  riskW: 3.66, riskGap: 0.275,
  riskIcon: 0.3, riskPadX: 0.18, riskTextX: 0.6,
  riskHeadSize: 12.5, riskBodySize: 10.5, riskLine: 1.1,

  priorY: 5.92, priorSize: 11, priorH: 0.34,
  takeawayY: 6.34, takeawaySize: 15,
};

// respiration sketch geometry (local to each hero box, in inches)
const S = {
  axisX: 0.32, axisRight: 4.78, baseY: 0.86, topY: 0.10,
  // probe glyph sits at the left, the wall/window trace runs across to the right
  probeX: 0.62, probeW: 0.34,
  steadyY: 0.48,                 // fixed target line height (holding case)
  midY: 0.48, amp: 0.30,         // respiration-displaced window (tracking case)
};

module.exports = {
  id: "aim3-why-necessary",
  notes:
    "The reason Aim 3 has to exist is that reaching a view and holding a view are " +
    "not the same problem. In Aim 2 the acoustic window sits still and the " +
    "controller drives the probe to it. Under breathing, the window itself moves: " +
    "the heart translates with the diaphragm and the chest wall rises and falls, so " +
    "the target the probe must image is displaced several millimeters, cyclically, " +
    "the whole time. That changes the task from holding a fixed pose to tracking a " +
    "moving target, and it is exactly where adaptive force should matter: when the " +
    "compliant chest wall moves under the probe, modulating contact force lets the " +
    "probe ride the wall and keep the acoustic window, where a pose-only correction " +
    "that does not also manage contact tends to either lose coupling or press too " +
    "hard. So three things are genuinely unknown until tested. First, an arm that " +
    "attains a view in Aim 2 may still fail to hold or recover it once the window " +
    "moves. Second, pose-only feedback might match the integrated arm even under " +
    "disturbance, which would be a real, bounded negative. Third, the signal's own " +
    "operating point may shift once the window is moving, so we re-confirm the " +
    "threshold s* per stage rather than assuming the static Aim 1 characterization " +
    "still holds. Prior cardiac systems reach a view and stop; maintenance and " +
    "recovery under disturbance are rarely the measured outcome, so this is the gap " +
    "Aim 3 fills. The one-line version: respiration moves the target, and that is " +
    "the test pose correction alone cannot pass. (~45 s.)\n\n" +
    "Transition in (from Slide 30): \"Aim 3 carries the main integration claim — but " +
    "why is holding a view a separate test from reaching one?\"\n\n" +
    "Transition out (to Slide 32): \"To test that, we need a rig where the window " +
    "actually moves — a motion phantom, then bounded volunteer feasibility.\"\n\n" +
    "Note: the Aim 3 analogue of Slide 17 — a two-band plain-language contrast, not a " +
    "methods slide. Top band: holding a fixed pose vs. tracking a respiration-" +
    "displaced window, made concrete by a small baked sketch (steady target line vs. " +
    "an oscillating wall the probe must follow). Bottom band: the three hidden risks " +
    "(attain-but-not-hold; pose-only may match under disturbance; operating point may " +
    "shift, re-confirmed per stage). Serves Theme B (force benefit is tested, not " +
    "assumed) and Theme C (each aim is a test). The prior-work limitation line is " +
    "spoken-and-shown but its citations are kept off the face: prior cardiac work " +
    "reaches a view and stops [15], and maintenance/recovery under disturbance is " +
    "rarely the measured outcome in robotic US [25]. The respiratory mechanism " +
    "(window translates with the diaphragm, compliant chest wall) is spoken; phantom/" +
    "rig detail is Slide 32, endpoints and the survival model are Slide 34, " +
    "comparators are Slide 33. Cobalt reserved for the integrated-control mention, " +
    "the threshold s*, and the takeaway phrase 'moves the target' — three semantic " +
    "spans. No numbers on the face (severities, 60 s / 30 s budgets, MMDs all live " +
    "downstream).",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "Why This Test Is Necessary",
      subtitle: "Static attainment does not prove robustness once the acoustic window moves.",
      leftHead: "HOLDING A FIXED POSE",
      leftSub: "Aim 2 · the window sits still",
      rightHead: "TRACKING A MOVING WINDOW",
      rightSub: "Aim 3 · respiration displaces the target",
      leftNote: "Reach the view, then keep the probe still.",
      rightNote: [
        ["Respiration moves the window itself; ", false],
        ["integrated", true],
        [" force-pose control can ride a compliant wall, pose correction alone cannot.", false],
      ],
      riskLabel: "WHAT STAYS UNKNOWN UNTIL DISTURBANCE IS ADDED",
      risks: [
        {
          icon: "move-3d",
          head: "Attain is not hold or recover",
          body: [["A view reached in Aim 2 may not survive a moving window.", false]],
        },
        {
          icon: "waves",
          head: "Pose-only may still match",
          body: [["Force coupling may add nothing even under disturbance.", false]],
        },
        {
          icon: "crosshair",
          head: "Operating point may shift",
          body: [
            ["The threshold ", false],
            ["s*", true],
            [" is re-confirmed once the window moves.", false],
          ],
        },
      ],
      prior: "Prior cardiac work reaches a view and stops; maintenance and recovery under disturbance are rarely the measured outcome.",
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- upper contrast band: headings + sub-labels -------------------------
    const heading = (txt, x, w, color) =>
      h.text(slide, txt, {
        x, y: GEO.headY, w, h: GEO.headH,
        fontFace: FONTS.body, fontSize: GEO.headSize, bold: true,
        color, charSpacing: GEO.headSpacing, valign: "top",
      });
    const subHead = (txt, x, w) =>
      h.text(slide, txt, {
        x, y: GEO.subHeadY, w, h: GEO.subHeadH,
        fontFace: FONTS.body, fontSize: GEO.subHeadSize, italic: true,
        color: PALETTE.muted, valign: "top",
      });
    heading(c.leftHead, GEO.leftX, GEO.leftW, PALETTE.muted);
    heading(c.rightHead, GEO.rightX, GEO.rightW, PALETTE.ink);
    subHead(c.leftSub, GEO.leftX, GEO.leftW);
    subHead(c.rightSub, GEO.rightX, GEO.rightW);

    h.addLine(slide, GEO.centerX, GEO.topDivY1, GEO.centerX, GEO.topDivY2, {
      color: PALETTE.hairline, width: 1,
    });

    // --- baked respiration sketches -----------------------------------------
    const px = (v) => (v * U).toFixed(1);
    const axisStroke = "C3CBD4";

    // a small axis (probe stays put on the left, target trace runs to the right)
    const axis = () =>
      `<path d="M${px(S.axisX)} ${px(S.topY)} L${px(S.axisX)} ${px(S.baseY)} L${px(S.axisRight)} ${px(S.baseY)}" ` +
      `fill="none" stroke="#${axisStroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

    // the probe glyph: a small rounded rectangle on the left of the axis
    const probe = (cyy) =>
      `<rect x="${px(S.probeX - S.probeW / 2)}" y="${px(cyy - 0.16)}" width="${px(S.probeW)}" height="${px(0.32)}" ` +
      `rx="${px(0.05)}" fill="#FFFFFF" stroke="#${PALETTE.muted}" stroke-width="2.2"/>`;

    // steady target line (holding case) — a flat trace at a fixed height
    const steadyTrace = () =>
      `<path d="M${px(S.probeX + S.probeW / 2)} ${px(S.steadyY)} L${px(S.axisRight - 0.1)} ${px(S.steadyY)}" ` +
      `fill="none" stroke="#${PALETTE.poseOnly}" stroke-width="5.5" stroke-linecap="round"/>`;

    // moving-window trace (tracking case) — a respiration sine the probe must follow
    const wavePts = [];
    const wsteps = 60;
    const wx0 = S.probeX + S.probeW / 2;
    const wx1 = S.axisRight - 0.1;
    for (let i = 0; i <= wsteps; i++) {
      const t = i / wsteps;
      const xx = wx0 + (wx1 - wx0) * t;
      // ~2.5 respiration cycles across the box
      const yy = S.midY - S.amp * Math.sin(2 * Math.PI * 2.5 * t);
      wavePts.push([xx, yy]);
    }
    const wavePath =
      wavePts.map(([xx, yy], i) => `${i ? "L" : "M"}${px(xx)} ${px(yy)}`).join(" ");
    const movingTrace = () =>
      `<path d="${wavePath}" fill="none" stroke="#${accent}" stroke-width="5.5" ` +
      `stroke-linecap="round" stroke-linejoin="round"/>`;

    const sketchSvg = (body, box) => {
      const W = (box.w * U).toFixed(0);
      const Ht = (box.h * U).toFixed(0);
      return (
        `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}">` +
        `<rect width="${W}" height="${Ht}" fill="#${PALETTE.bg}"/>` +
        axis() + body +
        `</svg>`
      );
    };

    const leftSketch = sketchSvg(probe(S.steadyY) + steadyTrace(), GEO.heroL);
    const rightSketch = sketchSvg(probe(S.midY) + movingTrace(), GEO.heroR);
    const [leftImg, rightImg] = await Promise.all([
      h.rasterizeSvgString(leftSketch),
      h.rasterizeSvgString(rightSketch),
    ]);
    slide.addImage({ data: leftImg, x: GEO.heroL.x, y: GEO.heroL.y, w: GEO.heroL.w, h: GEO.heroL.h });
    slide.addImage({ data: rightImg, x: GEO.heroR.x, y: GEO.heroR.y, w: GEO.heroR.w, h: GEO.heroR.h });

    // sketch captions
    h.text(slide, c.leftNote, {
      x: GEO.leftX, y: GEO.noteY, w: GEO.leftW, h: GEO.noteH,
      fontFace: FONTS.body, fontSize: GEO.noteSize, color: PALETTE.muted,
      valign: "top", lineSpacingMultiple: GEO.noteLine,
    });
    h.text(slide, h.runs(c.rightNote, { color: PALETTE.muted }), {
      x: GEO.rightX, y: GEO.noteY, w: GEO.rightW, h: GEO.noteH,
      fontFace: FONTS.body, fontSize: GEO.noteSize, valign: "top",
      lineSpacingMultiple: GEO.noteLine,
    });

    // --- horizontal rule between halves -------------------------------------
    h.addLine(slide, GEO.ruleX1, GEO.ruleY, GEO.ruleX2, GEO.ruleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- lower hidden-risk row ----------------------------------------------
    h.text(slide, c.riskLabel, {
      x: mx, y: GEO.riskLabelY, w: cw, h: GEO.riskLabelH,
      fontFace: FONTS.body, fontSize: GEO.riskLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.riskLabelSpacing, valign: "top",
    });

    const riskIcons = await Promise.all(
      c.risks.map((r) => h.rasterizeIcon(r.icon, PALETTE.muted, undefined, 1.7))
    );
    c.risks.forEach((r, i) => {
      const rx = mx + i * (GEO.riskW + GEO.riskGap);
      h.rect(slide, rx, GEO.riskY, GEO.riskW, GEO.riskH, {
        round: true, radius: GEO.riskRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
      });
      slide.addImage({
        data: riskIcons[i], x: rx + GEO.riskPadX, y: GEO.riskY + 0.18,
        w: GEO.riskIcon, h: GEO.riskIcon,
      });
      h.text(slide, r.head, {
        x: rx + GEO.riskTextX, y: GEO.riskY + 0.13, w: GEO.riskW - GEO.riskTextX - 0.16, h: 0.3,
        fontFace: FONTS.body, fontSize: GEO.riskHeadSize, bold: true, color: PALETTE.ink, valign: "top",
      });
      h.text(slide, h.runs(r.body, { color: PALETTE.muted }), {
        x: rx + GEO.riskTextX, y: GEO.riskY + 0.44, w: GEO.riskW - GEO.riskTextX - 0.16, h: 0.42,
        fontFace: FONTS.body, fontSize: GEO.riskBodySize, valign: "top",
        lineSpacingMultiple: GEO.riskLine,
      });
    });

    // --- prior-work limitation (muted, citation-free face) ------------------
    h.text(slide, c.prior, {
      x: mx, y: GEO.priorY, w: cw, h: GEO.priorH,
      fontFace: FONTS.body, fontSize: GEO.priorSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Respiration ", 0],
      ["moves the target", 1],
      [": the test pose correction alone cannot pass.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

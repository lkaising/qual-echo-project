// 17-aim1-why-this-test-is-necessary.js

const U = 144; // SVG user units per inch (matches the deck's 2x supersample grid)

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Two-job contrast band (plain text columns, no cards).
  bandKickerY: 1.95, bandKickerH: 0.24, bandKickerSize: 12, bandKickerSpacing: 1.5,
  bandDescY: 2.22, bandDescH: 0.2, bandDescSize: 11,
  bandQuestY: 2.46, bandQuestH: 0.58, bandQuestSize: 15, bandQuestLine: 1.1,
  leftX: 0.9, leftW: 5.3,
  rightX: 7.0, rightW: 5.43,

  // Panel titles over each plot.
  panelTitleY: 3.14, panelTitleH: 0.26, panelTitleSize: 12.5,

  // Hero schematic (SVG image): axes + two local score-response profiles.
  hero: { x: 1.5, y: 3.5, w: 10.33, h: 1.15 },

  // Per-plot annotation captions (short, one line each).
  capY: 4.55, capH: 0.22, capSize: 11,

  // Shared axis caption (labels both axes once).
  axisCapY: 4.84, axisCapH: 0.22, axisCapSize: 10,

  // Four control-readiness failure tags.
  tagsY: 5.44, tagsH: 0.34, tagsSize: 16,

  // Bottom conclusion (doubles as the Slide 18 transition; replaces a takeaway bar).
  concY: 6.0, concH: 0.6, concSize: 16,
};

// Local-inch plot geometry inside the hero region (origin at hero.x/hero.y).
const P = {
  baseY: 0.98, topArrowY: 0.05, // x-axis baseline; y-axis arrow tip
  lowY: 0.86, highY: 0.22, plateauY: 0.24, // score: edge-low, A peak, B plateau
  A: { axisX: 0.55, right: 4.95, c: 2.65, dom0: 0.8, dom1: 4.5 },
  B: { axisX: 5.85, right: 10.25, c: 8.0 },
};

module.exports = {
  id: "aim1-why-necessary",
  notes:
    "Offline, these models are strong: they evaluate individual frames and " +
    "decide whether a frame is the intended, adequate view, and view-adequacy " +
    "scoring of this kind is already mature, even running in real time to guide " +
    "human operators [4, 13]. Control depends on something different: how that " +
    "score behaves as time, pose, and acoustic coupling change. A model can " +
    "classify frames correctly and still be delayed, jittery, step-like, or " +
    "locally flat. Over time the score may lag or jitter; over local motion and " +
    "coupling change it may behave like a step function or stay flat. The " +
    "flat-then-cliff case is the real hidden risk: across a bounded neighborhood, " +
    "nearby positions produce nearly identical scores, and the score moves only " +
    "once the probe is already close to the target. When that happens, the " +
    "controller cannot reliably rank local alternatives, and what we call " +
    "image-guided refinement quietly becomes bounded search until it reaches the " +
    "change. A recent system steers a robot to cardiac views on a phantom [12], " +
    "but reaching a view says nothing about whether the underlying signal had " +
    "that local structure. So we cannot assume the signal supports control; Aim 1 " +
    "tests it as a sensor before any downstream controller is allowed to depend " +
    "on it. (~35 s.)\n\n" +
    "Transition in (from Slide 16): \"A score can classify correctly and still " +
    "fail as a feedback signal. Here is why.\"\n\n" +
    "Transition out (to Slide 18): \"So the next question is what signal we are " +
    "actually qualifying, and how the offline and benchtop systems expose these " +
    "behaviors.\"\n\n" +
    "Note: the necessity beat for Aim 1 (Theme B: image quality as a valid, " +
    "scalar-observable control objective, tested not assumed; Theme C: each aim " +
    "is a test). This is the designated slide that MOTIVATES the four " +
    "control-readiness properties named on Slides 11/14/15 and operationalized on " +
    "Slide 20, shown here as the four failure tags (Delayed/Jittery/Step-like/" +
    "Locally flat = latency/stability/graded coupling response/local pose " +
    "structure), not a property re-listing and not thresholds. The runtime side " +
    "is framed as local ORDERING among bounded perturbations (better/worse/" +
    "unchanged), never as the scalar prescribing a motion direction; \"gradient\" " +
    "and \"capture basin\" are intentionally avoided. The flat-then-cliff " +
    "schematic is the conceptual center and is drawn as a LOCAL, centered " +
    "score-response field (target at center), not a global path to the window. " +
    "Citations [4, 13] (offline/real-time view-adequacy maturity) and [12] (DRL " +
    "robotic echo reaching cardiac views) are spoken only and kept OFF the visible " +
    "slide; [12] is deliberately not placed beside the sketch, which it does not " +
    "document. Cobalt reserved for the usable-response panel (the signal behaving) " +
    "and the word \"ranked\" in the conclusion. Deliberately omits the " +
    "s = P(view) x adequacy formula and any s notation (Slide 18), numeric " +
    "thresholds / statistics / operating-envelope rules (Slide 20), comparators " +
    "(Slide 19), pass/narrow/stop fallback logic (Slide 21), the Slide 16 " +
    "formal-aim contract and card layout, the Slide 10 loop redraw, active force " +
    "control, and the autonomy/replacement disclaimer. No takeaway bar by design; " +
    "the conclusion line carries the point and the handoff.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Why This Test Is Necessary",
      subtitle:
        "Control requires more than a correct label; it requires usable local feedback.",
      left: {
        kicker: "OFFLINE CLASSIFICATION",
        desc: "Single frame",
        quest: "Is this frame adequate?",
      },
      right: {
        kicker: "RUNTIME FEEDBACK",
        desc: "Nearby bounded changes",
        quest: "Did a nearby change make the view better, worse, or unchanged?",
      },
      panelA: "USABLE LOCAL RESPONSE",
      panelB: "FLAT-THEN-CLIFF (NEAR-BINARY)",
      capA: "Local alternatives can be ranked.",
      capB: "Local alternatives look identical.",
      axisCap:
        "Horizontal: a bounded local move away from the target (center)   ·   Vertical: the runtime score",
      tags: ["Delayed", "Jittery", "Step-like", "Locally flat"],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- Two-job contrast band (no cards; whitespace-separated columns) ---
    const column = (col, x, w) => {
      h.text(slide, col.kicker, {
        x, y: GEO.bandKickerY, w, h: GEO.bandKickerH,
        fontFace: FONTS.body, fontSize: GEO.bandKickerSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.bandKickerSpacing, valign: "top",
      });
      h.text(slide, col.desc, {
        x, y: GEO.bandDescY, w, h: GEO.bandDescH,
        fontFace: FONTS.body, fontSize: GEO.bandDescSize, italic: true,
        color: PALETTE.muted, valign: "top",
      });
      h.text(slide, col.quest, {
        x, y: GEO.bandQuestY, w, h: GEO.bandQuestH,
        fontFace: FONTS.body, fontSize: GEO.bandQuestSize, color: PALETTE.ink,
        valign: "top", lineSpacingMultiple: GEO.bandQuestLine,
      });
    };
    column(c.left, GEO.leftX, GEO.leftW);
    column(c.right, GEO.rightX, GEO.rightW);

    // --- Hero schematic: build the two response profiles as an inline SVG ---
    const ux = (x) => (x * U).toFixed(1);
    const poly = (pts) =>
      pts.map(([x, y], i) => `${i ? "L" : "M"}${ux(x)} ${ux(y)}`).join(" ");

    const aPts = [];
    const half = P.A.c - P.A.dom0;
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const x = P.A.dom0 + ((P.A.dom1 - P.A.dom0) * i) / steps;
      const t = (x - P.A.c) / half; // -1..1
      const y = P.lowY - (P.lowY - P.highY) * (1 - t * t);
      aPts.push([x, y]);
    }
    const bPts = [
      [6.1, P.lowY], [7.55, P.lowY], [7.72, P.plateauY],
      [8.28, P.plateauY], [8.45, P.lowY], [9.9, P.lowY],
    ];

    const axisStroke = "C3CBD4";
    const centerStroke = "C9D2DC";
    const axis = (x0, y0, x1, y1) =>
      `<path d="M${ux(x0)} ${ux(y0)} L${ux(x1)} ${ux(y1)}" fill="none" ` +
      `stroke="#${axisStroke}" stroke-width="2.2" marker-end="url(#ar)"/>`;
    const centerLine = (x) =>
      `<path d="M${ux(x)} ${ux(P.baseY)} L${ux(x)} ${ux(0.3)}" fill="none" ` +
      `stroke="#${centerStroke}" stroke-width="1.5" stroke-dasharray="3 7"/>`;

    const W = (GEO.hero.w * U).toFixed(0);
    const Ht = (GEO.hero.h * U).toFixed(0);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}">` +
      `<defs><marker id="ar" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" ` +
      `refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#${axisStroke}"/></marker></defs>` +
      `<rect width="${W}" height="${Ht}" fill="#${PALETTE.bg}"/>` +
      // Plot A axes (y up, x right)
      axis(P.A.axisX, P.baseY, P.A.axisX, P.topArrowY) +
      axis(P.A.axisX, P.baseY, P.A.right, P.baseY) +
      // Plot B axes
      axis(P.B.axisX, P.baseY, P.B.axisX, P.topArrowY) +
      axis(P.B.axisX, P.baseY, P.B.right, P.baseY) +
      // Target centerlines
      centerLine(P.A.c) + centerLine(P.B.c) +
      // Usable local response (graded hill) — cobalt
      `<path d="${poly(aPts)}" fill="none" stroke="#${PALETTE.accent}" ` +
      `stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
      // Flat-then-cliff (near-binary) — muted, dashed
      `<path d="${poly(bPts)}" fill="none" stroke="#${PALETTE.poseOnly}" ` +
      `stroke-width="5" stroke-dasharray="11 7" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;

    const heroImg = await h.rasterizeSvgString(svg);
    slide.addImage({ data: heroImg, x: GEO.hero.x, y: GEO.hero.y, w: GEO.hero.w, h: GEO.hero.h });

    // Plot centers (absolute inches) for overlaid type.
    const aMid = GEO.hero.x + (P.A.axisX + P.A.right) / 2;
    const bMid = GEO.hero.x + (P.B.axisX + P.B.right) / 2;
    const titleW = 4.4;

    const panelLabel = (txt, mid, color) =>
      h.text(slide, txt, {
        x: mid - titleW / 2, y: GEO.panelTitleY, w: titleW, h: GEO.panelTitleH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.panelTitleSize,
        bold: true, color,
      });
    panelLabel(c.panelA, aMid, PALETTE.accent);
    panelLabel(c.panelB, bMid, PALETTE.muted);

    const caption = (txt, mid) =>
      h.text(slide, txt, {
        x: mid - titleW / 2, y: GEO.capY, w: titleW, h: GEO.capH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.capSize,
        italic: true, color: PALETTE.muted,
      });
    caption(c.capA, aMid);
    caption(c.capB, bMid);

    h.text(slide, c.axisCap, {
      x: mx, y: GEO.axisCapY, w: cw, h: GEO.axisCapH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.axisCapSize,
      color: PALETTE.muted,
    });

    // --- Four failure tags (middot-separated, separators muted) ---
    const tagRuns = [];
    c.tags.forEach((t, i) => {
      if (i) tagRuns.push({ text: "    ·    ", options: { fontFace: FONTS.body, color: PALETTE.muted } });
      tagRuns.push({ text: t, options: { fontFace: FONTS.body, color: PALETTE.ink } });
    });
    h.text(slide, tagRuns, {
      x: mx, y: GEO.tagsY, w: cw, h: GEO.tagsH,
      align: "center", valign: "middle", fontSize: GEO.tagsSize,
    });

    // --- Bottom conclusion (transition into Slide 18) ---
    h.text(slide, [
      { text: "Aim 1 tests whether nearby changes can be ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
      { text: "ranked", options: { fontFace: FONTS.body, color: PALETTE.accent, bold: true } },
      { text: " before the score is allowed to drive control.", options: { fontFace: FONTS.body, color: PALETTE.ink } },
    ], {
      x: mx, y: GEO.concY, w: cw, h: GEO.concH,
      align: "center", valign: "middle", fontSize: GEO.concSize,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

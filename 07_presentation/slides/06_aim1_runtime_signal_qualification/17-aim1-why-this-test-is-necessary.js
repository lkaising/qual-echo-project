// 17-aim1-why-this-test-is-necessary.js

const U = 144; // SVG user units per inch (matches the deck's 2x supersample grid)

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Centered comparison module: two stacked bands sharing one center spine.
  centerX: 6.665,
  modX: 1.7, modRight: 11.63,

  // Top band — paired text comparison.
  headY: 1.95, headH: 0.26, headSize: 13, headSpacing: 1.3,
  bulletsY: 2.34, bulletSize: 13, bulletStep: 0.42,
  leftX: 1.7, leftW: 4.55,
  rightX: 7.08, rightW: 4.55,
  topDivY1: 2.0, topDivY2: 3.5,

  // Divider between the two bands.
  ruleY: 3.66,

  // Bottom band — paired visual comparison.
  plotHeadY: 3.82, plotHeadH: 0.26, plotHeadSize: 13,
  hero: { x: 2.7, y: 4.14, w: 7.93, h: 0.86 },
  subY: 5.04, subH: 0.24, subSize: 11.5,
  botDivY1: 3.92, botDivY2: 5.18,

  takeawayY: 6.02, takeawaySize: 15,
};

// Local-inch plot geometry inside the hero region (origin at hero.x/hero.y).
const P = {
  baseY: 0.78, topY: 0.06, // x-axis baseline; y-axis top
  lowY: 0.66, highY: 0.14, // score: low / high
  A: { axisX: 0.3, right: 3.5, dom0: 0.5, dom1: 3.3 },
  B: { axisX: 4.43, right: 7.63, flat0: 4.6, jump: 6.3, top1: 7.45 },
};

module.exports = {
  id: "aim1-why-necessary",
  notes:
    "The point of this slide is simple: a model can label echo views correctly " +
    "offline and still be unusable as a control signal while the probe is being " +
    "refined. Offline, the model does one job well: it tells us whether an image " +
    "looks like the target view and scores good frames over poor ones. " +
    "View-adequacy scoring of this kind is already mature, even in real time for " +
    "human operators [4, 13]. Control asks for something different. To guide an " +
    "adjustment, the score has to respond quickly enough, change smoothly as the " +
    "probe moves, and let the controller tell a better nearby position from a " +
    "worse one. The good-versus-bad sketch makes the failure concrete: a good " +
    "control signal changes as the probe is adjusted, so nearby positions can be " +
    "compared; a bad one stays flat across many nearby positions and then jumps, " +
    "so the controller has nothing to act on until the jump. A correct label says " +
    "nothing about which of these you have. A recent system steers a robot to " +
    "cardiac views on a phantom [12], but reaching a view does not show the " +
    "underlying signal behaves well as the probe moves. That is why Aim 1 has to " +
    "test the score as a control signal before any controller is allowed to use " +
    "it. (~35 s.)\n\n" +
    "Transition in (from Slide 16): \"A score can classify correctly and still " +
    "fail as a feedback signal. Here is why.\"\n\n" +
    "Transition out (to Slide 18): \"So the next question is what signal we are " +
    "actually qualifying, and how the offline and benchtop systems expose these " +
    "behaviors.\"\n\n" +
    "Note: a plain-language clarification slide (not a terminology slide), built " +
    "as two stacked comparison bands on one center spine: top, what a score does " +
    "for labeling vs what control needs; bottom, what a usable vs unusable " +
    "control signal looks like, split by a horizontal rule. One main point, made " +
    "fast: correct labeling does not prove control usefulness (Theme B, signal " +
    "not assumed to work; Theme C, each aim is a test). The four control-readiness " +
    "properties (latency, stability, graded coupling response, local pose " +
    "structure; named on Slides 11/14/15, operationalized on Slide 20) are " +
    "motivated here in plain words via the 'Needed for control' column and the " +
    "bad-signal sketch, not as a jargon list. Avoids 'gradient', 'capture basin', " +
    "and any claim the scalar prescribes a motion direction. Citations [4, 13] " +
    "(offline/real-time view-adequacy maturity) and [12] (DRL robotic echo " +
    "reaching cardiac views) are spoken only, kept off the visible slide. Cobalt " +
    "reserved for the good-signal curve and header, and the takeaway accent. " +
    "Deliberately omits the s = P(view) x adequacy formula (Slide 18), thresholds " +
    "/ statistics / operating-envelope rules (Slide 20), comparators (Slide 19), " +
    "pass/narrow/stop fallback logic (Slide 21), the Slide 10 loop redraw, active " +
    "force control, and the autonomy disclaimer.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Why This Test Is Necessary",
      subtitle: "A correct offline label may still be unusable for control.",
      leftHead: "WORKS FOR LABELING",
      leftItems: [
        "Tells whether an image is the target view",
        "Rates good frames above poor ones",
      ],
      rightHead: "NEEDED FOR CONTROL",
      rightItems: [
        "Responds quickly as the probe moves",
        "Changes smoothly as the probe is adjusted",
        "Distinguishes better from worse nearby positions",
      ],
      goodHead: "GOOD FOR CONTROL",
      goodSub: "Score changes as the probe is adjusted",
      badHead: "BAD FOR CONTROL",
      badSub: "Score stays flat, then jumps",
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- Top band: paired text comparison ---
    const heading = (txt, x, w, color) =>
      h.text(slide, txt, {
        x, y: GEO.headY, w, h: GEO.headH,
        fontFace: FONTS.body, fontSize: GEO.headSize, bold: true,
        color, charSpacing: GEO.headSpacing, valign: "top",
      });
    heading(c.leftHead, GEO.leftX, GEO.leftW, PALETTE.muted);
    heading(c.rightHead, GEO.rightX, GEO.rightW, PALETTE.ink);

    h.bullets(slide, GEO.leftX, GEO.bulletsY, GEO.leftW, c.leftItems, {
      size: GEO.bulletSize, step: GEO.bulletStep,
    });
    h.bullets(slide, GEO.rightX, GEO.bulletsY, GEO.rightW, c.rightItems, {
      size: GEO.bulletSize, step: GEO.bulletStep,
    });

    h.addLine(slide, GEO.centerX, GEO.topDivY1, GEO.centerX, GEO.topDivY2, {
      color: PALETTE.hairline, width: 1,
    });

    // --- Band divider ---
    h.addLine(slide, GEO.modX, GEO.ruleY, GEO.modRight, GEO.ruleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- Bottom band: paired good/bad sketches as one inline SVG ---
    const ux = (x) => (x * U).toFixed(1);
    const poly = (pts) =>
      pts.map(([x, y], i) => `${i ? "L" : "M"}${ux(x)} ${ux(y)}`).join(" ");

    const aPts = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = P.A.dom0 + (P.A.dom1 - P.A.dom0) * t;
      const y = P.lowY - (P.lowY - P.highY) * 0.5 * (1 - Math.cos(Math.PI * t));
      aPts.push([x, y]);
    }
    const bPts = [
      [P.B.flat0, P.lowY], [P.B.jump, P.lowY],
      [P.B.jump + 0.12, P.highY], [P.B.top1, P.highY],
    ];

    const axisStroke = "C3CBD4";
    const lShape = (g) =>
      `<path d="M${ux(g.axisX)} ${ux(P.topY)} L${ux(g.axisX)} ${ux(P.baseY)} L${ux(g.right)} ${ux(P.baseY)}" ` +
      `fill="none" stroke="#${axisStroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ` +
      `marker-end="url(#ar)"/>` +
      `<path d="M${ux(g.axisX)} ${ux(P.baseY)} L${ux(g.axisX)} ${ux(P.topY)}" fill="none" ` +
      `stroke="#${axisStroke}" stroke-width="2.2" marker-end="url(#ar)"/>`;

    const W = (GEO.hero.w * U).toFixed(0);
    const Ht = (GEO.hero.h * U).toFixed(0);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}">` +
      `<defs><marker id="ar" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" ` +
      `refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#${axisStroke}"/></marker></defs>` +
      `<rect width="${W}" height="${Ht}" fill="#${PALETTE.bg}"/>` +
      lShape(P.A) + lShape(P.B) +
      `<path d="${poly(aPts)}" fill="none" stroke="#${PALETTE.accent}" ` +
      `stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${poly(bPts)}" fill="none" stroke="#${PALETTE.poseOnly}" ` +
      `stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;

    const heroImg = await h.rasterizeSvgString(svg);
    slide.addImage({ data: heroImg, x: GEO.hero.x, y: GEO.hero.y, w: GEO.hero.w, h: GEO.hero.h });

    const aMid = GEO.hero.x + (P.A.axisX + P.A.right) / 2;
    const bMid = GEO.hero.x + (P.B.axisX + P.B.right) / 2;
    const labelW = 3.7;

    const plotText = (head, sub, mid, headColor) => {
      h.text(slide, head, {
        x: mid - labelW / 2, y: GEO.plotHeadY, w: labelW, h: GEO.plotHeadH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.plotHeadSize,
        bold: true, color: headColor, charSpacing: GEO.headSpacing,
      });
      h.text(slide, sub, {
        x: mid - labelW / 2, y: GEO.subY, w: labelW, h: GEO.subH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.subSize,
        color: PALETTE.muted,
      });
    };
    plotText(c.goodHead, c.goodSub, aMid, PALETTE.accent);
    plotText(c.badHead, c.badSub, bMid, PALETTE.muted);

    h.addLine(slide, GEO.centerX, GEO.botDivY1, GEO.centerX, GEO.botDivY2, {
      color: PALETTE.hairline, width: 1,
    });

    // --- Declarative takeaway (subordinate to the comparison) ---
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Correct labeling does not prove the score can ", 0],
      ["guide control", 1],
      [".", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

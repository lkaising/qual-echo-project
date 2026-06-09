// 18-aim1-experimental-system.js

const path = require("path");

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// Hero pipeline spine and node geometry (inches). The connective tissue
// (arrows + multiply node) is baked into one opaque full-bleed raster so the
// LibreOffice PDF export does not choke on shape shadows / transparent overlays;
// cards, GIFs, the cobalt s node, and all text are layered on top as pptxgenjs.
const HERO = {
  cy: 2.67,
  thumb: { x: 0.95, size: 0.58, gap: 0.08, ys: [1.72, 2.38, 3.04], inset: 0.04 },
  est: { x: 2.18, w: 2.05, h: 1.12 },
  port: { x: 4.80, w: 2.70, h: 0.64, topCy: 2.21, botCy: 3.13 },
  mul: { cx: 7.99, cy: 2.67, r: 0.20 },
  s: { x: 8.64, w: 1.95, h: 1.12 },
  sNote: { x: 10.74, w: 1.62 },
  radius: 0.12, sRadius: 0.14, cardFill: "FFFFFF", thumbFill: "0A0E14",
  neutralArrow: "B7C4D3", neutralStroke: 3.0, heroStroke: 6.0,
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  estNameSize: 13, estSubSize: 9.5, estLine: 1.12,
  portNameSize: 12.5, portSubSize: 9.5, portPad: 0.16, portLine: 1.1,
  sLabelSize: 11, sGlyphSize: 30, mulSize: 19,
  sNoteSize: 9.5, sNoteLine: 1.18,
  eqY: 3.78, eqH: 0.4, eqSize: 18,
  lowLabelY: 4.30, lowLabelSize: 12, lowLabelSpacing: 1.5,
  tileY: 4.52, tileH: 0.72, tileW: 3.62, tileGap: 0.22, tileRadius: 0.09,
  tileIcon: 0.32, tilePadX: 0.18, tileTextX: 0.62,
  tileHeadSize: 13, tileFactorSize: 11, tileLine: 1.08,
  subLabelY: 5.40, subLabelSize: 12, subLabelSpacing: 1.5,
  laneNameX: 0.9, laneNameW: 2.5, laneItemX: 3.5,
  laneAY: 5.64, laneBY: 5.88, laneNameSize: 12.5, laneItemSize: 11.5,
  forceY: 6.12, forceSize: 10.5,
  takeawayY: 6.42, takeawaySize: 15,
  citeY: 6.92, citeSize: 9, citeH: 0.2,
};

module.exports = {
  id: "aim1-experimental-system",
  notes:
    "This opens up the cobalt score node from the Slide 10 loop and defines the " +
    "runtime signal. The input is a single B-mode frame; one shared estimator, the " +
    "same model for PLAX, PSAX, and A4C, reads it and emits two things: how " +
    "confident it is that the target view is present, and, conditioned on that " +
    "view, how adequate the image is. The runtime signal is their product, " +
    "s = P(target view in frame) x target-view adequacy. The product is the point: " +
    "s is high only when both factors are high. A confident wrong view zeroes the " +
    "first factor; a blurry or foreshortened target zeroes the second; losing " +
    "acoustic coupling degrades the signal outright. We characterize the score on " +
    "two complementary substrates: offline archival replay carries the model-facing " +
    "checks (agreement with expert-rated adequacy, off-target rejection, " +
    "physiologic variation), while a benchtop live path exposes the full signal " +
    "chain (latency, controlled coupling loss, controlled pose offsets, " +
    "held-condition stability). Contact force here is only logged as a validity " +
    "condition, not an endpoint. So we end with one number, right-view-and-adequate, " +
    "that the controller can act on. (~50 s.)\n\n" +
    "Transition in (from Slide 17): \"So the next question is what signal we are " +
    "actually qualifying, and how the offline and benchtop systems expose these " +
    "behaviors.\"\n\n" +
    "Transition out (to Slide 19): \"With the signal defined, the next question is " +
    "how it compares against simpler alternatives.\"\n\n" +
    "Note: the visual-heavy signal-definition slide (outline 06-03). Opens the " +
    "Slide 10 score node; deliberately NOT a redraw of the loop. The cobalt s node " +
    "rhymes with Slide 10's score box (continuity). Citation-free on the main path " +
    "by design: s = P(view) x adequacy is the project's own construction, not a " +
    "cited claim (mirrors Slide 16). The only carried citation is the echo-view " +
    "reference [11] (Show me the POCUS), matching Slide 10 and assets/04_innovation/" +
    "references.md. The offline 'expert-adequacy agreement' item is the secondary, " +
    "model-facing score-vs-expert check; it is NOT the downstream blinded-reader " +
    "adjudication of acquired views (that separation is owned by Slide 16's claim " +
    "boundary and Slide 11). The four control-readiness behaviors appear here only " +
    "as what each substrate exposes (the 'where'); their criteria/thresholds are " +
    "Slide 20, comparators are Slide 19, pass/narrow/stop is Slide 21, none " +
    "previewed here. Low-score tiles are schematic glyphs, not real images: we have " +
    "no wrong-view / blurry / decoupled echo assets, only the three good target " +
    "GIFs, so failure cases are not fabricated. Datasets, split strategy, the " +
    "backbone+heads architecture, scalar-sufficiency / information loss, the force " +
    "bound [17], and the latency-leg split [16] are backup. Cobalt reserved for s " +
    "(node, equation, takeaway) and the product arrow into s. Addresses Theme B " +
    "(signal not assumed to work) and F2 Q2 (what the scalar encodes).",
  async render(slide, ctx) {
    const { pptx, theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Experimental System",
      subtitle: "A shared estimator turns B-mode frames into a right-view-and-adequate scalar.",
      estName: "Shared view-adequacy estimator",
      estSub: "one model · PLAX, PSAX, A4C",
      portTop: { name: "View-identity confidence", sub: "P(target view) · right view" },
      portBot: { name: "Target-view adequacy", sub: "the image is good enough" },
      sLabel: "runtime signal",
      sNote: [
        { text: "carried into Aims 2–3 as ", options: { fontFace: FONTS.body, fontSize: GEO.sNoteSize, color: PALETTE.muted } },
        { text: "the threshold ", options: { fontFace: FONTS.body, fontSize: GEO.sNoteSize, color: PALETTE.muted } },
        { text: "s*", options: { fontFace: FONTS.mono, fontSize: GEO.sNoteSize, color: PALETTE.muted, bold: true } },
      ],
      lowLabel: "s FALLS WHEN EITHER FACTOR IS LOW",
      tiles: [
        { icon: "scan-search", head: "Wrong view", factor: "view-identity confidence → low" },
        { icon: "image-off", head: "Inadequate target view", factor: "adequacy → low" },
        { icon: "unplug", head: "Coupling loss", factor: "signal degrades" },
      ],
      subLabel: "CHARACTERIZED ON TWO COMPLEMENTARY SUBSTRATES",
      laneA: { name: "Offline archival replay", items: "expert-adequacy agreement · off-target rejection · physiologic variation" },
      laneB: { name: "Benchtop live path", items: "latency · controlled coupling loss · controlled pose offsets · held-condition stability" },
      force: "Contact force is logged as a validity condition, not an endpoint.",
      cite: "Echo view reference: Show me the POCUS [11].",
    };

    slide.background = { color: PALETTE.bg };

    // --- baked connector overlay (opaque, full-bleed) -----------------------
    const seg = (x1, y1, x2, y2) => `M${PX(x1).toFixed(1)} ${PX(y1).toFixed(1)} L${PX(x2).toFixed(1)} ${PX(y2).toFixed(1)}`;
    const nArrow = (d) =>
      `<path d="${d}" fill="none" stroke="#${HERO.neutralArrow}" stroke-width="${HERO.neutralStroke}" ` +
      `stroke-linecap="round" marker-end="url(#m)"/>`;
    const T = HERO.thumb, P = HERO.port, M = HERO.mul;
    const E = { ...HERO.est, y: HERO.cy - HERO.est.h / 2 };
    const S = { ...HERO.s, y: HERO.cy - HERO.s.h / 2 };
    const estRight = E.x + E.w, portRight = P.x + P.w;

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<marker id="m" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" refX="13" refY="7.5" ` +
      `orient="auto"><path d="M0,0 L15,7.5 L0,15 z" fill="#${HERO.neutralArrow}"/></marker>` +
      `<marker id="c" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="17" refX="16" refY="8.5" ` +
      `orient="auto"><path d="M0,0 L18,8.5 L0,17 z" fill="#${accent}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // three target-view frames converge into the estimator
      nArrow(seg(T.x + T.size, T.ys[0] + T.size / 2, E.x - 0.06, HERO.cy - 0.04)) +
      nArrow(seg(T.x + T.size, T.ys[1] + T.size / 2, E.x - 0.06, HERO.cy)) +
      nArrow(seg(T.x + T.size, T.ys[2] + T.size / 2, E.x - 0.06, HERO.cy + 0.04)) +
      // estimator fans out to the two emitted quantities
      nArrow(seg(estRight, HERO.cy, P.x - 0.05, P.topCy)) +
      nArrow(seg(estRight, HERO.cy, P.x - 0.05, P.botCy)) +
      // the two quantities converge into the multiply node
      nArrow(seg(portRight, P.topCy, M.cx - 0.17, M.cy - 0.16)) +
      nArrow(seg(portRight, P.botCy, M.cx - 0.17, M.cy + 0.16)) +
      // multiply node, then the cobalt product arrow into s
      `<circle cx="${PX(M.cx).toFixed(1)}" cy="${PX(M.cy).toFixed(1)}" r="${PX(M.r).toFixed(1)}" ` +
      `fill="#FFFFFF" stroke="#${PALETTE.hairline}" stroke-width="1.6"/>` +
      `<path d="${seg(M.cx + M.r, M.cy, S.x - 0.04, M.cy)}" fill="none" stroke="#${accent}" ` +
      `stroke-width="${HERO.heroStroke}" stroke-linecap="round" marker-end="url(#c)"/>` +
      `</svg>`;

    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    // --- header -------------------------------------------------------------
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- input thumbnails (target-view strip) -------------------------------
    const gifFor = { 0: "0412_plax.gif", 1: "0411_psax.gif", 2: "0413_a4c.gif" };
    T.ys.forEach((ty, i) => {
      h.rect(slide, T.x, ty, T.size, T.size, {
        round: true, radius: 0.07, fill: HERO.thumbFill, line: HERO.cardFill, lineW: 1,
      });
      slide.addImage({
        path: path.join(__dirname, "..", "..", "assets", "04_innovation", gifFor[i]),
        x: T.x + T.inset, y: ty + T.inset, w: T.size - 2 * T.inset, h: T.size - 2 * T.inset,
      });
    });
    h.text(slide, [
      { text: "B-mode frames", options: { fontFace: FONTS.body, fontSize: 11, bold: true, color: PALETTE.ink, breakLine: true } },
      { text: "PLAX · PSAX · A4C", options: { fontFace: FONTS.body, fontSize: 9, color: PALETTE.muted } },
    ], {
      x: T.x - 0.32, y: T.ys[2] + T.size + 0.08, w: T.size + 0.64, h: 0.42,
      align: "center", valign: "top", lineSpacingMultiple: 1.12,
    });

    // --- shared estimator card ----------------------------------------------
    h.rect(slide, E.x, E.y, E.w, E.h, {
      round: true, radius: HERO.radius, fill: HERO.cardFill, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, [
      { text: c.estName, options: { fontFace: FONTS.body, fontSize: GEO.estNameSize, bold: true, color: PALETTE.ink, breakLine: true } },
      { text: c.estSub, options: { fontFace: FONTS.body, fontSize: GEO.estSubSize, color: PALETTE.muted } },
    ], {
      x: E.x + 0.12, y: E.y, w: E.w - 0.24, h: E.h,
      align: "center", valign: "middle", lineSpacingMultiple: GEO.estLine,
    });

    // --- two emitted quantities ---------------------------------------------
    const portCard = (p, cy) => {
      const y = cy - P.h / 2;
      h.rect(slide, P.x, y, P.w, P.h, {
        round: true, radius: HERO.radius, fill: HERO.cardFill, line: PALETTE.hairline, lineW: 1,
      });
      h.text(slide, [
        { text: p.name, options: { fontFace: FONTS.body, fontSize: GEO.portNameSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: p.sub, options: { fontFace: FONTS.body, fontSize: GEO.portSubSize, color: PALETTE.muted } },
      ], {
        x: P.x + GEO.portPad, y, w: P.w - 2 * GEO.portPad, h: P.h,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.portLine,
      });
    };
    portCard(c.portTop, P.topCy);
    portCard(c.portBot, P.botCy);

    // --- multiply glyph -----------------------------------------------------
    h.text(slide, "×", {
      x: M.cx - M.r, y: M.cy - M.r, w: 2 * M.r, h: 2 * M.r,
      align: "center", valign: "middle", fontFace: FONTS.mono, fontSize: GEO.mulSize,
      bold: true, color: PALETTE.ink,
    });

    // --- cobalt runtime-signal node (opens Slide 10's score box) ------------
    h.rect(slide, S.x, S.y, S.w, S.h, { round: true, radius: HERO.sRadius, fill: accent });
    h.text(slide, c.sLabel, {
      x: S.x + 0.06, y: S.y + 0.14, w: S.w - 0.12, h: 0.24,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.sLabelSize, color: "FFFFFF",
    });
    h.text(slide, "s", {
      x: S.x + 0.06, y: S.y + 0.34, w: S.w - 0.12, h: 0.66,
      align: "center", valign: "middle", fontFace: FONTS.mono, fontSize: GEO.sGlyphSize, bold: true, color: "FFFFFF",
    });
    h.text(slide, c.sNote, {
      x: HERO.sNote.x, y: HERO.cy - 0.34, w: HERO.sNote.w, h: 0.68,
      align: "left", valign: "middle", lineSpacingMultiple: GEO.sNoteLine,
    });

    // --- formal definition --------------------------------------------------
    h.text(slide, [
      { text: "s", options: { fontFace: FONTS.mono, fontSize: GEO.eqSize, bold: true, color: accent } },
      { text: "  =  ", options: { fontFace: FONTS.body, fontSize: GEO.eqSize, color: PALETTE.ink } },
      { text: "P(target view in frame)", options: { fontFace: FONTS.mono, fontSize: GEO.eqSize, color: PALETTE.ink } },
      { text: "  ×  ", options: { fontFace: FONTS.body, fontSize: GEO.eqSize, color: PALETTE.ink } },
      { text: "target-view adequacy", options: { fontFace: FONTS.body, fontSize: GEO.eqSize, color: PALETTE.ink } },
    ], { x: mx, y: GEO.eqY, w: cw, h: GEO.eqH, align: "center", valign: "middle" });

    // --- low-score cases ----------------------------------------------------
    h.text(slide, c.lowLabel, {
      x: mx, y: GEO.lowLabelY, w: cw, h: 0.28,
      fontFace: FONTS.body, fontSize: GEO.lowLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.lowLabelSpacing, valign: "top",
    });
    const tileIcons = await Promise.all(
      c.tiles.map((t) => h.rasterizeIcon(t.icon, PALETTE.muted, undefined, 1.7))
    );
    c.tiles.forEach((t, i) => {
      const tx = mx + i * (GEO.tileW + GEO.tileGap);
      const mid = GEO.tileY + GEO.tileH / 2;
      h.rect(slide, tx, GEO.tileY, GEO.tileW, GEO.tileH, {
        round: true, radius: GEO.tileRadius, fill: HERO.cardFill, line: PALETTE.hairline, lineW: 1,
      });
      slide.addImage({
        data: tileIcons[i], x: tx + GEO.tilePadX, y: mid - GEO.tileIcon / 2,
        w: GEO.tileIcon, h: GEO.tileIcon,
      });
      h.text(slide, [
        { text: t.head, options: { fontFace: FONTS.body, fontSize: GEO.tileHeadSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: t.factor, options: { fontFace: FONTS.body, fontSize: GEO.tileFactorSize, color: PALETTE.muted } },
      ], {
        x: tx + GEO.tileTextX, y: GEO.tileY, w: GEO.tileW - GEO.tileTextX - 0.12, h: GEO.tileH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.tileLine,
      });
    });

    // --- characterization substrates (subtle) -------------------------------
    h.text(slide, c.subLabel, {
      x: mx, y: GEO.subLabelY, w: cw, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.subLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.subLabelSpacing, valign: "top",
    });
    const lane = (l, y) => {
      h.text(slide, l.name, {
        x: GEO.laneNameX, y, w: GEO.laneNameW, h: 0.24,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.laneNameSize,
        bold: true, color: PALETTE.ink,
      });
      h.text(slide, l.items, {
        x: GEO.laneItemX, y, w: SLIDE.W - mx - GEO.laneItemX, h: 0.24,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.laneItemSize, color: PALETTE.muted,
      });
    };
    lane(c.laneA, GEO.laneAY);
    lane(c.laneB, GEO.laneBY);
    h.text(slide, c.force, {
      x: mx, y: GEO.forceY, w: cw, h: 0.24,
      fontFace: FONTS.body, fontSize: GEO.forceSize, italic: true, color: PALETTE.muted, valign: "top",
    });

    // --- takeaway + reference ----------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["s", 1],
      [" answers “right view and good enough?” in one number the controller can use.", 0],
    ], { size: GEO.takeawaySize });
    h.text(slide, c.cite, {
      x: mx, y: GEO.citeY, w: cw, h: GEO.citeH,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

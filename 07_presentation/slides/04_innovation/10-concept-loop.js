// 10-concept-loop.js
//
// The anchor diagram for the proposed system, laid out as a true four-node
// closed loop: live echo frame (top) -> runtime quality score (right) ->
// force-pose controller (bottom) -> robot + probe (left) -> back to the frame.
// Node centers are ported from a 1920x1080 mock at the deck's exact 144 px/in
// grid (px / 144 = inches). The clockwise connectors are gentle outward-bowed
// arcs computed from the card boxes and rasterized as one vector overlay (pptx
// can't draw curves natively); each arc starts and ends just off a card border
// so the arrowheads stay fully visible. Cobalt is reserved for the score node
// s(t), the score->controller feedback arc, and the takeaway accent.

const path = require("path");

// Mock pixel -> slide inch. The 1920x1080 mock maps onto the 13.333x7.5in page
// at a clean 144 px/in on both axes, so a single divisor ports every center.
const IN = (px) => px / 144;
const PX = (inch) => inch * 144; // inverse: slide inches -> overlay px space

const GEO = {
  // Node centers (mock px). echo top, score right, controller bottom, robot left.
  echo: { cx: 960, cy: 322 },
  score: { cx: 1390, cy: 510 },
  ctrl: { cx: 960, cy: 700 },
  robot: { cx: 530, cy: 510 },

  // Card boxes (in). Each is centered on its node; the echo monitor is square.
  monitor: 1.333, monitorTopY: 1.30, gifInset: 0.05,
  scoreW: 1.85, scoreH: 1.5, scoreGlyph: 0.46,
  ctrlW: 1.95, ctrlH: 0.92, ctrlGlyph: 0.42,
  robotW: 1.75, robotH: 1.3, robotGlyph: 0.58,
  cardRadius: 0.11, hairlineW: 1,
  echoLabelGap: 0.09, echoSubGap: 0.26, labelW: 1.7,
  nameSize: 13, subSize: 9.5,

  // Connector arcs (overlay px space). bow = outward sag; gap = breathing room
  // off the card borders; labelOff = how far past the arc apex the label sits.
  arcBow: 52, arcGap: 16, neutralStroke: 3.4, heroStroke: 6, labelOff: 96,
  alW: 1.85, alSize: 11,

  takeawayY: 5.74, takeawaySize: 16,
  citeY: 6.52, citeSize: 9.5, citeH: 0.24,
};

module.exports = {
  id: "concept-loop",
  notes:
    "This is the anchor diagram for the proposed system. At any instant, the " +
    "probe produces a current echo frame. That frame is converted at runtime " +
    "into a scalar quality score, s(t). The key point is what that score is used " +
    "for: it is not merely displayed as a label or examined afterward. It enters " +
    "the controller as feedback. The controller generates small pose and force " +
    "adjustments, the robot moves the probe, and that movement produces the next " +
    "frame. The three selected targets are PLAX, PSAX, and A4C. The aims that " +
    "follow test the requirements needed to make this loop credible as a robotic " +
    "TTE acquisition strategy. (~55 s.)\n\n" +
    "Transition: \"The next question is what must be established before we can " +
    "trust this loop scientifically.\"\n\n" +
    "Note: the closed-loop concept figure (F1 #2); return-to anchor for " +
    "control-theory questions (Theme B). Cobalt is reserved for the runtime-score " +
    "node, s(t), the score-to-controller arrow, and the takeaway accent. " +
    "Deliberately omits the s(t) definition (Aim 1), the external diagnostic " +
    "standard, Aim labels, the three innovation commitments (slide 11), " +
    "capture-basin language, and disturbance outcomes. No numeric score value.",
  async render(slide, ctx) {
    const { pptx, theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Innovation",
      title: "The runtime score is the control input",
      takeaway: [
        ["Each echo frame updates the runtime score, and ", 0],
        ["that score is the feedback signal the controller acts on", 1],
        [".", 0],
      ],
      cite: "Show me the POCUS, “Surface cardiac ultrasound” [11].",
    };

    // Card boxes (inches), each centered on its node center.
    const box = (n, w, hh) => ({ x: IN(n.cx) - w / 2, y: IN(n.cy) - hh / 2, w, h: hh });
    const echoBox = { x: IN(GEO.echo.cx) - GEO.monitor / 2, y: GEO.monitorTopY, w: GEO.monitor, h: GEO.monitor };
    const scoreBox = box(GEO.score, GEO.scoreW, GEO.scoreH);
    const ctrlBox = box(GEO.ctrl, GEO.ctrlW, GEO.ctrlH);
    const robotBox = box(GEO.robot, GEO.robotW, GEO.robotH);

    // --- Connector geometry (overlay px space) -----------------------------
    // Each card as center + half-extents in px; arcs run between card borders.
    const pxBox = (b) => ({ cx: PX(b.x + b.w / 2), cy: PX(b.y + b.h / 2), hw: PX(b.w / 2), hh: PX(b.h / 2) });
    const SC = { x: PX(SLIDE.W / 2), y: PX(SLIDE.H / 2) };
    // Border point of P on the ray toward (tx,ty), plus that ray's unit vector.
    const border = (P, tx, ty) => {
      let dx = tx - P.cx, dy = ty - P.cy; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      const s = Math.min(P.hw / Math.abs(dx), P.hh / Math.abs(dy));
      return { x: P.cx + dx * s, y: P.cy + dy * s, dx, dy };
    };
    // Outward-bowed quadratic arc from card A to card B, gapped off both borders.
    const arc = (A, B) => {
      const a = pxBox(A), b = pxBox(B);
      const e1 = border(a, b.cx, b.cy), e2 = border(b, a.cx, a.cy);
      const s = { x: e1.x + e1.dx * GEO.arcGap, y: e1.y + e1.dy * GEO.arcGap };
      const e = { x: e2.x + e2.dx * GEO.arcGap, y: e2.y + e2.dy * GEO.arcGap };
      const mx2 = (s.x + e.x) / 2, my2 = (s.y + e.y) / 2;
      let ox = mx2 - SC.x, oy = my2 - SC.y; const oL = Math.hypot(ox, oy) || 1; ox /= oL; oy /= oL;
      const q = { x: mx2 + ox * GEO.arcBow, y: my2 + oy * GEO.arcBow };
      const d = `M${s.x.toFixed(1)} ${s.y.toFixed(1)} Q${q.x.toFixed(1)} ${q.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
      const label = { cx: IN(mx2 + ox * GEO.labelOff), cy: IN(my2 + oy * GEO.labelOff) };
      return { d, label };
    };
    const aFrame = arc(echoBox, scoreBox);   // frame -> score
    const aFeed = arc(scoreBox, ctrlBox);    // score -> controller (hero)
    const aCtrl = arc(ctrlBox, robotBox);    // controller -> robot
    const aBack = arc(robotBox, echoBox);    // robot -> frame (dashed return)

    const accent = PALETTE.accent;
    // The overlay is OPAQUE (it bakes in the slide background) and drawn as the
    // bottom layer. A full-bleed *transparent* overlay forces page-wide alpha
    // compositing that blows LibreOffice's PDF export on a dense slide; an opaque
    // image composites trivially, so the curved connectors stay reliable. Card
    // drop-shadows are baked here too (blurred dark rounded rects under each
    // card): pptxgenjs shape shadows abort the same export, but a raster halo
    // gives the mock's elevation for free once the real cards sit on top.
    const shadowRect = (b, r, op) =>
      `<rect x="${(PX(b.x) + 2).toFixed(1)}" y="${(PX(b.y) + 9).toFixed(1)}" width="${PX(b.w).toFixed(1)}" height="${PX(b.h).toFixed(1)}" rx="${r}" ry="${r}" fill="#16213A" opacity="${op}" filter="url(#sh)"/>`;
    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<filter id="sh" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>` +
      `<marker id="m" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="13" refY="6.5" orient="auto"><path d="M0,0 L13,6.5 L0,13 z" fill="#8C99AB"/></marker>` +
      `<marker id="c" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="16" refY="8" orient="auto"><path d="M0,0 L16,8 L0,16 z" fill="#${accent}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      shadowRect(echoBox, 16, 0.16) +
      shadowRect(scoreBox, 20, 0.26) +
      shadowRect(ctrlBox, 16, 0.16) +
      shadowRect(robotBox, 16, 0.16) +
      `<path d="${aFrame.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" marker-end="url(#m)"/>` +
      `<path d="${aFeed.d}" fill="none" stroke="#${accent}" stroke-width="${GEO.heroStroke}" marker-end="url(#c)"/>` +
      `<path d="${aCtrl.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" marker-end="url(#m)"/>` +
      `<path d="${aBack.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" stroke-dasharray="2.5 10" stroke-linecap="round" marker-end="url(#m)"/>` +
      `</svg>`;

    slide.background = { color: PALETTE.bg };

    // --- Loop connectors as the bottom layer (opaque; arcs in the gutters) ---
    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    h.addTitle(slide, c.title);

    // --- Icons (rasterized once) ---
    const [gaugeIcon, ctrlIcon, robotIcon] = await Promise.all([
      h.rasterizeIcon("gauge", "FFFFFF", undefined, 1.6),
      h.rasterizeIcon("move-3d", PALETTE.ink, undefined, 1.6),
      h.rasterizeAsset("04_innovation/04172_robot_plus_probe.svg", PALETTE.ink),
    ]);

    // --- Node 1: live echo monitor (top) ---
    h.rect(slide, echoBox.x, echoBox.y, echoBox.w, echoBox.h, {
      round: true, radius: GEO.cardRadius, fill: "0A0E14", line: "D3DCE6", lineW: GEO.hairlineW,
    });
    // Live A4C cine. The deck is presented from the PPTX, where this animated
    // GIF loops in slideshow; it degrades to its first frame in the static
    // PDF/QA export. The LIVE badge reinforces the live-feed read.
    slide.addImage({
      path: path.join(__dirname, "..", "..", "assets", "04_innovation", "0413_a4c.gif"),
      x: echoBox.x + GEO.gifInset, y: echoBox.y + GEO.gifInset,
      w: echoBox.w - 2 * GEO.gifInset, h: echoBox.h - 2 * GEO.gifInset,
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: echoBox.x + 0.15, y: echoBox.y + 0.15, w: 0.075, h: 0.075,
      fill: { color: "E2574C" }, line: { type: "none" },
    });
    h.text(slide, "LIVE", {
      x: echoBox.x + 0.25, y: echoBox.y + 0.135, w: 0.7, h: 0.16,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: 8, bold: true,
      color: "EAF1F8", charSpacing: 1.4,
    });
    const echoLabelY = echoBox.y + echoBox.h + GEO.echoLabelGap;
    h.text(slide, "Current echo frame", {
      x: IN(GEO.echo.cx) - GEO.labelW / 2, y: echoLabelY, w: GEO.labelW, h: 0.26,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: PALETTE.ink,
    });
    h.text(slide, "PLAX  ·  PSAX  ·  A4C", {
      x: IN(GEO.echo.cx) - GEO.labelW / 2, y: echoLabelY + GEO.echoSubGap, w: GEO.labelW, h: 0.22,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.subSize, color: PALETTE.muted, charSpacing: 0.6,
    });

    // --- Node 2: runtime quality score (cobalt, right) ---
    h.rect(slide, scoreBox.x, scoreBox.y, scoreBox.w, scoreBox.h, {
      round: true, radius: 0.14, fill: accent,
    });
    slide.addImage({ data: gaugeIcon, x: IN(GEO.score.cx) - GEO.scoreGlyph / 2, y: scoreBox.y + 0.2, w: GEO.scoreGlyph, h: GEO.scoreGlyph });
    h.text(slide, "Runtime quality score", {
      x: scoreBox.x + 0.12, y: scoreBox.y + 0.74, w: scoreBox.w - 0.24, h: 0.46,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: "FFFFFF", lineSpacingMultiple: 1.02,
    });
    h.text(slide, "s(t)", {
      x: scoreBox.x + 0.12, y: scoreBox.y + scoreBox.h - 0.36, w: scoreBox.w - 0.24, h: 0.28,
      align: "center", valign: "top", fontFace: FONTS.mono, fontSize: 14, bold: true, color: PALETTE.accentSoft,
    });

    // --- Node 3: force-pose controller (white, bottom; icon-left) ---
    h.rect(slide, ctrlBox.x, ctrlBox.y, ctrlBox.w, ctrlBox.h, {
      round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: "D3DCE6", lineW: GEO.hairlineW,
    });
    slide.addImage({ data: ctrlIcon, x: ctrlBox.x + 0.18, y: ctrlBox.y + (ctrlBox.h - GEO.ctrlGlyph) / 2, w: GEO.ctrlGlyph, h: GEO.ctrlGlyph });
    h.text(slide, [
      { text: "Force-pose controller", options: { fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: PALETTE.ink, breakLine: true } },
      { text: "pose · force", options: { fontFace: FONTS.body, fontSize: GEO.subSize, color: PALETTE.muted } },
    ], {
      x: ctrlBox.x + 0.18 + GEO.ctrlGlyph + 0.14, y: ctrlBox.y,
      w: ctrlBox.w - (0.18 + GEO.ctrlGlyph + 0.14) - 0.12, h: ctrlBox.h,
      align: "left", valign: "middle", lineSpacingMultiple: 1.12,
    });

    // --- Node 4: robot + probe (white, left; icon-top) ---
    h.rect(slide, robotBox.x, robotBox.y, robotBox.w, robotBox.h, {
      round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: "D3DCE6", lineW: GEO.hairlineW,
    });
    slide.addImage({ data: robotIcon, x: IN(GEO.robot.cx) - GEO.robotGlyph / 2, y: robotBox.y + 0.15, w: GEO.robotGlyph, h: GEO.robotGlyph });
    const robotTextY = robotBox.y + 0.15 + GEO.robotGlyph + 0.08;
    h.text(slide, "Robot + probe", {
      x: robotBox.x + 0.05, y: robotTextY, w: robotBox.w - 0.1, h: 0.26,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: PALETTE.ink,
    });
    h.text(slide, "at the bedside", {
      x: robotBox.x + 0.05, y: robotTextY + 0.26, w: robotBox.w - 0.1, h: 0.22,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.subSize, color: PALETTE.muted,
    });

    // --- Arc labels (centered on the computed outward anchors) ---
    const alabel = (a, text, opts) => h.text(slide, text, {
      x: a.label.cx - GEO.alW / 2, y: a.label.cy - 0.15, w: GEO.alW, h: 0.3,
      align: "center", valign: "middle", fontFace: opts.mono ? FONTS.mono : FONTS.body,
      fontSize: GEO.alSize, color: opts.color, bold: opts.bold, italic: opts.italic,
    });
    alabel(aFrame, "updates score", { color: PALETTE.muted });
    alabel(aFeed, "feedback signal", { color: accent, bold: true });
    alabel(aCtrl, "Δpose · Δforce", { color: PALETTE.muted, mono: true });
    alabel(aBack, "new frame", { color: PALETTE.muted, italic: true });

    // --- Takeaway + echo-view credit ---
    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });
    h.text(slide, [
      { text: "Echo view reference:  ", options: { fontFace: FONTS.body, fontSize: GEO.citeSize, bold: true, color: PALETTE.muted } },
      { text: c.cite, options: { fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted } },
    ], { x: mx, y: GEO.citeY, w: cw, h: GEO.citeH, align: "right", valign: "top" });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 10-concept-loop.js
//
// The anchor diagram for the proposed system, laid out as a true four-node
// closed loop: current echo frame (top) -> runtime quality score (right) ->
// force-pose controller (bottom) -> robot + probe (left) -> back to the frame.
// Node centers are ported from a 1920x1080 mock at the deck's exact 144 px/in
// grid (px / 144 = inches). The clockwise connectors are gentle outward-bowed
// arcs computed from the card boxes and rasterized as one vector overlay (pptx
// can't draw curves natively); each arc starts and ends just off a card border
// so the arrowheads stay fully visible. Cobalt is reserved for the score node
// s(t), the score->controller feedback arc, and the takeaway accent.
//
// The two neutral nodes (force-pose controller, robot + probe) share one card
// component: identical box size, radius, border, baked shadow, icon-top layout,
// and label/subtitle typography. The cobalt score node is intentionally
// differentiated (fill + a hair more width), so its weight reads from color and
// the feedback connector, not from bulk.

const path = require("path");

// Mock pixel -> slide inch. The 1920x1080 mock maps onto the 13.333x7.5in page
// at a clean 144 px/in on both axes, so a single divisor ports every center.
const IN = (px) => px / 144;
const PX = (inch) => inch * 144; // inverse: slide inches -> overlay px space

const GEO = {
  // Node centers (mock px). echo top, score right, controller bottom, robot left.
  // score/robot share a row symmetric about the page center; echo/ctrl share the
  // vertical axis, so the four nodes hold a balanced diamond rhythm.
  echo: { cx: 960, cy: 322 },
  score: { cx: 1390, cy: 510 },
  ctrl: { cx: 960, cy: 700 },
  robot: { cx: 530, cy: 510 },

  // Echo monitor (top): square live-cine card, positioned by its top edge.
  monitor: 1.333, monitorTopY: 1.34, gifInset: 0.05,
  echoLabelGap: 0.09, echoSubGap: 0.25, echoCtxGap: 0.46,
  echoLabelW: 1.9, echoCtxW: 2.7,

  // Cobalt score node: wider + shorter than before; weight comes from fill.
  scoreW: 2.12, scoreH: 1.3, scoreGlyph: 0.44, scoreRadius: 0.14,

  // Shared neutral card (controller + robot): one component, icon-top. Metrics
  // tuned so the two-line "Force-pose controller" label plus its subtitle still
  // clears the bottom border, while the one-line "Robot + probe" stays balanced.
  // The robot node carries two icons (arm + probe) in one centered row; both
  // sit in the same glyph band as the controller's single icon, so the
  // icon-height -> label rhythm stays identical across the pair.
  neutW: 1.95, neutH: 1.34, neutGlyph: 0.47, neutIconRowGap: 0.13,
  neutIconTop: 0.13, neutIconGap: 0.08, neutPad: 0.09, neutLineSpacing: 1.05,

  cardRadius: 0.11, hairlineW: 1, hairline: "D3DCE6",
  nameSize: 13, subSize: 9.5,

  // Connector arcs (overlay px space). bow = outward sag; gap = breathing room
  // off the card borders (small, so arrowheads visibly reach the cards);
  // labelOff = how far past the arc apex the label sits.
  arcBow: 50, arcGap: 9, labelOff: 92,
  neutralStroke: 3.6, heroStroke: 7,
  alW: 1.9, alSize: 11,

  takeawayY: 5.78, takeawaySize: 16,
  citeY: 6.52, citeSize: 9.5, citeH: 0.24,
};

module.exports = {
  id: "concept-loop",
  notes:
    "This is the anchor diagram for the proposed system. At any instant, the " +
    "probe produces a current echo frame. That frame is converted at runtime " +
    "into a scalar quality score, s(t). The key point is what that score is used " +
    "for: it is not merely displayed as a label or examined afterward. It enters " +
    "the controller as feedback. The controller computes the next action, the " +
    "robot executes a small pose and force adjustment, and that movement produces " +
    "the next frame. The frame shown is A4C; the selected targets are PLAX, PSAX, " +
    "and A4C. The aims that follow test the requirements needed to make this loop " +
    "credible as a robotic TTE acquisition strategy. (~55 s.)\n\n" +
    "Transition: \"The next question is what must be established before we can " +
    "trust this loop scientifically.\"\n\n" +
    "Note: the closed-loop concept figure (F1 #2); return-to anchor for " +
    "control-theory questions (Theme B). The title names the conceptual " +
    "conversion (image quality -> control input), not closed-loop control as the " +
    "novelty. Cobalt is reserved for the runtime-score node, s(t), the " +
    "score-to-controller arrow, and the takeaway accent. Deliberately omits the " +
    "s(t) definition (Aim 1), the external diagnostic standard, Aim labels, the " +
    "three innovation commitments (slide 11), capture-basin language, and " +
    "disturbance outcomes. No numeric score value.",
  async render(slide, ctx) {
    const { pptx, theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Innovation",
      title: "Image quality becomes a runtime control input",
      takeaway: [
        ["Each frame updates the score; ", 0],
        ["the score drives the next force-pose adjustment", 1],
        [".", 0],
      ],
      cite: "Show me the POCUS, “Surface cardiac ultrasound” [11].",
    };

    // --- Card boxes (inches), each centered on its node center ---------------
    const box = (n, w, hh) => ({ x: IN(n.cx) - w / 2, y: IN(n.cy) - hh / 2, w, h: hh });
    const echoBox = { x: IN(GEO.echo.cx) - GEO.monitor / 2, y: GEO.monitorTopY, w: GEO.monitor, h: GEO.monitor };
    const scoreBox = box(GEO.score, GEO.scoreW, GEO.scoreH);
    const ctrlBox = box(GEO.ctrl, GEO.neutW, GEO.neutH);
    const robotBox = box(GEO.robot, GEO.neutW, GEO.neutH);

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
    // Returns the path string plus the apex direction/point used to seat a label.
    const arc = (A, B) => {
      const a = pxBox(A), b = pxBox(B);
      const e1 = border(a, b.cx, b.cy), e2 = border(b, a.cx, a.cy);
      const s = { x: e1.x + e1.dx * GEO.arcGap, y: e1.y + e1.dy * GEO.arcGap };
      const e = { x: e2.x + e2.dx * GEO.arcGap, y: e2.y + e2.dy * GEO.arcGap };
      const mx2 = (s.x + e.x) / 2, my2 = (s.y + e.y) / 2;
      let ox = mx2 - SC.x, oy = my2 - SC.y; const oL = Math.hypot(ox, oy) || 1; ox /= oL; oy /= oL;
      const q = { x: mx2 + ox * GEO.arcBow, y: my2 + oy * GEO.arcBow };
      const d = `M${s.x.toFixed(1)} ${s.y.toFixed(1)} Q${q.x.toFixed(1)} ${q.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
      return { d, mx: mx2, my: my2, ox, oy };
    };
    const aFrame = arc(echoBox, scoreBox);   // frame -> score
    const aFeed = arc(scoreBox, ctrlBox);    // score -> controller (hero)
    const aCtrl = arc(ctrlBox, robotBox);    // controller -> robot
    const aBack = arc(robotBox, echoBox);    // robot -> frame (dashed return)

    // The overlay is OPAQUE (it bakes in the slide background) and drawn as the
    // bottom layer. A full-bleed *transparent* overlay forces page-wide alpha
    // compositing that blows LibreOffice's PDF export on a dense slide; an opaque
    // image composites trivially, so the curved connectors stay reliable. Card
    // drop-shadows are baked here too (blurred dark rounded rects under each
    // card): pptxgenjs shape shadows abort the same export, but a raster halo
    // gives the mock's elevation for free once the real cards sit on top.
    const shadowRect = (b, r, op) =>
      `<rect x="${(PX(b.x) + 2).toFixed(1)}" y="${(PX(b.y) + 9).toFixed(1)}" width="${PX(b.w).toFixed(1)}" height="${PX(b.h).toFixed(1)}" rx="${r}" ry="${r}" fill="#16213A" opacity="${op}" filter="url(#sh)"/>`;
    // Arrowheads: 'm' neutral (gray), 'c' cobalt (the strongest, feedback arc).
    // markerUnits=userSpaceOnUse keeps the head sizes in mock px regardless of
    // stroke width; refX sits the tip exactly at the (gapped) path end.
    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<filter id="sh" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>` +
      `<marker id="m" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" refX="14" refY="7.5" orient="auto"><path d="M0,0 L15,7.5 L0,15 z" fill="#8C99AB"/></marker>` +
      `<marker id="c" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="17" refX="17" refY="8.5" orient="auto"><path d="M0,0 L18,8.5 L0,17 z" fill="#${accent}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      shadowRect(echoBox, 16, 0.16) +
      shadowRect(scoreBox, 20, 0.26) +
      shadowRect(ctrlBox, 16, 0.16) +
      shadowRect(robotBox, 16, 0.16) +
      `<path d="${aFrame.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" marker-end="url(#m)"/>` +
      `<path d="${aFeed.d}" fill="none" stroke="#${accent}" stroke-width="${GEO.heroStroke}" stroke-linecap="round" marker-end="url(#c)"/>` +
      `<path d="${aCtrl.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" marker-end="url(#m)"/>` +
      `<path d="${aBack.d}" fill="none" stroke="#B7C4D3" stroke-width="${GEO.neutralStroke}" stroke-dasharray="3 9" stroke-linecap="round" marker-end="url(#m)"/>` +
      `</svg>`;

    slide.background = { color: PALETTE.bg };

    // --- Loop connectors + shadows as the bottom layer (opaque) -------------
    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    h.addTitle(slide, c.title);

    // --- Icons (rasterized once) -------------------------------------------
    // Robot node pairs the full robot-arm glyph (the recolorable derivative of
    // 04171) with the ultrasound-probe glyph (04172), so the card reads as the
    // arm and the probe together.
    const [gaugeIcon, ctrlIcon, robotArmIcon, probeIcon] = await Promise.all([
      h.rasterizeIcon("gauge", "FFFFFF", undefined, 1.6),
      h.rasterizeIcon("move-3d", PALETTE.ink, undefined, 1.6),
      h.rasterizeAsset("04_innovation/04171_robot_plus_probe_currentcolor.svg", PALETTE.ink),
      h.rasterizeAsset("04_innovation/04172_robot_plus_probe.svg", PALETTE.ink),
    ]);

    // --- Shared neutral-card renderer (controller + robot) ------------------
    // One component: a centered icon row on top, then a flowed label + subtitle
    // block so the icon->label and label->subtitle spacing is identical on both
    // cards. `icons` may be one glyph or several; multiple glyphs lay out in a
    // single centered row within the same height band as a lone icon.
    const neutralCard = (b, icons, label, subtitle) => {
      h.rect(slide, b.x, b.y, b.w, b.h, {
        round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: GEO.hairline, lineW: GEO.hairlineW,
      });
      const list = Array.isArray(icons) ? icons : [icons];
      const rowW = list.length * GEO.neutGlyph + (list.length - 1) * GEO.neutIconRowGap;
      let ix = b.x + b.w / 2 - rowW / 2;
      for (const ic of list) {
        slide.addImage({ data: ic, x: ix, y: b.y + GEO.neutIconTop, w: GEO.neutGlyph, h: GEO.neutGlyph });
        ix += GEO.neutGlyph + GEO.neutIconRowGap;
      }
      const ty = b.y + GEO.neutIconTop + GEO.neutGlyph + GEO.neutIconGap;
      h.text(slide, [
        { text: label, options: { fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: subtitle, options: { fontFace: FONTS.body, fontSize: GEO.subSize, color: PALETTE.muted } },
      ], {
        x: b.x + GEO.neutPad, y: ty, w: b.w - 2 * GEO.neutPad, h: b.y + b.h - ty - 0.04,
        align: "center", valign: "top", lineSpacingMultiple: GEO.neutLineSpacing,
      });
    };

    // --- Node 1: current echo frame (top) ----------------------------------
    h.rect(slide, echoBox.x, echoBox.y, echoBox.w, echoBox.h, {
      round: true, radius: GEO.cardRadius, fill: "0A0E14", line: GEO.hairline, lineW: GEO.hairlineW,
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
    const echoCx = IN(GEO.echo.cx);
    const echoLabelY = echoBox.y + echoBox.h + GEO.echoLabelGap;
    h.text(slide, "Current echo frame", {
      x: echoCx - GEO.echoLabelW / 2, y: echoLabelY, w: GEO.echoLabelW, h: 0.24,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.nameSize, bold: true, color: PALETTE.ink,
    });
    h.text(slide, "A4C shown", {
      x: echoCx - GEO.echoLabelW / 2, y: echoLabelY + GEO.echoSubGap, w: GEO.echoLabelW, h: 0.2,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: 10, color: PALETTE.muted,
    });
    // Subordinate context line: the full target set, kept smaller and lighter so
    // it reads as a footnote, not a second heading.
    h.text(slide, [
      { text: "Selected targets:  ", options: { fontFace: FONTS.body, fontSize: 9, color: PALETTE.muted } },
      { text: "PLAX · PSAX · A4C", options: { fontFace: FONTS.body, fontSize: 9, color: PALETTE.muted, charSpacing: 0.4 } },
    ], {
      x: echoCx - GEO.echoCtxW / 2, y: echoLabelY + GEO.echoCtxGap, w: GEO.echoCtxW, h: 0.2,
      align: "center", valign: "top",
    });

    // --- Node 2: runtime quality score (cobalt, right) ----------------------
    h.rect(slide, scoreBox.x, scoreBox.y, scoreBox.w, scoreBox.h, {
      round: true, radius: GEO.scoreRadius, fill: accent,
    });
    slide.addImage({ data: gaugeIcon, x: IN(GEO.score.cx) - GEO.scoreGlyph / 2, y: scoreBox.y + 0.16, w: GEO.scoreGlyph, h: GEO.scoreGlyph });
    h.text(slide, "Runtime quality score", {
      x: scoreBox.x + 0.06, y: scoreBox.y + 0.68, w: scoreBox.w - 0.12, h: 0.24,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: 12, bold: true, color: "FFFFFF",
    });
    h.text(slide, "s(t)", {
      x: scoreBox.x + 0.06, y: scoreBox.y + scoreBox.h - 0.36, w: scoreBox.w - 0.12, h: 0.28,
      align: "center", valign: "top", fontFace: FONTS.mono, fontSize: 14, bold: true, color: PALETTE.accentSoft,
    });

    // --- Node 3: force-pose controller (neutral, bottom) --------------------
    neutralCard(ctrlBox, ctrlIcon, "Force-pose controller", "computes next action");

    // --- Node 4: robot + probe (neutral, left) ------------------------------
    neutralCard(robotBox, [robotArmIcon, probeIcon], "Robot + probe", "executes adjustment");

    // --- Arc labels --------------------------------------------------------
    // Seat each label off its arc apex along the outward normal. labelOff is the
    // default reach; per-label nudges (du = extra outward, dt = tangential)
    // keep the hero "feedback signal" clear of its arrowhead and pull the
    // neutral labels snug to their curves.
    const alabel = (a, text, opts = {}) => {
      const off = GEO.labelOff + (opts.du ?? 0);
      // tangential unit (perpendicular to the outward normal) for along-arc nudges.
      const tx = -a.oy, ty = a.ox;
      const cx = IN(a.mx + a.ox * off + tx * (opts.dt ?? 0));
      const cy = IN(a.my + a.oy * off + ty * (opts.dt ?? 0));
      const w = opts.w ?? GEO.alW;
      h.text(slide, text, {
        x: cx - w / 2, y: cy - 0.15, w, h: 0.3,
        align: "center", valign: "middle", fontFace: opts.mono ? FONTS.mono : FONTS.body,
        fontSize: GEO.alSize, color: opts.color, bold: opts.bold, italic: opts.italic,
      });
    };
    alabel(aFrame, "updates score", { color: PALETTE.muted, du: -8 });
    alabel(aFeed, "feedback signal", { color: accent, bold: true, du: 18 });
    alabel(aCtrl, "Δpose + Δforce", { color: PALETTE.muted, mono: true, du: -20, dt: -20 });
    alabel(aBack, "new frame", { color: PALETTE.muted, italic: true, du: -8 });

    // --- Takeaway + echo-view credit ---------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });
    h.text(slide, [
      { text: "Echo view reference:  ", options: { fontFace: FONTS.body, fontSize: GEO.citeSize, bold: false, color: PALETTE.muted } },
      { text: c.cite, options: { fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted } },
    ], { x: mx, y: GEO.citeY, w: cw, h: GEO.citeH, align: "right", valign: "top" });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

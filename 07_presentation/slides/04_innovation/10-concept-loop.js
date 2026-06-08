// 10-concept-loop.js

const path = require("path");

const IN = (px) => px / 144;
const PX = (inch) => inch * 144;

const GEO = {
  echo: { cx: 960, cy: 322 },
  score: { cx: 1390, cy: 538.8 },
  ctrl: { cx: 960, cy: 728.8 },
  robot: { cx: 530, cy: 538.8 },
  monitor: 1.333, monitorTopY: 1.54, gifInset: 0.05,
  echoLabelGap: 0.09, echoSubGap: 0.25, echoCtxGap: 0.46,
  echoLabelW: 1.9, echoCtxW: 2.7,
  scoreW: 2.12, scoreH: 1.3, scoreGlyph: 0.44, scoreRadius: 0.14,
  neutW: 1.95, neutH: 1.34, neutGlyph: 0.47, neutIconRowGap: 0.13,
  neutIconTop: 0.13, neutIconGap: 0.08, neutPad: 0.09, neutLineSpacing: 1.05,
  cardRadius: 0.11, hairlineW: 1, hairline: "D3DCE6",
  nameSize: 13, subSize: 9.5,
  arcBow: 50, arcGap: 9, labelOff: 92,
  neutralStroke: 3.6, heroStroke: 7,
  alW: 1.9, alSize: 11,
  takeawayY: 5.98, takeawaySize: 16,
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
    const box = (n, w, hh) => ({ x: IN(n.cx) - w / 2, y: IN(n.cy) - hh / 2, w, h: hh });
    const echoBox = { x: IN(GEO.echo.cx) - GEO.monitor / 2, y: GEO.monitorTopY, w: GEO.monitor, h: GEO.monitor };
    const scoreBox = box(GEO.score, GEO.scoreW, GEO.scoreH);
    const ctrlBox = box(GEO.ctrl, GEO.neutW, GEO.neutH);
    const robotBox = box(GEO.robot, GEO.neutW, GEO.neutH);
    const pxBox = (b) => ({ cx: PX(b.x + b.w / 2), cy: PX(b.y + b.h / 2), hw: PX(b.w / 2), hh: PX(b.h / 2) });
    const SC = { x: PX(SLIDE.W / 2), y: PX(SLIDE.H / 2) };
    const border = (P, tx, ty) => {
      let dx = tx - P.cx, dy = ty - P.cy; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      const s = Math.min(P.hw / Math.abs(dx), P.hh / Math.abs(dy));
      return { x: P.cx + dx * s, y: P.cy + dy * s, dx, dy };
    };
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
    const aFrame = arc(echoBox, scoreBox);
    const aFeed = arc(scoreBox, ctrlBox);
    const aCtrl = arc(ctrlBox, robotBox);
    const aBack = arc(robotBox, echoBox);
    const shadowRect = (b, r, op) =>
      `<rect x="${(PX(b.x) + 2).toFixed(1)}" y="${(PX(b.y) + 9).toFixed(1)}" width="${PX(b.w).toFixed(1)}" height="${PX(b.h).toFixed(1)}" rx="${r}" ry="${r}" fill="#16213A" opacity="${op}" filter="url(#sh)"/>`;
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

    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    h.addTitle(slide, c.title);

    const [gaugeIcon, ctrlIcon, robotArmIcon, probeIcon] = await Promise.all([
      h.rasterizeIcon("gauge", "FFFFFF", undefined, 1.6),
      h.rasterizeIcon("move-3d", PALETTE.ink, undefined, 1.6),
      h.rasterizeAsset("04_innovation/04171_robot_plus_probe.svg", PALETTE.ink),
      h.rasterizeAsset("04_innovation/04172_robot_plus_probe.svg", PALETTE.ink),
    ]);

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

    h.rect(slide, echoBox.x, echoBox.y, echoBox.w, echoBox.h, {
      round: true, radius: GEO.cardRadius, fill: "0A0E14", line: GEO.hairline, lineW: GEO.hairlineW,
    });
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
    h.text(slide, [
      { text: "Selected targets:  ", options: { fontFace: FONTS.body, fontSize: 9, color: PALETTE.muted } },
      { text: "PLAX · PSAX · A4C", options: { fontFace: FONTS.body, fontSize: 9, color: PALETTE.muted, charSpacing: 0.4 } },
    ], {
      x: echoCx - GEO.echoCtxW / 2, y: echoLabelY + GEO.echoCtxGap, w: GEO.echoCtxW, h: 0.2,
      align: "center", valign: "top",
    });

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

    neutralCard(ctrlBox, ctrlIcon, "Force-pose controller", "computes next action");

    neutralCard(robotBox, [robotArmIcon, probeIcon], "Robot + probe", "executes adjustment");

    const alabel = (a, text, opts = {}) => {
      const off = GEO.labelOff + (opts.du ?? 0);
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

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });
    h.text(slide, [
      { text: "Echo view reference:  ", options: { fontFace: FONTS.body, fontSize: GEO.citeSize, bold: false, color: PALETTE.muted } },
      { text: c.cite, options: { fontFace: FONTS.body, fontSize: GEO.citeSize, color: PALETTE.muted } },
    ], { x: mx, y: GEO.citeY, w: cw, h: GEO.citeH, align: "right", valign: "top" });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

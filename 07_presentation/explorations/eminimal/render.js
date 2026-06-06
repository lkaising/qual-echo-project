// ---------------------------------------------------------------------------
// E-Minimal sample slides (pass 2: footer + presentation polish).
//
// Eight samples spanning the layouts the real talk will actually use:
//   1 title · 2 aim divider (dark) · 3 system diagram · 4 boundaries table
//   5 KM results · 6 bullets-left/image-right · 7 image-left/bullets-right
//   8 text-only bullets
//
// Design notes for this pass:
//   - Subtle functional footer on every slide EXCEPT the title (name + dept
//     left, slide number right; muted, no hairline).
//   - No accent underline directly under any title.
//   - Cobalt stays semantic (signal s, integrated condition, key numbers).
//   - Helpers are parameterized, not opinionated: takeaway() is opt-in,
//     body size is passed per call (rooms allow ~20-22 pt), and the gap
//     between title and content is a caller-chosen number, not enforced.
// ---------------------------------------------------------------------------

const sharp = require("sharp");

const SLIDE = { W: 13.333, H: 7.5 };
const MX = 0.9, MY = 0.7;
const CONTENT_W = SLIDE.W - 2 * MX;
const RIGHT = SLIDE.W - MX;

const FOOTER_LEFT = "Logan Kaising · Department of Biomedical Engineering";

// ---- shared sample content ------------------------------------------------
const C = {
  title: {
    kicker: "PHD QUALIFYING EXAMINATION",
    org: "Rutgers Biomedical Engineering  ·  Spring 2026",
    line: "Closing the Loop in Robotic Echocardiography",
    sub: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
    presenter: "Logan Kaising",
    advisor: "Advisor: [Advisor Name]",
  },
  divider: {
    label: "AIM 2",
    title: "Closed-loop attainment of diagnostic-quality views",
    question: "Can image-guided force-pose control reliably and efficiently attain selected TTE views on a static phantom?",
  },
  diagram: {
    kicker: "ARCHITECTURE",
    title: "A single runtime signal closes the perception-control loop",
    caption: "Image-derived feedback and adaptive force-pose control as one acquisition loop.",
    returnLabel: "probe pose & contact force  (physical loop)",
  },
  table: {
    kicker: "AIM 1",
    title: "Control-eligibility boundaries qualify s before any loop consumes it",
    caption: "The signal is characterized as a sensor, not a label.",
    rows: [
      ["Latency", [["median ≤ ", 0], ["100 ms", 1], ["  ·  p95 ≤ ", 0], ["150 ms", 1], ["  ·  update ≥ ", 0], ["10 Hz", 1]]],
      ["Stability", [["MAD of s ≤ ", 0], ["0.05", 1], [" within held-constant windows", 0]]],
      ["Coupling response", [["monotone decline,  |ρ| ≥ ", 0], ["0.7", 1], ["  (p < 0.05)", 0]]],
      ["Pose response", [["ordered decline to search bound + resolvable capture basin", 0]]],
    ],
  },
  results: {
    kicker: "AIM 3",
    title: "Integrated control holds the view longer under respiratory motion",
    caption: "Kaplan–Meier maintenance above s* at 10 mm peak-to-peak (representative sample data).",
    integ: [[0, 1], [8, 0.97], [15, 0.92], [22, 0.85], [30, 0.78], [38, 0.72], [46, 0.67], [54, 0.63], [60, 0.61]],
    pose: [[0, 1], [6, 0.9], [12, 0.78], [18, 0.66], [24, 0.55], [30, 0.46], [38, 0.38], [46, 0.31], [54, 0.27], [60, 0.25]],
    xMax: 60,
  },
  bulletsRight: {
    kicker: "AIM 1",
    title: "The runtime signal must behave like a sensor, not a label",
    bullets: [
      [["Offline view-adequacy models are accurate but uncharacterized for control.", 0]],
      [["A controller needs bounded latency, stability, and a ", 0], ["graded response", 1], [".", 0]],
      [["Aim 1 measures ", 0], ["s", 1], [" against explicit control-eligibility boundaries.", 0]],
    ],
    caption: "B-mode frame scored by the runtime signal s (representative).",
    takeaway: [["Qualify ", 0], ["s", 1], [" before any loop consumes it.", 0]],
  },
  bulletsLeft: {
    kicker: "AIM 3",
    title: "Integrated force-pose control should hold views under motion",
    bullets: [
      [["Respiration moves the acoustic window, not just the probe.", 0]],
      [["Pose-only feedback corrects geometry but not contact coupling.", 0]],
      [["Integrated control adapts force to ", 0], ["s", 1], [" to track the moving window.", 0]],
    ],
    caption: "Apical four-chamber view under respiratory motion (representative).",
    // takeaway intentionally omitted to show it is opt-in, not automatic.
  },
  text: {
    kicker: "SCOPE",
    title: "What this work claims, and what it does not",
    bullets: [
      [["Establishes a characterized, control-ready image-quality signal.", 0]],
      [["Tests closed-loop attainment and maintenance on phantoms, then volunteers.", 0]],
      [["Holds the controller to a blinded, independent diagnostic-quality standard.", 0]],
      [["Claims no sonographer replacement, autonomous diagnosis, or clinical deployment.", 0]],
    ],
    takeaway: [["An ", 0], ["acquisition-side foundation", 1], [", not a deployable system.", 0]],
  },
};

// ---- drawing helpers ------------------------------------------------------
function helpers(pptx) {
  const L = pptx.ShapeType.line, RECT = pptx.ShapeType.rect, RRECT = pptx.ShapeType.roundRect;

  const text = (slide, s, o) => slide.addText(s, { margin: 0, lineSpacingMultiple: 1.0, ...o });

  const rect = (slide, x, y, w, h, o = {}) =>
    slide.addShape(o.round ? RRECT : RECT, {
      x, y, w, h,
      fill: o.fill ? { color: o.fill } : { type: "none" },
      line: o.line ? { color: o.line, width: o.lineW || 1 } : { type: "none" },
      ...(o.round ? { rectRadius: o.radius || 0.06 } : {}),
    });

  const line = (slide, x1, y1, x2, y2, o = {}) =>
    slide.addShape(L, {
      x: Math.min(x1, x2), y: Math.min(y1, y2),
      w: Math.max(Math.abs(x2 - x1), 0.0001), h: Math.max(Math.abs(y2 - y1), 0.0001),
      flipH: x2 < x1, flipV: y2 < y1,
      line: { color: o.color || "000000", width: o.width || 0.75, dashType: o.dash || "solid" },
    });

  const hArrow = (slide, xFrom, xTo, y, o = {}) => {
    const right = xTo >= xFrom;
    slide.addShape(L, { x: Math.min(xFrom, xTo), y, w: Math.abs(xTo - xFrom), h: 0.0001,
      line: { color: o.color || "000000", width: o.width || 1.25, [right ? "endArrowType" : "beginArrowType"]: "triangle" } });
  };
  const vArrow = (slide, x, yFrom, yTo, o = {}) => {
    const down = yTo >= yFrom;
    slide.addShape(L, { x, y: Math.min(yFrom, yTo), w: 0.0001, h: Math.abs(yTo - yFrom),
      line: { color: o.color || "000000", width: o.width || 1.25, [down ? "endArrowType" : "beginArrowType"]: "triangle" } });
  };

  return { text, rect, line, hArrow, vArrow };
}

// rich-run builder: pairs [text, isAccent] -> pptxgenjs run objects
const runs = (t, p, pairs, base = {}) =>
  pairs.map(([txt, accent]) => ({
    text: txt,
    options: accent
      ? { fontFace: base.mono ? t.fonts.mono : t.fonts.body, color: p.accent, bold: true, ...base.accentOpts }
      : { fontFace: t.fonts.body, color: base.color || p.ink, ...base.inkOpts },
  }));

// Content-slide header: muted kicker + title (+ optional caption), NO underline.
// Returns the y just below the title block; callers add their own gap, so
// title-to-content spacing stays adjustable per layout.
function header(h, slide, t, p, { kicker, title, caption }) {
  h.text(slide, kicker, { x: MX, y: MY, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 12, color: p.muted, charSpacing: 2, bold: true });
  h.text(slide, title, { x: MX, y: MY + 0.36, w: CONTENT_W, h: 1.0, fontFace: t.fonts.head, fontSize: 26, bold: t.fonts.headBold, color: p.ink, valign: "top" });
  let bottom = MY + 0.96;
  if (caption) {
    h.text(slide, caption, { x: MX, y: MY + 1.26, w: CONTENT_W, h: 0.4, fontFace: t.fonts.body, fontSize: 13, italic: true, color: p.muted, valign: "top" });
    bottom = MY + 1.62;
  }
  return bottom;
}

// Subtle footer: name + dept (left), slide number (right). No hairline.
function footer(h, slide, t, p, idx) {
  const o = { y: SLIDE.H - 0.46, h: 0.25, fontFace: t.fonts.body, fontSize: 9, color: p.muted, valign: "middle" };
  h.text(slide, FOOTER_LEFT, { ...o, x: MX, w: 9, align: "left" });
  h.text(slide, String(idx), { ...o, x: RIGHT - 1.0, w: 1.0, align: "right" });
}

// Neutral bullets (no cards): small muted tick + body text. Size is a param.
function bullets(h, slide, t, p, x, y, w, items, { step = 0.95, size = 20 } = {}) {
  items.forEach((it, i) => {
    const yy = y + i * step;
    h.rect(slide, x, yy + size / 200, 0.1, 0.1, { fill: p.muted });
    h.text(slide, runs(t, p, it), { x: x + 0.36, y: yy, w: w - 0.36, h: step, fontFace: t.fonts.body, fontSize: size, valign: "top", lineSpacingMultiple: 1.18 });
  });
}

// Opt-in takeaway: "Takeaway:" muted label + sentence with cobalt key phrase.
function takeaway(h, slide, t, p, x, y, w, pairs, size = 16) {
  h.text(slide, [
    { text: "Takeaway:  ", options: { fontFace: t.fonts.body, color: p.muted, bold: true } },
    ...runs(t, p, pairs),
  ], { x, y, w, h: 0.4, fontFace: t.fonts.body, fontSize: size, valign: "middle" });
}

// ---- echo image generators ------------------------------------------------
async function makeEcho({ bright = false, chambers = false, W = 1100, H = 760 } = {}) {
  const data = Buffer.alloc(W * H);
  const gw = 80, gh = 54;
  const grid = new Float64Array(gw * gh);
  for (let i = 0; i < grid.length; i++) grid[i] = Math.random();
  const apexX = W * 0.5, apexY = -H * 0.08, half = Math.PI * 0.31, rMax = H * 1.2, rMin = H * 0.05;
  const cap = bright ? 220 : 110;
  const cyl = [{ cx: 0.43, cy: 0.55, rx: 0.11, ry: 0.17 }, { cx: 0.6, cy: 0.62, rx: 0.085, ry: 0.12 }];

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const gx = (x / W) * (gw - 1), gy = (y / H) * (gh - 1);
      const x0 = Math.floor(gx), y0 = Math.floor(gy), x1 = Math.min(x0 + 1, gw - 1), y1 = Math.min(y0 + 1, gh - 1);
      const fx = gx - x0, fy = gy - y0;
      const coarse = grid[y0 * gw + x0] * (1 - fx) * (1 - fy) + grid[y0 * gw + x1] * fx * (1 - fy) + grid[y1 * gw + x0] * (1 - fx) * fy + grid[y1 * gw + x1] * fx * fy;
      let v = 0.55 * coarse + 0.45 * Math.random();
      const dx = x - apexX, dy = y - apexY, r = Math.hypot(dx, dy), ang = Math.atan2(dx, dy);
      let m = 0;
      if (Math.abs(ang) <= half && r >= rMin && r <= rMax) {
        m = Math.max(0, 1 - Math.pow(Math.abs(ang) / half, 2.2)) * Math.pow(Math.max(0, 1 - r / rMax), 0.8);
      }
      if (chambers) for (const c of cyl) {
        const e = Math.pow((x - c.cx * W) / (c.rx * W), 2) + Math.pow((y - c.cy * H) / (c.ry * H), 2);
        if (e < 1) m *= 0.18 + 0.5 * e;
      }
      data[y * W + x] = Math.round(Math.min(1, v * m * 1.5) * cap);
    }
  }
  const png = await sharp(data, { raw: { width: W, height: H, channels: 1 } }).blur(0.7).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

// ---- 1 · title (no footer; no underline under the title) ------------------
function renderTitle(h, slide, t, ctx) {
  const p = t.light;
  slide.background = { color: p.bg };
  h.text(slide, C.title.kicker, { x: MX, y: 2.05, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 13, color: p.accent, charSpacing: 2.5, bold: true });
  h.text(slide, C.title.org, { x: MX, y: 2.39, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 12, color: p.muted });
  h.text(slide, C.title.line, { x: MX, y: 3.05, w: CONTENT_W, h: 1.5, fontFace: t.fonts.head, fontSize: 42, bold: t.fonts.headBold, color: p.ink, valign: "top" });
  h.text(slide, C.title.sub, { x: MX, y: 4.55, w: CONTENT_W - 1.5, h: 0.9, fontFace: t.fonts.body, fontSize: 18, color: p.muted, valign: "top" });
  h.text(slide, [
    { text: C.title.presenter + "    ", options: { color: p.ink, bold: true } },
    { text: C.title.advisor, options: { color: p.muted } },
  ], { x: MX, y: 6.45, w: CONTENT_W, h: 0.4, fontFace: t.fonts.body, fontSize: 14 });
}

// ---- 2 · aim divider (dark, subtle texture, footer light-gray) ------------
function renderDivider(h, slide, t, ctx) {
  const p = t.dark;
  slide.background = { color: p.bg };
  if (ctx.backdrop) slide.addImage({ data: ctx.backdrop, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H, transparency: 64 });
  h.text(slide, C.divider.label, { x: MX, y: 2.85, w: 6, h: 0.4, fontFace: t.fonts.body, fontSize: 16, color: p.accent, charSpacing: 3, bold: true });
  h.text(slide, C.divider.title, { x: MX, y: 3.3, w: 9.6, h: 1.3, fontFace: t.fonts.head, fontSize: 34, bold: t.fonts.headBold, color: p.ink, valign: "top" });
  h.text(slide, C.divider.question, { x: MX, y: 4.85, w: 8.8, h: 1.0, fontFace: t.fonts.body, fontSize: 17, italic: true, color: p.muted, valign: "top" });
  footer(h, slide, t, p, ctx.idx);
}

// ---- 3 · system diagram (no fills) ----------------------------------------
function renderDiagram(h, slide, t, ctx) {
  const p = t.light;
  slide.background = { color: p.bg };
  const top = header(h, slide, t, p, C.diagram);

  const boxes = [
    { t: "Acoustic window", sub: [["probe on chest wall", 0]] },
    { t: "B-mode + estimator", sub: [["identity & adequacy", 0]] },
    { t: "Runtime signal  s", sub: [["s = P(view) × adequacy", 1]], signal: true },
    { t: "Controller", sub: [["bounded pose,  ", 0], ["force adapts to s", 1]] },
    { t: "Collaborative arm", sub: [["pose & contact force", 0]] },
  ];
  const n = boxes.length, gap = 0.42, boxW = (CONTENT_W - (n - 1) * gap) / n, boxH = 1.25, boxY = top + 0.6;
  const cx = [];
  boxes.forEach((b, i) => {
    const x = MX + i * (boxW + gap); cx.push(x + boxW / 2);
    h.rect(slide, x, boxY, boxW, boxH, { round: true, radius: 0.06, line: b.signal ? p.accent : p.hairline, lineW: b.signal ? 1.5 : 1 });
    h.text(slide, [
      { text: b.t + "\n", options: { fontFace: t.fonts.head, fontSize: 13, bold: t.fonts.headBold, color: b.signal ? p.accent : p.ink } },
      ...runs(t, p, b.sub, { mono: b.signal, color: p.muted }).map((r) => ({ ...r, options: { ...r.options, fontSize: 9.5, fontFace: b.signal ? t.fonts.mono : (r.options.color === p.accent ? t.fonts.body : r.options.fontFace) } })),
    ], { x: x + 0.12, y: boxY + 0.12, w: boxW - 0.24, h: boxH - 0.24, align: "center", valign: "middle", lineSpacingMultiple: 1.2 });
    if (i < n - 1) h.hArrow(slide, x + boxW + 0.05, MX + (i + 1) * (boxW + gap) - 0.05, boxY + boxH / 2, { color: p.muted, width: 1.5 });
  });

  const retY = boxY + boxH + 1.05;
  h.vArrow(slide, cx[n - 1], boxY + boxH, retY, { color: p.muted, width: 1.5 });
  h.line(slide, cx[n - 1], retY, cx[0], retY, { color: p.muted, width: 1.5 });
  h.vArrow(slide, cx[0], retY, boxY + boxH, { color: p.muted, width: 1.5 });
  h.text(slide, C.diagram.returnLabel, { x: cx[0], y: retY + 0.08, w: cx[n - 1] - cx[0], h: 0.35, fontFace: t.fonts.body, fontSize: 11, color: p.muted, align: "center" });
  footer(h, slide, t, p, ctx.idx);
}

// ---- 4 · boundaries table -------------------------------------------------
function renderTable(h, slide, t, ctx) {
  const p = t.light;
  slide.background = { color: p.bg };
  const top = header(h, slide, t, p, C.table);

  const t0 = top + 0.3, c1x = MX, c1w = 3.6, c2x = MX + 3.9, c2w = RIGHT - (MX + 3.9), rowH = 0.95;
  h.text(slide, "PROPERTY", { x: c1x, y: t0, w: c1w, h: 0.4, fontFace: t.fonts.body, fontSize: 11, color: p.muted, charSpacing: 1.5, bold: true });
  h.text(slide, "CONTROL-ELIGIBILITY BOUNDARY", { x: c2x, y: t0, w: c2w, h: 0.4, fontFace: t.fonts.body, fontSize: 11, color: p.muted, charSpacing: 1.5, bold: true });
  h.line(slide, MX, t0 + 0.45, RIGHT, t0 + 0.45, { color: p.muted, width: 1 });

  C.table.rows.forEach((row, i) => {
    const y = t0 + 0.6 + i * rowH;
    h.text(slide, row[0], { x: c1x, y, w: c1w, h: rowH, fontFace: t.fonts.body, fontSize: 15, bold: true, color: p.ink, valign: "middle" });
    h.text(slide, runs(t, p, row[1], { mono: true }).map((r) => ({ ...r, options: { ...r.options, fontSize: 14, fontFace: r.options.color === p.accent ? t.fonts.mono : t.fonts.body } })), { x: c2x, y, w: c2w, h: rowH, valign: "middle", lineSpacingMultiple: 1.05 });
    if (i < C.table.rows.length - 1) h.line(slide, MX, y + rowH, RIGHT, y + rowH, { color: p.hairline, width: 0.75 });
  });
  footer(h, slide, t, p, ctx.idx);
}

// ---- 5 · KM results (no card; thin gray divider anchors the stats) --------
function renderResults(h, slide, t, ctx) {
  const p = t.light;
  slide.background = { color: p.bg };
  const top = header(h, slide, t, p, C.results);

  const ox = MX + 1.0, oy = top + 0.55, pw = 7.0, ph = 3.15, xMax = C.results.xMax;
  const X = (v) => ox + (v / xMax) * pw, Y = (s) => oy + (1 - s) * ph;

  [0, 0.25, 0.5, 0.75, 1].forEach((s) => {
    h.line(slide, ox, Y(s), ox + pw, Y(s), { color: p.grid, width: 0.5 });
    h.text(slide, s === 0 ? "0" : s === 1 ? "1.0" : String(s).replace(/0$/, ""), { x: ox - 0.75, y: Y(s) - 0.13, w: 0.6, h: 0.26, fontFace: t.fonts.mono, fontSize: 9, color: p.muted, align: "right", valign: "middle" });
  });
  h.line(slide, ox, oy, ox, oy + ph, { color: p.muted, width: 1 });
  h.line(slide, ox, oy + ph, ox + pw, oy + ph, { color: p.muted, width: 1 });
  [0, 15, 30, 45, 60].forEach((v) => {
    h.line(slide, X(v), oy + ph, X(v), oy + ph + 0.08, { color: p.muted, width: 1 });
    h.text(slide, String(v), { x: X(v) - 0.3, y: oy + ph + 0.1, w: 0.6, h: 0.24, fontFace: t.fonts.mono, fontSize: 9, color: p.muted, align: "center" });
  });
  h.text(slide, "time maintained above s*  (s)", { x: ox, y: oy + ph + 0.4, w: pw, h: 0.26, fontFace: t.fonts.body, fontSize: 10, color: p.muted, align: "center" });
  h.text(slide, "fraction maintaining view", { x: ox - 0.95, y: oy - 0.42, w: 3, h: 0.26, fontFace: t.fonts.body, fontSize: 10, color: p.muted });

  const step = (pts, color, dash, width) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [t0, s0] = pts[i], [t1, s1] = pts[i + 1];
      h.line(slide, X(t0), Y(s0), X(t1), Y(s0), { color, width, dash });
      h.line(slide, X(t1), Y(s0), X(t1), Y(s1), { color, width, dash });
    }
  };
  step(C.results.pose, p.poseOnly, "dash", 1.75);
  step(C.results.integ, p.integrated, "solid", 2.5);

  const lx = ox + pw - 2.7, ly = oy + 0.15;
  h.line(slide, lx, ly + 0.1, lx + 0.4, ly + 0.1, { color: p.integrated, width: 2.5 });
  h.text(slide, "Integrated  (s → force)", { x: lx + 0.5, y: ly - 0.05, w: 2.3, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.ink, bold: true, valign: "middle" });
  h.line(slide, lx, ly + 0.42, lx + 0.4, ly + 0.42, { color: p.poseOnly, width: 1.75, dash: "dash" });
  h.text(slide, "Pose-only image feedback", { x: lx + 0.5, y: ly + 0.27, w: 2.3, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.muted, valign: "middle" });

  // thin gray vertical divider anchors the stat column (no card)
  const divX = ox + pw + 0.5;
  h.line(slide, divX, oy + 0.05, divX, oy + ph, { color: p.hairline, width: 1 });
  const sx = divX + 0.45;
  h.text(slide, "RMST difference to 60 s", { x: sx, y: oy + 0.35, w: RIGHT - sx, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.muted });
  h.text(slide, "+12.4 s", { x: sx, y: oy + 0.7, w: RIGHT - sx, h: 0.8, fontFace: t.fonts.mono, fontSize: 34, bold: true, color: p.accent, valign: "middle" });
  h.text(slide, "95% CI  4.1 – 20.7", { x: sx, y: oy + 1.55, w: RIGHT - sx, h: 0.3, fontFace: t.fonts.mono, fontSize: 12, color: p.ink });
  h.text(slide, "Hazard ratio  0.46", { x: sx, y: oy + 1.9, w: RIGHT - sx, h: 0.3, fontFace: t.fonts.mono, fontSize: 12, color: p.ink });
  h.text(slide, "✓ MMD gate cleared", { x: sx, y: oy + 2.3, w: RIGHT - sx, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.accent, bold: true });
  footer(h, slide, t, p, ctx.idx);
}

// ---- 6/7 · bullets + image ------------------------------------------------
function renderBulletsImage(h, slide, t, ctx, side) {
  const p = t.light;
  const data = side === "right" ? C.bulletsRight : C.bulletsLeft;
  slide.background = { color: p.bg };
  const top = header(h, slide, t, p, { kicker: data.kicker, title: data.title });

  const imgW = 4.5, imgH = 3.42, imgY = top + 0.85;
  const imgX = side === "right" ? RIGHT - imgW : MX;
  const bx = side === "right" ? MX : MX + imgW + 0.6;
  const bw = side === "right" ? imgX - 0.5 - MX : RIGHT - bx;

  slide.addImage({ data: ctx.figure, x: imgX, y: imgY, w: imgW, h: imgH });
  h.rect(slide, imgX, imgY, imgW, imgH, { line: p.hairline, lineW: 1 });
  h.text(slide, data.caption, { x: imgX, y: imgY + imgH + 0.12, w: imgW, h: 0.5, fontFace: t.fonts.body, fontSize: 11, italic: true, color: p.muted, valign: "top" });

  bullets(h, slide, t, p, bx, top + 0.85, bw, data.bullets, { step: 1.0, size: 19 });
  if (data.takeaway) takeaway(h, slide, t, p, bx, 6.5, bw, data.takeaway, 17);
  footer(h, slide, t, p, ctx.idx);
}

// ---- 8 · text-only bullets (tighter title-to-content; larger body) --------
function renderText(h, slide, t, ctx) {
  const p = t.light;
  slide.background = { color: p.bg };
  const top = header(h, slide, t, p, { kicker: C.text.kicker, title: C.text.title });
  bullets(h, slide, t, p, MX, top + 0.35, 9.8, C.text.bullets, { step: 0.92, size: 21 });
  takeaway(h, slide, t, p, MX, 6.5, 10, C.text.takeaway, 18);
  footer(h, slide, t, p, ctx.idx);
}

const RENDERERS = [
  renderTitle,
  renderDivider,
  renderDiagram,
  renderTable,
  renderResults,
  (h, s, t, c) => renderBulletsImage(h, s, t, c, "right"),
  (h, s, t, c) => renderBulletsImage(h, s, t, c, "left"),
  renderText,
];

module.exports = { helpers, makeEcho, RENDERERS };

// ---------------------------------------------------------------------------
// Sample-slide renderers, shared across all 5 themes.
//
// Content is identical for every theme; only the theme tokens differ, so the
// rasters are an apples-to-apples comparison. Five samples:
//   title · aim divider · system/control diagram · boundaries table · KM results
//
// Everything is hand-drawn from primitives (text / rect / line / arrow) so the
// "refined hairline" look is fully under our control rather than office-default.
// ---------------------------------------------------------------------------

const sharp = require("sharp");

const SLIDE = { W: 13.333, H: 7.5 };
const MX = 0.9; // left/right margin
const MY = 0.7; // top margin
const CONTENT_W = SLIDE.W - 2 * MX;

// Shared sample content (theme-independent) --------------------------------
const C = {
  title: {
    kicker: "PHD QUALIFYING EXAMINATION",
    org: "Rutgers Biomedical Engineering  ·  Spring 2026",
    line: "Closing the Loop in Robotic Echocardiography",
    sub: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
    presenter: "[Presenter Name]",
    advisor: "Advisor: [Advisor Name]",
  },
  divider: {
    num: "02",
    label: "AIM 2",
    title: "Closed-loop attainment of diagnostic-quality views",
    question:
      "Can image-guided force-pose control reliably and efficiently attain selected TTE views on a static phantom?",
  },
  diagram: {
    kicker: "ARCHITECTURE",
    title: "A single runtime signal closes the perception-control loop",
    caption: "Image-derived feedback and adaptive force-pose control as one acquisition loop.",
    boxes: [
      { t: "Acoustic window", s: "probe on chest wall", kind: "plain" },
      { t: "B-mode + estimator", s: "identity & adequacy heads", kind: "plain" },
      { t: "Runtime signal  s", s: "s = P(view) × adequacy", kind: "signal" },
      { t: "Controller", s: "bounded pose refine + force adapt", kind: "controller" },
      { t: "Collaborative arm", s: "pose & contact force", kind: "plain" },
    ],
    returnLabel: "probe pose & contact force  (physical loop)",
    integration: "integration:  low s modulates commanded force within the safety envelope",
  },
  table: {
    kicker: "AIM 1",
    title: "Control-eligibility boundaries qualify s before any loop consumes it",
    caption: "The signal is characterized as a sensor, not a label. Selected operating point feeds Aims 2 and 3.",
    head: ["PROPERTY", "CONTROL-ELIGIBILITY BOUNDARY"],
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
    caption: "Kaplan–Meier maintenance above s* at 10 mm peak-to-peak; integrated vs pose-only (representative sample data).",
    integ: [[0, 1], [8, 0.97], [15, 0.92], [22, 0.85], [30, 0.78], [38, 0.72], [46, 0.67], [54, 0.63], [60, 0.61]],
    pose: [[0, 1], [6, 0.9], [12, 0.78], [18, 0.66], [24, 0.55], [30, 0.46], [38, 0.38], [46, 0.31], [54, 0.27], [60, 0.25]],
    xMax: 60,
    stat: { big: "+12.4 s", label: "RMST difference to 60 s", ci: "95% CI  4.1 – 20.7", hr: "Hazard ratio  0.46", gate: "MMD gate cleared" },
  },
};

// Drawing helpers, bound to a pptx instance ---------------------------------
function helpers(pptx) {
  const L = pptx.ShapeType.line;
  const RECT = pptx.ShapeType.rect;
  const RRECT = pptx.ShapeType.roundRect;

  const text = (slide, str, o) =>
    slide.addText(str, { margin: 0, lineSpacingMultiple: 1.0, ...o });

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
    slide.addShape(L, {
      x: Math.min(xFrom, xTo), y, w: Math.abs(xTo - xFrom), h: 0.0001,
      line: { color: o.color || "000000", width: o.width || 1.25,
        [right ? "endArrowType" : "beginArrowType"]: "triangle" },
    });
  };

  const vArrow = (slide, x, yFrom, yTo, o = {}) => {
    const down = yTo >= yFrom;
    slide.addShape(L, {
      x, y: Math.min(yFrom, yTo), w: 0.0001, h: Math.abs(yTo - yFrom),
      line: { color: o.color || "000000", width: o.width || 1.25,
        [down ? "endArrowType" : "beginArrowType"]: "triangle" },
    });
  };

  return { text, rect, line, hArrow, vArrow };
}

// Procedural B-mode backdrop for dark dividers ------------------------------
async function makeEchoTexture() {
  const W = 1280, H = 720;
  const data = Buffer.alloc(W * H);
  const gw = 80, gh = 46;
  const grid = new Float64Array(gw * gh);
  for (let i = 0; i < grid.length; i++) grid[i] = Math.random();

  const apexX = W * 0.5, apexY = -H * 0.1;
  const half = Math.PI * 0.3, rMax = H * 1.25, rMin = H * 0.06;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const gx = (x / W) * (gw - 1), gy = (y / H) * (gh - 1);
      const x0 = Math.floor(gx), y0 = Math.floor(gy);
      const x1 = Math.min(x0 + 1, gw - 1), y1 = Math.min(y0 + 1, gh - 1);
      const fx = gx - x0, fy = gy - y0;
      const coarse =
        grid[y0 * gw + x0] * (1 - fx) * (1 - fy) + grid[y0 * gw + x1] * fx * (1 - fy) +
        grid[y1 * gw + x0] * (1 - fx) * fy + grid[y1 * gw + x1] * fx * fy;
      let v = 0.55 * coarse + 0.45 * Math.random();

      const dx = x - apexX, dy = y - apexY;
      const r = Math.hypot(dx, dy), ang = Math.atan2(dx, dy);
      let m = 0;
      if (Math.abs(ang) <= half && r >= rMin && r <= rMax) {
        const angF = 1 - Math.pow(Math.abs(ang) / half, 2.2);
        const depth = 1 - r / rMax;
        m = Math.max(0, angF) * Math.pow(Math.max(0, depth), 0.8);
      }
      data[y * W + x] = Math.round(Math.min(1, v * m * 1.5) * 175);
    }
  }
  const png = await sharp(data, { raw: { width: W, height: H, channels: 1 } })
    .blur(0.7).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

// Shared chrome ------------------------------------------------------------
function titleBlock(h, slide, t, p, { kicker, title, caption }) {
  h.text(slide, kicker, {
    x: MX, y: MY, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 12,
    color: p.accent, charSpacing: 2, bold: true,
  });
  h.text(slide, title, {
    x: MX, y: MY + 0.36, w: CONTENT_W, h: 0.9, fontFace: t.fonts.head, fontSize: 26,
    bold: t.fonts.headBold, color: p.ink, valign: "top",
  });
  h.line(slide, MX, MY + 1.28, MX + 1.6, MY + 1.28, { color: p.accent, width: 2 });
  if (caption)
    h.text(slide, caption, {
      x: MX, y: MY + 1.4, w: CONTENT_W, h: 0.4, fontFace: t.fonts.body, fontSize: 13,
      italic: true, color: p.muted, valign: "top",
    });
}

function footer(h, slide, t, p, type) {
  h.line(slide, MX, SLIDE.H - 0.5, SLIDE.W - MX, SLIDE.H - 0.5, { color: p.hairline, width: 0.75 });
  const o = { y: SLIDE.H - 0.42, h: 0.25, fontFace: t.fonts.body, fontSize: 9, color: p.muted, valign: "middle" };
  h.text(slide, `Theme ${t.key} · ${t.name}`, { ...o, x: MX, w: 4, align: "left" });
  h.text(slide, type, { ...o, x: MX, w: CONTENT_W, align: "center" });
  h.text(slide, t.fork, { ...o, x: SLIDE.W - MX - 5, w: 5, align: "right" });
}

// 1 · Title ----------------------------------------------------------------
function renderTitle(h, slide, t, ctx) {
  const p = t.palette;
  slide.background = { color: p.bg };
  h.text(slide, C.title.kicker, {
    x: MX, y: 2.0, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 13,
    color: p.accent, charSpacing: 2.5, bold: true,
  });
  h.text(slide, C.title.org, {
    x: MX, y: 2.34, w: CONTENT_W, h: 0.3, fontFace: t.fonts.body, fontSize: 12, color: p.muted,
  });
  h.text(slide, C.title.line, {
    x: MX, y: 2.95, w: CONTENT_W, h: 1.5, fontFace: t.fonts.head, fontSize: 42,
    bold: t.fonts.headBold, color: p.ink, valign: "top",
  });
  h.line(slide, MX, 4.35, MX + 2.0, 4.35, { color: p.accent, width: 2.5 });
  h.text(slide, C.title.sub, {
    x: MX, y: 4.5, w: CONTENT_W - 1.5, h: 0.9, fontFace: t.fonts.body, fontSize: 18,
    color: p.muted, valign: "top",
  });
  h.text(slide, [
    { text: C.title.presenter + "    ", options: { color: p.ink, bold: true } },
    { text: C.title.advisor, options: { color: p.muted } },
  ], { x: MX, y: 6.3, w: CONTENT_W, h: 0.4, fontFace: t.fonts.body, fontSize: 14 });
  footer(h, slide, t, p, "Title");
}

// 2 · Aim divider ----------------------------------------------------------
async function renderDivider(h, slide, t, ctx) {
  const dark = !!t.dividerPalette || (t.echoDivider && isDark(t.palette.bg));
  const p = t.dividerPalette || t.palette;
  slide.background = { color: p.bg };

  if (t.echoDivider && ctx.echo) {
    slide.addImage({ data: ctx.echo, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H, sizing: { type: "cover", w: SLIDE.W, h: SLIDE.H } });
    h.rect(slide, 0, 0, SLIDE.W, SLIDE.H, { fill: p.bg, line: null });
    // re-apply texture at partial opacity via a transparent scrim look:
    slide.addImage({ data: ctx.echo, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H, transparency: 55 });
  }

  // big faint aim numeral
  h.text(slide, C.divider.num, {
    x: SLIDE.W - 5.0, y: 0.6, w: 4.4, h: 4.4, fontFace: t.fonts.head, fontSize: 200,
    bold: t.fonts.headBold, color: p.accentSoft, align: "right", valign: "top",
  });
  h.text(slide, C.divider.label, {
    x: MX, y: 2.5, w: 6, h: 0.4, fontFace: t.fonts.body, fontSize: 16,
    color: p.accent, charSpacing: 3, bold: true,
  });
  h.line(slide, MX, 3.0, MX + 1.4, 3.0, { color: p.accent, width: 2.5 });
  h.text(slide, C.divider.title, {
    x: MX, y: 3.2, w: 9.5, h: 1.3, fontFace: t.fonts.head, fontSize: 32,
    bold: t.fonts.headBold, color: p.ink, valign: "top",
  });
  h.text(slide, C.divider.question, {
    x: MX, y: 4.7, w: 8.6, h: 1.0, fontFace: t.fonts.body, fontSize: 17,
    italic: true, color: p.muted, valign: "top",
  });
  footer(h, slide, t, p, "Aim divider");
}

// 3 · System / control diagram ---------------------------------------------
function renderDiagram(h, slide, t, ctx) {
  const p = t.palette;
  slide.background = { color: p.bg };
  titleBlock(h, slide, t, p, C.diagram);

  const n = C.diagram.boxes.length;
  const gap = 0.42, boxW = (CONTENT_W - (n - 1) * gap) / n, boxH = 1.35;
  const boxY = 2.75;
  const centers = [];

  C.diagram.boxes.forEach((b, i) => {
    const x = MX + i * (boxW + gap);
    const cx = x + boxW / 2;
    centers.push(cx);
    const signal = b.kind === "signal";
    const controller = b.kind === "controller";
    h.rect(slide, x, boxY, boxW, boxH, {
      round: true, radius: 0.07,
      fill: signal ? p.accentSoft : p.panel,
      line: signal || controller ? p.accent : p.hairline,
      lineW: signal || controller ? 2 : 1,
    });
    h.text(slide, [
      { text: b.t + "\n", options: { fontFace: t.fonts.head, fontSize: 13, bold: t.fonts.headBold, color: signal ? p.accent : p.ink } },
      { text: b.s, options: { fontFace: b.kind === "signal" ? t.fonts.mono : t.fonts.body, fontSize: 9.5, color: signal ? p.accent : p.muted } },
    ], { x: x + 0.1, y: boxY + 0.1, w: boxW - 0.2, h: boxH - 0.2, align: "center", valign: "middle", lineSpacingMultiple: 1.15 });

    if (i < n - 1) {
      const nx = MX + (i + 1) * (boxW + gap);
      h.hArrow(slide, x + boxW + 0.04, nx - 0.04, boxY + boxH / 2, { color: p.muted, width: 1.5 });
    }
  });

  // integration annotation over the controller box
  const ctrlIdx = C.diagram.boxes.findIndex((b) => b.kind === "controller");
  h.text(slide, C.diagram.integration, {
    x: centers[ctrlIdx] - 3.0, y: boxY - 0.62, w: 6.0, h: 0.5, fontFace: t.fonts.body,
    fontSize: 11, italic: true, color: p.accent, align: "center", valign: "bottom",
  });

  // closed feedback loop along the bottom
  const retY = boxY + boxH + 1.0;
  const last = centers[n - 1], first = centers[0];
  h.vArrow(slide, last, boxY + boxH, retY, { color: p.muted, width: 1.5, down: true });
  h.line(slide, last, retY, first, retY, { color: p.muted, width: 1.5 });
  h.vArrow(slide, first, retY, boxY + boxH, { color: p.muted, width: 1.5 });
  h.text(slide, C.diagram.returnLabel, {
    x: first, y: retY + 0.06, w: last - first, h: 0.35, fontFace: t.fonts.body, fontSize: 11,
    color: p.muted, align: "center", valign: "top",
  });

  footer(h, slide, t, p, "System diagram");
}

// 4 · Boundaries table -----------------------------------------------------
function renderTable(h, slide, t, ctx) {
  const p = t.palette;
  slide.background = { color: p.bg };
  titleBlock(h, slide, t, p, C.table);

  const top = 2.7;
  const c1x = MX, c1w = 3.6, c2x = MX + 3.9, c2w = SLIDE.W - MX - (MX + 3.9);
  const rowH = 0.95;

  // header
  h.text(slide, C.table.head[0], { x: c1x, y: top, w: c1w, h: 0.4, fontFace: t.fonts.body, fontSize: 11, color: p.muted, charSpacing: 1.5, bold: true });
  h.text(slide, C.table.head[1], { x: c2x, y: top, w: c2w, h: 0.4, fontFace: t.fonts.body, fontSize: 11, color: p.muted, charSpacing: 1.5, bold: true });
  h.line(slide, MX, top + 0.45, SLIDE.W - MX, top + 0.45, { color: p.accent, width: 1.75 });

  C.table.rows.forEach((row, i) => {
    const y = top + 0.6 + i * rowH;
    h.text(slide, row[0], {
      x: c1x, y, w: c1w, h: rowH, fontFace: t.fonts.head, fontSize: 15,
      bold: t.fonts.headBold, color: p.ink, valign: "middle",
    });
    const runs = row[1].map(([txt, mono]) => ({
      text: txt,
      options: mono
        ? { fontFace: t.fonts.mono, color: p.accent, bold: true, fontSize: 14 }
        : { fontFace: t.fonts.body, color: p.ink, fontSize: 14 },
    }));
    h.text(slide, runs, { x: c2x, y, w: c2w, h: rowH, valign: "middle", lineSpacingMultiple: 1.05 });
    if (i < C.table.rows.length - 1)
      h.line(slide, MX, y + rowH, SLIDE.W - MX, y + rowH, { color: p.hairline, width: 0.75 });
  });

  footer(h, slide, t, p, "Boundaries table");
}

// 5 · KM-style results -----------------------------------------------------
function renderResults(h, slide, t, ctx) {
  const p = t.palette;
  slide.background = { color: p.bg };
  titleBlock(h, slide, t, p, C.results);

  const ox = MX + 1.0, oy = 2.95, pw = 7.0, ph = 3.3, xMax = C.results.xMax;
  const X = (tt) => ox + (tt / xMax) * pw;
  const Y = (s) => oy + (1 - s) * ph;

  // gridlines + y ticks
  [0, 0.25, 0.5, 0.75, 1].forEach((s) => {
    h.line(slide, ox, Y(s), ox + pw, Y(s), { color: p.grid, width: 0.5 });
    h.text(slide, s === 0 ? "0" : s === 1 ? "1.0" : s.toFixed(2).replace(/0$/, ""), {
      x: ox - 0.75, y: Y(s) - 0.13, w: 0.6, h: 0.26, fontFace: t.fonts.mono, fontSize: 9,
      color: p.muted, align: "right", valign: "middle",
    });
  });
  // axes
  h.line(slide, ox, oy, ox, oy + ph, { color: p.muted, width: 1 });
  h.line(slide, ox, oy + ph, ox + pw, oy + ph, { color: p.muted, width: 1 });
  // x ticks
  [0, 15, 30, 45, 60].forEach((tt) => {
    h.line(slide, X(tt), oy + ph, X(tt), oy + ph + 0.08, { color: p.muted, width: 1 });
    h.text(slide, String(tt), { x: X(tt) - 0.3, y: oy + ph + 0.1, w: 0.6, h: 0.24, fontFace: t.fonts.mono, fontSize: 9, color: p.muted, align: "center" });
  });
  h.text(slide, "time maintained above s*  (s)", { x: ox, y: oy + ph + 0.4, w: pw, h: 0.26, fontFace: t.fonts.body, fontSize: 10, color: p.muted, align: "center" });
  h.text(slide, "fraction maintaining view", { x: ox - 0.95, y: oy - 0.45, w: 3, h: 0.26, fontFace: t.fonts.body, fontSize: 10, color: p.muted, align: "left" });

  const step = (pts, color, dash, width) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [t0, s0] = pts[i], [t1, s1] = pts[i + 1];
      h.line(slide, X(t0), Y(s0), X(t1), Y(s0), { color, width, dash });
      h.line(slide, X(t1), Y(s0), X(t1), Y(s1), { color, width, dash });
    }
  };
  step(C.results.pose, p.poseOnly, "dash", 1.75);
  step(C.results.integ, p.integrated, "solid", 2.5);

  // legend
  const lx = ox + pw - 2.7, ly = oy + 0.15;
  h.line(slide, lx, ly + 0.1, lx + 0.4, ly + 0.1, { color: p.integrated, width: 2.5 });
  h.text(slide, "Integrated  (s → force)", { x: lx + 0.5, y: ly - 0.05, w: 2.3, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.ink, bold: true, valign: "middle" });
  h.line(slide, lx, ly + 0.42, lx + 0.4, ly + 0.42, { color: p.poseOnly, width: 1.75, dash: "dash" });
  h.text(slide, "Pose-only image feedback", { x: lx + 0.5, y: ly + 0.27, w: 2.3, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.muted, valign: "middle" });

  // stat callout (right column)
  const sx = ox + pw + 0.55, sw = SLIDE.W - MX - (ox + pw + 0.55);
  h.rect(slide, sx, oy + 0.1, sw, 2.85, { round: true, radius: 0.06, fill: p.panel, line: p.hairline, lineW: 1 });
  const s = C.results.stat;
  h.text(slide, s.label, { x: sx + 0.25, y: oy + 0.35, w: sw - 0.5, h: 0.5, fontFace: t.fonts.body, fontSize: 11, color: p.muted, valign: "top" });
  h.text(slide, s.big, { x: sx + 0.25, y: oy + 0.75, w: sw - 0.5, h: 0.8, fontFace: t.fonts.mono, fontSize: 34, bold: true, color: p.accent, valign: "middle" });
  h.text(slide, s.ci, { x: sx + 0.25, y: oy + 1.6, w: sw - 0.5, h: 0.3, fontFace: t.fonts.mono, fontSize: 12, color: p.ink });
  h.line(slide, sx + 0.25, oy + 2.0, sx + sw - 0.25, oy + 2.0, { color: p.hairline, width: 0.75 });
  h.text(slide, s.hr, { x: sx + 0.25, y: oy + 2.12, w: sw - 0.5, h: 0.3, fontFace: t.fonts.mono, fontSize: 12, color: p.ink });
  h.text(slide, "✓ " + s.gate, { x: sx + 0.25, y: oy + 2.46, w: sw - 0.5, h: 0.3, fontFace: t.fonts.body, fontSize: 11, color: p.accent, bold: true });

  footer(h, slide, t, p, "Results (KM)");
}

function isDark(hex) {
  const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

const RENDERERS = [renderTitle, renderDivider, renderDiagram, renderTable, renderResults];

module.exports = { helpers, makeEchoTexture, RENDERERS };

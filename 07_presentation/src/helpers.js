const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");
const { PALETTE, FONTS, SLIDE, TYPE, COMPONENTS, FOOTER_LEFT } = require("./theme");

// pptxgenjs collapses a shape with a zero-size bounding box, so a perfectly
// horizontal/vertical line needs a tiny non-zero extent on its flat axis. This
// is an engine quirk-guard, not a design token, so it stays a private local.
const MIN_LINE_DIMENSION = 0.001;

// Rich-text run builder encoding the E-Minimal accent convention. Each pair is
// [text, isAccent]: accent spans render in semantic cobalt + bold, neutral
// spans in ink. opts.mono routes accent spans through the mono face (the signal
// s and code-like tokens); opts.color overrides the neutral color;
// opts.accentOpts / opts.inkOpts merge extra per-run options (e.g. fontSize).
// Pure and instance-free: returns an array of pptxgenjs run objects for
// slide.addText (or the text() helper). Accent stays the locked cobalt by
// design; vary it only via accentOpts when a span genuinely needs it.
function runs(pairs, opts = {}) {
  return pairs.map(([txt, accent]) => ({
    text: txt,
    options: accent
      ? { fontFace: opts.mono ? FONTS.mono : FONTS.body, color: PALETTE.accent, bold: true, ...opts.accentOpts }
      : { fontFace: FONTS.body, color: opts.color ?? PALETTE.ink, ...opts.inkOpts },
  }));
}

// Helpers are created per-build and bound to the active pptx instance, so
// shape helpers can reach `pptx.ShapeType` (which lives on the instance, not
// statically). Slide modules receive these as `ctx.h`.
function makeHelpers(pptx) {
  // Draw a straight line between two points. pptxgenjs positions lines by a
  // bounding box plus flip flags, so this wraps that math into (x1,y1)->(x2,y2).
  function addLine(slide, x1, y1, x2, y2, opts = {}) {
    const x = Math.min(x1, x2);
    const y = Math.min(y1, y2);
    const w = Math.max(Math.abs(x2 - x1), MIN_LINE_DIMENSION);
    const h = Math.max(Math.abs(y2 - y1), MIN_LINE_DIMENSION);
    slide.addShape(pptx.ShapeType.line, {
      x, y, w, h,
      flipH: x2 < x1,
      flipV: y2 < y1,
      line: {
        color: opts.color ?? PALETTE.hairline,
        width: opts.width ?? COMPONENTS.line.width,
        transparency: opts.transparency ?? 0,
        dashType: opts.dashType ?? "solid",
      },
    });
  }

  // Arrow-headed connectors, sharing addLine's defaults (hairline color,
  // COMPONENTS.line width, MIN_LINE_DIMENSION on the flat axis). The head sits
  // on the leading end (right for hArrow when xTo >= xFrom; down for vArrow when
  // yTo >= yFrom). opts: color, width, dashType, arrow (head type).
  function hArrow(slide, xFrom, xTo, y, opts = {}) {
    const pointsRight = xTo >= xFrom;
    slide.addShape(pptx.ShapeType.line, {
      x: Math.min(xFrom, xTo), y,
      w: Math.max(Math.abs(xTo - xFrom), MIN_LINE_DIMENSION), h: MIN_LINE_DIMENSION,
      line: {
        color: opts.color ?? PALETTE.hairline,
        width: opts.width ?? COMPONENTS.line.width,
        dashType: opts.dashType ?? "solid",
        [pointsRight ? "endArrowType" : "beginArrowType"]: opts.arrow ?? "triangle",
      },
    });
  }

  function vArrow(slide, x, yFrom, yTo, opts = {}) {
    const pointsDown = yTo >= yFrom;
    slide.addShape(pptx.ShapeType.line, {
      x, y: Math.min(yFrom, yTo),
      w: MIN_LINE_DIMENSION, h: Math.max(Math.abs(yTo - yFrom), MIN_LINE_DIMENSION),
      line: {
        color: opts.color ?? PALETTE.hairline,
        width: opts.width ?? COMPONENTS.line.width,
        dashType: opts.dashType ?? "solid",
        [pointsDown ? "endArrowType" : "beginArrowType"]: opts.arrow ?? "triangle",
      },
    });
  }

  // Recolor a lucide-static SVG icon and rasterize it to a PNG data URI.
  // pptxgenjs embeds raster images reliably; SVG support is patchier, so we
  // pre-render through sharp. Returns a data: URI usable in slide.addImage.
  async function rasterizeIcon(name, colorHex = PALETTE.accent, sizePx = COMPONENTS.icon.sizePx) {
    // Resolve the package root from its manifest rather than hardcoding a
    // node_modules path, so this survives hoisting / non-local installs.
    const iconsDir = path.join(path.dirname(require.resolve("lucide-static/package.json")), "icons");
    const raw = await fs.readFile(path.join(iconsDir, `${name}.svg`), "utf8");
    const colored = raw.replace(/stroke="currentColor"/g, `stroke="#${colorHex}"`);
    const png = await sharp(Buffer.from(colored), { density: COMPONENTS.icon.density })
      // contain preserves aspect for non-square art (square Lucide icons are
      // unaffected); the letterbox stays transparent in the PNG.
      .resize(sizePx, sizePx, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }

  // Content-slide header in the locked E-Minimal style: a muted kicker over an
  // Optima title, with NO accent underline. Geometry defaults come from
  // COMPONENTS.title; callers may override per slide via opts:
  //   kicker    optional muted kicker line
  //   caption   optional muted italic caption below the title
  //   subtitle  back-compat alias for caption (caption wins if both are set)
  //   titleH    title text-box height (e.g. taller for a long two-line title)
  //   titleSize title font size (defaults to TYPE.contentTitle)
  // Returns the y where slide content should begin: below the title block, or
  // below the caption when present, so callers pick their own content gap.
  function addTitle(slide, text, opts = {}) {
    const T = COMPONENTS.title;
    const { kicker } = opts;
    const caption = opts.caption ?? opts.subtitle;
    const w = SLIDE.W - 2 * SLIDE.marginX;

    if (kicker) {
      slide.addText(kicker.toUpperCase(), {
        x: SLIDE.marginX, y: SLIDE.marginY, w, h: T.kickerH,
        fontFace: FONTS.body, fontSize: TYPE.kicker, bold: true,
        color: PALETTE.muted, charSpacing: T.kickerSpacing, margin: 0,
      });
    }

    slide.addText(text, {
      x: SLIDE.marginX, y: SLIDE.marginY + (kicker ? T.kickerGap : 0), w,
      h: opts.titleH ?? T.titleH,
      fontFace: FONTS.header, fontSize: opts.titleSize ?? TYPE.contentTitle, bold: true,
      color: PALETTE.ink, valign: "top", margin: 0,
    });

    const captionY = SLIDE.marginY + (kicker ? T.captionOffsetKicker : T.captionOffsetNoKicker);
    if (caption) {
      slide.addText(caption, {
        x: SLIDE.marginX, y: captionY, w, h: T.captionH,
        fontFace: FONTS.body, fontSize: TYPE.caption, italic: true,
        color: PALETTE.muted, valign: "top", margin: 0,
      });
    }

    return caption ? captionY + T.captionH : captionY;
  }

  // Subtle footer: name + dept (left), optional slide number (right). Muted,
  // no rule. Title/divider slides typically omit the left text or the footer.
  // Geometry defaults come from COMPONENTS.footer. Two call forms, both valid:
  //   addFooter(slide, leftText, rightText)               positional (back-compat)
  //   addFooter(slide, { left, right, leftW, numW, color }) opts object
  // In either form, omitting/undefined left falls back to FOOTER_LEFT; pass
  // left: null (or "") to suppress it. `color` overrides the muted default so
  // dark-surface archetypes (aim dividers) can render a readable footer.
  function addFooter(slide, leftOrOpts, rightText) {
    const F = COMPONENTS.footer;
    const opts = (leftOrOpts !== null && typeof leftOrOpts === "object")
      ? leftOrOpts
      : { left: leftOrOpts, right: rightText };
    const left = opts.left !== undefined ? opts.left : FOOTER_LEFT;
    const right = opts.right;
    const leftW = opts.leftW ?? F.leftW;
    const numW = opts.numW ?? F.numW;

    const base = {
      y: SLIDE.H - F.bottomOffset, h: F.height,
      fontFace: FONTS.body, fontSize: TYPE.footer,
      color: opts.color ?? PALETTE.muted, margin: 0, valign: "middle",
    };
    if (left) {
      slide.addText(left, { ...base, x: SLIDE.marginX, w: leftW, align: "left" });
    }
    if (right != null) {
      slide.addText(String(right), {
        ...base, x: SLIDE.W - SLIDE.marginX - numW, w: numW, align: "right",
      });
    }
  }

  // Thin wrapper over slide.addText applying the deck's one universal default
  // (zero box margin). Every other option passes straight through, so this
  // never hides raw pptxgenjs behavior; it only removes the repeated
  // `margin: 0`. Accepts a string or a run array (e.g. from runs()).
  function text(slide, content, opts = {}) {
    return slide.addText(content, { margin: 0, ...opts });
  }

  // Low-level rectangle primitive (content-agnostic). opts: fill (hex), line
  // (hex) + lineW, round (bool) + radius. Omitted fill/line render as none.
  function rect(slide, x, y, w, h, opts = {}) {
    return slide.addShape(opts.round ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, {
      x, y, w, h,
      fill: opts.fill ? { color: opts.fill } : { type: "none" },
      line: opts.line ? { color: opts.line, width: opts.lineW ?? 1 } : { type: "none" },
      ...(opts.round ? { rectRadius: opts.radius ?? 0.06 } : {}),
    });
  }

  // E-Minimal bullet list: a small muted square tick + body text per item, no
  // cards. Each item is a plain string OR a runs()-style pairs array (so accent
  // spans work inline). step (vertical pitch) and size (font) are per-call;
  // remaining geometry comes from COMPONENTS.bullet. Returns the y below the
  // last item, so a caller can place a takeaway beneath it.
  function bullets(slide, x, y, w, items, opts = {}) {
    const B = COMPONENTS.bullet;
    const step = opts.step ?? B.step;
    const size = opts.size ?? B.size;
    items.forEach((item, i) => {
      const yy = y + i * step;
      const pairs = typeof item === "string" ? [[item, 0]] : item;
      rect(slide, x, yy + size / 200, B.tick, B.tick, { fill: PALETTE.muted });
      text(slide, runs(pairs), {
        x: x + B.indent, y: yy, w: w - B.indent, h: step,
        fontFace: FONTS.body, fontSize: size, valign: "top", lineSpacingMultiple: B.lineSpacing,
      });
    });
    return y + items.length * step;
  }

  // Opt-in slide takeaway: a muted "Takeaway:" label followed by a sentence
  // whose key phrase is accented (pairs => runs()). size/label are per-call;
  // box height comes from COMPONENTS.takeaway. Returns the y below the line.
  function takeaway(slide, x, y, w, pairs, opts = {}) {
    const T = COMPONENTS.takeaway;
    text(slide, [
      { text: opts.label ?? T.label, options: { fontFace: FONTS.body, color: PALETTE.muted, bold: true } },
      ...runs(pairs),
    ], { x, y, w, h: T.height, fontFace: FONTS.body, fontSize: opts.size ?? T.size, valign: "middle" });
    return y + T.height;
  }

  // Image with a thin E-Minimal hairline frame, plus an optional caption below.
  // Kept small and generic: the caption is opt-in and is the only mildly
  // layout-ish part. opts: frameColor, frameW, caption (string or runs),
  // captionGap, captionH, imageOpts (extra slide.addImage options). Returns the
  // y below the image (or below the caption when present).
  function framedImage(slide, data, x, y, w, h, opts = {}) {
    slide.addImage({ data, x, y, w, h, ...opts.imageOpts });
    rect(slide, x, y, w, h, { line: opts.frameColor ?? PALETTE.hairline, lineW: opts.frameW ?? 1 });
    if (!opts.caption) return y + h;
    const gap = opts.captionGap ?? 0.12;
    const ch = opts.captionH ?? 0.5;
    text(slide, opts.caption, {
      x, y: y + h + gap, w, h: ch,
      fontFace: FONTS.body, fontSize: TYPE.caption, italic: true, color: PALETTE.muted, valign: "top",
    });
    return y + h + gap + ch;
  }

  return {
    addLine, hArrow, vArrow, rasterizeIcon, addTitle, addFooter,
    runs, text, rect, bullets, takeaway, framedImage,
  };
}

module.exports = { makeHelpers };

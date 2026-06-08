const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");
const { PALETTE, FONTS, SLIDE, TYPE, COMPONENTS, FOOTER_LEFT } = require("./theme");

// pptxgenjs collapses a shape with a zero-size bounding box, so a perfectly
// horizontal/vertical line needs a tiny non-zero extent on its flat axis. This
// is an engine quirk-guard, not a design token, so it stays a private local.
const MIN_LINE_DIMENSION = 0.001;

/**
 * Build a pptxgenjs rich-text run array encoding the E-Minimal accent
 * convention: accent spans render bold in semantic cobalt, neutral spans in
 * ink. Pure (no pptx instance needed).
 *
 * @param {Array<[string, boolean]>} pairs - [text, isAccent] per run.
 * @param {object} [opts]
 * @param {boolean} [opts.mono] - route accent spans through the mono face (signal s, code-like tokens).
 * @param {string} [opts.color] - override the neutral-span color.
 * @param {object} [opts.accentOpts] - extra options merged into each accent run.
 * @param {object} [opts.inkOpts] - extra options merged into each neutral run.
 * @returns {Array<object>} run objects for slide.addText (or text()).
 */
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

  // Arrow-headed connectors sharing addLine's defaults. The head sits on the
  // leading end: right for hArrow when xTo >= xFrom, down for vArrow when
  // yTo >= yFrom. opts: color, width, dashType, arrow (head type).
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
  // pptxgenjs embeds rasters reliably but SVG support is patchier, so we
  // pre-render through sharp. Returns a data: URI for slide.addImage.
  async function rasterizeIcon(name, colorHex = PALETTE.accent, sizePx = COMPONENTS.icon.sizePx, strokeWidth) {
    // Resolve the package root from its manifest rather than a hardcoded
    // node_modules path, so this survives hoisting / non-local installs.
    const iconsDir = path.join(path.dirname(require.resolve("lucide-static/package.json")), "icons");
    const raw = await fs.readFile(path.join(iconsDir, `${name}.svg`), "utf8");
    let colored = raw.replace(/stroke="currentColor"/g, `stroke="#${colorHex}"`);
    // lucide ships stroke-width="2" in a 24-unit viewBox, heavier than the
    // thinner-stroked project assets; let a caller thin it to match alongside.
    if (strokeWidth != null) colored = colored.replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`);
    const png = await sharp(Buffer.from(colored), { density: COMPONENTS.icon.density })
      // contain preserves aspect for non-square art; the letterbox stays transparent.
      .resize(sizePx, sizePx, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }

  // Rasterize a raw inline SVG string to a PNG data URI at its authored size
  // (no recolor, no square letterbox — unlike rasterizeAsset). For vector
  // overlays composed inline, e.g. curved loop connectors the straight
  // hArrow/vArrow helpers can't draw. Author the SVG with explicit width/height
  // attrs; `density` sets the supersample factor (144 = 2x of the deck's
  // 72pt-per-inch grid, for crisp lines). Returns a data: URI for addImage.
  async function rasterizeSvgString(svg, density = 144) {
    const png = await sharp(Buffer.from(svg), { density }).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }

  // Recolor and rasterize a project SVG asset (not a lucide icon). Project art
  // carries its drawing in fill="currentColor" or stroke="currentColor"; both
  // are swapped to colorHex, so the same glyph can render at ink or muted weight
  // for a grayscale emphasis story. `assetPath` is relative to the deck's
  // assets/ directory (an absolute path is used as-is). Returns a data: URI.
  async function rasterizeAsset(assetPath, colorHex = PALETTE.ink, sizePx = COMPONENTS.icon.sizePx) {
    const file = path.isAbsolute(assetPath) ? assetPath : path.join(__dirname, "..", "assets", assetPath);
    const raw = await fs.readFile(file, "utf8");
    const colored = raw.replace(/(stroke|fill)="currentColor"/g, `$1="#${colorHex}"`);
    const png = await sharp(Buffer.from(colored), { density: COMPONENTS.icon.density })
      // contain preserves aspect for non-square art; the letterbox stays transparent.
      .resize(sizePx, sizePx, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }

  /**
   * Content-slide header in the locked E-Minimal style: a muted kicker over an
   * Optima title, no accent underline. Geometry defaults come from
   * COMPONENTS.title.
   *
   * @param {object} [opts]
   * @param {string} [opts.kicker] - muted kicker line above the title.
   * @param {string} [opts.caption] - muted italic caption below the title.
   * @param {number} [opts.titleH] - title box height (taller for a long two-line title).
   * @param {number} [opts.titleSize] - title font size (default TYPE.contentTitle).
   * @returns {number} y where slide content should begin (below the caption when present).
   */
  function addTitle(slide, text, opts = {}) {
    const T = COMPONENTS.title;
    const { kicker, caption } = opts;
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

  /**
   * Subtle footer: name + dept (left), optional section label (center), optional
   * slide number (right). Muted, no rule. The center slot carries the deck-wide
   * section label (e.g. "Background & Significance") so the section the slide
   * belongs to reads without spending a title kicker; it is rendered uppercased
   * and letter-spaced, matching the deck's other all-caps labels (kicker,
   * divider eyebrow). Geometry defaults come from COMPONENTS.footer.
   *
   * @param {object} [opts]
   * @param {string|null} [opts.left] - left text; omit for FOOTER_LEFT, pass null/"" to suppress.
   * @param {string} [opts.center] - section label; uppercased here. Omit to suppress.
   * @param {string|number} [opts.right] - right text (e.g. slide number); omit to suppress.
   * @param {number} [opts.leftW] - left text-box width.
   * @param {number} [opts.numW] - right (slide-number) column width.
   * @param {string} [opts.color] - override the muted default (readable footer on dark dividers).
   */
  function addFooter(slide, opts = {}) {
    const F = COMPONENTS.footer;
    const left = opts.left !== undefined ? opts.left : FOOTER_LEFT;
    const center = opts.center;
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
    if (center) {
      slide.addText(center.toUpperCase(), {
        ...base, x: SLIDE.marginX, w: SLIDE.W - 2 * SLIDE.marginX, align: "center",
        charSpacing: F.centerSpacing,
      });
    }
    if (right != null) {
      slide.addText(String(right), {
        ...base, x: SLIDE.W - SLIDE.marginX - numW, w: numW, align: "right",
      });
    }
  }

  // Thin wrapper over slide.addText applying the deck's one universal default
  // (margin: 0). All other options pass through. Accepts a string or run array.
  function text(slide, content, opts = {}) {
    return slide.addText(content, { margin: 0, ...opts });
  }

  // Low-level rectangle primitive (content-agnostic). opts: fill (hex), line
  // (hex) + lineW, round (bool) + radius. Omitted fill/line render as none.
  // (No shadow option on purpose: pptxgenjs shape shadows abort LibreOffice's
  // PDF export on dense slides; bake elevation into a raster overlay instead.)
  function rect(slide, x, y, w, h, opts = {}) {
    const R = COMPONENTS.rect;
    return slide.addShape(opts.round ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, {
      x, y, w, h,
      fill: opts.fill ? { color: opts.fill } : { type: "none" },
      line: opts.line ? { color: opts.line, width: opts.lineW ?? R.lineW } : { type: "none" },
      ...(opts.round ? { rectRadius: opts.radius ?? R.radius } : {}),
    });
  }

  // E-Minimal bullet list: a muted square tick + body text per item (no cards).
  // Each item is a string or a runs()-style pairs array. step/size are per-call;
  // the rest comes from COMPONENTS.bullet. Returns the y below the last item.
  function bullets(slide, x, y, w, items, opts = {}) {
    const B = COMPONENTS.bullet;
    const step = opts.step ?? B.step;
    const size = opts.size ?? B.size;
    items.forEach((item, i) => {
      const yy = y + i * step;
      const pairs = typeof item === "string" ? [[item, 0]] : item;
      // size/200 nudges the tick down onto the text's optical baseline.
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
  // opts: frameColor, frameW, caption (string or runs), captionGap, captionH,
  // imageOpts (extra slide.addImage options). Returns the y below image/caption.
  function framedImage(slide, data, x, y, w, h, opts = {}) {
    const FI = COMPONENTS.framedImage;
    slide.addImage({ data, x, y, w, h, ...opts.imageOpts });
    rect(slide, x, y, w, h, { line: opts.frameColor ?? PALETTE.hairline, lineW: opts.frameW ?? FI.frameW });
    if (!opts.caption) return y + h;
    const gap = opts.captionGap ?? FI.captionGap;
    const ch = opts.captionH ?? FI.captionH;
    text(slide, opts.caption, {
      x, y: y + h + gap, w, h: ch,
      fontFace: FONTS.body, fontSize: TYPE.caption, italic: true, color: PALETTE.muted, valign: "top",
    });
    return y + h + gap + ch;
  }

  return {
    addLine, hArrow, vArrow, rasterizeIcon, rasterizeAsset, rasterizeSvgString,
    addTitle, addFooter, runs, text, rect, bullets, takeaway, framedImage,
  };
}

module.exports = { makeHelpers };

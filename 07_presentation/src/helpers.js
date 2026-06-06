const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");
const { PALETTE, FONTS, SLIDE, TYPE, COMPONENTS, FOOTER_LEFT } = require("./theme");

// pptxgenjs collapses a shape with a zero-size bounding box, so a perfectly
// horizontal/vertical line needs a tiny non-zero extent on its flat axis. This
// is an engine quirk-guard, not a design token, so it stays a private local.
const MIN_LINE_DIMENSION = 0.001;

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
  //   addFooter(slide, leftText, rightText)        positional (back-compat)
  //   addFooter(slide, { left, right, leftW, numW }) opts object
  // In either form, omitting/undefined left falls back to FOOTER_LEFT; pass
  // left: null (or "") to suppress it.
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
      color: PALETTE.muted, margin: 0, valign: "middle",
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

  return { addLine, rasterizeIcon, addTitle, addFooter };
}

module.exports = { makeHelpers };

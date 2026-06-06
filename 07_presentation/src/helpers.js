const fs = require("fs/promises");
const path = require("path");
const sharp = require("sharp");
const { PALETTE, FONTS, SLIDE, TYPE, FOOTER_LEFT } = require("./theme");

// Helpers are created per-build and bound to the active pptx instance, so
// shape helpers can reach `pptx.ShapeType` (which lives on the instance, not
// statically). Slide modules receive these as `ctx.h`.
function makeHelpers(pptx) {
  // Draw a straight line between two points. pptxgenjs positions lines by a
  // bounding box plus flip flags, so this wraps that math into (x1,y1)->(x2,y2).
  function addLine(slide, x1, y1, x2, y2, opts = {}) {
    const x = Math.min(x1, x2);
    const y = Math.min(y1, y2);
    const w = Math.max(Math.abs(x2 - x1), 0.001);
    const h = Math.max(Math.abs(y2 - y1), 0.001);
    slide.addShape(pptx.ShapeType.line, {
      x, y, w, h,
      flipH: x2 < x1,
      flipV: y2 < y1,
      line: {
        color: opts.color || PALETTE.hairline,
        width: opts.width || 0.75,
        transparency: opts.transparency != null ? opts.transparency : 0,
      },
    });
  }

  // Recolor a lucide-static SVG icon and rasterize it to a PNG data URI.
  // pptxgenjs embeds raster images reliably; SVG support is patchier, so we
  // pre-render through sharp. Returns a data: URI usable in slide.addImage.
  async function rasterizeIcon(name, colorHex = PALETTE.accent, sizePx = 256) {
    const svgPath = path.join(
      __dirname, "..", "node_modules", "lucide-static", "icons", `${name}.svg`
    );
    const raw = await fs.readFile(svgPath, "utf8");
    const colored = raw.replace(/stroke="currentColor"/g, `stroke="#${colorHex}"`);
    const png = await sharp(Buffer.from(colored), { density: 384 })
      .resize(sizePx, sizePx)
      .png()
      .toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }

  // Content-slide header in the locked E-Minimal style: a muted kicker over an
  // Optima title, with NO accent underline. `kicker` is optional.
  function addTitle(slide, text, { kicker, subtitle } = {}) {
    const w = SLIDE.W - 2 * SLIDE.marginX;
    if (kicker) {
      slide.addText(kicker.toUpperCase(), {
        x: SLIDE.marginX, y: SLIDE.marginY, w, h: 0.3,
        fontFace: FONTS.body, fontSize: TYPE.kicker, bold: true,
        color: PALETTE.muted, charSpacing: 2, margin: 0,
      });
    }
    slide.addText(text, {
      x: SLIDE.marginX, y: SLIDE.marginY + (kicker ? 0.36 : 0), w, h: 1.0,
      fontFace: FONTS.header, fontSize: TYPE.contentTitle, bold: true,
      color: PALETTE.ink, valign: "top", margin: 0,
    });
    if (subtitle) {
      slide.addText(subtitle, {
        x: SLIDE.marginX, y: SLIDE.marginY + (kicker ? 1.26 : 0.9), w, h: 0.5,
        fontFace: FONTS.body, fontSize: TYPE.caption, italic: true,
        color: PALETTE.muted, valign: "top", margin: 0,
      });
    }
  }

  // Subtle footer: name + dept (left), optional slide number (right). Muted,
  // no rule. Title/divider slides typically omit the left text or the footer.
  function addFooter(slide, leftText = FOOTER_LEFT, rightText) {
    const base = {
      y: SLIDE.H - 0.46, h: 0.25, fontFace: FONTS.body, fontSize: TYPE.footer,
      color: PALETTE.muted, margin: 0, valign: "middle",
    };
    if (leftText) {
      slide.addText(leftText, { ...base, x: SLIDE.marginX, w: 9, align: "left" });
    }
    if (rightText != null) {
      slide.addText(String(rightText), {
        ...base, x: SLIDE.W - SLIDE.marginX - 1, w: 1, align: "right",
      });
    }
  }

  return { addLine, rasterizeIcon, addTitle, addFooter };
}

module.exports = { makeHelpers };

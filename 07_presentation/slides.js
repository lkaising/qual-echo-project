const fs = require("fs/promises");
const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");

// ---------------------------------------------------------------------------
// Theme constants
// Neutral placeholder palette. Replace with your own deck's colors.
// ---------------------------------------------------------------------------
const PALETTE = {
  bg:       "FFFFFF", // slide background
  ink:      "1A1A1A", // primary text
  mutedInk: "5A5A5A", // secondary text
  hairline: "D8D8D8", // thin dividers / borders
  accent:   "2D6CDF", // single accent color
};

const FONTS = { header: "Georgia", body: "Calibri" };

// 16:9 widescreen, in inches.
const SLIDE = { W: 13.333, H: 7.5, marginX: 0.7, marginY: 0.6 };

const DECK_TITLE = "Presentation";

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.title = DECK_TITLE;
pptx.theme = { headFontFace: FONTS.header, bodyFontFace: FONTS.body, lang: "en-US" };

// ---------------------------------------------------------------------------
// Reusable helpers
// ---------------------------------------------------------------------------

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
  const svgPath = path.join(__dirname, "node_modules", "lucide-static", "icons", `${name}.svg`);
  const raw = await fs.readFile(svgPath, "utf8");
  const colored = raw.replace(/stroke="currentColor"/g, `stroke="#${colorHex}"`);
  const png = await sharp(Buffer.from(colored), { density: 384 })
    .resize(sizePx, sizePx)
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

function addTitle(slide, text, subtitle) {
  slide.addText(text, {
    x: SLIDE.marginX,
    y: SLIDE.marginY,
    w: SLIDE.W - 2 * SLIDE.marginX,
    h: 0.9,
    fontFace: FONTS.header,
    fontSize: 32,
    bold: true,
    color: PALETTE.ink,
    margin: 0,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: SLIDE.marginX,
      y: SLIDE.marginY + 0.95,
      w: SLIDE.W - 2 * SLIDE.marginX,
      h: 0.5,
      fontFace: FONTS.header,
      fontSize: 16,
      italic: true,
      color: PALETTE.mutedInk,
      margin: 0,
      valign: "top",
    });
  }
}

function addFooter(slide, text) {
  if (!text) return;
  slide.addText(text, {
    x: SLIDE.marginX,
    y: SLIDE.H - 0.42,
    w: SLIDE.W - 2 * SLIDE.marginX,
    h: 0.22,
    fontFace: FONTS.body,
    fontSize: 9,
    color: PALETTE.mutedInk,
    margin: 0,
  });
}

// ---------------------------------------------------------------------------
// Deck
// Replace the placeholder slide below with your own content.
// ---------------------------------------------------------------------------
async function main() {
  const slide = pptx.addSlide();
  slide.background = { color: PALETTE.bg };

  addTitle(slide, "Title slide", "Replace this with your deck. Build with: npm run qa");

  // Accent rule under the title, as a small example of the helpers/theme.
  addLine(
    slide,
    SLIDE.marginX,
    SLIDE.marginY + 1.55,
    SLIDE.marginX + 3.5,
    SLIDE.marginY + 1.55,
    { color: PALETTE.accent, width: 2 }
  );

  addFooter(slide, "Presentation");

  await pptx.writeFile({ fileName: "dist/output.pptx" });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

// ---------------------------------------------------------------------------
// Theme-exploration builder.
//
// Builds ONE pptx per candidate theme (5 sample slides each), then converts to
// PDF and rasters to JPEG so the themes can be compared side by side. Outputs
// go to explorations/out/ (gitignored). The real deck is untouched.
//
//   node build-explorations.js
//
// Produces, per theme <key>-<slug>:
//   out/<key>-<slug>.pptx   out/<key>-<slug>.pdf   out/jpg/<key>-<slug>-N.jpg
// ---------------------------------------------------------------------------

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const pptxgen = require("pptxgenjs");

const { THEMES } = require("./themes");
const { helpers, makeEchoTexture, RENDERERS } = require("./render");

const OUT = path.join(__dirname, "out");
const JPG = path.join(OUT, "jpg");

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(JPG, { recursive: true });

  console.log("Generating echo texture for dark dividers...");
  const echo = await makeEchoTexture();

  for (const t of THEMES) {
    const pptx = new pptxgen();
    pptx.layout = "LAYOUT_WIDE";
    pptx.title = `Theme ${t.key} · ${t.name}`;
    const h = helpers(pptx);
    const ctx = { echo };

    for (const render of RENDERERS) {
      const slide = pptx.addSlide();
      await render(h, slide, t, ctx);
    }

    const base = `${t.key}-${t.slug}`;
    const pptxPath = path.join(OUT, `${base}.pptx`);
    await pptx.writeFile({ fileName: pptxPath });
    console.log(`Wrote ${path.relative(process.cwd(), pptxPath)} (5 slides)`);
  }

  console.log("Converting to PDF (LibreOffice)...");
  for (const t of THEMES) {
    const base = `${t.key}-${t.slug}`;
    execFileSync("soffice", ["--headless", "--convert-to", "pdf", "--outdir", OUT, path.join(OUT, `${base}.pptx`)], { stdio: "inherit" });
  }

  console.log("Rasterizing to JPEG (pdftoppm)...");
  for (const t of THEMES) {
    const base = `${t.key}-${t.slug}`;
    execFileSync("pdftoppm", ["-jpeg", "-r", "130", path.join(OUT, `${base}.pdf`), path.join(JPG, base)], { stdio: "inherit" });
  }

  console.log(`\nDone. Open the PDFs in ${path.relative(process.cwd(), OUT)}/ or the JPEGs in ${path.relative(process.cwd(), JPG)}/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

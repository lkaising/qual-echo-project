// ---------------------------------------------------------------------------
// E-Minimal exploration builder. One PPTX (8 sample slides) -> PDF -> JPEG.
// Isolated; does not touch the live deck.
//
//   node build.js   ->  out/E-minimal.{pptx,pdf}  +  out/jpg/E-minimal-N.jpg
// ---------------------------------------------------------------------------

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const pptxgen = require("pptxgenjs");

const { THEME } = require("./theme");
const { helpers, makeEcho, RENDERERS } = require("./render");

const OUT = path.join(__dirname, "out");
const JPG = path.join(OUT, "jpg");
const BASE = "E-minimal";

async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(JPG, { recursive: true });

  console.log("Generating echo images (faint backdrop + framed figure)...");
  const [backdrop, figure] = await Promise.all([
    makeEcho({ bright: false }),
    makeEcho({ bright: true, chambers: true }),
  ]);

  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = THEME.name;
  const h = helpers(pptx);

  for (let i = 0; i < RENDERERS.length; i++) {
    const slide = pptx.addSlide();
    await RENDERERS[i](h, slide, THEME, { backdrop, figure, idx: i + 1, total: RENDERERS.length });
  }

  const pptxPath = path.join(OUT, `${BASE}.pptx`);
  await pptx.writeFile({ fileName: pptxPath });
  console.log(`Wrote ${path.relative(process.cwd(), pptxPath)} (${RENDERERS.length} slides)`);

  console.log("Converting to PDF (LibreOffice)...");
  execFileSync("soffice", ["--headless", "--convert-to", "pdf", "--outdir", OUT, pptxPath], { stdio: "inherit" });

  console.log("Rasterizing to JPEG (pdftoppm)...");
  execFileSync("pdftoppm", ["-jpeg", "-r", "130", path.join(OUT, `${BASE}.pdf`), path.join(JPG, BASE)], { stdio: "inherit" });

  console.log(`\nDone. PDF in ${path.relative(process.cwd(), OUT)}/, JPEGs in ${path.relative(process.cwd(), JPG)}/.`);
}

main().catch((err) => { console.error(err); process.exit(1); });

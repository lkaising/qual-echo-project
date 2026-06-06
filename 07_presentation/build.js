// ---------------------------------------------------------------------------
// Build orchestrator
//
// Assembles the deck from registry.js. Each slide is rendered in isolation so
// one broken slide can't take down the whole build. Supports building a single
// slide for fast iteration.
//
//   node build.js                 build the full deck -> dist/output.pptx
//   node build.js --only <id>     build just one slide -> dist/preview.pptx
//   node build.js --qa [--only X] build, then convert to PDF + JPEG
//   node build.js --list          print the deck outline (no build)
//
// Prefer the npm scripts: `npm run qa` (full) and `npm run qa:one -- <id>`.
// ---------------------------------------------------------------------------

const fs = require("fs");
const { execFileSync } = require("child_process");

const { createDeck } = require("./src/deck");
const { makeHelpers } = require("./src/helpers");
const theme = require("./src/theme");
const registry = require("./registry");

function parseArgs(argv) {
  const args = { only: null, qa: false, list: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--only") {
      const val = argv[i + 1];
      if (!val || val.startsWith("--")) {
        console.error('--only requires a slide id or position (e.g. "--only intro").');
        process.exit(1);
      }
      args.only = val;
      i++;
    } else if (argv[i] === "--qa") args.qa = true;
    else if (argv[i] === "--list") args.list = true;
  }
  return args;
}

// One readable line per slide: "  01  intro". Shared by --list and errors.
function outlineLines(slides) {
  return slides.map((mod, i) => `  ${String(i + 1).padStart(2, "0")}  ${mod && mod.id}`);
}

// Fail fast on authoring mistakes that otherwise surface late or silently:
// missing/duplicate ids and a non-function render.
function validateRegistry(slides) {
  const errors = [];
  const seen = new Map();
  slides.forEach((mod, i) => {
    const where = `position ${i + 1}`;
    if (!mod || typeof mod !== "object") {
      errors.push(`${where}: not a slide module.`);
      return;
    }
    if (typeof mod.id !== "string" || mod.id.trim() === "") {
      errors.push(`${where}: missing a non-empty string "id".`);
    } else if (seen.has(mod.id)) {
      errors.push(`${where}: duplicate id "${mod.id}" (first seen at position ${seen.get(mod.id)}).`);
    } else {
      seen.set(mod.id, i + 1);
    }
    if (typeof mod.render !== "function") {
      errors.push(`${where} ("${mod.id || "?"}"): "render" must be a function.`);
    }
  });
  if (errors.length) {
    console.error("Registry validation failed:");
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }
}

// Match a slide by its id, its 1-based position, or its zero-padded position.
function selectSlides(slides, only) {
  if (!only) return slides;
  return slides.filter((mod, i) => {
    const pos = i + 1;
    return (
      mod.id === only ||
      String(pos) === only ||
      String(pos).padStart(2, "0") === only
    );
  });
}

// Visible in-deck error card so a broken slide is obvious in the rendered
// output, not just the console. Kept dependency-free on purpose.
function renderErrorCard(pptx, slide, mod, err) {
  const { SLIDE } = theme;
  slide.background = { color: "FBE9E7" };
  slide.addShape(pptx.ShapeType.rect, {
    x: SLIDE.marginX, y: SLIDE.marginY,
    w: SLIDE.W - 2 * SLIDE.marginX, h: SLIDE.H - 2 * SLIDE.marginY,
    fill: { color: "FFFFFF" },
    line: { color: "C0392B", width: 1.5 },
  });
  slide.addText(
    [
      { text: `Slide failed to render: ${mod.id}\n`, options: { bold: true, fontSize: 20, color: "C0392B" } },
      { text: String(err && err.stack ? err.stack : err), options: { fontSize: 11, color: "5A5A5A" } },
    ],
    {
      x: SLIDE.marginX + 0.3, y: SLIDE.marginY + 0.3,
      w: SLIDE.W - 2 * SLIDE.marginX - 0.6, h: SLIDE.H - 2 * SLIDE.marginY - 0.6,
      fontFace: "Calibri", valign: "top", margin: 0,
    }
  );
}

// Convert the written .pptx to PDF (LibreOffice) then rasterize to JPEG
// (Poppler). Mirrors the npm pdf/raster scripts, but lets `--qa` run the whole
// single-slide loop in one command.
function runQaPipeline(base, rasterPrefix) {
  execFileSync(
    "soffice",
    ["--headless", "--convert-to", "pdf", "--outdir", "dist", `dist/${base}.pptx`],
    { stdio: "inherit" }
  );
  for (const f of fs.readdirSync("qa")) {
    if (f.startsWith(`${rasterPrefix}-`) && f.endsWith(".jpg")) fs.rmSync(`qa/${f}`);
  }
  execFileSync(
    "pdftoppm",
    ["-jpeg", "-r", "150", `dist/${base}.pdf`, `qa/${rasterPrefix}`],
    { stdio: "inherit" }
  );
}

async function main() {
  const { only, qa, list } = parseArgs(process.argv.slice(2));

  validateRegistry(registry);

  if (list) {
    console.log(`Deck: ${registry.length} slide${registry.length === 1 ? "" : "s"}`);
    outlineLines(registry).forEach((l) => console.log(l));
    return;
  }

  // Generated dirs are gitignored, so recreate them on demand (fresh clones).
  fs.mkdirSync("dist", { recursive: true });
  fs.mkdirSync("qa", { recursive: true });

  const selected = selectSlides(registry, only);
  if (only && selected.length === 0) {
    console.error(`No slide matched --only "${only}". Available:`);
    outlineLines(registry).forEach((l) => console.error(l));
    process.exit(1);
  }

  const pptx = createDeck();
  const ctx = { pptx, theme, h: makeHelpers(pptx) };

  let hadError = false;
  for (const mod of selected) {
    const slide = pptx.addSlide();
    try {
      await mod.render(slide, ctx);
      if (mod.notes) slide.addNotes(mod.notes);
    } catch (err) {
      hadError = true;
      console.error(`[slide "${mod.id}"] render failed: ${err && err.message ? err.message : err}`);
      renderErrorCard(pptx, slide, mod, err);
    }
  }

  const base = only ? "preview" : "output";
  await pptx.writeFile({ fileName: `dist/${base}.pptx` });
  console.log(`Wrote dist/${base}.pptx (${selected.length} slide${selected.length === 1 ? "" : "s"})`);

  if (qa) runQaPipeline(base, only ? "preview" : "slide");

  if (hadError) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

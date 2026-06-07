// Build orchestrator: render a registry of slide modules into dist/<base>.pptx,
// optionally running the PDF + JPEG QA pass. Production and template decks use
// the SAME pipeline, differing only by --registry / --out.
//
//   node build.js                 build the full deck   -> dist/output.pptx
//   node build.js --only <id>     build just one slide  -> dist/preview.pptx
//   node build.js --qa [--only X] build, then convert to PDF + JPEG
//   node build.js --list          print the deck outline (no build)
//   node build.js --registry <p>  build an alternate registry (e.g. templates)
//   node build.js --out <base>    write dist/<base>.pptx + qa/<base>-*.jpg
//
// Prefer the npm scripts: `npm run qa`, `npm run qa:one -- <id>`, `npm run qa:template`.

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const { createDeck } = require("./src/deck");
const { makeHelpers } = require("./src/helpers");
const theme = require("./src/theme");

const slideCount = (n) => `${n} slide${n === 1 ? "" : "s"}`;

// Read the token following a value-taking flag, exiting if it is missing.
function takeValue(argv, i, flag) {
  const val = argv[i];
  if (!val || val.startsWith("--")) {
    console.error(`${flag} requires a value.`);
    process.exit(1);
  }
  return val;
}

function parseArgs(argv) {
  const args = { only: null, qa: false, list: false, registry: null, out: null };
  for (let i = 0; i < argv.length; i++) {
    switch (argv[i]) {
      case "--qa": args.qa = true; break;
      case "--list": args.list = true; break;
      case "--only": args.only = takeValue(argv, ++i, "--only"); break;
      case "--registry": args.registry = takeValue(argv, ++i, "--registry"); break;
      case "--out": args.out = takeValue(argv, ++i, "--out"); break;
    }
  }
  return args;
}

// Map flags to output names. --only writes a *-preview deck so it never clobbers
// a full build; --out renames the deck and its rasters; otherwise output/slide.
function resolveTarget({ only, out }) {
  if (only) {
    const base = out ? `${out}-preview` : "preview";
    return { base, rasterPrefix: base };
  }
  if (out) return { base: out, rasterPrefix: out };
  return { base: "output", rasterPrefix: "slide" };
}

function outlineLines(slides) {
  return slides.map((mod, i) => `  ${String(i + 1).padStart(2, "0")}  ${mod.id}`);
}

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
  if (!errors.length) return;
  console.error("Registry validation failed:");
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

function selectSlides(slides, only) {
  if (!only) return slides;
  return slides.filter((mod, i) => {
    const pos = String(i + 1);
    return mod.id === only || pos === only || pos.padStart(2, "0") === only;
  });
}

// Colors are hardcoded rather than read from the theme so a broken theme can't
// also break the error display.
function renderErrorCard(pptx, slide, mod, err) {
  const { SLIDE } = theme;
  const w = SLIDE.W - 2 * SLIDE.marginX;
  const h = SLIDE.H - 2 * SLIDE.marginY;

  slide.background = { color: "FBE9E7" };
  slide.addShape(pptx.ShapeType.rect, {
    x: SLIDE.marginX, y: SLIDE.marginY, w, h,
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
      w: w - 0.6, h: h - 0.6,
      fontFace: "Calibri", valign: "top", margin: 0,
    }
  );
}

// Render each selected slide module into a fresh deck. A slide that throws is
// replaced by a visible error card; returns the deck and whether any failed.
async function renderDeck(selected) {
  const pptx = createDeck();
  const ctx = { pptx, theme, h: makeHelpers(pptx) };
  let hadError = false;
  for (const [i, mod] of selected.entries()) {
    const slide = pptx.addSlide();
    try {
      // slideNumber lets a slide's footer auto-number by its deck position.
      await mod.render(slide, { ...ctx, slideNumber: i + 1 });
      if (mod.notes) slide.addNotes(mod.notes);
    } catch (err) {
      hadError = true;
      console.error(`[slide "${mod.id}"] render failed: ${err && err.message ? err.message : err}`);
      renderErrorCard(pptx, slide, mod, err);
    }
  }
  return { pptx, hadError };
}

// soffice (LibreOffice) renders the .pptx to PDF; pdftoppm (Poppler) rasterizes
// it to JPEGs. Stale JPEGs for this prefix are cleared first.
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

function printOutline(registry) {
  console.log(`Deck: ${slideCount(registry.length)}`);
  outlineLines(registry).forEach((line) => console.log(line));
}

async function main() {
  const { only, qa, list, registry: registryPath, out } = parseArgs(process.argv.slice(2));
  const registry = registryPath ? require(path.resolve(registryPath)) : require("./src/registry");
  validateRegistry(registry);

  if (list) {
    printOutline(registry);
    return;
  }

  const selected = selectSlides(registry, only);
  if (only && selected.length === 0) {
    console.error(`No slide matched --only "${only}". Available:`);
    outlineLines(registry).forEach((line) => console.error(line));
    process.exit(1);
  }

  // dist/ and qa/ are gitignored; recreate them so fresh clones build.
  fs.mkdirSync("dist", { recursive: true });
  fs.mkdirSync("qa", { recursive: true });

  const { pptx, hadError } = await renderDeck(selected);

  const { base, rasterPrefix } = resolveTarget({ only, out });
  await pptx.writeFile({ fileName: `dist/${base}.pptx` });
  console.log(`Wrote dist/${base}.pptx (${slideCount(selected.length)})`);
  if (qa) runQaPipeline(base, rasterPrefix);

  if (hadError) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

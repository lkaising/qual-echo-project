// ---------------------------------------------------------------------------
// Template registry — the layout-archetype demonstration deck.
//
// One slide per ctx.layouts archetype, rendered through the EXACT production
// pipeline (build.js runBuild + the locked E-Minimal deck/theme/helpers),
// differing only in this registry and the output target (dist/template.pptx,
// qa/template-*.jpg). Build it with: npm run qa:template.
//
// This is the living QA surface for the layout library, not production deck
// content — real slide modules live in slides/ and are registered in registry.js.
// ---------------------------------------------------------------------------

module.exports = [
  require("./slides/template/00-title"),
  require("./slides/template/01-aim-divider"),
  require("./slides/template/02-system-diagram"),
  require("./slides/template/03-table"),
  require("./slides/template/04-two-column-right"),
  require("./slides/template/05-two-column-left"),
  require("./slides/template/06-text-bullets"),
];

// ---------------------------------------------------------------------------
// Template registry — the layout-archetype demonstration deck.
//
// One slide per layout archetype. Each is a self-contained module under
// slides/template/ that owns its own content and layout; there is no shared
// layout library, so the modules compose the helpers directly.
//
// The deck renders through the exact production pipeline (build.js runBuild
// plus the locked E-Minimal deck/theme/helpers), differing only in this
// registry and the output target (dist/template.pptx, qa/template-*.jpg).
// Build it with: npm run qa:template.
//
// These slides are copy-paste starting points for real slides, not production
// content. Real slide modules live in slides/ and are registered in src/registry.js.
// ---------------------------------------------------------------------------

module.exports = [
  require("../slides/template/00-title"),
  require("../slides/template/01-aim-divider"),
  require("../slides/template/02-system-diagram"),
  require("../slides/template/03-table"),
  require("../slides/template/04-two-column-right"),
  require("../slides/template/05-two-column-left"),
  require("../slides/template/06-text-bullets"),
  require("../slides/template/07-icon-row"),
];

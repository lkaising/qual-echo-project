const pptxgen = require("pptxgenjs");
const { FONTS, DECK_TITLE } = require("./theme");

// Create and configure the shared pptx instance for a build.
// One deck per build invocation; the orchestrator (slides.js) owns it.
function createDeck() {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = DECK_TITLE;
  pptx.theme = { headFontFace: FONTS.header, bodyFontFace: FONTS.body, lang: "en-US" };
  return pptx;
}

module.exports = { createDeck };

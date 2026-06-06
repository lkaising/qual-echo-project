// ---------------------------------------------------------------------------
// Theme
//
// PLACEHOLDER VALUES ONLY. These are neutral defaults so the build renders
// something. Real palette / fonts / type scale are intentionally NOT decided
// yet — they belong to a later, project-specific pass. Replace freely; no
// infra depends on these particular values.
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

module.exports = { PALETTE, FONTS, SLIDE, DECK_TITLE };

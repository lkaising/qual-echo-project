// ---------------------------------------------------------------------------
// Theme — LOCKED: E-Minimal
//
// Light content master + cobalt SEMANTIC accent + dark "ultrasound" aim
// dividers. Locked from the E-Minimal exploration
// (07_presentation/explorations/eminimal/), which holds the full set of sample
// layouts this token set was tuned against.
//
// Fonts are referenced by name. The deck is presented from PDF for portability,
// and the QA raster (LibreOffice) needs these installed locally:
//   Optima (headers) · Helvetica Neue (body) · Menlo (mono / numerals).
//
// Accent discipline: cobalt is SEMANTIC, not decoration. Use it only for the
// runtime signal s, the integrated-control condition, key threshold numbers,
// and the slide takeaway. Kickers, captions, and footers stay muted gray.
// ---------------------------------------------------------------------------

// Light content surface — the master used by nearly every slide.
const PALETTE = {
  bg:         "FAFBFC", // slide background
  panel:      "EEF1F5", // subtle filled surface (use sparingly)
  ink:        "1A2230", // primary text
  muted:      "586475", // secondary text: kickers, captions, footer, axes
  hairline:   "D6DCE4", // thin dividers / borders
  grid:       "E4E9EF", // chart gridlines
  accent:     "2B6CB0", // cobalt — SEMANTIC only
  accentSoft: "DCE8F4", // pale cobalt wash (rare)
  integrated: "2B6CB0", // integrated-control data series (== accent)
  poseOnly:   "99A3B0", // comparator data series (neutral)
};

// Dark surface — aim-divider slides only (carries the ultrasound backdrop).
const DARK = {
  bg:         "0F141A",
  panel:      "1A222B",
  ink:        "EEF2F6",
  muted:      "A2ABB5", // footer / secondary on dark
  hairline:   "2A3340",
  accent:     "4F93D6", // lighter cobalt for contrast on dark
  accentSoft: "1E2A38",
};

const FONTS = { header: "Optima", body: "Helvetica Neue", mono: "Menlo" };

// Type scale (pt). Layouts pick from here; dense slides may drop to bodyDense.
// Body defaults large (≈20-22) for an airy talk; shrink only when content forces it.
const TYPE = {
  titleSlide:   42, // title-slide headline
  sectionTitle: 34, // aim-divider title
  contentTitle: 26, // standard content-slide title
  subtitle:     18, // title-slide subtitle
  body:         21, // default body on roomy slides
  bodyDense:    15, // dense slides (tables, multi-column)
  caption:      13,
  kicker:       12,
  footer:        9,
};

// 16:9 widescreen, inches. Generous margins for an airy, refined feel.
const SLIDE = { W: 13.333, H: 7.5, marginX: 0.9, marginY: 0.7 };

// Deck identity — single source of truth for the title slide and footer.
const DECK_TITLE = "Closing the Loop in Robotic Echocardiography";
const PRESENTER = "Logan Kaising";
const AFFILIATION = "Department of Biomedical Engineering";
const FOOTER_LEFT = `${PRESENTER} · ${AFFILIATION}`;

module.exports = {
  PALETTE, DARK, FONTS, TYPE, SLIDE,
  DECK_TITLE, PRESENTER, AFFILIATION, FOOTER_LEFT,
};

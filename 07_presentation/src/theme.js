// ---------------------------------------------------------------------------
// Theme — LOCKED: E-Minimal
//
// Light content master + cobalt SEMANTIC accent + a flat dark surface for the
// title slide and aim dividers. Locked from the E-Minimal exploration this
// token set was tuned against.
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

// Dark surface — title slide and section dividers (flat, no backdrop).
// Three-step text hierarchy on dark: ink (primary) > secondary (supporting) >
// muted (footer / tertiary). secondary stays clearly below near-white ink so
// supporting lines read when projected without competing with the headline.
const DARK = {
  bg:         "0F141A",
  panel:      "1A222B",
  ink:        "EEF2F6", // primary: headline, presenter, section title
  secondary:  "C3CBD4", // supporting: org/date, subtitle, advisor, orienting phrase
  muted:      "A2ABB5", // tertiary: footer / slide number on dividers
  hairline:   "2A3340",
  accent:     "4F93D6", // lighter cobalt for contrast on dark — SEMANTIC only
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

// Per-component geometry (inches, unless noted). Font sizes live in TYPE,
// colors in PALETTE, the page box in SLIDE; this holds the layout constants
// the drawing helpers would otherwise inline. Helpers read these as defaults
// and let callers override per slide.
const COMPONENTS = {
  // Content-slide header (addTitle). Offsets are measured from SLIDE.marginY.
  title: {
    kickerH: 0.3,               // kicker text-box height
    kickerSpacing: 2,           // kicker letter-spacing (charSpacing)
    kickerGap: 0.36,            // marginY -> title top when a kicker is shown
    titleH: 1.0,                // title text-box height
    captionOffsetNoKicker: 0.9, // marginY -> caption top (no kicker)
    captionOffsetKicker: 1.26,  // marginY -> caption top (with kicker)
    captionH: 0.5,              // caption text-box height
  },
  // Subtle functional footer (addFooter).
  footer: {
    bottomOffset: 0.46,  // SLIDE.H - bottomOffset = footer-text top
    height: 0.25,        // footer text-box height
    leftW: 9,            // left (name/dept) text-box width
    numW: 1,             // right (slide-number) column width
    centerSpacing: 1.5,  // tracking for the uppercased center section label
  },
  // Straight-line helper (addLine).
  line: {
    width: 0.75, // default stroke width (pt)
  },
  // Low-level rectangle primitive (rect).
  rect: {
    radius: 0.06, // rounded-corner radius (in) when round:true
    lineW: 1,     // border stroke width (pt) when a line color is set
  },
  // Lucide icon rasterization (rasterizeIcon).
  icon: {
    sizePx: 256, // output square size in px
    density: 384, // sharp SVG render density (dpi)
  },
  // Bullet list (bullets). step/size are per-call; the rest is fixed identity.
  bullet: {
    tick: 0.1,         // muted square tick-mark size
    indent: 0.36,      // text inset from the tick
    step: 0.95,        // default vertical pitch between items
    size: 20,          // default body font size (pt)
    lineSpacing: 1.18, // text line-spacing multiple
  },
  // Opt-in slide takeaway (takeaway). size is per-call.
  takeaway: {
    label: "Takeaway:  ", // muted lead-in label
    size: 16,             // default font size (pt)
    height: 0.4,          // text-box height
  },
  // Framed image with optional caption (framedImage).
  framedImage: {
    frameW: 1,        // hairline frame stroke width (pt)
    captionGap: 0.12, // image bottom -> caption top (in)
    captionH: 0.5,    // caption text-box height (in)
  },
};

// Deck identity — single source of truth for the title slide and footer.
const DECK_TITLE = "Closing the Loop in Robotic Echocardiography";
const PRESENTER = "Logan Kaising";
const AFFILIATION = "Department of Biomedical Engineering";
const FOOTER_LEFT = `${PRESENTER} · ${AFFILIATION}`;

module.exports = {
  PALETTE, DARK, FONTS, TYPE, SLIDE, COMPONENTS,
  DECK_TITLE, PRESENTER, AFFILIATION, FOOTER_LEFT,
};

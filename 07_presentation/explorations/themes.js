// ---------------------------------------------------------------------------
// Theme explorations — 5 candidate palettes/typographies for the qual deck.
//
// These are NOT wired into the real deck (registry.js / src/theme.js are
// untouched). They exist only to render comparison samples. Spread across the
// forks: light / dark / hybrid base, serif vs sans header, and restrained
// accent directions (one a subtle Rutgers-scarlet nod).
//
// Each theme defines:
//   palette        main surface tokens (the master slides)
//   dividerPalette optional override for aim-divider slides (the hybrid uses a
//                  dark ultrasound divider over a light master)
//   echoDivider    true -> divider gets a procedural B-mode backdrop
//   fonts          { head, body, mono } — only locally-installed faces, so the
//                  LibreOffice QA raster renders the real thing
//
// Accent is semantic throughout: it marks the runtime signal s and the
// integrated (s -> force) arm, never decoration.
// ---------------------------------------------------------------------------

const MENLO = "Menlo";

const THEMES = [
  {
    key: "A",
    slug: "swiss-light",
    name: "Swiss Light",
    fork: "Light · all-sans · steel-blue",
    fonts: { head: "Helvetica Neue", body: "Helvetica Neue", mono: MENLO, headBold: true },
    palette: {
      bg: "FBFCFD", panel: "EEF2F6", ink: "1B2733", muted: "5C6A78",
      hairline: "D4DBE2", accent: "2E5E7E", accentSoft: "DCE7EE",
      integrated: "2E5E7E", poseOnly: "97A4B0", grid: "E3E8ED",
    },
  },
  {
    key: "B",
    slug: "academic-serif",
    name: "Academic Serif",
    fork: "Light · serif header · muted teal",
    fonts: { head: "Palatino", body: "Helvetica Neue", mono: MENLO, headBold: true },
    palette: {
      bg: "FCFBF8", panel: "F1EFE9", ink: "22201C", muted: "5E5A52",
      hairline: "DAD6CC", accent: "1F6F6B", accentSoft: "D7E8E6",
      integrated: "1F6F6B", poseOnly: "9C988E", grid: "E7E3DA",
    },
  },
  {
    key: "C",
    slug: "scarlet",
    name: "Scarlet",
    fork: "Light · all-sans · Rutgers scarlet (subtle)",
    fonts: { head: "Avenir Next", body: "Avenir Next", mono: MENLO, headBold: true },
    palette: {
      bg: "FFFFFF", panel: "F2F3F4", ink: "1C1C1E", muted: "6A6A6E",
      hairline: "DDDEE0", accent: "CC0033", accentSoft: "F7DCE2",
      integrated: "CC0033", poseOnly: "A6A6AA", grid: "EAEAEC",
    },
  },
  {
    key: "D",
    slug: "dark-clinical",
    name: "Dark Clinical",
    fork: "Dark · all-sans · amber signal",
    fonts: { head: "Helvetica Neue", body: "Helvetica Neue", mono: MENLO, headBold: true },
    echoDivider: true,
    palette: {
      bg: "11151A", panel: "1A2027", ink: "E8ECEF", muted: "9AA4AE",
      hairline: "2C3540", accent: "E0A53F", accentSoft: "33291A",
      integrated: "E0A53F", poseOnly: "7E8893", grid: "232C35",
    },
  },
  {
    key: "E",
    slug: "hybrid",
    name: "Hybrid",
    fork: "Light master + dark US divider · humanist · cobalt",
    fonts: { head: "Optima", body: "Helvetica Neue", mono: MENLO, headBold: true },
    echoDivider: true,
    palette: {
      bg: "FAFBFC", panel: "EEF1F5", ink: "1A2230", muted: "586475",
      hairline: "D6DCE4", accent: "2B6CB0", accentSoft: "DCE8F4",
      integrated: "2B6CB0", poseOnly: "99A3B0", grid: "E4E9EF",
    },
    dividerPalette: {
      bg: "0F141A", panel: "1A222B", ink: "EEF2F6", muted: "A2ABB5",
      hairline: "2A3340", accent: "4F93D6", accentSoft: "1E2A38",
      integrated: "4F93D6", poseOnly: "8A94A0", grid: "232C35",
    },
  },
];

module.exports = { THEMES };

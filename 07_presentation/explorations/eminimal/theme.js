// ---------------------------------------------------------------------------
// E-Minimal — a quieter derivative of Theme E (Hybrid).
//
// Light content master + cobalt accent + occasional dark ultrasound divider,
// with restraint pushed toward Theme A: no per-slide accent underline, no
// footer, fewer boxes/fills, and cobalt reserved for the runtime signal s, the
// integrated-control condition, key thresholds, and the takeaway.
//
// Isolated exploration only — not wired into the live deck.
// ---------------------------------------------------------------------------

const THEME = {
  key: "E-min",
  name: "E-Minimal",
  fonts: { head: "Optima", body: "Helvetica Neue", mono: "Menlo", headBold: true },
  // Light content surface (the master).
  light: {
    bg: "FAFBFC", panel: "EEF1F5", ink: "1A2230", muted: "586475",
    hairline: "D6DCE4", accent: "2B6CB0", accentSoft: "DCE8F4",
    integrated: "2B6CB0", poseOnly: "99A3B0", grid: "E4E9EF",
  },
  // Dark surface for the aim divider only.
  dark: {
    bg: "0F141A", ink: "EEF2F6", muted: "A2ABB5", hairline: "2A3340",
    accent: "4F93D6", accentSoft: "1E2A38",
  },
};

module.exports = { THEME };

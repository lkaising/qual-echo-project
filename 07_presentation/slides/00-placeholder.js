// Smoke-test slide demonstrating the LOCKED E-Minimal theme end to end.
// Exists so the build renders and the QA loop stays green; replace it with real
// slide modules as they land in the registry.
//
// Slide module contract:
//   id      - stable identifier; targeted by `--only <id>`
//   notes   - speaker notes (optional)
//   render  - (slide, ctx) => void;  ctx = { pptx, theme, h }

module.exports = {
  id: "placeholder",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE, TYPE, DECK_TITLE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    slide.background = { color: PALETTE.bg };

    // Muted kicker + Optima title, no underline (E-Minimal content header).
    h.addTitle(slide, DECK_TITLE, { kicker: "Locked theme · E-Minimal" });

    // Cobalt is semantic: demonstrate it on the runtime signal only.
    slide.addText(
      [
        { text: "Accent is semantic, reserved for ", options: { color: PALETTE.ink, fontFace: FONTS.body } },
        { text: "s = P(view) × adequacy", options: { color: PALETTE.accent, bold: true, fontFace: FONTS.mono } },
      ],
      { x: mx, y: 2.7, w: cw, h: 0.4, fontSize: TYPE.body, margin: 0 }
    );

    slide.addText(
      "Theme tokens are wired into src/theme.js. Real slide modules replace this placeholder.",
      { x: mx, y: 3.35, w: cw, h: 0.4, fontFace: FONTS.body, fontSize: TYPE.caption, italic: true, color: PALETTE.muted, margin: 0 }
    );

    // Footer: name + dept (left), slide number (right).
    h.addFooter(slide, undefined, 1);
  },
};

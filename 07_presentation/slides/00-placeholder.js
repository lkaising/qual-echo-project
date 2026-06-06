// Throwaway smoke-test slide. Exists only so the build renders something and
// the QA loop stays green. Delete it once real slides land in the registry.
//
// Slide module contract (Pass 1):
//   id      - stable identifier; targeted by `--only <id>`
//   notes   - speaker notes (optional; empty for now)
//   render  - (slide, ctx) => void;  ctx = { pptx, theme, h }
//
// Pass 2 will add reusable layouts; render() will then typically delegate to
// one (e.g. ctx.layouts.content(...)). The contract above does not change.

module.exports = {
  id: "placeholder",
  notes: "",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, SLIDE } = theme;

    slide.background = { color: PALETTE.bg };

    h.addTitle(
      slide,
      "Placeholder slide",
      "Infra smoke-test. Real slides are registered in registry.js."
    );

    // Small accent rule — exercises the theme + addLine helper end to end.
    h.addLine(
      slide,
      SLIDE.marginX,
      SLIDE.marginY + 1.55,
      SLIDE.marginX + 3.5,
      SLIDE.marginY + 1.55,
      { color: PALETTE.accent, width: 2 }
    );

    h.addFooter(slide, "Presentation");
  },
};

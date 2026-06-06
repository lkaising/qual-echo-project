// Template: twoColumn archetype, image-RIGHT variant (with opt-in takeaway).
const { FIGURE } = require("./_placeholder");

module.exports = {
  id: "tpl-two-column-right",
  render(slide, ctx) {
    ctx.layouts.twoColumn(slide, {
      kicker: "AIM 1",
      title: "The runtime signal must behave like a sensor, not a label",
      side: "right",
      bullets: [
        "Offline view-adequacy models are accurate but uncharacterized for control.",
        [["A controller needs bounded latency, stability, and a ", 0], ["graded response", 1], [".", 0]],
        [["Aim 1 measures ", 0], ["s", 1], [" against explicit control-eligibility boundaries.", 0]],
      ],
      caption: "B-mode frame scored by the runtime signal s (representative).",
      takeaway: [["Qualify ", 0], ["s", 1], [" before any loop consumes it.", 0]],
      figure: FIGURE,
    }, ctx);
  },
};

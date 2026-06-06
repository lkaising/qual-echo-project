// Template: twoColumn archetype, image-LEFT variant (validates L/R mirroring;
// takeaway intentionally omitted to show it is opt-in, not automatic).
const { FIGURE } = require("./_placeholder");

module.exports = {
  id: "tpl-two-column-left",
  render(slide, ctx) {
    ctx.layouts.twoColumn(slide, {
      kicker: "AIM 3",
      title: "Integrated force-pose control should hold views under motion",
      side: "left",
      bullets: [
        "Respiration moves the acoustic window, not just the probe.",
        "Pose-only feedback corrects geometry but not contact coupling.",
        [["Integrated control adapts force to ", 0], ["s", 1], [" to track the moving window.", 0]],
      ],
      caption: "Apical four-chamber view under respiratory motion (representative).",
      figure: FIGURE,
    }, ctx);
  },
};

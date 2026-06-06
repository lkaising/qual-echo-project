// Template: aimDivider archetype (dark surface, faint backdrop, footer).
const { BACKDROP } = require("./_placeholder");

module.exports = {
  id: "tpl-aim-divider",
  render(slide, ctx) {
    ctx.layouts.aimDivider(slide, {
      label: "AIM 2",
      title: "Closed-loop attainment of diagnostic-quality views",
      question: "Can image-guided force-pose control reliably and efficiently attain selected TTE views on a static phantom?",
      backdrop: BACKDROP,
    }, ctx);
  },
};

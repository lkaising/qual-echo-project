// Template: title archetype. Demonstrates ctx.layouts.title with sample content.
module.exports = {
  id: "tpl-title",
  render(slide, ctx) {
    ctx.layouts.title(slide, {
      kicker: "PHD QUALIFYING EXAMINATION",
      org: "Rutgers Biomedical Engineering  ·  Spring 2026",
      title: "Closing the Loop in Robotic Echocardiography",
      subtitle: "A control-ready image-quality signal for adaptive force-pose acquisition of transthoracic views",
      presenter: "Logan Kaising",
      advisor: "Advisor: [Advisor Name]",
    });
  },
};

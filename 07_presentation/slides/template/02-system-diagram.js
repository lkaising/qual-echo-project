// Template: systemDiagram archetype (box flow + return path, hArrow/vArrow).
module.exports = {
  id: "tpl-system-diagram",
  render(slide, ctx) {
    ctx.layouts.systemDiagram(slide, {
      kicker: "ARCHITECTURE",
      title: "A single runtime signal closes the perception-control loop",
      caption: "Image-derived feedback and adaptive force-pose control as one acquisition loop.",
      boxes: [
        { title: "Acoustic window", sub: [["probe on chest wall", 0]] },
        { title: "B-mode + estimator", sub: [["identity & adequacy", 0]] },
        { title: "Runtime signal  s", sub: [["s = P(view) × adequacy", 1]], signal: true },
        { title: "Controller", sub: [["bounded pose,  ", 0], ["force adapts to s", 1]] },
        { title: "Collaborative arm", sub: [["pose & contact force", 0]] },
      ],
      returnLabel: "probe pose & contact force  (physical loop)",
    }, ctx);
  },
};

// Template: table archetype (two-column property/value with accented numbers).
module.exports = {
  id: "tpl-table",
  render(slide, ctx) {
    ctx.layouts.table(slide, {
      kicker: "AIM 1",
      title: "Control-eligibility boundaries qualify s before any loop consumes it",
      caption: "The signal is characterized as a sensor, not a label.",
      columns: ["PROPERTY", "CONTROL-ELIGIBILITY BOUNDARY"],
      rows: [
        ["Latency", [["median ≤ ", 0], ["100 ms", 1], ["  ·  p95 ≤ ", 0], ["150 ms", 1], ["  ·  update ≥ ", 0], ["10 Hz", 1]]],
        ["Stability", [["MAD of s ≤ ", 0], ["0.05", 1], [" within held-constant windows", 0]]],
        ["Coupling response", [["monotone decline,  |ρ| ≥ ", 0], ["0.7", 1], ["  (p < 0.05)", 0]]],
        ["Pose response", [["ordered decline to search bound + resolvable capture basin", 0]]],
      ],
    }, ctx);
  },
};

// Template: textBullets archetype (title + bullets + opt-in takeaway).
module.exports = {
  id: "tpl-text-bullets",
  render(slide, ctx) {
    ctx.layouts.textBullets(slide, {
      kicker: "SCOPE",
      title: "What this work claims, and what it does not",
      bullets: [
        "Establishes a characterized, control-ready image-quality signal.",
        "Tests closed-loop attainment and maintenance on phantoms, then volunteers.",
        "Holds the controller to a blinded, independent diagnostic-quality standard.",
        "Claims no sonographer replacement, autonomous diagnosis, or clinical deployment.",
      ],
      takeaway: [["An ", 0], ["acquisition-side foundation", 1], [", not a deployable system.", 0]],
    }, ctx);
  },
};

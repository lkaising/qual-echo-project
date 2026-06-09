// ---------------------------------------------------------------------------
// Slide registry — THE source of truth for which slides exist and in what order.
//
// Order is defined here, not by filenames. To reorder, move lines in this
// array; to add a slide, create slides/<nn>_<section>/<nn>-<name>.js and
// require it here; to remove one, delete its line. Numeric prefixes (on both
// the section folder and the file) are just readable hints — this list is what
// the build follows.
//
// (Sections/grouping are intentionally not introduced yet — that's a
// project-specific decision for a later pass. A slide module may carry an
// optional `section` field when that time comes; the build already tolerates
// its absence.)
// ---------------------------------------------------------------------------

module.exports = [
  require("../slides/01_title_slide/01-title"),
  require("../slides/02_outline_table_of_contents/02-presentation-roadmap"),
  require("../slides/03_background_and_significance/03-background-and-significance-divider"),
  require("../slides/03_background_and_significance/04-clinical-premise"),
  require("../slides/03_background_and_significance/05-active-control-task"),
  require("../slides/03_background_and_significance/06-workforce-access-bottleneck"),
  require("../slides/03_background_and_significance/07-prior-work-capability-matrix"),
  require("../slides/03_background_and_significance/08-the-unresolved-gap"),
  require("../slides/04_innovation/09-innovation-divider"),
  require("../slides/04_innovation/10-concept-loop"),
  require("../slides/04_innovation/11-innovation-commitments"),
  require("../slides/05_central_hypothesis_and_specific_aims/12-central-hypothesis-and-specific-aims-divider"),
  require("../slides/05_central_hypothesis_and_specific_aims/13-central-hypothesis"),
  require("../slides/05_central_hypothesis_and_specific_aims/14-specific-aims-as-sequenced-tests"),
  require("../slides/06_aim1_runtime_signal_qualification/15-aim1-divider"),
  require("../slides/06_aim1_runtime_signal_qualification/16-aim1-what-this-aim-tests"),
  require("../slides/06_aim1_runtime_signal_qualification/17-aim1-why-this-test-is-necessary"),
  require("../slides/06_aim1_runtime_signal_qualification/18-aim1-experimental-system"),
  require("../slides/06_aim1_runtime_signal_qualification/19-aim1-study-design-and-comparators"),
  require("../slides/06_aim1_runtime_signal_qualification/20-aim1-endpoints-and-decision-rules"),
  require("../slides/06_aim1_runtime_signal_qualification/21-aim1-expected-outcomes-and-fallback-logic"),
  require("../slides/07_aim2_diagnostic_view_attainment/22-aim2-divider"),
  require("../slides/07_aim2_diagnostic_view_attainment/23-aim2-what-this-aim-tests"),
  require("../slides/07_aim2_diagnostic_view_attainment/24-aim2-why-this-test-is-necessary"),
  require("../slides/07_aim2_diagnostic_view_attainment/25-aim2-experimental-system"),
  require("../slides/07_aim2_diagnostic_view_attainment/26-aim2-study-design-and-comparators"),
  require("../slides/07_aim2_diagnostic_view_attainment/27-aim2-endpoints-and-decision-rules"),
  require("../slides/07_aim2_diagnostic_view_attainment/28-aim2-expected-outcomes-and-fallback-logic"),
  require("../slides/08_aim3_maintenance_and_recovery/29-aim3-divider"),
  require("../slides/08_aim3_maintenance_and_recovery/30-aim3-what-this-aim-tests"),
  require("../slides/08_aim3_maintenance_and_recovery/31-aim3-why-this-test-is-necessary"),
  require("../slides/08_aim3_maintenance_and_recovery/32-aim3-experimental-system"),
  require("../slides/08_aim3_maintenance_and_recovery/33-aim3-study-design-and-comparators"),
  require("../slides/08_aim3_maintenance_and_recovery/34-aim3-endpoints-and-decision-rules"),
  require("../slides/08_aim3_maintenance_and_recovery/35-aim3-expected-outcomes-and-fallback-logic"),
  require("../slides/09_overall_impact_and_future_directions/36-overall-impact-future-directions"),
  require("../slides/10_conclusion_and_impact/37-conclusion"),
  require("../slides/11_closing_slides/38-thank-you"),
];

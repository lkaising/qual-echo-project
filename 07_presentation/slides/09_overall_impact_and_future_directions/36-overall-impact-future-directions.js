// 36-overall-impact-future-directions.js

const PX = (inch) => inch * 144; // strip overlay authored at 144 px / inch (1920x1080)

// Slim staged-sequence strip (top). The connective tissue (the spine + node dots
// + one cobalt terminal arrow) is baked into ONE opaque full-bleed raster so the
// LibreOffice PDF export does not choke on shape shadows / transparent overlays;
// the stage labels are layered on top as pptxgenjs text. This is the only baked
// element on the slide.
const STRIP = {
  y: 2.18,                       // spine center-y (inches)
  x0: 1.20, x1: 12.13,           // spine start / end x
  nodeR: 0.055,                  // stage-node dot radius
  spineStroke: 2.6, arrowStroke: 2.6,
  arrowColor: "B7C4D3",
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  // staged-sequence strip labels
  stripLabelY: 1.84, stripLabelH: 0.24, stripLabelSize: 12,
  stripLabelSpacing: 1.5,
  stageLabelDY: 0.14, stageLabelH: 0.5, stageLabelSize: 10.5, stageLabelLine: 1.04,
  stageLabelW: 1.95,
  // three regions
  colTop: 2.92, colHeadH: 0.3, colHeadSize: 12, colHeadSpacing: 1.5,
  colRuleDY: 0.34,
  colTextTop: 3.46,
  estX: 0.9, estW: 4.45,
  boundX: 5.78, boundW: 3.05,
  futX: 9.18, futW: 3.20,
  div1X: 5.50, div2X: 8.96,
  itemSize: 13, itemStep: 0.46, itemLine: 1.08,
  tick: 0.085, tickIndent: 0.26,
  synthDY: 0.08, synthSize: 13.5, synthH: 0.78, synthLine: 1.16,
  takeawayY: 6.42, takeawaySize: 16,
};

module.exports = {
  id: "overall-impact",
  notes:
    "This is the synthesis slide: it names what the three aims, taken together, " +
    "actually deliver, states the bounded claims plainly in one place, and points " +
    "to where the work goes next. The contribution is an acquisition-side " +
    "foundation. Aim 1 leaves a characterized runtime image-quality control " +
    "signal, qualified on its own terms before any controller depends on it. Aim 2 " +
    "leaves a bounded image-guided acquisition strategy and an independently judged " +
    "view-attainment capability, where blinded readers, not the signal, decide " +
    "diagnostic adequacy. Aim 3 leaves a measured account of maintenance and " +
    "recovery under disturbance. Together those are an acquisition-side foundation " +
    "for future shared-autonomy echocardiography. I want to be equally explicit " +
    "about what this is not: it is not autonomous diagnosis, not sonographer " +
    "replacement, not clinical deployment, not whole-chest autonomous search, not " +
    "a patient-outcome improvement, and not broad clinical validation. Those " +
    "boundaries are deliberate scope, not gaps. The natural next steps follow " +
    "directly: broader view subsets, global surface and window search, more " +
    "realistic disturbance combinations, patient-population studies, expanded " +
    "clinical feasibility, and teleoperation or shared-control integration. The " +
    "staged strip across the top reads left to right as the feasibility arc the " +
    "proposal executes: signal, integration, static attainment, motion " +
    "maintenance and recovery, supervised volunteer feasibility, then analysis. " +
    "(~50 s.)\n\n" +
    "Transition in (from Slide 35): \"Stepping back from the individual aims, " +
    "here is what the whole program establishes, where it stops, and where it " +
    "goes next.\"\n\n" +
    "Transition out (to Slide 37): \"Which brings me back to the single problem " +
    "this all serves, and the contribution stated as plainly as I can.\"\n\n" +
    "Note: the Overall Impact synthesis (templates from Slide 11's three-part " +
    "commitments framework and Slide 14's banded structure). This is the ONE place " +
    "the full bounded-claims disclaimer list appears; per the cross-cutting claim " +
    "discipline the non-replacement disclaimer is NOT repeated on the aim slides, " +
    "it is consolidated here. Citation-free on the slide face by design: the " +
    "Echo-Robot [8] field anchor belongs to the Aim 2 outcome slides, not here; no " +
    "external factual claim is stated on this face, so no deck/proposal number is " +
    "rendered. Workforce framing in narration may reference vacancy [2]; future " +
    "global-search / surface-approach directions trace to AURA-CVC [20]; broader " +
    "shared-autonomy framing is general, kept in notes only. The 36-month Gantt is " +
    "backup; the staged strip here is the LIGHT feasibility sketch only (no dates, " +
    "no durations, no milestones), deliberately not the schedule. Cobalt reserved " +
    "for the single 'acquisition-side foundation' synthesis phrase, the matching " +
    "takeaway phrase, and the strip's terminal arrow + analysis label, kept under " +
    "the accent budget. No takeaway-bar number; no new methods, endpoints, or " +
    "thresholds; bounded claims are stated, not argued.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Overall Impact and Future Directions",
      title: "What this work establishes, and where it goes",
      subtitle:
        "An acquisition-side foundation: characterized, externally judged, disturbance-tested.",

      stripLabel: "THE FEASIBILITY ARC THIS PROPOSAL EXECUTES",
      stages: [
        "Characterized\nsignal",
        "Force-pose\nintegration",
        "Static\nattainment",
        "Motion maintenance\n& recovery",
        "Volunteer\nfeasibility",
        "Analysis",
      ],

      estHead: "WHAT THIS WORK ESTABLISHES",
      establishes: [
        { lead: "Characterized runtime image-quality control signal", tag: "  (Aim 1)" },
        { lead: "Bounded image-guided acquisition strategy", tag: "  (Aim 2)" },
        { lead: "Independently judged view-attainment capability", tag: "  (Aim 2)" },
        { lead: "Measured maintenance and recovery under disturbance", tag: "  (Aim 3)" },
      ],
      synth: [
        ["→  Together, an ", false],
        ["acquisition-side foundation", true],
        [" for future shared-autonomy echocardiography.", false],
      ],

      boundHead: "BOUNDED CLAIMS",
      bounds: [
        "Not autonomous diagnosis",
        "Not sonographer replacement",
        "Not clinical deployment",
        "Not whole-chest autonomous search",
        "Not patient-outcome improvement",
        "Not broad clinical validation",
      ],

      futHead: "FUTURE DIRECTIONS",
      futures: [
        "Broader view subsets",
        "Global surface / window search",
        "More realistic disturbance combinations",
        "Patient-population studies",
        "Expanded clinical feasibility",
        "Teleoperation / shared-control integration",
      ],
    };

    slide.background = { color: PALETTE.bg };

    // --- baked staged-sequence strip overlay (opaque, full-bleed) -----------
    const nodeXs = c.stages.map((_, i) =>
      STRIP.x0 + (i * (STRIP.x1 - STRIP.x0)) / (c.stages.length - 1)
    );
    const lastX = nodeXs[nodeXs.length - 1];
    const prevX = nodeXs[nodeXs.length - 2];
    const node = (cx) =>
      `<circle cx="${PX(cx).toFixed(1)}" cy="${PX(STRIP.y).toFixed(1)}" r="${PX(STRIP.nodeR).toFixed(1)}" ` +
      `fill="#FFFFFF" stroke="#${PALETTE.muted}" stroke-width="2.0"/>`;

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<marker id="c" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="15" refX="14" refY="7.5" ` +
      `orient="auto"><path d="M0,0 L16,7.5 L0,15 z" fill="#${accent}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // neutral spine up to the penultimate node
      `<path d="M${PX(STRIP.x0).toFixed(1)} ${PX(STRIP.y).toFixed(1)} L${PX(prevX).toFixed(1)} ${PX(STRIP.y).toFixed(1)}" ` +
      `fill="none" stroke="#${STRIP.arrowColor}" stroke-width="${STRIP.spineStroke}" stroke-linecap="round"/>` +
      // cobalt terminal arrow into the analysis node (the synthesis endpoint)
      `<path d="M${PX(prevX).toFixed(1)} ${PX(STRIP.y).toFixed(1)} L${PX(lastX - 0.05).toFixed(1)} ${PX(STRIP.y).toFixed(1)}" ` +
      `fill="none" stroke="#${accent}" stroke-width="${STRIP.arrowStroke}" stroke-linecap="round" marker-end="url(#c)"/>` +
      nodeXs.map(node).join("") +
      `</svg>`;

    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    // --- header -------------------------------------------------------------
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- staged-sequence strip labels ---------------------------------------
    h.text(slide, c.stripLabel, {
      x: mx, y: GEO.stripLabelY, w: cw, h: GEO.stripLabelH,
      fontFace: FONTS.body, fontSize: GEO.stripLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.stripLabelSpacing, valign: "top",
    });
    c.stages.forEach((label, i) => {
      const cx = nodeXs[i];
      const isLast = i === c.stages.length - 1;
      h.text(slide, label, {
        x: cx - GEO.stageLabelW / 2, y: STRIP.y + GEO.stageLabelDY,
        w: GEO.stageLabelW, h: GEO.stageLabelH,
        align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.stageLabelSize,
        color: isLast ? accent : PALETTE.muted, bold: isLast,
        lineSpacingMultiple: GEO.stageLabelLine,
      });
    });

    // --- three regions ------------------------------------------------------
    const colHead = (txt, x, w) =>
      h.text(slide, txt, {
        x, y: GEO.colTop, w, h: GEO.colHeadH,
        fontFace: FONTS.body, fontSize: GEO.colHeadSize, bold: true,
        color: PALETTE.muted, charSpacing: GEO.colHeadSpacing, valign: "top",
      });

    const itemList = (x, w, items, startY) => {
      items.forEach((item, i) => {
        const yy = startY + i * GEO.itemStep;
        h.rect(slide, x, yy + GEO.itemSize / 220, GEO.tick, GEO.tick, { fill: PALETTE.muted });
        h.text(slide, item, {
          x: x + GEO.tickIndent, y: yy, w: w - GEO.tickIndent, h: GEO.itemStep,
          fontFace: FONTS.body, fontSize: GEO.itemSize, color: PALETTE.ink,
          valign: "top", lineSpacingMultiple: GEO.itemLine,
        });
      });
    };

    colHead(c.estHead, GEO.estX, GEO.estW);
    colHead(c.boundHead, GEO.boundX, GEO.boundW);
    colHead(c.futHead, GEO.futX, GEO.futW);

    const ruleY = GEO.colTop + GEO.colRuleDY;
    h.addLine(slide, GEO.estX, ruleY, GEO.estX + GEO.estW, ruleY, { color: PALETTE.hairline, width: 1 });
    h.addLine(slide, GEO.boundX, ruleY, GEO.boundX + GEO.boundW, ruleY, { color: PALETTE.hairline, width: 1 });
    h.addLine(slide, GEO.futX, ruleY, GEO.futX + GEO.futW, ruleY, { color: PALETTE.hairline, width: 1 });

    // column dividers (between the three regions)
    h.addLine(slide, GEO.div1X, GEO.colTop, GEO.div1X, GEO.takeawayY - 0.18, { color: PALETTE.hairline, width: 1 });
    h.addLine(slide, GEO.div2X, GEO.colTop, GEO.div2X, GEO.takeawayY - 0.18, { color: PALETTE.hairline, width: 1 });

    // WHAT THIS WORK ESTABLISHES (aim tag glossed muted within the run)
    c.establishes.forEach((item, i) => {
      const yy = GEO.colTextTop + i * GEO.itemStep;
      h.rect(slide, GEO.estX, yy + GEO.itemSize / 220, GEO.tick, GEO.tick, { fill: PALETTE.muted });
      h.text(slide, [
        { text: item.lead, options: { fontFace: FONTS.body, fontSize: GEO.itemSize, color: PALETTE.ink } },
        { text: item.tag, options: { fontFace: FONTS.body, fontSize: GEO.itemSize, color: PALETTE.muted } },
      ], {
        x: GEO.estX + GEO.tickIndent, y: yy, w: GEO.estW - GEO.tickIndent, h: GEO.itemStep,
        valign: "top", lineSpacingMultiple: GEO.itemLine,
      });
    });

    // synthesis line (the one accented phrase in this region)
    const synthY = GEO.colTextTop + c.establishes.length * GEO.itemStep + GEO.synthDY;
    h.text(slide, h.runs(c.synth), {
      x: GEO.estX, y: synthY, w: GEO.estW, h: GEO.synthH,
      fontFace: FONTS.body, fontSize: GEO.synthSize, color: PALETTE.ink,
      valign: "top", lineSpacingMultiple: GEO.synthLine,
    });

    // BOUNDED CLAIMS (the one place the disclaimer list appears)
    itemList(GEO.boundX, GEO.boundW, c.bounds, GEO.colTextTop);

    // FUTURE DIRECTIONS (presented as future, not outcomes)
    itemList(GEO.futX, GEO.futW, c.futures, GEO.colTextTop);

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["The contribution is a ", false],
      ["foundation to study one responsibly", true],
      [", not a deployable system.", false],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

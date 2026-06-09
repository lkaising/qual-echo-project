// 20-aim1-endpoints-and-decision-rules.js

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// The left spine + per-row accent nodes are baked into one opaque full-bleed
// raster (same discipline as slide 18) so the LibreOffice PDF export does not
// choke on shape shadows / transparent overlays; the white row cards and all
// text are layered on top as pptxgenjs shapes.
const SPINE = {
  x: 1.18,             // vertical spine x (inches)
  nodeR: 0.072,        // accent node radius (inches)
  nodeFill: "2B6CB0",  // cobalt nodes read as "the signal's own properties"
  spineStroke: 2.0,    // hairline spine width (px in the 1920-wide overlay)
  spineColor: "D6DCE4",
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // column geometry (shared by the header rule and every row band)
  headerY: 1.92, headerH: 0.28, headerSize: 12, headerSpacing: 1.5,
  headerRuleY: 2.26,
  colPropX: 1.46, colPropW: 2.72,
  colBehX: 4.34, colBehW: 4.10,
  colDecX: 8.62, colDecW: 3.71,

  // four primary property bands
  rowTop: 2.36, rowH: 0.70, rowGap: 0.085, rowRadius: 0.10,
  rowPadX: 0.20,
  propNameSize: 15, propSubSize: 10.5, propLine: 1.1,
  behSize: 13.5, behLine: 1.12,
  decSize: 13.5, decLine: 1.12,

  // secondary validity-check strip (directly under the four bands)
  secY: 5.50, secH: 0.38, secRadius: 0.09, secPadX: 0.20,
  secLabelW: 2.18, secLabelSize: 11, secBodySize: 11.5, secLine: 1.1,

  // the gate / envelope line
  gateY: 5.98, gateH: 0.40, gateSize: 13.5, gateLine: 1.18,

  // takeaway + small primary-contrast note (cite-line placement per slide 18)
  takeawayY: 6.42, takeawaySize: 15,
  contrastY: 6.92, contrastSize: 9.5, contrastH: 0.2,
};

module.exports = {
  id: "aim1-endpoints",
  notes:
    "This is the Aim 1 acceptance contract, stated as behavior, not as a stats " +
    "table. Four measurable properties together define the envelope in which the " +
    "score is allowed to drive control. First, latency: the sensor-to-formed-" +
    "signal delay and the update rate have to be fast enough that the controller " +
    "can actually act on the number. Second, stability: when nothing is moving, " +
    "the scatter of s has to be small, because a quiet noise floor is what every " +
    "other measurement is read against. Third, a graded coupling response: as " +
    "acoustic coupling is deliberately lost, s should decline smoothly, so " +
    "degradation is visible early rather than as a sudden cliff. Fourth, local " +
    "pose-response: s should change with small, bounded probe-pose offsets, so " +
    "that better and worse nearby poses are distinguishable, which is exactly the " +
    "capture basin a controller needs. Two secondary checks confirm the score " +
    "still means what it should: agreement with expert-rated adequacy, and " +
    "rejection of off-target views. Each property is decided by a pre-specified " +
    "rule; the primary contrast is the runtime score against the strongest non-" +
    "integrated baseline. Crucially, the same data also select the temporal-" +
    "aggregation operating point: the fastest frame-level output is not assumed " +
    "best, so we choose the aggregation that buys stability without spending the " +
    "latency budget. Together these define the control-eligible operating " +
    "envelope. (~50 s.)\n\n" +
    "Transition in (from Slide 19): \"With the comparators fixed, the next " +
    "question is what each property has to demonstrate to count as a pass.\"\n\n" +
    "Transition out (to Slide 21): \"Those rules produce one of three outcomes, " +
    "which is what the next slide lays out.\"\n\n" +
    "Note: the endpoints/decision-rules slide (outline 06-05), kept conceptual on " +
    "purpose. Every number is deliberately OFF the face and lives in backup: the " +
    "latency bound (100/150 ms) and 10 Hz update rate, the stability floor (MAD " +
    "<= 0.05), the graded-response and pose-response trend tests (|rho| >= 0.7, " +
    "p < 0.05), the expert-agreement kappa band, independent analysis units, " +
    "effect sizes / CIs, trend estimators, coupling levels, and the pose protocol. " +
    "The four control-readiness behaviors were named on Slides 11/14/15 and " +
    "motivated on Slide 17; this slide operationalizes them as accept/decide " +
    "rules without restating the thresholds. Citation-free face by design: the " +
    "expert-adequacy agreement check cites Alquwaynim inter-rater kappa ~0.62-0.64 " +
    "[19] in notes only, and it is the model-facing score-vs-expert check, NOT the " +
    "downstream blinded-reader adjudication of acquired views (that separation is " +
    "owned by Slides 16 and 11). The temporal-aggregation operating-point selection " +
    "follows the Shida 2 s temporal-aggregation precedent [11]; the 'fastest is " +
    "not best' framing answers the latency-vs-stability tradeoff (F2). Cobalt is " +
    "reserved for the signal glyph s, the one accented envelope phrase, and the " +
    "takeaway phrase. Addresses Theme B (the signal is tested, not assumed) and " +
    "the committee's expectation of pre-specified acceptance criteria.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const right = SLIDE.W - mx;
    const cw = SLIDE.W - 2 * mx;

    const c = {
      section: "Aim 1: Runtime Signal Qualification",
      title: "Endpoints and Decision Rules",
      subtitle: "Four measurable properties define the control-eligible operating envelope.",
      headers: ["PROPERTY", "MEASURED BEHAVIOR", "WHAT IT DECIDES"],
      rows: [
        {
          name: "Latency",
          sub: "timeliness",
          behavior: "Sensor-to-formed-signal delay and update rate.",
          decides: "Fast enough to act on.",
        },
        {
          name: "Stability",
          sub: "noise floor",
          // signal glyph is semantic -> cobalt mono
          behavior: [["Scatter of ", 0], ["s", 1], [" held constant.", 0]],
          decides: "A quiet floor to measure against.",
        },
        {
          name: "Graded coupling response",
          sub: "no cliff",
          behavior: [["s", 1], [" declines as acoustic coupling is lost.", 0]],
          decides: "Degradation is visible, not a cliff.",
        },
        {
          name: "Local pose-response",
          sub: "capture basin",
          behavior: [["s", 1], [" changes with bounded probe-pose offsets.", 0]],
          decides: "Better and worse nearby poses are distinguishable.",
        },
      ],
      secLabel: "SECONDARY CHECKS",
      secBody:
        "Agreement with expert-rated adequacy and off-target view rejection: " +
        "the score still means what it should.",
      gate: [
        ["Pre-specified rules decide each property; together they define the ", 0],
        ["control-eligible operating envelope", 1],
        [" and select the temporal-aggregation operating point: the fastest frame-level output is not assumed best.", 0],
      ],
      contrast: "Primary contrast: the runtime score s vs. the strongest non-integrated baseline.",
    };

    slide.background = { color: PALETTE.bg };

    // --- baked left spine + per-row accent nodes (opaque, full-bleed) --------
    // node centers track the vertical mid of each property band
    const rowMidY = (i) => GEO.rowTop + i * (GEO.rowH + GEO.rowGap) + GEO.rowH / 2;
    const topMid = rowMidY(0);
    const botMid = rowMidY(c.rows.length - 1);
    const seg = (x1, y1, x2, y2) =>
      `M${PX(x1).toFixed(1)} ${PX(y1).toFixed(1)} L${PX(x2).toFixed(1)} ${PX(y2).toFixed(1)}`;

    const nodesSvg = c.rows
      .map((_, i) => {
        const cy = rowMidY(i);
        return (
          `<circle cx="${PX(SPINE.x).toFixed(1)}" cy="${PX(cy).toFixed(1)}" ` +
          `r="${PX(SPINE.nodeR).toFixed(1)}" fill="#${SPINE.nodeFill}"/>`
        );
      })
      .join("");

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // continuity spine through the four property nodes
      `<path d="${seg(SPINE.x, topMid, SPINE.x, botMid)}" fill="none" ` +
      `stroke="#${SPINE.spineColor}" stroke-width="${SPINE.spineStroke}" stroke-linecap="round"/>` +
      nodesSvg +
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

    // --- column headers + rule ----------------------------------------------
    const cols = [
      { x: GEO.colPropX, w: GEO.colPropW },
      { x: GEO.colBehX, w: GEO.colBehW },
      { x: GEO.colDecX, w: GEO.colDecW },
    ];
    c.headers.forEach((label, i) => {
      h.text(slide, label, {
        x: cols[i].x, y: GEO.headerY, w: cols[i].w, h: GEO.headerH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headerSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
      });
    });
    h.addLine(slide, mx, GEO.headerRuleY, right, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- four primary property bands ----------------------------------------
    const behColor = "3A4453";
    c.rows.forEach((r, i) => {
      const ry = GEO.rowTop + i * (GEO.rowH + GEO.rowGap);

      // white card spanning property -> decides columns; the cobalt spine node
      // sits just outboard of the property name
      h.rect(slide, GEO.colPropX, ry, right - GEO.colPropX, GEO.rowH, {
        round: true, radius: GEO.rowRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
      });

      // property name + small descriptor
      h.text(slide, [
        { text: r.name, options: { fontFace: FONTS.body, fontSize: GEO.propNameSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: r.sub, options: { fontFace: FONTS.body, fontSize: GEO.propSubSize, color: PALETTE.muted } },
      ], {
        x: GEO.colPropX + GEO.rowPadX, y: ry, w: GEO.colPropW - GEO.rowPadX, h: GEO.rowH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.propLine,
      });

      // measured behavior (signal glyph stays cobalt mono where it appears)
      const behContent = typeof r.behavior === "string"
        ? r.behavior
        : h.runs(r.behavior, { mono: true, color: behColor });
      h.text(slide, behContent, {
        x: GEO.colBehX, y: ry, w: GEO.colBehW - 0.14, h: GEO.rowH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.behSize,
        color: behColor, lineSpacingMultiple: GEO.behLine,
      });

      // what it decides
      h.text(slide, r.decides, {
        x: GEO.colDecX, y: ry, w: GEO.colDecW - GEO.rowPadX, h: GEO.rowH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.decSize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.decLine,
      });
    });

    // --- the gate / envelope line -------------------------------------------
    h.text(slide, h.runs(c.gate), {
      x: GEO.colPropX, y: GEO.gateY, w: right - GEO.colPropX, h: GEO.gateH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.gateSize,
      lineSpacingMultiple: GEO.gateLine,
    });

    // --- secondary validity-check strip -------------------------------------
    h.rect(slide, GEO.colPropX, GEO.secY, right - GEO.colPropX, GEO.secH, {
      round: true, radius: GEO.secRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, c.secLabel, {
      x: GEO.colPropX + GEO.secPadX, y: GEO.secY, w: GEO.secLabelW, h: GEO.secH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.secLabelSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
    });
    h.text(slide, c.secBody, {
      x: GEO.colPropX + GEO.secPadX + GEO.secLabelW, y: GEO.secY,
      w: right - GEO.colPropX - 2 * GEO.secPadX - GEO.secLabelW, h: GEO.secH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.secBodySize,
      color: PALETTE.muted, lineSpacingMultiple: GEO.secLine,
    });

    // --- takeaway + small primary-contrast note -----------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Aim 1 produces the ", 0],
      ["operating envelope", 1],
      [" inside which the score is allowed to drive control.", 0],
    ], { size: GEO.takeawaySize });
    h.text(slide, c.contrast, {
      x: mx, y: GEO.contrastY, w: cw, h: GEO.contrastH,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.contrastSize,
      italic: true, color: PALETTE.muted,
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

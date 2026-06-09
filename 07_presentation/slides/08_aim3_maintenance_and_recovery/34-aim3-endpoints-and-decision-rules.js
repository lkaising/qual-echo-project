// 34-aim3-endpoints-and-decision-rules.js

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// The maintenance / recovery timeline schematic is baked into one opaque
// full-bleed raster (same discipline as slides 17/18/20) so the LibreOffice
// PDF export does not choke on shape shadows / transparent overlays: a cobalt
// s(t) trace holds above a dashed cobalt s* threshold, an imposed loss drops it
// below, then recovery re-crosses s*. The white endpoint-tier cards and all
// text are layered on top as pptxgenjs shapes. All coordinates are inches in
// the page frame; PX() converts to the 1920x1080 overlay grid.
const TL = {
  x: 1.18, top: 1.94,   // plot box origin (inches)
  base: 3.0,            // s = 0 baseline (bottom of the trace band)
  sStarY: 2.36,         // dashed s* threshold line
  high: 2.06,           // held-maintenance trace height
  loss: 2.78,           // depth the trace falls to during the imposed loss
  // x breakpoints across the trace (inches)
  startX: 1.46, lossX: 5.55, reattainX: 7.95, endX: 12.0,
  traceStroke: 6.0, sStarStroke: 3.0,
  axisColor: "C3CBD4", axisStroke: 2.2,
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // schematic phase labels under the timeline
  phaseLabelY: 3.16, phaseLabelH: 0.22, phaseLabelSize: 10.5, phaseSpacing: 0.8,

  // three endpoint-tier cards
  tierY: 3.56, tierH: 1.84, tierGap: 0.22, tierRadius: 0.11, tierPadX: 0.2,
  tierLabelY: 0.16, tierLabelSize: 11, tierLabelSpacing: 1.2, tierLabelH: 0.22,
  tierNameY: 0.42, tierNameSize: 15, tierNameSubSize: 10.5, tierNameLine: 1.08,
  tierBodyY: 1.04, tierBodySize: 10.5, tierBodyLine: 1.14,
  ruleInsetY: 0.95,

  // rigor / denominator note strip
  rigorY: 5.58, rigorH: 0.5, rigorRadius: 0.09, rigorPadX: 0.2,
  rigorLabelW: 1.55, rigorLabelSize: 10.5, rigorBodySize: 11, rigorLine: 1.12,

  takeawayY: 6.22, takeawaySize: 15,
};

module.exports = {
  id: "aim3-endpoints",
  notes:
    "This is the Aim 3 acceptance contract, and the key move is that the " +
    "endpoints are a hierarchy, not three coordinate primaries. The schematic at " +
    "the top is the whole test in one picture: the runtime signal s holds above " +
    "its threshold s* while the view is maintained, an imposed loss knocks it " +
    "below, and recovery is the controller pulling it back across s*. The lead " +
    "primary, and the sole gate on the headline integration claim, is maintenance " +
    "duration: how long s stays above s* with blinded diagnostic-quality " +
    "confirmation, right-censored at a sixty-second window. The effect is a hazard " +
    "ratio for loss of maintenance, integrated versus pose-only, and the minimum " +
    "meaningful difference is carried by the restricted-mean-survival-time " +
    "difference to sixty seconds, declared only if the lower bound of its " +
    "ninety-five percent confidence interval clears that margin. Recovery is a key " +
    "supporting contrast, recovery time among recovered trials and recovery " +
    "success across all loss-subjected trials, each with its own margin under the " +
    "same confidence-interval rule and a thirty-second recovery budget, but it " +
    "does not co-gate. Severity-dependent degradation, the change in the " +
    "maintenance effect across the disturbance sweep, is secondary. Force safety, " +
    "peak force, contact-force variance, and dwell within the envelope, is a " +
    "within-bounds constraint with no margin and no non-inferiority test, because " +
    "no validated TTE force envelope exists to set one against. The whole thing is " +
    "fit with Kaplan-Meier plus a shared-frailty survival model that absorbs the " +
    "nested within-condition repeats, and crucially maintenance cannot reward " +
    "holding a bad view: a scalar-high, quality-low segment is a failure, and " +
    "non-recoveries are retained in the denominator rather than assigned a max. " +
    "(~55 s.)\n\n" +
    "Transition in (from Slide 33): \"With the arms and the disturbance fixed, the " +
    "next question is exactly what we measure and how we decide.\"\n\n" +
    "Transition out (to Slide 35): \"Those rules produce a small set of " +
    "interpretable outcomes, which is what the next slide lays out.\"\n\n" +
    "Note: the endpoints/decision-rules slide (outline 08-05), kept conceptual on " +
    "purpose and matching the Slide 20 row-framework + Slide 18 baked-schematic " +
    "idiom. The locked endpoint hierarchy is on the face exactly as the structure " +
    "requires: maintenance is the SOLE lead-gate primary, recovery is supporting " +
    "and does NOT co-gate, force safety is a within-bounds constraint with NO MMD " +
    "and NO non-inferiority margin. Every number lives in backup and is OFF the " +
    "face except the two anchoring window/budget figures (60 s observation, 30 s " +
    "recovery) and the s* threshold device, which are conceptual anchors, not " +
    "decision thresholds: the KM math, the ~0.5 s maintenance dip tolerance, the " +
    "2 s re-attainment hold (inherited from Aim 2), per-arm trial counts (~two " +
    "dozen/arm), the exact shared-frailty / mixed-effects survival-model spec, the " +
    "RMST margin value, and the hazard-ratio CI machinery are all backup. The " +
    "blinded diagnostic-quality reads follow BSE/ASE view criteria [21],[6] (cited " +
    "in notes only); the maintenance-cannot-reward-a-bad-view rule is the " +
    "scalar-high / quality-low failure discipline that runs through every aim " +
    "(Slides 16, 11). The survival framing follows the locked Aim 3 endpoint " +
    "hierarchy: maintenance leads because requiring two co-primaries to both clear " +
    "costs power at the small phantom n, force safety is a constraint because no " +
    "validated TTE force envelope exists to set a non-inferiority margin against " +
    "[17], and RMST anchors the MMD because it stays defined under heavy 60 s " +
    "censoring where a median maintenance time can vanish. Volunteer analysis is " +
    "descriptive and participant-level, not part of the gated decision (spoken; " +
    "detail on Slide 32). Citation-free face by design. Cobalt is reserved for the " +
    "signal s and threshold s* in the schematic, the maintenance-duration lead " +
    "label, the RMST-to-60 s decision device, and the one takeaway phrase — four " +
    "semantic spans, no creep onto the supporting or constraint tiers. Addresses " +
    "the committee's expectation of a pre-specified, ungameable endpoint and the " +
    "Aim 3 power concern on co-primaries.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "Endpoints and Decision Rules",
      subtitle:
        "Maintenance duration and recovery are judged with diagnostic-quality and safety guardrails.",
      // schematic labels
      sTrace: "s",
      sStar: "s*",
      phaseMaintain: "MAINTAIN  ·  s HELD ABOVE s*",
      phaseLoss: "IMPOSED LOSS",
      phaseRecover: "RECOVER  ·  s RE-CROSSES s*",
      windowNote: "60 s observation window",
      // three endpoint tiers
      tiers: [
        {
          label: "LEAD PRIMARY  ·  GATES THE CLAIM",
          accentLabel: true,
          name: [["Maintenance duration", 1]],
          sub: "above s* + blinded diagnostic-quality confirmation",
          body: [
            ["Effect: hazard ratio for loss of maintenance, integrated vs. pose-only. ", 0],
            ["The RMST-to-60 s difference", 1],
            [" carries the meaningful margin, declared only if its 95% CI lower bound clears it. Censored at 60 s.", 0],
          ],
        },
        {
          label: "SUPPORTING  ·  DOES NOT CO-GATE",
          accentLabel: false,
          name: [["Recovery + degradation", 0]],
          sub: "each carries its own margin, same CI rule",
          body: [
            ["Recovery time (recovered trials) and recovery success (all loss-subjected trials); 30 s recovery budget. Severity-dependent degradation: change in the maintenance effect across the sweep.", 0],
          ],
        },
        {
          label: "CONSTRAINT  ·  WITHIN BOUNDS",
          accentLabel: false,
          name: [["Force safety", 0]],
          sub: "no margin, no non-inferiority test",
          body: [
            ["Peak force, contact-force variance, and dwell stay within the safety envelope. A bound to respect, not a difference to win.", 0],
          ],
        },
      ],
      rigorLabel: "BY CONSTRUCTION",
      rigorBody: [
        ["Kaplan-Meier + a shared-frailty survival model absorbs nested within-condition repeats; every endpoint keeps its denominator, non-recoveries retained. ", 0],
        ["A scalar-high, quality-low segment is a failure", 1],
        [": maintenance cannot be earned by holding a bad view.", 0],
      ],
      takeaway: [
        ["Maintenance is the ", 0],
        ["lead primary", 1],
        ["; recovery supports it; force safety only constrains it; none can be gamed by holding a bad view.", 0],
      ],
    };

    slide.background = { color: PALETTE.bg };

    // --- baked maintenance / recovery timeline schematic (opaque, full-bleed) ---
    const ux = (v) => PX(v).toFixed(1);
    // s(t): hold high, fall at the imposed loss, recover and re-cross s*, hold.
    const lossEdgeX = TL.lossX + 0.1;       // sharp drop edge
    const recStartX = TL.lossX + 0.55;      // controller begins to pull back
    const tracePts = [
      [TL.startX, TL.high],
      [TL.lossX, TL.high],
      [lossEdgeX, TL.loss],
      [recStartX, TL.loss],
      [TL.reattainX, TL.high],
      [TL.endX, TL.high],
    ];
    const tracePath = tracePts
      .map(([x, y], i) => `${i ? "L" : "M"}${ux(x)} ${ux(y)}`)
      .join(" ");

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<marker id="ar" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" ` +
      `refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#${TL.axisColor}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // L-shaped axes (time -> ; s ^)
      `<path d="M${ux(TL.x)} ${ux(TL.top)} L${ux(TL.x)} ${ux(TL.base)} L${ux(TL.endX)} ${ux(TL.base)}" ` +
      `fill="none" stroke="#${TL.axisColor}" stroke-width="${TL.axisStroke}" ` +
      `stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ar)"/>` +
      `<path d="M${ux(TL.x)} ${ux(TL.base)} L${ux(TL.x)} ${ux(TL.top)}" fill="none" ` +
      `stroke="#${TL.axisColor}" stroke-width="${TL.axisStroke}" marker-end="url(#ar)"/>` +
      // dashed cobalt s* threshold
      `<path d="M${ux(TL.x)} ${ux(TL.sStarY)} L${ux(TL.endX)} ${ux(TL.sStarY)}" fill="none" ` +
      `stroke="#${accent}" stroke-width="${TL.sStarStroke}" stroke-dasharray="9 7" stroke-linecap="round"/>` +
      // imposed-loss marker (neutral dashed vertical at the loss onset)
      `<path d="M${ux(TL.lossX)} ${ux(TL.top + 0.05)} L${ux(TL.lossX)} ${ux(TL.base)}" fill="none" ` +
      `stroke="#${PALETTE.hairline}" stroke-width="2.0" stroke-dasharray="4 5"/>` +
      // cobalt s(t) trace
      `<path d="${tracePath}" fill="none" stroke="#${accent}" ` +
      `stroke-width="${TL.traceStroke}" stroke-linecap="round" stroke-linejoin="round"/>` +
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

    // --- schematic glyph labels (s trace, s* threshold) ---------------------
    // cobalt s by the held trace
    h.text(slide, c.sTrace, {
      x: TL.startX + 0.04, y: TL.high - 0.36, w: 0.4, h: 0.26,
      align: "left", valign: "bottom", fontFace: FONTS.mono, fontSize: 16, bold: true, color: accent,
    });
    // cobalt s* by the dashed threshold (right side)
    h.text(slide, c.sStar, {
      x: TL.endX - 0.6, y: TL.sStarY - 0.32, w: 0.5, h: 0.24,
      align: "right", valign: "bottom", fontFace: FONTS.mono, fontSize: 14, bold: true, color: accent,
    });
    // 60 s window note, small muted, upper-right of the plot
    h.text(slide, c.windowNote, {
      x: TL.endX - 2.6, y: TL.top - 0.04, w: 2.6, h: 0.22,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: 9.5, italic: true, color: PALETTE.muted,
    });

    // --- phase labels under the timeline ------------------------------------
    const phase = (txt, x, w, align) =>
      h.text(slide, txt, {
        x, y: GEO.phaseLabelY, w, h: GEO.phaseLabelH,
        align, valign: "top", fontFace: FONTS.body, fontSize: GEO.phaseLabelSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.phaseSpacing,
      });
    phase(c.phaseMaintain, TL.startX, TL.lossX - TL.startX - 0.1, "left");
    phase(c.phaseLoss, TL.lossX - 0.9, 1.8, "center");
    phase(c.phaseRecover, TL.reattainX - 0.2, TL.endX - TL.reattainX + 0.2, "left");

    // --- three endpoint-tier cards ------------------------------------------
    const tierW = (cw - 2 * GEO.tierGap) / 3;
    c.tiers.forEach((t, i) => {
      const tx = mx + i * (tierW + GEO.tierGap);
      h.rect(slide, tx, GEO.tierY, tierW, GEO.tierH, {
        round: true, radius: GEO.tierRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
      });

      // tier label (lead-primary label is cobalt; others stay muted)
      h.text(slide, t.label, {
        x: tx + GEO.tierPadX, y: GEO.tierY + GEO.tierLabelY, w: tierW - 2 * GEO.tierPadX, h: GEO.tierLabelH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.tierLabelSize,
        bold: true, color: t.accentLabel ? accent : PALETTE.muted, charSpacing: GEO.tierLabelSpacing,
      });

      // endpoint name + descriptor (name accent only on the lead primary)
      const nameRuns = h.runs(t.name).map((run) => ({
        text: run.text,
        options: { ...run.options, fontSize: GEO.tierNameSize, bold: true, breakLine: true },
      }));
      h.text(slide, [
        ...nameRuns,
        { text: t.sub, options: { fontFace: FONTS.body, fontSize: GEO.tierNameSubSize, color: PALETTE.muted } },
      ], {
        x: tx + GEO.tierPadX, y: GEO.tierY + GEO.tierNameY, w: tierW - 2 * GEO.tierPadX, h: 0.52,
        align: "left", valign: "top", lineSpacingMultiple: GEO.tierNameLine,
      });

      // thin rule separating the descriptor from the rule body
      h.addLine(
        slide, tx + GEO.tierPadX, GEO.tierY + GEO.ruleInsetY,
        tx + tierW - GEO.tierPadX, GEO.tierY + GEO.ruleInsetY,
        { color: PALETTE.hairline, width: 1 }
      );

      // decision-rule body (RMST device cobalt only on the lead primary)
      h.text(slide, h.runs(t.body, { color: "3A4453" }), {
        x: tx + GEO.tierPadX, y: GEO.tierY + GEO.tierBodyY, w: tierW - 2 * GEO.tierPadX, h: GEO.tierH - GEO.tierBodyY - 0.1,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.tierBodySize,
        color: "3A4453", lineSpacingMultiple: GEO.tierBodyLine,
      });
    });

    // --- rigor / denominator note strip -------------------------------------
    h.rect(slide, mx, GEO.rigorY, cw, GEO.rigorH, {
      round: true, radius: GEO.rigorRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, c.rigorLabel, {
      x: mx + GEO.rigorPadX, y: GEO.rigorY, w: GEO.rigorLabelW, h: GEO.rigorH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.rigorLabelSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.tierLabelSpacing,
    });
    // the "scalar-high / quality-low = failure" clause is emphasized ink (not
    // cobalt) so it reads as discipline, not as one of the four semantic accents
    h.text(slide, h.runs(c.rigorBody, { accentOpts: { bold: true, color: PALETTE.ink }, color: PALETTE.muted }), {
      x: mx + GEO.rigorPadX + GEO.rigorLabelW, y: GEO.rigorY,
      w: cw - 2 * GEO.rigorPadX - GEO.rigorLabelW, h: GEO.rigorH,
      align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.rigorBodySize,
      color: PALETTE.muted, lineSpacingMultiple: GEO.rigorLine,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway, { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

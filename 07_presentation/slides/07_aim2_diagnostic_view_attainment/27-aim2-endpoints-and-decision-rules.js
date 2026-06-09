// 27-aim2-endpoints-and-decision-rules.js

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// Two-track header geometry (inches). The AND-join (the two parallel
// endpoint tracks converging into one "both must hold" node) is baked into a
// single opaque full-bleed raster so the LibreOffice PDF export does not choke
// on shape shadows / transparent overlays; the track cards, the join node, and
// all text are layered on top as pptxgenjs.
const TRACK = {
  y: 2.02, h: 1.04, radius: 0.11,
  aX: 0.9, w: 5.18,           // Track A card
  bX: 7.253,                  // Track B card (mirrors A: 12.433 - 5.18)
  joinCy: 3.64,               // y of the "both must hold" join node
  nodeR: 0.205,               // join-node radius
  cardFill: "FFFFFF",
  neutralStroke: 2.6,
  joinStroke: 5.2,
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // Two-track band
  trackLabelDY: 0.13, trackLabelSize: 11, trackLabelSpacing: 1.4,
  trackPadX: 0.24,
  trackBodySize: 12, trackLine: 1.18,

  // Join node + caption
  joinSize: 11.5,
  joinNoteY: 3.86, joinNoteH: 0.26, joinNoteSize: 11,

  // Endpoint rows
  rowsLabelY: 4.28, rowsLabelSize: 12, rowsLabelSpacing: 1.5,
  headRuleY: 4.58,
  roleX: 0.9, roleW: 1.5,
  endpX: 2.5, endpW: 3.3,
  ruleX: 5.86, ruleW: 6.573,
  rowY0: 4.76, rowStep: 0.335, rowH: 0.32,
  roleSize: 11.5, endpSize: 12.5, ruleSize: 12, rowLine: 1.1,
  dotD: 0.095,

  failY: 6.09, failH: 0.26, failSize: 11,

  takeawayY: 6.42, takeawaySize: 15,
};

module.exports = {
  id: "aim2-endpoints",
  notes:
    "This slide makes the success rule explicit, and its spine is a separation: " +
    "attainment is judged on two tracks that must both hold. On the control " +
    "track, the runtime signal s has to cross and hold at or above its threshold " +
    "s* for a sustained interval, not just touch it on a single best frame. On " +
    "the quality track, two independent readers, blinded to arm and to s, score " +
    "each acquired view against view-specific BSE and ASE criteria. The signal " +
    "never grades its own success. With that separation in place, the endpoints " +
    "read cleanly. The primary endpoint is the attainment success rate, and the " +
    "decision rule is conservative: we declare a force-coupling benefit only if " +
    "the lower bound of the 95% confidence interval on integrated minus " +
    "pose-only clears plus ten percentage points, our pre-specified minimum " +
    "meaningful difference. Time-to-view is a supporting efficiency contrast " +
    "against that same comparator. The guardrail protects against trading quality " +
    "for speed: the diagnostic-quality rate at attainment is preserved only if " +
    "its interval lower bound stays above minus fifteen points. Repeatability and " +
    "contact-force behavior are secondary. And the accounting is honest: " +
    "timeouts at the 120-second window and any force-safety aborts stay in the " +
    "denominator, so no arm can win by quietly dropping its hard trials. (~50 s.)\n\n" +
    "Transition in (from Slide 26): \"The four matched arms set up a fair " +
    "comparison; here is exactly what we measure and the rule that decides it.\"\n\n" +
    "Transition out (to Slide 28): \"With endpoints and rules fixed, here is what " +
    "we expect, and what each outcome would mean.\"\n\n" +
    "Note: the endpoints-and-decision-rules slide for Aim 2 (Theme C, each aim is " +
    "a pre-specified test; serves the advisor's scalar-high / quality-low concern). " +
    "The load-bearing idea is the two-endpoint separation: controller attainment " +
    "is defined by s crossing s*, diagnostic adequacy is judged by independent " +
    "blinded readers, and s never grades itself, that is the off-slide claim the " +
    "design protects. Blinded-reader scoring is against the BSE minimum dataset " +
    "and the ASE comprehensive-TTE criteria; cite [21] (Robinson BSE) and [6] " +
    "(Mitchell ASE) in narration only, kept off the face. Inter-rater agreement " +
    "(kappa band, [19] Alquwaynim) is spoken, not shown. The +10 pp MMD on the " +
    "primary and the -15 pp guardrail are read as 95% CI lower bounds, not p-values; " +
    "this is deliberately an interval / MMD framing, not a significance-test framing. " +
    "The Echo-Robot ~78% A4C pose-only anchor ([15] proposal / Echo-Robot [8] deck) " +
    "is intentionally NOT shown here, it lives on Slide 28's expected-outcome band, " +
    "so this slide carries no visible citation (matching Slides 16-17). Failed-trial " +
    "accounting names the 120 s timeout window and force-safety aborts staying in " +
    "the denominator; the sustained-hold / temporal-aggregation precedent ([11] " +
    "Shida, ~2 s) and the force bound ([17] Ulrich) are referenced in narration. " +
    "Deferred to backup: the full mixed-effects model, power, the independent-unit / " +
    "matched-block structure, the exact s* value, and the exact sustained-interval " +
    "duration. Cobalt reserved for the signal pair s / s*, the +10 pp primary " +
    "threshold, and the takeaway phrase (four spans).",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "Endpoints and Decision Rules",
      subtitle:
        "Attainment succeeds only if speed and signal crossing preserve diagnostic quality.",

      trackA: {
        label: "CONTROLLER ATTAINMENT",
        sub: "defined by the signal",
        body: [
          ["The signal ", false],
          ["s", true],
          [" crosses and holds at or above ", false],
          ["s*", true],
          [" for a sustained interval, not a single best frame.", false],
        ],
      },
      trackB: {
        label: "DIAGNOSTIC QUALITY",
        sub: "defined by blinded readers",
        body: [
          ["Two independent readers, blinded to arm and to the signal, score " +
            "each view against view-specific BSE / ASE criteria.", false],
        ],
      },
      joinGlyph: "AND",
      joinNote: [
        ["Separate endpoints: ", false],
        ["s", true],
        [" never grades its own success.", false],
      ],

      rowsLabel: "ENDPOINTS AND THE RULE THAT DECIDES EACH",
      rows: [
        {
          role: "PRIMARY",
          roleColor: PALETTE.ink,
          dot: accent,
          endpoint: "Attainment success rate",
          rule: [
            ["Declared only if the integrated − pose-only 95% CI lower bound clears ", false],
            ["+10 pp", true],
            [".", false],
          ],
        },
        {
          role: "SUPPORTING",
          roleColor: PALETTE.muted,
          dot: PALETTE.muted,
          endpoint: "Time-to-view",
          rule: [
            ["Efficiency contrast against the same pose-only comparator.", false],
          ],
        },
        {
          role: "GUARDRAIL",
          roleColor: PALETTE.muted,
          dot: PALETTE.muted,
          endpoint: "Diagnostic-quality rate",
          rule: [
            ["Preserved only if its 95% CI lower bound stays above −15 pp.", false],
          ],
        },
        {
          role: "SECONDARY",
          roleColor: PALETTE.muted,
          dot: PALETTE.muted,
          endpoint: "Repeatability · contact force",
          rule: [
            ["Consistency of attainment, and contact-force variance and peak.", false],
          ],
        },
      ],

      fail: [
        { text: "Failed-trial accounting:  ", options: {
          fontFace: FONTS.body, fontSize: GEO.failSize, bold: true, italic: true, color: PALETTE.muted,
        } },
        { text: "timeouts (120 s window) and force-safety aborts stay in the " +
          "denominator; no arm wins by excluding its hard trials.", options: {
          fontFace: FONTS.body, fontSize: GEO.failSize, italic: true, color: PALETTE.muted,
        } },
      ],
    };

    slide.background = { color: PALETTE.bg };

    // --- baked AND-join overlay (opaque, full-bleed) ------------------------
    const seg = (x1, y1, x2, y2) =>
      `M${PX(x1).toFixed(1)} ${PX(y1).toFixed(1)} L${PX(x2).toFixed(1)} ${PX(y2).toFixed(1)}`;
    const aCx = TRACK.aX + TRACK.w / 2;
    const bCx = TRACK.bX + TRACK.w / 2;
    const cx = (aCx + bCx) / 2; // page-center join column
    const trackBot = TRACK.y + TRACK.h;
    const elbowY = TRACK.joinCy - TRACK.nodeR - 0.18;

    const nLine = (d) =>
      `<path d="${d}" fill="none" stroke="#${PALETTE.hairline}" ` +
      `stroke-width="${TRACK.neutralStroke}" stroke-linecap="round" stroke-linejoin="round"/>`;

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // Track A drops, elbows toward center
      nLine(seg(aCx, trackBot, aCx, elbowY)) +
      nLine(seg(aCx, elbowY, cx, elbowY)) +
      // Track B drops, elbows toward center
      nLine(seg(bCx, trackBot, bCx, elbowY)) +
      nLine(seg(bCx, elbowY, cx, elbowY)) +
      // short stem down into the join node
      nLine(seg(cx, elbowY, cx, TRACK.joinCy - TRACK.nodeR)) +
      // the cobalt "both must hold" join node
      `<circle cx="${PX(cx).toFixed(1)}" cy="${PX(TRACK.joinCy).toFixed(1)}" ` +
      `r="${PX(TRACK.nodeR).toFixed(1)}" fill="#FFFFFF" stroke="#${accent}" ` +
      `stroke-width="${TRACK.joinStroke}"/>` +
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

    // --- two parallel tracks ------------------------------------------------
    const trackCard = (track, x) => {
      h.rect(slide, x, TRACK.y, TRACK.w, TRACK.h, {
        round: true, radius: TRACK.radius, fill: TRACK.cardFill,
        line: PALETTE.hairline, lineW: 1,
      });
      h.text(slide, [
        { text: track.label, options: {
          fontFace: FONTS.body, fontSize: GEO.trackLabelSize, bold: true,
          color: PALETTE.muted, charSpacing: GEO.trackLabelSpacing, breakLine: true,
        } },
        { text: track.sub, options: {
          fontFace: FONTS.body, fontSize: GEO.trackLabelSize, italic: true, color: PALETTE.muted,
        } },
      ], {
        x: x + GEO.trackPadX, y: TRACK.y + GEO.trackLabelDY, w: TRACK.w - 2 * GEO.trackPadX, h: 0.42,
        align: "left", valign: "top", lineSpacingMultiple: 1.12,
      });
      h.text(slide, h.runs(track.body, { accentOpts: { fontFace: FONTS.mono } }), {
        x: x + GEO.trackPadX, y: TRACK.y + 0.52, w: TRACK.w - 2 * GEO.trackPadX, h: TRACK.h - 0.6,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.trackBodySize,
        color: PALETTE.ink, lineSpacingMultiple: GEO.trackLine,
      });
    };
    trackCard(c.trackA, TRACK.aX);
    trackCard(c.trackB, TRACK.bX);

    // --- AND-join node glyph + caption --------------------------------------
    const joinCx = (TRACK.aX + TRACK.w / 2 + TRACK.bX + TRACK.w / 2) / 2;
    h.text(slide, c.joinGlyph, {
      x: joinCx - TRACK.nodeR, y: TRACK.joinCy - TRACK.nodeR,
      w: 2 * TRACK.nodeR, h: 2 * TRACK.nodeR,
      align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.joinSize,
      bold: true, color: accent,
    });
    h.text(slide, h.runs(c.joinNote, { accentOpts: { fontFace: FONTS.mono } }), {
      x: mx, y: GEO.joinNoteY, w: cw, h: GEO.joinNoteH,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.joinNoteSize,
      color: PALETTE.muted,
    });

    // --- endpoint rows ------------------------------------------------------
    h.text(slide, c.rowsLabel, {
      x: mx, y: GEO.rowsLabelY, w: cw, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.rowsLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.rowsLabelSpacing, valign: "top",
    });
    h.addLine(slide, mx, GEO.headRuleY, SLIDE.W - mx, GEO.headRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    c.rows.forEach((r, i) => {
      const y = GEO.rowY0 + i * GEO.rowStep;
      // role dot
      h.rect(slide, GEO.roleX, y + 0.06, GEO.dotD, GEO.dotD, { fill: r.dot });
      h.text(slide, r.role, {
        x: GEO.roleX + 0.2, y, w: GEO.roleW - 0.2, h: GEO.rowH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.roleSize,
        bold: true, color: r.roleColor, charSpacing: 0.6,
      });
      h.text(slide, r.endpoint, {
        x: GEO.endpX, y, w: GEO.endpW, h: GEO.rowH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.endpSize,
        bold: true, color: PALETTE.ink, lineSpacingMultiple: GEO.rowLine,
      });
      h.text(slide, h.runs(r.rule, { accentOpts: { fontFace: FONTS.mono } }), {
        x: GEO.ruleX, y, w: GEO.ruleW, h: GEO.rowH,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.ruleSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.rowLine,
      });
      if (i < c.rows.length - 1) {
        h.addLine(slide, mx, y + GEO.rowStep - 0.04, SLIDE.W - mx, y + GEO.rowStep - 0.04, {
          color: PALETTE.grid, width: 0.75,
        });
      }
    });

    // --- failed-trial accounting --------------------------------------------
    h.text(slide, c.fail, {
      x: mx, y: GEO.failY, w: cw, h: GEO.failH,
      align: "left", valign: "top",
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Attainment counts ", 0],
      ["only when both", 1],
      [" the signal crosses and blinded readers pass the view.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 33-aim3-study-design-and-comparators.js

const PX = (inch) => inch * 144; // bracket overlay authored at 144 px / inch (1920x1080)

// The only baked connective tissue here is the cobalt PRIMARY-CONTRAST bracket
// embracing the top two arm rows (integrated vs. pose-only). It is rendered
// into ONE opaque full-bleed raster (rect bg = PALETTE.bg) so the LibreOffice
// PDF export does not choke on shape shadows / transparent overlays; the arm
// cards, stage glyphs, and all text are layered on top as pptxgenjs, exactly as
// slide 26 / slide 18 do.
const BRK = { stroke: 3.0, radius: 0.13 };

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // column geometry (arm label | phantom glyph | volunteer glyph | role)
  armColX: 0.9, armColW: 4.55,
  phantomColCx: 6.05, volunteerColCx: 7.55, roleColX: 8.6, roleW: 3.6,
  glyphHeaderW: 1.7, // narrow box for each centered glyph-column header

  headerY: 1.9, headerH: 0.6, headerSize: 11.5, headerSpacing: 1.0, headerLine: 1.02,
  headerRuleY: 2.58,

  // four compact arm rows
  row0Y: 2.74, rowH: 0.56, rowGap: 0.1,
  cardRadius: 0.1, cardPadX: 0.26,
  armNameSize: 14.5, armSubSize: 10.5, armLine: 1.05,
  markD: 0.22, markRingW: 1.5,
  roleSize: 12, roleLine: 1.05,

  // cobalt primary-contrast bracket (embraces rows 0–1)
  brkX: 0.55, brkW: 0.26, brkPadY: 0.05,
  brkLabelDX: 0.44, brkLabelW: 0.3, brkLabelSize: 9.5, brkLabelSpacing: 1.0, brkLabelLine: 0.86,

  // "what changes from Aim 2" two-cell contrast band
  changeY: 5.46, changeH: 0.66, changeRadius: 0.1, changeGap: 0.22,
  changeLabelDY: 0.12, changeLabelSize: 10, changeLabelSpacing: 1.4,
  changeBodyDY: 0.3, changeBodySize: 12.5, changeBodyLine: 1.08, changePadX: 0.24,

  // matched-safety line (muted)
  safetyY: 6.24, safetyH: 0.3, safetySize: 11.5, safetyLine: 1.12,

  takeawayY: 6.6, takeawaySize: 15,
};

module.exports = {
  id: "aim3-study-design",
  notes:
    "The comparator design for Aim 3 is deliberately the same matched, " +
    "safety-bounded structure you already saw in Aim 2, so I will keep it brief: " +
    "the arms are inherited, only the test condition changes. On the motion " +
    "phantom, every trial begins from an attained, in-basin view, and then a " +
    "controlled disturbance is applied while we log maintenance and recovery. All " +
    "four Aim 2 arms run here. The cobalt bracket marks the primary contrast, " +
    "integrated versus pose-only. Pose-only is again the strongest comparator: it " +
    "keeps the same image-guided pose refinement and removes only adaptive force " +
    "coupling, so a difference under disturbance attributes to the force coupling, " +
    "not to the platform. Force-only stabilization and open-loop scripted scanning " +
    "are floor references that tell us how far the perception arms rise above doing " +
    "nothing image-driven. The exploratory volunteer stage runs only the two " +
    "perception arms, integrated and pose-only, because the floor references are " +
    "not informative once a person is in the loop and we are not imposing loss on " +
    "volunteers. Critically, the safety floor, the force cap, and the abort rule " +
    "are matched across every arm and held fixed from Aim 2, so any measured " +
    "difference traces to the control law, never to the safety architecture. The " +
    "one thing to carry away is the shift from Aim 2: there we matched the starting " +
    "pose on a static phantom; here we match the start and then apply disturbance " +
    "on a moving phantom, with bounded volunteer feasibility on top. (~45 s.)\n\n" +
    "Transition in (from Slide 32): \"With the two-stage rig defined, the motion " +
    "phantom as the committed core and volunteers as exploratory, the question is " +
    "how the arms are compared under disturbance.\"\n\n" +
    "Transition out (to Slide 34): \"Given these matched arms running with the " +
    "window in motion, what exactly is measured, and how is success decided?\"\n\n" +
    "Note: this is the Aim 3 comparator slide, compressed from the Slide 26 " +
    "four-arm design because the arms are inherited (outline 08-05). Reuses the " +
    "Slide 07 / Slide 26 status glyph (filled disc = arm is run in this stage, " +
    "open ring = not run) and the Slide 14 banded-row idiom, with a stage-" +
    "availability matrix (phantom vs. volunteer) rather than re-deriving the " +
    "pose/force capability columns, which are unchanged from Aim 2 and would only " +
    "repeat Slide 26. PRIMARY CONTRAST is integrated vs. pose-only, marked by the " +
    "cobalt bracket; pose-only deliberately keeps image-guided pose refinement and " +
    "removes only adaptive force coupling, making the single-variable difference " +
    "attributable; force-only and open-loop are floor references that drop out of " +
    "the volunteer stage. The matched safety floor / force cap / abort rule is the " +
    "fairness guarantee: differences trace to the control law, not the safety " +
    "architecture. Per-trial counts (phantom severity blocks, recovery-loss " +
    "events, ~8-12 volunteers) and the survival-model / endpoint hierarchy go to " +
    "Slide 34 (endpoints) and backup; the respiratory-motion rig and the two-stage " +
    "realism ladder are Slide 32. Citation-free face by design: the comparator " +
    "structure is the project's own design, not a cited claim, and the Echo-Robot " +
    "[8] field anchor is NOT used here (it lands once, on the Aim 2 outcomes " +
    "slide). The signal s / s* are spoken, not re-printed on this face, to keep " +
    "cobalt to the integrated-arm label, the primary-contrast bracket + label, and " +
    "the one takeaway phrase. Defers all per-trial counts and statistics; the only " +
    "new idea on this slide versus Slide 26 is the disturbance condition and the " +
    "two-stage arm availability.",
  async render(slide, ctx) {
    const { pptx, theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "Study Design and Comparators",
      subtitle: "Disturbance trials compare integrated control against pose-only feedback.",
      headers: [
        { text: "CONTROL ARM", x: GEO.armColX, w: GEO.armColW, align: "left" },
        { text: "PHANTOM\n(disturbance)", cx: GEO.phantomColCx, align: "center" },
        { text: "VOLUNTEER\n(natural)", cx: GEO.volunteerColCx, align: "center" },
        { text: "ROLE", x: GEO.roleColX, w: GEO.roleW, align: "left" },
      ],
      arms: [
        {
          name: "Integrated control", sub: "image-guided pose + adaptive force",
          phantom: "full", volunteer: "full", role: "the integration claim", accentName: true,
        },
        {
          name: "Pose-only image feedback", sub: "pose refinement, force fixed & decoupled",
          phantom: "full", volunteer: "full", role: "primary comparator",
        },
        {
          name: "Force-only stabilization", sub: "contact held, no image guidance",
          phantom: "full", volunteer: "open", role: "floor reference",
        },
        {
          name: "Open-loop scripted scanning", sub: "preset sweep, no feedback",
          phantom: "full", volunteer: "open", role: "floor reference",
        },
      ],
      brkLabel: "PRIMARY CONTRAST",
      change: [
        {
          label: "AIM 2",
          body: [
            { text: "Matched ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
            { text: "starts", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
            { text: " on a static phantom.", options: { fontFace: FONTS.body, color: PALETTE.ink } },
          ],
        },
        {
          label: "AIM 3",
          body: [
            { text: "Matched starts, ", options: { fontFace: FONTS.body, color: PALETTE.ink } },
            { text: "then disturbance", options: { fontFace: FONTS.body, color: PALETTE.ink, bold: true } },
            { text: ", on a motion phantom.", options: { fontFace: FONTS.body, color: PALETTE.ink } },
          ],
        },
      ],
      safety: [
        { text: "Safety floor, force cap, and abort rule are ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "matched across all arms", options: { fontFace: FONTS.body, color: PALETTE.muted, bold: true } },
        {
          text: " and held fixed from Aim 2, so any difference traces to the control law, not the safety architecture.",
          options: { fontFace: FONTS.body, color: PALETTE.muted },
        },
      ],
    };

    slide.background = { color: PALETTE.bg };

    // --- baked cobalt PRIMARY-CONTRAST bracket (opaque, full-bleed) ---------
    const rowTop = (i) => GEO.row0Y + i * (GEO.rowH + GEO.rowGap);
    const brkTop = rowTop(0) - GEO.brkPadY;
    const brkBot = rowTop(1) + GEO.rowH + GEO.brkPadY;
    const bx = GEO.brkX, bw = GEO.brkW, R = BRK.radius;
    // a left-side rounded square bracket "[" embracing the top two arm rows
    const bracketPath =
      `M${PX(bx + bw).toFixed(1)} ${PX(brkTop).toFixed(1)} ` +
      `L${PX(bx + R).toFixed(1)} ${PX(brkTop).toFixed(1)} ` +
      `Q${PX(bx).toFixed(1)} ${PX(brkTop).toFixed(1)} ${PX(bx).toFixed(1)} ${PX(brkTop + R).toFixed(1)} ` +
      `L${PX(bx).toFixed(1)} ${PX(brkBot - R).toFixed(1)} ` +
      `Q${PX(bx).toFixed(1)} ${PX(brkBot).toFixed(1)} ${PX(bx + R).toFixed(1)} ${PX(brkBot).toFixed(1)} ` +
      `L${PX(bx + bw).toFixed(1)} ${PX(brkBot).toFixed(1)}`;

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      `<path d="${bracketPath}" fill="none" stroke="#${accent}" stroke-width="${BRK.stroke}" ` +
      `stroke-linecap="round" stroke-linejoin="round"/>` +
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

    // --- vertical-stacked bracket label, just left of the bracket -----------
    h.text(slide, c.brkLabel.split("").join("\n"), {
      x: bx - GEO.brkLabelDX, y: brkTop, w: GEO.brkLabelW, h: brkBot - brkTop,
      align: "center", valign: "middle", fontFace: FONTS.body,
      fontSize: GEO.brkLabelSize, bold: true, color: accent,
      charSpacing: GEO.brkLabelSpacing, lineSpacingMultiple: GEO.brkLabelLine,
    });

    // --- column headers -----------------------------------------------------
    c.headers.forEach((hd) => {
      const x = hd.cx != null ? hd.cx - GEO.glyphHeaderW / 2 : hd.x;
      const w = hd.cx != null ? GEO.glyphHeaderW : hd.w;
      h.text(slide, hd.text, {
        x, y: GEO.headerY, w, h: GEO.headerH,
        align: hd.align, valign: "bottom", fontFace: FONTS.body, fontSize: GEO.headerSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
        lineSpacingMultiple: GEO.headerLine,
      });
    });
    h.addLine(slide, mx, GEO.headerRuleY, SLIDE.W - mx, GEO.headerRuleY, {
      color: PALETTE.hairline, width: 1,
    });

    // --- stage glyph (filled disc = arm runs in this stage, open ring = not) -
    const statusMark = (cx, cy, state) => {
      const r = GEO.markD / 2;
      if (state === "full") {
        slide.addShape(pptx.ShapeType.ellipse, {
          x: cx - r, y: cy - r, w: GEO.markD, h: GEO.markD,
          fill: { color: PALETTE.ink }, line: { type: "none" },
        });
        return;
      }
      slide.addShape(pptx.ShapeType.ellipse, {
        x: cx - r, y: cy - r, w: GEO.markD, h: GEO.markD,
        fill: { type: "none" }, line: { color: PALETTE.muted, width: GEO.markRingW },
      });
    };

    // --- four arm rows ------------------------------------------------------
    c.arms.forEach((a, i) => {
      const y = rowTop(i);
      const mid = y + GEO.rowH / 2;

      h.rect(slide, GEO.armColX, y, cw, GEO.rowH, {
        round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
      });

      h.text(slide, [
        {
          text: a.name,
          options: {
            fontFace: FONTS.body, fontSize: GEO.armNameSize, bold: true,
            color: a.accentName ? accent : PALETTE.ink, breakLine: true,
          },
        },
        { text: a.sub, options: { fontFace: FONTS.body, fontSize: GEO.armSubSize, color: PALETTE.muted } },
      ], {
        x: GEO.armColX + GEO.cardPadX, y, w: GEO.armColW - GEO.cardPadX, h: GEO.rowH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.armLine,
      });

      statusMark(GEO.phantomColCx, mid, a.phantom);
      statusMark(GEO.volunteerColCx, mid, a.volunteer);

      h.text(slide, a.role, {
        x: GEO.roleColX, y, w: GEO.roleW, h: GEO.rowH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.roleSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.roleLine,
      });
    });

    // --- "what changes from Aim 2" two-cell contrast band -------------------
    const cellW = (cw - GEO.changeGap) / 2;
    c.change.forEach((cell, i) => {
      const x = mx + i * (cellW + GEO.changeGap);
      h.rect(slide, x, GEO.changeY, cellW, GEO.changeH, {
        round: true, radius: GEO.changeRadius, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
      });
      h.text(slide, cell.label, {
        x: x + GEO.changePadX, y: GEO.changeY + GEO.changeLabelDY, w: cellW - 2 * GEO.changePadX, h: 0.24,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.changeLabelSize,
        bold: true, color: PALETTE.muted, charSpacing: GEO.changeLabelSpacing,
      });
      h.text(slide, cell.body, {
        x: x + GEO.changePadX, y: GEO.changeY + GEO.changeBodyDY, w: cellW - 2 * GEO.changePadX, h: 0.3,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.changeBodySize,
        lineSpacingMultiple: GEO.changeBodyLine,
      });
    });

    // --- matched-safety line (muted) ----------------------------------------
    h.text(slide, c.safety, {
      x: mx, y: GEO.safetyY, w: cw, h: GEO.safetyH,
      align: "left", valign: "top", fontSize: GEO.safetySize, lineSpacingMultiple: GEO.safetyLine,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["The same matched, safety-bounded design, now with the ", 0],
      ["window in motion", 1],
      [".", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

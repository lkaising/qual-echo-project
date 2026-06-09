// 26-aim2-study-design-and-comparators.js

const PX = (inch) => inch * 144; // bracket overlay authored at 144 px / inch (1920x1080)

// The only baked connective tissue here is the cobalt PRIMARY-CONTRAST bracket
// embracing the top two arm rows. It is rendered into one opaque full-bleed
// raster (rect bg = PALETTE.bg) so the LibreOffice PDF export does not choke on
// shape shadows / transparent overlays; the arm cards, status glyphs, and all
// text are layered on top as pptxgenjs, exactly as slide 18 does.
const BRK = { stroke: 3.0, radius: 0.13 };

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // column geometry (arm label | pose glyph | force glyph | role). The card
  // band is inset from the left margin so the cobalt contrast bracket and its
  // label live inside the content area (x >= marginX), not in the bleed.
  tableX: 1.6, armColW: 4.05,
  poseColCx: 6.38, forceColCx: 7.78, roleColX: 8.6, roleW: 3.55,

  headerY: 1.96, headerH: 0.56, headerSize: 12, headerSpacing: 1.5, headerLine: 1.04,
  headerRuleY: 2.6,

  // four arm rows
  row0Y: 2.78, rowH: 0.62, rowGap: 0.11,
  cardRadius: 0.1, cardPadX: 0.26,
  armNameSize: 15, armSubSize: 11, armLine: 1.06,
  markD: 0.24, markRingW: 1.5,
  roleSize: 12.5, roleLine: 1.06,

  // cobalt primary-contrast bracket (embraces rows 0–1); all >= marginX
  brkX: 1.28, brkW: 0.26, brkPadY: 0.06,
  brkLabelX: 0.92, brkLabelW: 0.3, brkLabelSize: 9.5, brkLabelSpacing: 1.0, brkLabelLine: 0.86,

  // contrast callout + attribution
  calloutY: 5.74, calloutH: 0.34, calloutSize: 13.5, calloutLine: 1.14,
  attribY: 6.1, attribH: 0.3, attribSize: 11.5, attribLine: 1.12,

  takeawayY: 6.46, takeawaySize: 15,
};

module.exports = {
  id: "aim2-study-design",
  notes:
    "Four matched arms isolate one thing: whether contact force should adapt to " +
    "image quality. Read the two glyph columns. Image-guided pose refinement is " +
    "the perception capability the qualified Aim 1 signal provides; adaptive " +
    "force is the integration variable under test. The top arm, integrated " +
    "control, has both: image-driven pose refinement and force that adapts to " +
    "image quality. Pose-only image feedback keeps the same pose refinement but " +
    "holds force fixed and decoupled from the image; it is the primary " +
    "comparator, because it differs from integrated control in exactly one place. " +
    "Force-only stabilization and open-loop scripted scanning are no-image floor " +
    "references that tell us how far the perception arms rise above doing nothing " +
    "image-driven. The cobalt bracket marks the primary contrast: integrated " +
    "versus pose-only share identical pose refinement and differ only in whether " +
    "force adapts, so any measured gain attributes to force coupling, not to the " +
    "platform. To keep the comparison fair, starts are matched in blocks, and the " +
    "signal s is logged for all four arms as a common yardstick even though it " +
    "drives control and the s-star stop only in the two perception arms. About " +
    "fifty matched start-pose blocks across four arms gives on the order of two " +
    "hundred trials. (~45 s.)\n\n" +
    "Transition in (from Slide 25): \"With the bench and the bounded search " +
    "defined, the question is how the arms are compared.\"\n\n" +
    "Transition out (to Slide 27): \"Given these matched arms, what counts as a " +
    "successful, diagnostic-quality attainment?\"\n\n" +
    "Note: the four-arm comparator (outline 07-04). Reuses the Slide 07 status " +
    "glyph (filled disc = present, open ring = absent) and the Slide 14 " +
    "banded-row idiom. The PRIMARY CONTRAST is integrated vs pose-only, marked by " +
    "the cobalt bracket; pose-only is deliberately the strongest comparator " +
    "(matched pose refinement, force decoupled), so a single-variable difference " +
    "makes the force-coupling claim attributable. Force-only and open-loop are " +
    "floor references, not the contrast of interest. The ~50 blocks x 4 arms ~ " +
    "200 trials is the design scale, not a power calculation; the full mixed " +
    "model, independent-unit definition, and the +10 pp / -15 pp MMD rules are " +
    "Slide 27. MMD numbers and the Echo-Robot ~78% pose-only anchor are deferred " +
    "to Slides 27/28 (the visible Echo-Robot [8] anchor lands on Slide 28, not " +
    "here). Citation-free face by design: the comparator structure is the " +
    "project's own design, not a cited claim; the Echo-Robot baseline [8] and the " +
    "BSE/ASE adequacy standard [21],[6] are cited in the notes of Slides 27/28 " +
    "where they are spoken. Logging s for every arm but letting it drive control " +
    "and the s* stop only in the perception arms keeps the scalar a common " +
    "yardstick without letting it grade its own success (Theme B). Cobalt " +
    "reserved for the integrated-control arm label, the primary-contrast bracket " +
    "+ label, the signal s / s*, and the takeaway phrase. Defers the statistical " +
    "model, power, and all disturbance (Aim 3).",
  async render(slide, ctx) {
    const { pptx, theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "Study Design and Comparators",
      subtitle: "Four matched arms isolate the added value of adaptive force coupling.",
      headers: [
        { text: "CONTROL ARM", x: GEO.tableX, w: GEO.armColW, align: "left" },
        { text: "IMAGE-GUIDED\nPOSE", cx: GEO.poseColCx, align: "center" },
        { text: "ADAPTIVE\nFORCE", cx: GEO.forceColCx, align: "center" },
        { text: "ROLE", x: GEO.roleColX, w: GEO.roleW, align: "left" },
      ],
      arms: [
        {
          name: "Integrated control", sub: "image-guided pose + adaptive force",
          pose: "full", force: "full", role: "the integration claim", accentName: true,
        },
        {
          name: "Pose-only image feedback", sub: "pose refinement, force fixed & decoupled",
          pose: "full", force: "open", role: "primary comparator",
        },
        {
          name: "Force-only stabilization", sub: "contact held, no image guidance",
          pose: "open", force: "full", role: "no-image floor reference",
        },
        {
          name: "Open-loop scripted scanning", sub: "preset sweep, no feedback",
          pose: "open", force: "open", role: "no-image floor reference",
        },
      ],
      brkLabel: "PRIMARY CONTRAST",
      callout: [
        ["Integrated vs. pose-only", false],
        [" share the same image-driven pose refinement; they differ ", false],
        ["only", false],
        [" in whether contact force adapts to image quality.", false],
      ],
      attrib: [
        { text: "Matched start-pose blocks; signal ", options: { fontFace: FONTS.body, color: PALETTE.muted } },
        { text: "s", options: { fontFace: FONTS.mono, color: accent, bold: true } },
        {
          text: " is logged for all four arms as a common yardstick but drives control and the ",
          options: { fontFace: FONTS.body, color: PALETTE.muted },
        },
        { text: "s*", options: { fontFace: FONTS.mono, color: accent, bold: true } },
        {
          text: " stop only in the two perception arms.   ~50 blocks × 4 arms ≈ 200 trials.",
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
      x: GEO.brkLabelX, y: brkTop, w: GEO.brkLabelW, h: brkBot - brkTop,
      align: "center", valign: "middle", fontFace: FONTS.body,
      fontSize: GEO.brkLabelSize, bold: true, color: accent,
      charSpacing: GEO.brkLabelSpacing, lineSpacingMultiple: GEO.brkLabelLine,
    });

    // --- column headers -----------------------------------------------------
    c.headers.forEach((hd) => {
      const x = hd.cx != null ? hd.cx - GEO.armColW / 2 : hd.x;
      const w = hd.cx != null ? GEO.armColW : hd.w;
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

    // --- status glyph (filled disc = present, open ring = absent) -----------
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

      h.rect(slide, GEO.tableX, y, SLIDE.W - mx - GEO.tableX, GEO.rowH, {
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
        x: GEO.tableX + GEO.cardPadX, y, w: GEO.armColW - GEO.cardPadX, h: GEO.rowH,
        align: "left", valign: "middle", lineSpacingMultiple: GEO.armLine,
      });

      statusMark(GEO.poseColCx, mid, a.pose);
      statusMark(GEO.forceColCx, mid, a.force);

      h.text(slide, a.role, {
        x: GEO.roleColX, y, w: GEO.roleW, h: GEO.rowH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.roleSize,
        color: PALETTE.muted, lineSpacingMultiple: GEO.roleLine,
      });
    });

    // --- primary-contrast callout -------------------------------------------
    h.text(slide, h.runs(c.callout), {
      x: mx, y: GEO.calloutY, w: cw, h: GEO.calloutH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.calloutSize,
      lineSpacingMultiple: GEO.calloutLine,
    });

    // --- attribution line (muted) -------------------------------------------
    h.text(slide, c.attrib, {
      x: mx, y: GEO.attribY, w: cw, h: GEO.attribH,
      align: "left", valign: "top", fontSize: GEO.attribSize, lineSpacingMultiple: GEO.attribLine,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["The design ", 0],
      ["attributes any gain", 1],
      [" to adaptive force coupling, not to the platform or unequal starts.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

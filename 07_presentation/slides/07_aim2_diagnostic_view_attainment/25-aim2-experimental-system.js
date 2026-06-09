// 25-aim2-experimental-system.js

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// Bounded-search pipeline geometry (inches). The connective tissue (neutral
// stage arrows, the cobalt s feed into the controller, the contact-wrench feed,
// and the controller-to-attained-view arrow) is baked into one opaque
// full-bleed raster so the LibreOffice PDF export does not choke on shape
// shadows / transparent overlays; cards, icons, the cobalt s glyph, and all text
// are layered on top as pptxgenjs.
const FLOW = {
  cy: 2.74,                 // pipeline spine (y of the stage / controller / output row)
  cardFill: "FFFFFF",
  neutralArrow: "B7C4D3", neutralStroke: 3.0, heroStroke: 6.0,
  radius: 0.11, ctrlRadius: 0.13,
  // four upstream stage tiles (approach + hardware) on the spine
  stage: { x: 0.9, w: 1.86, h: 1.04, gap: 0.34 },
  // controller hub (consumes s + contact wrench): the integration node
  ctrl: { x: 9.30, w: 1.74, h: 1.30 },
  // attained-view terminal tile
  out: { x: 11.42, w: 1.02, h: 1.04 },
  // cobalt runtime-signal node feeding the controller from above
  sNode: { x: 9.84, w: 0.66, h: 0.62, cy: 1.18 },
  // contact-wrench feed entering the controller from below
  wrench: { cy: 4.26 },
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,
  stageIcon: 0.30, stageHeadSize: 11.5, stageSubSize: 9, stageLine: 1.06,
  stagePadTop: 0.13,
  ctrlHeadSize: 12.5, ctrlSubSize: 9.5, ctrlLine: 1.12,
  sNodeGlyph: 22, sNodeLabelSize: 8.5,
  wrenchSize: 9.5,
  outIcon: 0.30, outHeadSize: 10.5, outLine: 1.04,
  searchY: 4.12, searchH: 0.82, searchX: 0.9, searchW: 7.66, searchRadius: 0.11,
  searchIcon: 0.30, searchHeadSize: 12, searchSubSize: 10, searchLine: 1.1,
  searchPadX: 0.2, searchTextX: 0.66,
  basinY: 5.04, basinSize: 10.5,
  bandLabelY: 5.40, bandLabelSize: 12, bandLabelSpacing: 1.5,
  laneNameX: 0.9, laneNameW: 2.7, laneItemX: 3.7,
  fixedY: 5.64, testY: 5.88, laneNameSize: 12.5, laneItemSize: 11.5,
  noteY: 6.14, noteSize: 10,
  takeawayY: 6.42, takeawaySize: 15,
};

module.exports = {
  id: "aim2-experimental-system",
  notes:
    "This is the physical bench for Aim 2, not the closed-loop concept figure from " +
    "Slide 10. Read it left to right. Every trial starts from a matched probe pose " +
    "that sits inside the capture basin the Aim 1 signal already qualified; a scripted " +
    "geometric move, open-loop, carries the probe into the local search region around " +
    "the target window. From there a collaborative manipulator with a wrist force/torque " +
    "sensor holds the probe against a static adult TTE training phantom. The controller " +
    "is the integration node: it consumes the runtime signal s and, in the integrated " +
    "arm, the contact wrench, and runs a derivative-free bounded local search, it samples " +
    "s at small probe-frame moves and keeps the moves that raise it, until s crosses and " +
    "holds the s* stopping rule on an attained view. The key scoping point: the signal " +
    "never drives a global chest search; the approach into the basin is scripted geometry, " +
    "and s only refines locally inside the basin. What is fixed across all arms is the " +
    "hardware, the safety floor with its force cap and abort rule, and the s* stopping " +
    "rule; the one thing under test is whether s also modulates contact force. This bench " +
    "is also where we measure the actuator and control-execution latency leg, which closes " +
    "the timing budget whose sensor-to-signal half Aim 1 left open. (~50 s.)\n\n" +
    "Transition in (from Slide 24): \"Aim 1 qualified the signal; here is the bench that " +
    "tests whether a controller can actually act on it.\"\n\n" +
    "Transition out (to Slide 26): \"With the bench defined, the next question is how the " +
    "arms are matched so any gain traces to adaptive force, not the platform.\"\n\n" +
    "Note: the visual-heavy experimental-system slide (outline 07-03). Shows the PHYSICAL " +
    "bench plus the bounded-search workflow, deliberately NOT a redraw of the Slide 10 " +
    "loop. The capture basin is introduced here plainly, the local neighborhood where s " +
    "reliably improves toward the target, as a matter-of-fact scope clause, not a defense. " +
    "Cobalt is reserved for the runtime signal s (node + controller feed + basin clause) " +
    "and the takeaway phrase, under four spans. Citation-free on the slide face by design: " +
    "the bench construction is the project's own, no cited claim appears here, and the " +
    "Echo-Robot ~78% A4C anchor is deferred to Slide 27/28 per the on-slide citation " +
    "policy. The 2 s temporal-aggregation and 120 s timeout numbers are Slide 27; inverse " +
    "kinematics, impedance/admittance control detail, and AURA-CVC surface-approach " +
    "generalization are backup (cite [20] Raina AURA-CVC and [11] Shida for the " +
    "robotic-acquisition precedent in notes only). The latency-leg framing inherits the " +
    "dual-host timestamped bench from Aim 1 (cite [16] An). The 2 s aggregation precedent " +
    "is [11] Shida. Addresses Theme B (signal not assumed sufficient to close the loop) " +
    "and the advisor point that the search is bounded, never a whole-chest sweep.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 2: Diagnostic-View Attainment",
      title: "Experimental System",
      subtitle: "A static TTE phantom tests bounded image-guided force-pose attainment.",
      stages: [
        { icon: "target", head: "Matched start pose", sub: "inside the Aim 1 capture basin" },
        { icon: "move", head: "Scripted geometric move", sub: "open-loop approach to the local region" },
        { icon: "git-branch", head: "Collaborative manipulator", sub: "probe + wrist F/T sensor" },
        { icon: "heart-pulse", head: "Static adult TTE phantom", sub: "the imaging substrate" },
      ],
      ctrl: { head: "Controller" },
      sNodeLabel: "signal",
      wrench: "contact wrench (F/T)",
      out: { head: "Attained view" },
      search: {
        head: "Derivative-free bounded local search",
        sub: "sample s at small probe-frame moves · keep the moves that raise it · stop at s*",
      },
      bandLabel: "ONE VARIABLE SEPARATES THE ARMS",
      fixed: { name: "Fixed across arms", items: "hardware · safety floor, force cap, abort rule · the s* stopping rule" },
      test: { name: "Under test", items: "whether s also modulates contact force (the integration variable)" },
      note: "The signal never drives global search; the approach into the basin is scripted geometry. The actuator and control-execution latency leg is measured here, closing the budget Aim 1's sensor-to-signal half left open.",
    };

    slide.background = { color: PALETTE.bg };

    // --- baked connector overlay (opaque, full-bleed) -----------------------
    const seg = (x1, y1, x2, y2) => `M${PX(x1).toFixed(1)} ${PX(y1).toFixed(1)} L${PX(x2).toFixed(1)} ${PX(y2).toFixed(1)}`;
    const nArrow = (d) =>
      `<path d="${d}" fill="none" stroke="#${FLOW.neutralArrow}" stroke-width="${FLOW.neutralStroke}" ` +
      `stroke-linecap="round" marker-end="url(#m)"/>`;

    const S = FLOW.stage;
    const stageX = (i) => S.x + i * (S.w + S.gap);
    const stageRight = (i) => stageX(i) + S.w;
    const C = FLOW.ctrl, O = FLOW.out, SN = FLOW.sNode, W = FLOW.wrench;
    const ctrlTop = FLOW.cy - C.h / 2;
    const ctrlBot = FLOW.cy + C.h / 2;
    const sCx = SN.x + SN.w / 2;
    const sBot = SN.cy + SN.h / 2;

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<marker id="m" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" refX="13" refY="7.5" ` +
      `orient="auto"><path d="M0,0 L15,7.5 L0,15 z" fill="#${FLOW.neutralArrow}"/></marker>` +
      `<marker id="c" markerUnits="userSpaceOnUse" markerWidth="17" markerHeight="16" refX="15" refY="8" ` +
      `orient="auto"><path d="M0,0 L17,8 L0,16 z" fill="#${accent}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // three neutral stage arrows along the approach spine
      nArrow(seg(stageRight(0) + 0.02, FLOW.cy, stageX(1) - 0.04, FLOW.cy)) +
      nArrow(seg(stageRight(1) + 0.02, FLOW.cy, stageX(2) - 0.04, FLOW.cy)) +
      nArrow(seg(stageRight(2) + 0.02, FLOW.cy, stageX(3) - 0.04, FLOW.cy)) +
      // last stage (phantom) into the controller hub
      nArrow(seg(stageRight(3) + 0.02, FLOW.cy, C.x - 0.05, FLOW.cy)) +
      // contact-wrench feed up into the controller (neutral)
      nArrow(seg(C.x + C.w / 2, W.cy - 0.02, C.x + C.w / 2, ctrlBot + 0.05)) +
      // cobalt s feed down into the controller from the signal node
      `<path d="${seg(sCx, sBot + 0.02, sCx, ctrlTop - 0.05)}" fill="none" stroke="#${accent}" ` +
      `stroke-width="${FLOW.heroStroke}" stroke-linecap="round" marker-end="url(#c)"/>` +
      // controller out to the attained-view terminal
      nArrow(seg(C.x + C.w + 0.02, FLOW.cy, O.x - 0.05, FLOW.cy)) +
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

    // --- approach + hardware stage tiles ------------------------------------
    const stageIcons = await Promise.all(
      c.stages.map((s) => h.rasterizeIcon(s.icon, PALETTE.muted, undefined, 1.7))
    );
    const stageY = FLOW.cy - S.h / 2;
    c.stages.forEach((s, i) => {
      const tx = stageX(i);
      h.rect(slide, tx, stageY, S.w, S.h, {
        round: true, radius: FLOW.radius, fill: FLOW.cardFill, line: PALETTE.hairline, lineW: 1,
      });
      slide.addImage({
        data: stageIcons[i], x: tx + S.w / 2 - GEO.stageIcon / 2, y: stageY + GEO.stagePadTop,
        w: GEO.stageIcon, h: GEO.stageIcon,
      });
      h.text(slide, [
        { text: s.head, options: { fontFace: FONTS.body, fontSize: GEO.stageHeadSize, bold: true, color: PALETTE.ink, breakLine: true } },
        { text: s.sub, options: { fontFace: FONTS.body, fontSize: GEO.stageSubSize, color: PALETTE.muted } },
      ], {
        x: tx + 0.08, y: stageY + GEO.stagePadTop + GEO.stageIcon + 0.04, w: S.w - 0.16,
        h: S.h - GEO.stageIcon - GEO.stagePadTop - 0.06,
        align: "center", valign: "top", lineSpacingMultiple: GEO.stageLine,
      });
    });

    // --- cobalt runtime-signal node (feeds controller) ----------------------
    const snY = SN.cy - SN.h / 2;
    h.rect(slide, SN.x, snY, SN.w, SN.h, { round: true, radius: 0.12, fill: accent });
    h.text(slide, "s", {
      x: SN.x, y: snY + 0.02, w: SN.w, h: SN.h - 0.18,
      align: "center", valign: "middle", fontFace: FONTS.mono, fontSize: GEO.sNodeGlyph, bold: true, color: "FFFFFF",
    });
    h.text(slide, c.sNodeLabel, {
      x: SN.x - 0.25, y: snY + SN.h - 0.17, w: SN.w + 0.5, h: 0.18,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.sNodeLabelSize, color: PALETTE.muted,
    });

    // --- controller hub (the integration node) ------------------------------
    h.rect(slide, C.x, ctrlTop, C.w, C.h, {
      round: true, radius: FLOW.ctrlRadius, fill: FLOW.cardFill, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, [
      { text: c.ctrl.head, options: { fontFace: FONTS.body, fontSize: GEO.ctrlHeadSize, bold: true, color: PALETTE.ink, breakLine: true } },
      { text: "consumes ", options: { fontFace: FONTS.body, fontSize: GEO.ctrlSubSize, color: PALETTE.muted } },
      { text: "s", options: { fontFace: FONTS.mono, fontSize: GEO.ctrlSubSize, bold: true, color: accent } },
      { text: " + contact wrench", options: { fontFace: FONTS.body, fontSize: GEO.ctrlSubSize, color: PALETTE.muted } },
    ], {
      x: C.x + 0.1, y: ctrlTop, w: C.w - 0.2, h: C.h,
      align: "center", valign: "middle", lineSpacingMultiple: GEO.ctrlLine,
    });

    // contact-wrench feed label (below controller)
    h.text(slide, c.wrench, {
      x: C.x - 0.1, y: W.cy - 0.01, w: C.w + 0.2, h: 0.2,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.wrenchSize, color: PALETTE.muted,
    });

    // --- attained-view terminal ---------------------------------------------
    const outY = FLOW.cy - O.h / 2;
    const outIcon = await h.rasterizeIcon("circle-check", PALETTE.muted, undefined, 1.7);
    h.rect(slide, O.x, outY, O.w, O.h, {
      round: true, radius: FLOW.radius, fill: FLOW.cardFill, line: PALETTE.hairline, lineW: 1,
    });
    slide.addImage({
      data: outIcon, x: O.x + O.w / 2 - GEO.outIcon / 2, y: outY + 0.15, w: GEO.outIcon, h: GEO.outIcon,
    });
    h.text(slide, c.out.head, {
      x: O.x + 0.04, y: outY + 0.15 + GEO.outIcon + 0.04, w: O.w - 0.08, h: O.h - GEO.outIcon - 0.22,
      align: "center", valign: "top", fontFace: FONTS.body, fontSize: GEO.outHeadSize, bold: true,
      color: PALETTE.ink, lineSpacingMultiple: GEO.outLine,
    });

    // --- bounded-search rule band -------------------------------------------
    const searchIcon = await h.rasterizeIcon("circle-dot", PALETTE.muted, undefined, 1.7);
    h.rect(slide, GEO.searchX, GEO.searchY, GEO.searchW, GEO.searchH, {
      round: true, radius: GEO.searchRadius, fill: FLOW.cardFill, line: PALETTE.hairline, lineW: 1,
    });
    slide.addImage({
      data: searchIcon, x: GEO.searchX + GEO.searchPadX, y: GEO.searchY + GEO.searchH / 2 - GEO.searchIcon / 2,
      w: GEO.searchIcon, h: GEO.searchIcon,
    });
    h.text(slide, [
      { text: c.search.head, options: { fontFace: FONTS.body, fontSize: GEO.searchHeadSize, bold: true, color: PALETTE.ink, breakLine: true } },
      { text: c.search.sub, options: { fontFace: FONTS.body, fontSize: GEO.searchSubSize, color: PALETTE.muted } },
    ], {
      x: GEO.searchX + GEO.searchTextX, y: GEO.searchY, w: GEO.searchW - GEO.searchTextX - 0.16, h: GEO.searchH,
      align: "left", valign: "middle", lineSpacingMultiple: GEO.searchLine,
    });

    // --- capture-basin scope line -------------------------------------------
    h.text(slide, [
      { text: "Capture basin", options: { fontFace: FONTS.body, fontSize: GEO.basinSize, bold: true, color: PALETTE.ink } },
      { text: ":  the local neighborhood where ", options: { fontFace: FONTS.body, fontSize: GEO.basinSize, color: PALETTE.muted } },
      { text: "s", options: { fontFace: FONTS.mono, fontSize: GEO.basinSize, bold: true, color: accent } },
      { text: " reliably improves toward the target view.", options: { fontFace: FONTS.body, fontSize: GEO.basinSize, color: PALETTE.muted } },
    ], {
      x: GEO.searchX, y: GEO.basinY, w: cw, h: 0.26,
      align: "left", valign: "top",
    });

    // --- fixed vs under test band -------------------------------------------
    h.text(slide, c.bandLabel, {
      x: mx, y: GEO.bandLabelY, w: cw, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.bandLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.bandLabelSpacing, valign: "top",
    });
    const lane = (l, y) => {
      h.text(slide, l.name, {
        x: GEO.laneNameX, y, w: GEO.laneNameW, h: 0.24,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.laneNameSize,
        bold: true, color: PALETTE.ink,
      });
      h.text(slide, l.items, {
        x: GEO.laneItemX, y, w: SLIDE.W - mx - GEO.laneItemX, h: 0.24,
        align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.laneItemSize, color: PALETTE.muted,
      });
    };
    lane(c.fixed, GEO.fixedY);
    lane(c.test, GEO.testY);

    // --- scope notes --------------------------------------------------------
    h.text(slide, c.note, {
      x: mx, y: GEO.noteY, w: cw, h: 0.24,
      fontFace: FONTS.body, fontSize: GEO.noteSize, italic: true, color: PALETTE.muted, valign: "top",
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["s", 1],
      [" drives ", 0],
      ["bounded local refinement", 1],
      [" inside the capture basin, not a whole-chest search.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

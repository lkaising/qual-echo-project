// 32-aim3-experimental-system.js

const PX = (inch) => inch * 144; // overlay authored at 144 px / inch (1920x1080)

// A muted ink for supporting in-card prose, one step lighter than PALETTE.ink
// so the card heads stay primary and the body reads as detail (matches the
// WHY column tone on slide 14).
const BODY_INK = "3A4453";

// Two stage cards of increasing realism with a baked "increasing realism"
// progression arrow between them. All connective tissue (the progression
// arrow, the respiratory severity strip, the stage-2 dashed frame) is baked
// into one opaque full-bleed raster so the LibreOffice PDF export does not
// choke on shape shadows / transparent overlays; the cards, icons, and text
// are layered on top as pptxgenjs. Stage 1 is solid (committed phantom core);
// Stage 2 is a lighter dashed treatment (exploratory volunteer feasibility).
const HERO = {
  neutralArrow: "B7C4D3", progStroke: 5.0,
  dashStroke: "AEB8C4", hairline: "D6DCE4", accentStrip: "2B6CB0",
  // respiratory severity strip: a self-contained transparent-bg raster of three
  // growing-amplitude cycles (the 5/10/15 mm sweep) drawn in cobalt as the one
  // quantified committed disturbance. Rastered separately and layered ON TOP of
  // the opaque Stage-1 card (the full-bleed overlay would sit under it).
  strip: { x: 1.16, y: 4.18, w: 4.20, h: 0.46, cols: 3, amps: [0.30, 0.55, 0.84] },
};

const GEO = {
  subtitleY: 1.24, subtitleH: 0.34, subtitleSize: 14,

  // stage band label
  stageLabelY: 1.92, stageLabelSize: 12, stageLabelSpacing: 1.5,

  // stage cards
  cardY: 2.26, cardH: 3.36, cardRadius: 0.12,
  card1X: 0.90, card1W: 5.78,
  card2X: 7.10, card2W: 5.33,
  cardPadX: 0.26,

  // stage chip (committed vs exploratory)
  chipY: 2.42, chipH: 0.30, chipW1: 1.86, chipW2: 2.36, chipSize: 10.5, chipSpacing: 1.2,

  // card heads
  headY: 2.86, headSize: 16, subHeadY: 3.18, subHeadSize: 11.5,

  // stage-1 substrate line + committed-disturbance block
  substrateY: 3.50, substrateSize: 12, substrateLine: 1.14,
  distLabelY: 3.92, distLabelSize: 10, distLabelSpacing: 1.2,
  stripValY: 4.66, stripValSize: 10.5,
  irregY: 4.92, irregSize: 11, irregLine: 1.12,
  modY: 5.20, modSize: 10.5, modLine: 1.14,

  // stage-2 body + bounded-scope notes
  vbodyY: 3.50, vbodySize: 12.5, vbodyLine: 1.22,
  vNoteY: 4.42, vNoteSize: 11, vNoteLine: 1.14, vNoteStep: 0.62,
  vIcon: 0.30, vNoteX: 0.42,

  // re-validation gate line (muted, spans both cards)
  gateY: 5.84, gateSize: 11, gateLine: 1.12, gateIcon: 0.22,

  // takeaway
  takeawayY: 6.42, takeawaySize: 15,
};

module.exports = {
  id: "aim3-experimental-system",
  notes:
    "Aim 3 turns up realism in two stages, not one. The committed primary stage " +
    "is the phantom: the same adult TTE training phantom from Aim 2, now mounted " +
    "on a programmable single-axis motion stage so we can apply a known, " +
    "repeatable disturbance. The disturbance we commit to is respiratory motion, " +
    "swept across roughly five, ten, and fifteen millimetres peak-to-peak near a " +
    "quarter hertz, plus an irregular-breathing condition, plus a discrete " +
    "imposed-loss event so we can also probe recovery. Because the stage is " +
    "programmed, every arm sees the same motion, which is what lets us attribute " +
    "any difference to the control law rather than to the luck of the breath. " +
    "More realistic confounders, rib-like shadowing, a limited acoustic window, " +
    "coupling loss, are modular: built only if we can make them reproducible, and " +
    "otherwise reported honestly as not built rather than faked. The second " +
    "stage is exploratory: eight to twelve healthy adults spanning sex and body " +
    "habitus, where an operator places the probe near the window and hands off to " +
    "the robot for fine refinement and maintenance under natural breathing. No " +
    "robot-imposed loss on people, only the integrated and pose-only arms, and no " +
    "clinical-validation claim, this stage is feasibility. One gate ties the two " +
    "together: the signal's operating point and capture basin are re-validated " +
    "under respiratory motion before Aim 3 runs and before any volunteer use, " +
    "because the static Aim 1 characterization can shift once the window itself " +
    "moves. (~50 s.)\n\n" +
    "Transition in (from Slide 31): \"Respiration moves the target, so the rig " +
    "has to move the target too, in a way we control.\"\n\n" +
    "Transition out (to Slide 33): \"With the rig defined, the next question is " +
    "how the arms are compared once the window is in motion.\"\n\n" +
    "Note: the visual-heavy experimental-system slide for Aim 3 (templated on " +
    "Slide 18's baked-connector + card pipeline and Slide 14's staged structure). " +
    "Shows the physical staging of increasing realism, NOT a redraw of the " +
    "closed-loop concept (Slide 10) or the Aim 2 bench (Slide 25). The committed " +
    "phantom core is rendered solid; the exploratory volunteer stage is a lighter " +
    "dashed card so the audience reads the asymmetry of commitment at a glance. " +
    "The cardio-respiratory motion phantom and the programmable motion-stage " +
    "disturbance trace to the anthropomorphic motion-phantom precedent [24] and " +
    "the respiratory-compensation / dual-host timestamped bench [16]; both stay " +
    "off the slide face and in notes per the citation policy (the slide face is " +
    "citation-free here, the Echo-Robot anchor does not belong on this slide). " +
    "The 5/10/15 mm near 0.25 Hz sweep, the irregular-breathing condition, and " +
    "the discrete imposed-loss event are the committed disturbance set; the " +
    "modular confounders (rib-like shadowing, limited window, coupling loss) are " +
    "explicitly gated on reproducibility. The re-validation gate restates the " +
    "Aim-1 inheritance under motion (operating point + capture basin re-confirmed " +
    "per stage). Arms, endpoints, decision rules, and the survival model are " +
    "deferred to Slides 33 and 34; IRB and exact rig-build detail are backup. " +
    "Cobalt is reserved for the committed respiratory-motion disturbance (the one " +
    "quantified core) and the takeaway phrase. Addresses the staged-realism rigor " +
    "point (committed core vs. honestly-bounded add-ons) and the volunteer-stage-" +
    "is-feasibility framing.",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;
    const accent = PALETTE.accent;

    const c = {
      section: "Aim 3: Maintenance and Recovery",
      title: "Experimental System",
      subtitle: "A motion phantom and an exploratory volunteer stage test increasing realism.",

      stageLabel: "TWO STAGES OF INCREASING REALISM",

      stage1: {
        chip: "STAGE 1 · COMMITTED",
        head: "Motion phantom",
        sub: "primary · attributable disturbance",
        substrate: [
          ["Aim 2 adult TTE training phantom", true],
          [" on a programmable single-axis motion stage.", false],
        ],
        distLabel: "COMMITTED DISTURBANCE",
        irreg: "+ irregular-breathing condition  ·  + discrete imposed-loss event (recovery)",
        mod: "Modular add-ons (rib-like shadowing, limited window, coupling loss) added only if reproducible; else reported as not built.",
      },

      stage2: {
        chip: "STAGE 2 · EXPLORATORY",
        head: "Volunteer feasibility",
        sub: "~8–12 healthy adults · sex & body habitus",
        body: [
          ["Operator places the probe near the window, then ", false],
          ["hands off to the robot", true],
          [" for fine refinement and maintenance.", false],
        ],
        notes: [
          { icon: "wind", text: "Natural breathing only · no robot-imposed loss" },
          { icon: "users", text: "Integrated + pose-only arms only · no clinical-validation claim" },
        ],
      },

      stripVals: "≈ 5 / 10 / 15 mm peak-to-peak  ·  ~0.25 Hz",
      respLabel: "respiratory motion",

      gate: "The operating point and capture basin are re-validated under respiratory motion before Aim 3 and before any volunteer use: the static Aim 1 characterization can shift once the window moves.",
    };

    slide.background = { color: PALETTE.bg };

    // --- baked full-bleed overlay (opaque): only the connective tissue that
    //     lives in the GAPS, never under an opaque card --------------------
    const f = (n) => PX(n).toFixed(1);
    const card2 = { x: GEO.card2X, y: GEO.cardY, w: GEO.card2W, h: GEO.cardH, r: 0.12 };

    const overlaySvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">` +
      `<defs>` +
      `<marker id="p" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="15" refX="14" refY="7.5" ` +
      `orient="auto"><path d="M0,0 L16,7.5 L0,15 z" fill="#${HERO.neutralArrow}"/></marker>` +
      `</defs>` +
      `<rect width="1920" height="1080" fill="#${PALETTE.bg}"/>` +
      // "increasing realism" progression arrow between the two stage cards
      `<path d="M${f(6.74)} ${f(3.06)} L${f(7.02)} ${f(3.06)}" fill="none" stroke="#${HERO.neutralArrow}" ` +
      `stroke-width="${HERO.progStroke}" stroke-linecap="round" marker-end="url(#p)"/>` +
      // dashed exploratory frame for Stage 2 (the card body draws as a dashed rect)
      `<rect x="${f(card2.x)}" y="${f(card2.y)}" width="${f(card2.w)}" height="${f(card2.h)}" rx="${f(card2.r)}" ` +
      `fill="#FFFFFF" stroke="#${HERO.dashStroke}" stroke-width="1.6" stroke-dasharray="7 6"/>` +
      `</svg>`;

    const overlay = await h.rasterizeSvgString(overlaySvg);
    slide.addImage({ data: overlay, x: 0, y: 0, w: SLIDE.W, h: SLIDE.H });

    // --- respiratory severity strip (self-contained transparent raster) -----
    // built in a local box so it can be layered ON TOP of the opaque Stage-1
    // card; three growing-amplitude cycles for the 5/10/15 mm sweep, cobalt.
    const S = HERO.strip;
    const sw = Math.round(PX(S.w)), sh = Math.round(PX(S.h));
    const midPx = sh / 2;
    const segPx = sw / S.cols;
    const ampScale = (sh / 2) - 4; // leave a small margin top/bottom
    const wavePath = () => {
      const samples = 32;
      let d = "";
      for (let k = 0; k < S.cols; k++) {
        const amp = S.amps[k] * ampScale;
        const x0 = k * segPx;
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const x = (x0 + t * segPx).toFixed(1);
          const y = (midPx - amp * Math.sin(t * Math.PI * 2)).toFixed(1);
          d += `${i === 0 && k === 0 ? "M" : "L"}${x} ${y} `;
        }
      }
      return d.trim();
    };
    const stripSvg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${sw}" height="${sh}" viewBox="0 0 ${sw} ${sh}">` +
      `<line x1="0" y1="${midPx}" x2="${sw}" y2="${midPx}" stroke="#${HERO.hairline}" stroke-width="1.4"/>` +
      `<line x1="${segPx.toFixed(1)}" y1="${(midPx - 14).toFixed(1)}" x2="${segPx.toFixed(1)}" y2="${(midPx + 14).toFixed(1)}" ` +
      `stroke="#${HERO.hairline}" stroke-width="1.2" stroke-dasharray="3 4"/>` +
      `<line x1="${(2 * segPx).toFixed(1)}" y1="${(midPx - 14).toFixed(1)}" x2="${(2 * segPx).toFixed(1)}" y2="${(midPx + 14).toFixed(1)}" ` +
      `stroke="#${HERO.hairline}" stroke-width="1.2" stroke-dasharray="3 4"/>` +
      `<path d="${wavePath()}" fill="none" stroke="#${HERO.accentStrip}" stroke-width="3.4" ` +
      `stroke-linecap="round" stroke-linejoin="round"/>` +
      `</svg>`;
    const stripImg = await h.rasterizeSvgString(stripSvg);
    // (placed on top of the Stage-1 card below, not here, so it is not covered)

    // --- header -------------------------------------------------------------
    h.addTitle(slide, c.title);
    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subtitleY, w: cw, h: GEO.subtitleH,
      fontFace: FONTS.body, fontSize: GEO.subtitleSize, italic: true,
      color: PALETTE.muted, valign: "top",
    });

    // --- stage band label ---------------------------------------------------
    h.text(slide, c.stageLabel, {
      x: mx, y: GEO.stageLabelY, w: cw, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.stageLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.stageLabelSpacing, valign: "top",
    });

    // a small inline run-builder for BODY_INK prose with bold spans.
    const bodyRuns = (pairs, size) =>
      pairs.map(([txt, bold]) => ({
        text: txt,
        options: { fontFace: FONTS.body, fontSize: size, color: BODY_INK, bold: !!bold },
      }));

    // --- Stage 1: committed phantom card (solid) ----------------------------
    h.rect(slide, GEO.card1X, GEO.cardY, GEO.card1W, GEO.cardH, {
      round: true, radius: GEO.cardRadius, fill: "FFFFFF", line: PALETTE.hairline, lineW: 1,
    });
    // severity-strip raster on top of the (opaque) card
    slide.addImage({ data: stripImg, x: S.x, y: S.y, w: S.w, h: S.h });
    const c1x = GEO.card1X + GEO.cardPadX;
    const c1w = GEO.card1W - 2 * GEO.cardPadX;

    h.rect(slide, c1x, GEO.chipY, GEO.chipW1, GEO.chipH, {
      round: true, radius: 0.06, fill: PALETTE.panel, line: PALETTE.hairline, lineW: 1,
    });
    h.text(slide, c.stage1.chip, {
      x: c1x, y: GEO.chipY, w: GEO.chipW1, h: GEO.chipH,
      align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.chipSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.chipSpacing,
    });
    h.text(slide, c.stage1.head, {
      x: c1x, y: GEO.headY, w: c1w, h: 0.30,
      fontFace: FONTS.body, fontSize: GEO.headSize, bold: true, color: PALETTE.ink, valign: "top",
    });
    h.text(slide, c.stage1.sub, {
      x: c1x, y: GEO.subHeadY, w: c1w, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.subHeadSize, italic: true, color: PALETTE.muted, valign: "top",
    });
    h.text(slide, bodyRuns(c.stage1.substrate, GEO.substrateSize), {
      x: c1x, y: GEO.substrateY, w: c1w, h: 0.42, valign: "top", lineSpacingMultiple: GEO.substrateLine,
    });
    h.text(slide, c.stage1.distLabel, {
      x: c1x, y: GEO.distLabelY, w: c1w, h: 0.22,
      fontFace: FONTS.body, fontSize: GEO.distLabelSize, bold: true,
      color: PALETTE.muted, charSpacing: GEO.distLabelSpacing, valign: "top",
    });
    // severity-strip numeric annotation (cobalt label: the one quantified core)
    h.text(slide, [
      { text: c.respLabel + "   ", options: { fontFace: FONTS.body, fontSize: GEO.stripValSize, bold: true, color: accent } },
      { text: c.stripVals, options: { fontFace: FONTS.mono, fontSize: GEO.stripValSize, color: PALETTE.muted } },
    ], {
      x: c1x, y: GEO.stripValY, w: c1w, h: 0.24, align: "left", valign: "top",
    });
    h.text(slide, c.stage1.irreg, {
      x: c1x, y: GEO.irregY, w: c1w, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.irregSize, color: BODY_INK, valign: "top",
      lineSpacingMultiple: GEO.irregLine,
    });
    h.text(slide, c.stage1.mod, {
      x: c1x, y: GEO.modY, w: c1w, h: 0.40,
      fontFace: FONTS.body, fontSize: GEO.modSize, italic: true, color: PALETTE.muted, valign: "top",
      lineSpacingMultiple: GEO.modLine,
    });

    // --- Stage 2: exploratory volunteer card (dashed frame is baked) --------
    const c2x = GEO.card2X + GEO.cardPadX;
    const c2w = GEO.card2W - 2 * GEO.cardPadX;

    h.rect(slide, c2x, GEO.chipY, GEO.chipW2, GEO.chipH, {
      round: true, radius: 0.06, fill: "FFFFFF", line: HERO.dashStroke, lineW: 1,
    });
    h.text(slide, c.stage2.chip, {
      x: c2x, y: GEO.chipY, w: GEO.chipW2, h: GEO.chipH,
      align: "center", valign: "middle", fontFace: FONTS.body, fontSize: GEO.chipSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.chipSpacing,
    });
    h.text(slide, c.stage2.head, {
      x: c2x, y: GEO.headY, w: c2w, h: 0.30,
      fontFace: FONTS.body, fontSize: GEO.headSize, bold: true, color: PALETTE.ink, valign: "top",
    });
    h.text(slide, c.stage2.sub, {
      x: c2x, y: GEO.subHeadY, w: c2w, h: 0.26,
      fontFace: FONTS.body, fontSize: GEO.subHeadSize, italic: true, color: PALETTE.muted, valign: "top",
    });
    h.text(slide, bodyRuns(c.stage2.body, GEO.vbodySize), {
      x: c2x, y: GEO.vbodyY, w: c2w, h: 0.84, valign: "top", lineSpacingMultiple: GEO.vbodyLine,
    });
    const vIcons = await Promise.all(
      c.stage2.notes.map((n) => h.rasterizeIcon(n.icon, PALETTE.muted, undefined, 1.7))
    );
    c.stage2.notes.forEach((note, i) => {
      const ny = GEO.vNoteY + i * GEO.vNoteStep;
      slide.addImage({ data: vIcons[i], x: c2x, y: ny + 0.02, w: GEO.vIcon, h: GEO.vIcon });
      h.text(slide, note.text, {
        x: c2x + GEO.vNoteX, y: ny, w: c2w - GEO.vNoteX, h: 0.40,
        fontFace: FONTS.body, fontSize: GEO.vNoteSize, color: PALETTE.muted, valign: "top",
        lineSpacingMultiple: GEO.vNoteLine,
      });
    });

    // --- re-validation gate line (muted, spans full width) ------------------
    const gateIcon = await h.rasterizeIcon("repeat", PALETTE.muted, undefined, 1.7);
    slide.addImage({ data: gateIcon, x: mx, y: GEO.gateY + 0.04, w: GEO.gateIcon, h: GEO.gateIcon });
    h.text(slide, c.gate, {
      x: mx + 0.34, y: GEO.gateY, w: cw - 0.34, h: 0.46,
      fontFace: FONTS.body, fontSize: GEO.gateSize, italic: true, color: PALETTE.muted, valign: "top",
      lineSpacingMultiple: GEO.gateLine,
    });

    // --- takeaway -----------------------------------------------------------
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Realism increases in ", 0],
      ["stages", 1],
      [": a committed phantom core, then bounded, supervised volunteer feasibility.", 0],
    ], { size: GEO.takeawaySize });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 03-clinical-premise.js
//
// Background & Significance, support slide 1. Premise of the whole funnel:
// TTE's diagnostic value begins at acquisition, so every downstream step (the
// view, its interpretation by human + AI, and the clinical decision) inherits
// the quality of the acquired view. Lightweight by design (outline: support,
// not a major visual). Grounds Theme D; answers no advisor F-item directly, and
// deliberately carries no bounded-claims disclaimer or workforce statistics
// (those belong to the workforce/access slide). See PROJECT_BRIEF.md 3.1.

const GEO = {
  // Four-node strip. cellW is fixed; the inter-cell gap is derived from the
  // content width so the strip always spans the page evenly.
  cellW: 2.35,
  stripTop: 2.98, // icon-row top
  iconSize: 0.84, iconGap: 0.18,
  arrowInset: 0.62, arrowWidth: 1.5,
  nameSize: 15, descSize: 12, textH: 1.05, textLineSpacing: 1.16,
  // Under-bracket grouping the two post-acquisition nodes (3-4).
  bracketY: 5.18, bracketCap: 0.1, bracketInset: 0.06, bracketWidth: 1,
  bracketLabelY: 5.26, bracketLabelSize: 12, bracketLabelH: 0.3,
  takeawayY: 6.06,
};

module.exports = {
  id: "bg-clinical-premise",
  notes:
    "Transthoracic echocardiography is the frontline cardiac modality: fast, " +
    "bedside, no ionizing radiation, and it drives triage and management in the " +
    "emergency department, the ICU, and the operating room. Every use runs the " +
    "same chain: a probe acquires a view, the view is interpreted (increasingly " +
    "with AI assistance), and a clinical decision follows. But the chain is " +
    "gated at step one. Echo's reach is limited less by interpretation than by " +
    "acquisition: better interpretation tools, AI, scheduling, or telehealth " +
    "cannot remove the bedside step of physically acquiring a diagnostic-quality " +
    "view, and everything downstream inherits how well that view was acquired. " +
    "(~45 s.)\n\n" +
    "Transition: \"And acquiring that view well is not a one-time placement, it " +
    "is a continuous control task.\"",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS } = theme;
    const { SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    // Four nodes, one bespoke icon each (assets/03_background_and_significance).
    // `focal` marks acquisition as the gate; the rest render a notch lighter so
    // the emphasis is a grayscale weight story, never an accent-color story.
    const nodes = [
      { svg: "0311", name: "Patient",                desc: "at bedside",        focal: false },
      { svg: "0312", name: "Acquisition",            desc: "probe on chest",    focal: true },
      { svg: "0313", name: "Diagnostic-quality\nview", desc: "",                focal: false },
      { svg: "0314", name: "Interpretation\n& decision", desc: "human + AI reading", focal: false },
    ];

    const n = nodes.length;
    const colW = GEO.cellW;
    const gap = (cw - n * colW) / (n - 1);
    const colX = (i) => mx + i * (colW + gap);
    const cx = (i) => colX(i) + colW / 2;

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, "Diagnostic value begins with acquisition", {
      kicker: "Background & Significance",
      caption:
        "Frontline cardiac imaging, informing triage and management across " +
        "emergency, intensive care, and operative settings.",
    });

    // Icons are rasterized at ink (focal) or muted (downstream) so the gate
    // reads in grayscale without spending the slide's one cobalt accent here.
    const iconData = await Promise.all(
      nodes.map((node) =>
        h.rasterizeAsset(
          `03_background_and_significance/${node.svg}.svg`,
          node.focal ? PALETTE.ink : PALETTE.muted
        )
      )
    );

    const iconY = GEO.stripTop;
    const textY = iconY + GEO.iconSize + GEO.iconGap;

    nodes.forEach((node, i) => {
      slide.addImage({
        data: iconData[i],
        x: cx(i) - GEO.iconSize / 2, y: iconY, w: GEO.iconSize, h: GEO.iconSize,
      });

      const nameColor = node.focal ? PALETTE.ink : PALETTE.muted;
      const labelRuns = [{
        text: node.desc ? `${node.name}\n` : node.name,
        options: { fontFace: FONTS.body, fontSize: GEO.nameSize, bold: node.focal, color: nameColor },
      }];
      if (node.desc) {
        labelRuns.push({
          text: node.desc,
          options: { fontFace: FONTS.body, fontSize: GEO.descSize, color: PALETTE.muted },
        });
      }
      h.text(slide, labelRuns, {
        x: colX(i), y: textY, w: colW, h: GEO.textH,
        align: "center", valign: "top", lineSpacingMultiple: GEO.textLineSpacing,
      });
    });

    // Connectors between adjacent icons, centered on the icon row.
    const arrowY = iconY + GEO.iconSize / 2;
    for (let i = 0; i < n - 1; i++) {
      h.hArrow(slide, cx(i) + GEO.arrowInset, cx(i + 1) - GEO.arrowInset, arrowY, {
        color: PALETTE.muted, width: GEO.arrowWidth,
      });
    }

    // Under-bracket beneath the two post-acquisition nodes: everything from the
    // formed view onward inherits the quality of what acquisition produced.
    const bL = colX(2) + GEO.bracketInset;
    const bR = colX(3) + colW - GEO.bracketInset;
    h.addLine(slide, bL, GEO.bracketY, bR, GEO.bracketY, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bL, GEO.bracketY, bL, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bR, GEO.bracketY, bR, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.text(slide, "inherits the acquired view’s quality", {
      x: bL, y: GEO.bracketLabelY, w: bR - bL, h: GEO.bracketLabelH,
      fontFace: FONTS.body, fontSize: GEO.bracketLabelSize, color: PALETTE.muted, align: "center", valign: "top",
    });

    // Slide thesis, the one cobalt accent on the slide.
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Interpretation only matters once the view is ", 0],
      ["acquired well", 1],
      [".", 0],
    ]);

    h.addFooter(slide, { right: ctx.slideNumber });
  },
};

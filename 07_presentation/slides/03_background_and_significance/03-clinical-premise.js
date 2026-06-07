// 03-clinical-premise.js
//
// Background & Significance, support slide 1. Premise of the whole funnel:
// TTE's diagnostic value begins at acquisition, so every downstream step (the
// view, then its clinical interpretation and decision) is constrained by the
// quality of the acquired view. Lightweight by design (outline: support, not a
// major visual). Grounds Theme D; answers no advisor F-item directly, and
// deliberately carries no bounded-claims disclaimer or workforce statistics
// (those belong to the workforce/access slide). See PROJECT_BRIEF.md 3.1.

const GEO = {
  // Subtitle (custom, slightly higher contrast than a muted caption).
  subY: 1.6, subH: 0.5, subSize: 14,
  // Four-node strip. cellW is fixed; the inter-cell gap is derived from the
  // content width so the strip always spans the page evenly. Enlarged and
  // raised relative to the first pass to make the workflow the dominant visual.
  cellW: 2.55,
  stripTop: 2.7, // icon-row top
  iconSize: 0.92, iconGap: 0.2,
  arrowInset: 0.62, arrowWidth: 1.5,
  nameSize: 16, descSize: 13, textH: 0.74, textLineSpacing: 1.16,
  // lucide stroke-width that matches the bespoke assets' lighter weight.
  lucideStroke: 1.4,
  // Dependency bracket: spans the acquisition node across the downstream stages,
  // caps pointing up to the nodes, label below. Reads as a causal annotation
  // (what downstream yields is bounded by acquisition quality), not a grouping.
  bracketY: 4.9, bracketCap: 0.1, bracketWidth: 1,
  bracketLabelY: 5.02, bracketLabelSize: 12, bracketLabelH: 0.3,
  takeawayY: 6.0, // bottom-anchored, preserving the original composition
};

const SECTION_LABEL = "Background & Significance";

module.exports = {
  id: "bg-clinical-premise",
  notes:
    "Transthoracic echocardiography is the frontline cardiac modality: fast, " +
    "bedside, no ionizing radiation, and it informs time-sensitive triage and " +
    "management in the emergency department, the ICU, and the operating room. " +
    "Every use runs the same chain: a probe acquires a view, the view is " +
    "interpreted, and a clinical decision follows. But the chain is gated at " +
    "step one. Echo's reach is limited less by interpretation than by " +
    "acquisition: better interpretation tools, scheduling, or telehealth cannot " +
    "remove the bedside step of physically acquiring a diagnostic-quality view, " +
    "and every downstream interpretation is constrained by how well that view " +
    "was acquired. (~45 s.)\n\n" +
    "Transition: \"And acquiring that view well is not a one-time placement, it " +
    "is a continuous control task.\"",
  async render(slide, ctx) {
    const { theme, h } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    // Four nodes: three bespoke assets plus a lucide eye-in-frame for the
    // interpretation stage (no bespoke interpretation glyph exists). `accent`
    // marks acquisition with the slide's single restrained accent: a cobalt
    // icon. Labels stay uniform so the right side does not read text-heavy.
    const nodes = [
      { svg: "0311", name: "Patient",                 desc: "bedside TTE" },
      { svg: "0312", name: "Image acquisition",       desc: "pose · force · coupling", accent: true },
      { svg: "0313", name: "Diagnostic-quality view", desc: "clinically interpretable" },
      { lucide: "scan-eye", name: "Clinical interpretation", desc: "care decision" },
    ];

    const n = nodes.length;
    const colW = GEO.cellW;
    const gap = (cw - n * colW) / (n - 1);
    const colX = (i) => mx + i * (colW + gap);
    const cx = (i) => colX(i) + colW / 2;

    slide.background = { color: PALETTE.bg };

    // Title, no kicker (the section label now lives in the footer).
    h.addTitle(slide, "Diagnostic value begins with acquisition");

    // Subtitle: tighter than a caption and a notch higher in contrast (ink,
    // not muted), kept subordinate to the Optima title by face, italics, size.
    h.text(slide, "TTE informs time-sensitive clinical decisions, but every interpretation depends on the acquired view.", {
      x: mx, y: GEO.subY, w: cw, h: GEO.subH,
      fontFace: FONTS.body, fontSize: GEO.subSize, italic: true, color: PALETTE.ink, valign: "top",
    });

    // Acquisition renders in cobalt; the other three in ink. One accent, no
    // bold/frame piled on top.
    const iconData = await Promise.all(
      nodes.map((node) => {
        const color = node.accent ? PALETTE.accent : PALETTE.ink;
        return node.lucide
          ? h.rasterizeIcon(node.lucide, color, undefined, GEO.lucideStroke)
          : h.rasterizeAsset(`03_background_and_significance/${node.svg}.svg`, color);
      })
    );

    const iconY = GEO.stripTop;
    const textY = iconY + GEO.iconSize + GEO.iconGap;

    nodes.forEach((node, i) => {
      slide.addImage({
        data: iconData[i],
        x: cx(i) - GEO.iconSize / 2, y: iconY, w: GEO.iconSize, h: GEO.iconSize,
      });
      h.text(slide, [
        { text: `${node.name}\n`, options: { fontFace: FONTS.body, fontSize: GEO.nameSize, color: PALETTE.ink } },
        { text: node.desc, options: { fontFace: FONTS.body, fontSize: GEO.descSize, color: PALETTE.muted } },
      ], {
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

    // Dependency bracket from the acquisition node across the downstream stages:
    // what those stages can yield is bounded by the quality of the acquired view.
    const bL = cx(1);
    const bR = cx(3);
    h.addLine(slide, bL, GEO.bracketY, bR, GEO.bracketY, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bL, GEO.bracketY, bL, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bR, GEO.bracketY, bR, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.text(slide, "downstream interpretation depends on acquisition quality", {
      x: bL, y: GEO.bracketLabelY, w: bR - bL, h: GEO.bracketLabelH,
      fontFace: FONTS.body, fontSize: GEO.bracketLabelSize, color: PALETTE.muted, align: "center", valign: "top",
    });

    // Slide thesis, the one cobalt accent on the slide. The accent on
    // "Acquisition quality" ties back to the cobalt acquisition node.
    h.takeaway(slide, mx, GEO.takeawayY, cw, [
      ["Acquisition quality", 1],
      [" constrains every downstream interpretation.", 0],
    ]);

    h.addFooter(slide, { center: SECTION_LABEL, right: ctx.slideNumber });
  },
};

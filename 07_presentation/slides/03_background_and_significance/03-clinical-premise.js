// 03-clinical-premise.js

const GEO = {
  subY: 1.6, subH: 0.5, subSize: 14,
  cellW: 2.55,
  stripTop: 2.7,
  iconSize: 0.92, iconGap: 0.2,
  arrowInset: 0.62, arrowWidth: 1.5,
  nameSize: 16, descSize: 13, textH: 0.74, textLineSpacing: 1.16,
  lucideStroke: 1.4,
  bracketY: 4.9, bracketCap: 0.1, bracketWidth: 1,
  bracketLabelY: 5.02, bracketLabelSize: 12, bracketLabelH: 0.3,
  takeawayY: 6.0,
};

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
    const c = {
      section: "Background & Significance",
      title: "Diagnostic value begins with acquisition",
      subtitle:
        "TTE informs time-sensitive clinical decisions, but every interpretation depends on the acquired view.",
      nodes: [
        { svg: "0311", name: "Patient", desc: "at bedside" },
        { svg: "0312", name: "Image acquisition", desc: "pose · force · coupling", accent: true },
        { svg: "0313", name: "Diagnostic-quality view", desc: "clinically interpretable" },
        { lucide: "scan-eye", name: "Clinical interpretation", desc: "care decision" },
      ],
      bracketLabel: "downstream value depends on acquisition quality",
      takeaway: [
        ["Acquisition quality", 1],
        [" constrains every downstream interpretation.", 0],
      ],
    };
    const n = c.nodes.length;
    const colW = GEO.cellW;
    const gap = (cw - n * colW) / (n - 1);
    const colX = (i) => mx + i * (colW + gap);
    const cx = (i) => colX(i) + colW / 2;

    slide.background = { color: PALETTE.bg };

    h.addTitle(slide, c.title);

    h.text(slide, c.subtitle, {
      x: mx, y: GEO.subY, w: cw, h: GEO.subH,
      fontFace: FONTS.body, fontSize: GEO.subSize, italic: true, color: PALETTE.ink, valign: "top",
    });

    const iconData = await Promise.all(
      c.nodes.map((node) => {
        const color = node.accent ? PALETTE.accent : PALETTE.ink;
        return node.lucide
          ? h.rasterizeIcon(node.lucide, color, undefined, GEO.lucideStroke)
          : h.rasterizeAsset(`03_background_and_significance/${node.svg}.svg`, color);
      })
    );

    const iconY = GEO.stripTop;
    const textY = iconY + GEO.iconSize + GEO.iconGap;

    c.nodes.forEach((node, i) => {
      slide.addImage({
        data: iconData[i],
        x: cx(i) - GEO.iconSize / 2, y: iconY, w: GEO.iconSize, h: GEO.iconSize,
      });
      h.text(slide, [
        { text: node.name, options: { fontFace: FONTS.body, fontSize: GEO.nameSize, color: PALETTE.ink, breakLine: true } },
        { text: node.desc, options: { fontFace: FONTS.body, fontSize: GEO.descSize, color: PALETTE.muted } },
      ], {
        x: colX(i), y: textY, w: colW, h: GEO.textH,
        align: "center", valign: "top", lineSpacingMultiple: GEO.textLineSpacing,
      });
    });

    const arrowY = iconY + GEO.iconSize / 2;
    for (let i = 0; i < n - 1; i++) {
      h.hArrow(slide, cx(i) + GEO.arrowInset, cx(i + 1) - GEO.arrowInset, arrowY, {
        color: PALETTE.muted, width: GEO.arrowWidth,
      });
    }

    const bL = cx(2);
    const bR = cx(3);
    h.addLine(slide, bL, GEO.bracketY, bR, GEO.bracketY, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bL, GEO.bracketY, bL, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.addLine(slide, bR, GEO.bracketY, bR, GEO.bracketY - GEO.bracketCap, { color: PALETTE.muted, width: GEO.bracketWidth });
    h.text(slide, c.bracketLabel, {
      x: bL, y: GEO.bracketLabelY, w: bR - bL, h: GEO.bracketLabelH,
      fontFace: FONTS.body, fontSize: GEO.bracketLabelSize, color: PALETTE.muted, align: "center", valign: "top",
    });

    h.takeaway(slide, mx, GEO.takeawayY, cw, c.takeaway);

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

// 05-active-control-task.js

const GEO = {
  // Square illustration (032.svg), horizontally centered, used as-is.
  img: { s: 4.5, y: 1.72 },
  imgRes: 1600,

  // Two gutter columns flanking the illustration carry the label groups.
  gutterW: 3.0,
  leftTextX: 0.9,    // left group: right-aligned in [leftTextX, leftTextX + gutterW]
  rightTextX: 9.43,  // right group: left-aligned in [rightTextX, rightTextX + gutterW]

  headerY: 2.62, headerSize: 12, headerSpacing: 2, headerH: 0.3,

  labelSize: 15, labelH: 0.4,
  firstRowTop: 3.4, rowGap: 0.62, // three stacked rows per side

  leaderW: 1, leadGap: 0.1,       // leader starts this far from the text edge
  dot: 0.09,                      // marker diameter at the leader target

  citeY: 6.42, citeGap: 0.2, citeSize: 9, citeH: 0.22,
};

module.exports = {
  id: "bg-active-control",
  notes:
    "Acquiring that view is not a one-time placement; it is a continuous " +
    "control task. The operator regulates three things at once: the pose of the " +
    "probe, threaded into a narrow intercostal window; the contact force pressed " +
    "into the chest wall; and the acoustic coupling that keeps a clean acoustic " +
    "path. They do this against a target that will not hold still: the ribs block " +
    "most angles, respiration slides the acoustic window, and the heart itself is " +
    "moving. Watching the live image on the monitor, the operator locates a " +
    "usable window and then sustains it, adjusting by hand frame after frame. " +
    "That continuous, image-driven adjustment is the task, and it is physical, " +
    "iterative, and feedback-driven. It is also why a diagnostic-quality study " +
    "depends on a skilled operator being present. (~45 s.)\n\n" +
    "Transition: \"And that skill is exactly what is in short supply.\"",
  async render(slide, ctx) {
    const { theme, h, pptx } = ctx;
    const { PALETTE, FONTS, SLIDE } = theme;
    const mx = SLIDE.marginX;
    const cw = SLIDE.W - 2 * mx;

    const S = GEO.img.s;
    const imgX = (SLIDE.W - S) / 2;
    const imgY = GEO.img.y;
    const fxp = (fx) => imgX + fx * S; // illustration-fraction -> slide x
    const fyp = (fy) => imgY + fy * S; // illustration-fraction -> slide y

    const c = {
      section: "Background & Significance",
      title: "Acquisition is a continuous control task",
      // Operator-regulated variables cluster at the probe / hand / coupling patch.
      regulated: {
        header: "Operator regulates",
        items: [
          { text: "Pose", fx: 0.567, fy: 0.478 },          // probe body / handle (orientation)
          { text: "Contact force", fx: 0.56, fy: 0.52 },    // probe pressed against the chest
          { text: "Acoustic coupling", fx: 0.522, fy: 0.538 }, // probe-skin interface, offset from contact
        ],
      },
      // Anatomy and motion disturbances spread across the thoracic region.
      anatomy: {
        header: "Anatomy & motion",
        items: [
          { text: "Rib shadowing", fx: 0.605, fy: 0.465 },    // upper chest near the acoustic window
          { text: "Cardiac motion", fx: 0.59, fy: 0.505 },    // central thorax, beneath the probe
          { text: "Respiratory motion", fx: 0.59, fy: 0.55 },  // outer / lower chest-wall contour
        ],
      },
      cite: [
        "Acquisition characteristics: M. T. H. Lowry & P. H. Gibson, “Echocardiography,” Medicine, 2022 [1].",
        "Illustration: DataBase Center for Life Science, “Transthoracic echocardiography examination,” TogoTV, 2023 [2].",
      ],
    };

    slide.background = { color: PALETTE.bg };
    h.addTitle(slide, c.title);

    // 032.svg has no currentColor, so rasterizeAsset embeds it unchanged (full color).
    const imgData = await h.rasterizeAsset(
      "03_background_and_significance/032.svg", PALETTE.ink, GEO.imgRes
    );
    slide.addImage({ data: imgData, x: imgX, y: imgY, w: S, h: S });

    const rowTop = (i) => GEO.firstRowTop + i * GEO.rowGap;
    const rowMid = (i) => rowTop(i) + GEO.labelH / 2;
    const dotR = GEO.dot / 2;
    const placeDot = (x, y, color) =>
      slide.addShape(pptx.ShapeType.ellipse, {
        x: x - dotR, y: y - dotR, w: GEO.dot, h: GEO.dot,
        fill: { color }, line: { type: "none" },
      });

    // Group headers, one over each gutter column.
    h.text(slide, c.regulated.header.toUpperCase(), {
      x: GEO.leftTextX, y: GEO.headerY, w: GEO.gutterW, h: GEO.headerH,
      align: "right", valign: "top", fontFace: FONTS.body, fontSize: GEO.headerSize,
      bold: true, color: PALETTE.accent, charSpacing: GEO.headerSpacing,
    });
    h.text(slide, c.anatomy.header.toUpperCase(), {
      x: GEO.rightTextX, y: GEO.headerY, w: GEO.gutterW, h: GEO.headerH,
      align: "left", valign: "top", fontFace: FONTS.body, fontSize: GEO.headerSize,
      bold: true, color: PALETTE.muted, charSpacing: GEO.headerSpacing,
    });

    // Left group (regulated): cobalt leader + marker, ink text, right-aligned.
    const leftLeadX = GEO.leftTextX + GEO.gutterW + GEO.leadGap;
    c.regulated.items.forEach((it, i) => {
      const tgx = fxp(it.fx), tgy = fyp(it.fy);
      h.addLine(slide, leftLeadX, rowMid(i), tgx, tgy, { color: PALETTE.accent, width: GEO.leaderW });
      placeDot(tgx, tgy, PALETTE.accent);
      h.text(slide, it.text, {
        x: GEO.leftTextX, y: rowTop(i), w: GEO.gutterW, h: GEO.labelH,
        align: "right", valign: "middle", fontFace: FONTS.body, fontSize: GEO.labelSize, color: PALETTE.ink,
      });
    });

    // Right group (anatomy): muted leader + marker, muted text, left-aligned.
    const rightLeadX = GEO.rightTextX - GEO.leadGap;
    c.anatomy.items.forEach((it, i) => {
      const tgx = fxp(it.fx), tgy = fyp(it.fy);
      h.addLine(slide, rightLeadX, rowMid(i), tgx, tgy, { color: PALETTE.muted, width: GEO.leaderW });
      placeDot(tgx, tgy, PALETTE.muted);
      h.text(slide, it.text, {
        x: GEO.rightTextX, y: rowTop(i), w: GEO.gutterW, h: GEO.labelH,
        align: "left", valign: "middle", fontFace: FONTS.body, fontSize: GEO.labelSize, color: PALETTE.muted,
      });
    });

    // Proposal citation + illustration attribution (muted source note).
    c.cite.forEach((line, i) => {
      h.text(slide, line, {
        x: mx, y: GEO.citeY + i * GEO.citeGap, w: cw, h: GEO.citeH,
        align: "right", valign: "top", fontFace: FONTS.body,
        fontSize: GEO.citeSize, color: PALETTE.muted,
      });
    });

    h.addFooter(slide, { center: c.section, right: ctx.slideNumber });
  },
};

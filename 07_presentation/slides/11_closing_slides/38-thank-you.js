// 38-thank-you.js

const GEO = {
  // Headline "Thank you" — large Optima, near-white on dark, upper-third anchor.
  thankY: 2.15, thankW: 11.0, thankH: 1.3, thankSize: 44,
  // Quiet deck-title sub-line directly under the headline.
  deckY: 3.45, deckW: 11.0, deckH: 0.5, deckSize: 17,
  // Presenter / advisor byline a touch below the deck title.
  bylineY: 4.05, bylineW: 11.0, bylineH: 0.4, bylineSize: 13,
  // Thin hairline rule separating the close from the reference backstop.
  ruleY: 4.78, ruleW: 7.6,
  // SELECTED REFERENCES label + two-column reference list.
  refLabelY: 5.05, refLabelH: 0.3, refLabelSize: 11, refLabelSpacing: 2,
  refY: 5.42, refColW: 5.55, refColGap: 0.4, refH: 1.05, refSize: 12,
  refLineSpacing: 1.22,
  // Acknowledgements placeholder line near the bottom.
  ackY: 6.62, ackW: 11.0, ackH: 0.34, ackSize: 12,
};

module.exports = {
  id: "thank-you",
  notes:
    "Close cue: \"Thank you. I'm happy to take questions.\" Hold here while the committee " +
    "moves to discussion. The slide stays deliberately quiet: the talk's argument is finished, " +
    "so the only job here is a clean landing and a backstop reference list the committee can " +
    "point at. If a question reaches for a citation, the deck numbers on the face map to the " +
    "full bibliography, and the proposal reviewer numbers behind them are: Arbeille [5] = proposal " +
    "[3]; Narang [6] = [9]; Su [7] = [10]; Laurent / Echo-Robot [8] = [15]; Zakeri [9] = [12]; " +
    "Tang [10] = [14]; Show me the POCUS [11] = [22]. (~10 s.)\n\n" +
    "Transition in (from Slide 37): the conclusion stated the three earned contributions and the " +
    "responsible-foundation close; this slide lets that sentence settle, then opens the floor.\n" +
    "Transition out: into committee questions; backup slides follow for any number, method, or " +
    "statistical detail deferred from the aim slides.\n\n" +
    "Note: this is the dark closing surface, templated on the Slide 15 divider structure with the " +
    "title-slide tone. It is intentionally citation-light on the face: the SELECTED REFERENCES block " +
    "is a backstop, not a bibliography (the full reference list is in the written proposal). No cobalt " +
    "is used here on purpose: there is no signal s, threshold s*, integrated-condition, or key number " +
    "to mark semantically, so the accent stays absent rather than decorative. Acknowledgements are a " +
    "generic placeholder; presenter-specific names get added after confirmation.",
  render(slide, ctx) {
    const { theme, h } = ctx;
    const { DARK, FONTS, SLIDE, DECK_TITLE, PRESENTER } = theme;
    const mx = SLIDE.marginX;

    const c = {
      thanks: "Thank you",
      deck: DECK_TITLE,
      byline: `${PRESENTER}  ·  Advisor: Dr. Martin Yarmush`,
      refLabel: "SELECTED REFERENCES",
      // Deck-numbered backstop list, abbreviated; split into two columns.
      refsCol1: [
        "[5]  Arbeille et al., 2014.  Tele-operated remote echography",
        "[6]  Narang et al., 2021.  Novice deep-learning scan guidance",
        "[7]  Su et al., 2024.  Autonomous robotic ultrasound",
        "[8]  Laurent et al., 2025.  Echo-Robot autonomous TTE",
      ],
      refsCol2: [
        "[9]  Zakeri et al., 2026.  DRL visual-servoing echo",
        "[10]  Tang et al., 2024.  Robotic ultrasound survey",
        "[11]  Show me the POCUS.  Point-of-care guidance",
      ],
      ack: "Acknowledgements:  Advisor and committee  ·  Department of Biomedical Engineering",
    };

    slide.background = { color: DARK.bg };

    // Headline.
    h.text(slide, c.thanks, {
      x: mx, y: GEO.thankY, w: GEO.thankW, h: GEO.thankH,
      fontFace: FONTS.header, fontSize: GEO.thankSize, bold: true,
      color: DARK.ink, valign: "top",
    });

    // Quiet deck-title sub-line.
    h.text(slide, c.deck, {
      x: mx, y: GEO.deckY, w: GEO.deckW, h: GEO.deckH,
      fontFace: FONTS.body, fontSize: GEO.deckSize, italic: true,
      color: DARK.secondary, valign: "top",
    });

    // Presenter / advisor byline.
    h.text(slide, c.byline, {
      x: mx, y: GEO.bylineY, w: GEO.bylineW, h: GEO.bylineH,
      fontFace: FONTS.body, fontSize: GEO.bylineSize,
      color: DARK.muted, valign: "top",
    });

    // Hairline rule into the reference backstop.
    h.addLine(slide, mx, GEO.ruleY, mx + GEO.ruleW, GEO.ruleY, {
      color: DARK.hairline, width: 1,
    });

    // SELECTED REFERENCES label.
    h.text(slide, c.refLabel, {
      x: mx, y: GEO.refLabelY, w: GEO.refColW, h: GEO.refLabelH,
      fontFace: FONTS.body, fontSize: GEO.refLabelSize, bold: true,
      color: DARK.muted, charSpacing: GEO.refLabelSpacing, valign: "top",
    });

    // Two-column reference list, small and muted.
    const refOpts = {
      h: GEO.refH, fontFace: FONTS.body, fontSize: GEO.refSize,
      color: DARK.secondary, valign: "top", lineSpacingMultiple: GEO.refLineSpacing,
    };
    h.text(slide, c.refsCol1.join("\n"), {
      ...refOpts, x: mx, y: GEO.refY, w: GEO.refColW,
    });
    h.text(slide, c.refsCol2.join("\n"), {
      ...refOpts, x: mx + GEO.refColW + GEO.refColGap, y: GEO.refY, w: GEO.refColW,
    });

    // Acknowledgements placeholder.
    h.text(slide, c.ack, {
      x: mx, y: GEO.ackY, w: GEO.ackW, h: GEO.ackH,
      fontFace: FONTS.body, fontSize: GEO.ackSize,
      color: DARK.muted, valign: "top",
    });

    h.addFooter(slide, { right: ctx.slideNumber, color: DARK.muted });
  },
};

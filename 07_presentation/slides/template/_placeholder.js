// Flat placeholder images for template archetypes that take an image. The
// layout library never generates imagery; real decks pass real figures. These
// are tiny solid-color PNGs (a neutral gray figure, a near-black backdrop)
// stretched to the frame, just enough to exercise the image code paths.
module.exports = {
  // 16x12 #E4E9EF (grid gray) — stand-in figure for twoColumn.
  FIGURE:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAIAAADkharWAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAGUlEQVR4nGN48vI9SYhhVMPL0VB6gi1pAAALYQ0fEb1V4QAAAABJRU5ErkJggg==",
  // 16x12 #121820 — stand-in faint backdrop for aimDivider.
  BACKDROP:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAMCAIAAADkharWAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAGElEQVR4nGMQklAgCTGMapAYDSUhbEkDALh9N4HIORHEAAAAAElFTkSuQmCC",
};

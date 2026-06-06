"""Figure 1 (Aim 2) - four-arm controller comparator design matrix.

Renders the locked revision spec (figure_1_revision_spec_LOCKED.md): a
condition x attribute matrix whose columns toggle the perception input and the
two adaptive control channels, so the ablation logic reads down the columns.
The bottom two rows (Pose-only with image, Integrated closed-loop) are grouped
as the pre-specified PRIMARY CONTRAST.

Visual contract (spec Sections 3, 9):
  - The accent encodes one idea only: an active, perception-linked element.
    It appears on exactly two things: the border of adaptive boxes, and the
    filled "present" perception dot.
  - Everything structural is neutral (black or gray): header bar, non-adaptive
    boxes, subtexts, present/absent labels, the PRIMARY CONTRAST bracket and
    label, the optional light neutral primary-contrast band, and footnotes.
  - Adaptive boxes are white-fill + accent border, drawn on their own opaque
    white chip so any row band never bleeds into the box fill; they look
    pixel-identical in every row.

The adaptive-box styling is implemented LOCALLY here (not in _figstyle) because
the shared pill() "active" style uses a tinted ACCENT_FILL face that the spec
forbids for this figure.

Runnable from anywhere (pyenv local env: qual-echo-figures, resolved from the
figures/ root via .python-version):
    python figure_1_aim_2_comparator_design/figure_1_aim_2_comparator_design.py
"""

import os
import sys

import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

# shared _figstyle.py lives in the figures/ root (parent of this folder)
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import _figstyle as fs

fs.configure()

OUT_PNG = os.path.join(HERE, "figure_1_aim_2_comparator_design.png")
OUT_SVG = os.path.join(HERE, "figure_1_aim_2_comparator_design.svg")

# --- local neutral tokens (spec Section 9) -------------------------------
BAND = "#f0f2f4"   # very light neutral gray primary-contrast band (not accent)
BRACKET = "#5f6b76"  # dark/mid gray bracket + label (MID), never accent

# --- column geometry (x runs 0..1 left to right) -------------------------
# A narrow gutter on the left carries the PRIMARY CONTRAST bracket.
GUTTER = 0.046
TABLE_W = 1 - GUTTER  # table spans from GUTTER to 1.0

COLS = [
    # key,     title,                      width fraction (of TABLE_W)
    # The Perception column is wide enough that the bound "(Aim 1 runtime
    # adequacy signal)" subtext fits entirely within this column (it must not
    # span or head adjacent columns). The Role column is wide enough that every
    # isolation statement and role tag fits inside the table frame.
    ("cond",  "Condition",                 0.190),
    ("perc",  "Perception input",          0.205),
    ("pose",  "Pose control",              0.140),
    ("force", "Force control",             0.140),
    ("role",  "Role / what it isolates",   0.325),
]
# resolve left/right x edges for each column (proportional to TABLE_W)
x = GUTTER
COLX = {}
for key, _title, frac in COLS:
    w = frac * TABLE_W
    COLX[key] = (x, x + w)
    x += w


def cx(key):
    a, b = COLX[key]
    return (a + b) / 2


# --- row geometry (y runs 0..1 bottom to top) ----------------------------
TOP = 0.985
HEADER_H = 0.118
ROW_H = 0.140
TABLE_BOT = TOP - HEADER_H - 4 * ROW_H

# row top edges, top to bottom
R = [TOP - HEADER_H - i * ROW_H for i in range(4)]

# --- table content (LOCKED, from spec Section 0) -------------------------
# Each row: condition name; perception state ('present'/'absent'); pose
# (kind, box-label, subtext); force (kind, box-label, subtext); role isolation
# statement; role tag. kind: 'adaptive' (white + accent border) or
# 'nonadaptive' (light gray fill, gray border, gray text).
ROWS = [
    dict(
        name="Open-loop\nscripted scanning",
        perc="absent",
        pose=("nonadaptive", "scripted", "scripted path"),
        force=("nonadaptive", "fixed", "no active regulation"),
        role="No adaptation in either channel.",
        tag="Lower-bound reference",
    ),
    dict(
        name="Force-only\nstabilization",
        perc="absent",
        # CONTINGENT (Item 10): spec DEFAULT = scripted / scripted path.
        pose=("nonadaptive", "scripted", "scripted path"),
        force=("adaptive", "adaptive", "force/impedance-sensed"),
        role="Force adaptation alone, no perception.",
        tag="Mechanistic ablation",
    ),
    dict(
        name="Pose-only\nwith image",
        perc="present",
        pose=("adaptive", "adaptive", "image-driven"),
        force=("nonadaptive", "fixed", "no active regulation"),
        role="Image-driven pose, no force adaptation.",
        tag="Primary comparator (primary falsifying risk)",
    ),
    dict(
        name="Integrated\nclosed-loop",
        perc="present",
        pose=("adaptive", "adaptive", "image-driven"),
        force=("adaptive", "adaptive", "image-driven"),
        role="Image-driven pose and force combined.",
        tag="Test condition",
    ),
]

# ------------------------------------------------------------------------
fig, ax = plt.subplots(figsize=(8.0, 5.4))
fig.subplots_adjust(left=0.0, right=1.0, top=1.0, bottom=0.0)
fs.blank_axes(ax)


# --- local box drawer (spec Section 9) -----------------------------------
BOX_W = 0.108
BOX_H = 0.050


def draw_box(ax, cxp, cyp, label, kind):
    """Draw a control-channel state box with the spec's two-state styling.

    'adaptive'    -> white fill, accent border, near-black text, on an opaque
                     white chip so a row band cannot bleed into the fill.
    'nonadaptive' -> light gray fill, gray border, gray text.

    Both states are drawn with identical geometry / line weight so adaptive
    boxes look pixel-style identical in every row.
    """
    if kind == "adaptive":
        # opaque white chip under the box guarantees a clean white fill
        # regardless of any neutral row band behind it.
        chip = FancyBboxPatch(
            (cxp - BOX_W / 2, cyp - BOX_H / 2), BOX_W, BOX_H,
            boxstyle="round,pad=0.006,rounding_size=0.016",
            linewidth=0, facecolor="white", edgecolor="none",
            mutation_aspect=0.5, zorder=4,
        )
        ax.add_patch(chip)
        face, edge, txt, weight = "white", fs.ACCENT, fs.INK, "bold"
    else:  # nonadaptive
        face, edge, txt, weight = fs.SHADE, fs.HAIR, fs.MID, "normal"
    box = FancyBboxPatch(
        (cxp - BOX_W / 2, cyp - BOX_H / 2), BOX_W, BOX_H,
        boxstyle="round,pad=0.006,rounding_size=0.016",
        linewidth=1.3, facecolor=face, edgecolor=edge,
        mutation_aspect=0.5, zorder=5,
    )
    ax.add_patch(box)
    ax.text(cxp, cyp, label, ha="center", va="center", fontsize=8.6,
            color=txt, fontweight=weight, zorder=6)


# --- primary-contrast band behind the bottom two rows (neutral) ----------
band_top = R[2]
band_bot = R[3] - ROW_H
ax.add_patch(plt.Rectangle(
    (GUTTER, band_bot), TABLE_W, band_top - band_bot,
    facecolor=BAND, edgecolor="none", zorder=0,
))

# left bracket + rotated label for the PRIMARY CONTRAST (dark gray, not accent)
bx = GUTTER - 0.014
tick = 0.011
ax.plot([bx, bx], [band_bot + 0.014, band_top - 0.014],
        color=BRACKET, lw=1.8, zorder=2)
for yy in (band_bot + 0.014, band_top - 0.014):
    ax.plot([bx, bx + tick], [yy, yy], color=BRACKET, lw=1.8, zorder=2)
ax.text(bx - 0.008, (band_bot + band_top) / 2, "PRIMARY CONTRAST",
        rotation=90, ha="center", va="center", rotation_mode="anchor",
        fontsize=6.9, fontweight="bold", color=BRACKET, zorder=2)

# --- header row (black bar, white text) ----------------------------------
hy0 = TOP - HEADER_H
ax.add_patch(plt.Rectangle((GUTTER, hy0), TABLE_W, HEADER_H,
                           facecolor=fs.INK, edgecolor="none", zorder=1))
for key, title, _frac in COLS:
    if key == "perc":
        # title sits a little higher to make room for the bound subtext line
        ax.text(cx(key), hy0 + HEADER_H * 0.66, title, ha="center", va="center",
                fontsize=9.4, fontweight="bold", color="white", zorder=2)
        # "(Aim 1 runtime adequacy signal)" bound to the Perception column:
        # centered within the column block, smaller, italic, lighter weight.
        ax.text(cx(key), hy0 + HEADER_H * 0.28, "(Aim 1 runtime adequacy signal)",
                ha="center", va="center", fontsize=5.6, color="#c9d4dc",
                style="italic", fontweight="normal", zorder=2)
    else:
        ax.text(cx(key), hy0 + HEADER_H * 0.5, title, ha="center", va="center",
                fontsize=9.4, fontweight="bold", color="white", zorder=2)

# --- data rows -----------------------------------------------------------
for i, row in enumerate(ROWS):
    ytop = R[i]
    ycen = ytop - ROW_H / 2
    ybot = ytop - ROW_H

    # hairline separator under each row
    ax.plot([GUTTER, 1.0], [ybot, ybot], color=fs.HAIR, lw=0.8, zorder=1)

    # condition name
    ax.text(COLX["cond"][0] + 0.014, ycen, row["name"], ha="left", va="center",
            fontsize=9.2, fontweight="bold", color=fs.INK, linespacing=1.15,
            zorder=3)

    # perception input: filled accent dot + "present", or gray en-dash +
    # "absent". The dot is the ONLY accent element besides adaptive borders.
    if row["perc"] == "present":
        ax.text(cx("perc"), ycen + 0.022, "●", ha="center", va="center",
                fontsize=12, color=fs.ACCENT, zorder=3)
        ax.text(cx("perc"), ycen - 0.034, "present", ha="center", va="center",
                fontsize=8.2, color=fs.MID, zorder=3)
    else:
        ax.text(cx("perc"), ycen + 0.022, "–", ha="center", va="center",
                fontsize=12, color=fs.MID, zorder=3)
        ax.text(cx("perc"), ycen - 0.034, "absent", ha="center", va="center",
                fontsize=8.2, color=fs.MID, zorder=3)

    # pose + force boxes (box + small gray subtext under it)
    for key in ("pose", "force"):
        kind, label, sub = row[key]
        cyp = ycen + 0.022
        draw_box(ax, cx(key), cyp, label, kind)
        ax.text(cx(key), cyp - 0.058, sub, ha="center", va="center",
                fontsize=6.6, color=fs.MID, style="italic", zorder=6)

    # role column: isolation statement (line 1) + gray role tag (line 2),
    # both neutral; no accent. Sized so each statement and tag fits inside the
    # table frame.
    ax.text(COLX["role"][0] + 0.012, ycen + 0.020, row["role"], ha="left",
            va="center", fontsize=6.8, color=fs.INK, zorder=3)
    ax.text(COLX["role"][0] + 0.012, ycen - 0.030, row["tag"], ha="left",
            va="center", fontsize=6.3, color=fs.MID, style="italic", zorder=3)

# outer frame around the table
ax.add_patch(plt.Rectangle((GUTTER, TABLE_BOT), TABLE_W, TOP - TABLE_BOT,
                           fill=False, edgecolor=fs.INK, lw=1.3, zorder=7))

# --- footnotes (LOCKED, verbatim per spec Section 8) ---------------------
footnotes = [
    ("A  Matched across arms:",
     " platform and controller, phantom fixture, target-view subset, bounded "
     "start-pose blocks, operator role, search-window cap, hold-interval "
     "duration, trial counts, safety-abort criteria, a single hardware safety "
     "floor with identical force cap and dwell limits across all four arms, "
     "logging and time alignment, and blinded rating; run order randomized and "
     "blocks counterbalanced. (The threshold-crossing stop is not a matched "
     "factor; it applies to the perception-driven arms only. See Footnote D.)"),
    ("B  View scope:",
     " nominal PLAX, mid-papillary PSAX, and A4C; under pre-specified "
     "narrowing, all arms are evaluated on the matched PLAX + A4C subset."),
    ("C  Perception gate:",
     " perception-driven arms consume the Aim 1 runtime adequacy signal at the "
     "selected latency-stability operating point after static-phantom "
     "re-confirmation."),
    ("D  Evaluation:",
     " trials end identically across arms on the shared search-window cap or a "
     "safety abort; the perception-driven arms additionally end when the "
     "runtime adequacy signal crosses and holds threshold. That signal is a "
     "controller stopping criterion only. Diagnostic quality is scored "
     "separately by a blinded multi-rater panel against BSE-anchored per-view "
     "criteria, applied identically across arms, so the control proxy never "
     "grades its own target."),
]

# footnote wrapping: render lead in bold, then the rest as a wrapped block.
foot_top = TABLE_BOT - 0.030
ax.plot([GUTTER, 1.0], [foot_top + 0.014, foot_top + 0.014],
        color=fs.HAIR, lw=0.8)

FOOT_FS = 6.6
WRAP_CHARS = 138  # characters per wrapped line at this width/fontsize

LINE_DY = 0.0265
GAP_DY = 0.010

# rough character budget the bold lead consumes on the first line, so the
# continuation text wraps to fit alongside it.
LEAD_BUDGET = {"A  Matched across arms:": 24, "B  View scope:": 16,
               "C  Perception gate:": 21, "D  Evaluation:": 16}

yy = foot_top
for lead, rest in footnotes:
    rest = rest.strip()
    budget = LEAD_BUDGET.get(lead, len(lead))
    first_width = WRAP_CHARS - budget
    # wrap the continuation; the first continuation line is shortened to leave
    # room for the bold lead, the rest use the full width.
    words = rest.split()
    lines, cur, width = [], "", first_width
    for wd in words:
        trial = (cur + " " + wd).strip()
        if len(trial) > width and cur:
            lines.append(cur)
            cur = wd
            width = WRAP_CHARS
        else:
            cur = trial
    if cur:
        lines.append(cur)

    t = ax.text(GUTTER, yy, lead, ha="left", va="top", fontsize=FOOT_FS,
                fontweight="bold", color=fs.INK, zorder=3)
    ax.annotate(" " + lines[0], xycoords=t, xy=(1.0, 1.0), xytext=(2, 0),
                textcoords="offset points", va="top", ha="left",
                fontsize=FOOT_FS, color=fs.MID, zorder=3)
    yy -= LINE_DY
    for ln in lines[1:]:
        ax.text(GUTTER, yy, ln, ha="left", va="top", fontsize=FOOT_FS,
                color=fs.MID, zorder=3)
        yy -= LINE_DY
    yy -= GAP_DY

# vector master + >= 300 DPI raster. bbox_inches="tight" clips to drawn content
# so there is no right-side dead space.
common = dict(bbox_inches="tight", pad_inches=0.09, facecolor="white")
fig.savefig(OUT_SVG, **common)
fig.savefig(OUT_PNG, dpi=300, **common)


def equalize_png_margins(path, pad_px=28):
    """Re-crop the saved PNG to its true ink bounds plus a uniform pad on all
    four sides, so the margins are symmetric (matplotlib's tight bbox
    over-reserves space for the rotated 'PRIMARY CONTRAST' label, which would
    otherwise leave a wider gutter on the left than on the right). Lands the
    pad inside the spec's 24-32 px band at 300 DPI.
    """
    try:
        from PIL import Image
        import numpy as np
    except ImportError:
        return  # PIL/numpy optional; tight bbox already removed dead space
    im = Image.open(path).convert("RGB")
    a = np.array(im)
    ink = a.sum(axis=2) < 730  # any pixel darker than near-white
    ys, xs = np.where(ink)
    if xs.size == 0:
        return
    x0, x1 = xs.min(), xs.max()
    y0, y1 = ys.min(), ys.max()
    h, w = ink.shape
    L = max(x0 - pad_px, 0)
    T = max(y0 - pad_px, 0)
    Rr = min(x1 + 1 + pad_px, w)
    B = min(y1 + 1 + pad_px, h)
    im.crop((L, T, Rr, B)).save(path, dpi=(300, 300))


equalize_png_margins(OUT_PNG)
print("wrote", OUT_PNG)
print("wrote", OUT_SVG)

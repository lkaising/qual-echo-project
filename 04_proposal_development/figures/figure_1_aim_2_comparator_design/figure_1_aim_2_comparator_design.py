"""Figure 1 (Aim 2) - four-condition comparator design matrix.

Renders the locked spec at figure_1_aim_2_comparator_design.md: a condition x
attribute matrix whose columns toggle the perception input and the two adaptive
control channels, so the ablation logic reads down the columns. The bottom two
rows (pose-only-with-image and integrated closed-loop) are grouped as the
pre-specified primary contrast.

Runnable from anywhere (pyenv local env: qual-echo-figures, resolved from the
figures/ root via .python-version):
    python figure_1_aim_2_comparator_design/figure_1_aim_2_comparator_design.py
"""

import os
import sys

import matplotlib.pyplot as plt

# shared _figstyle.py lives in the figures/ root (parent of this folder)
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import _figstyle as fs

fs.configure()

OUT = os.path.join(HERE, "figure_1_aim_2_comparator_design.png")

# --- column geometry (x runs 0..1 left to right) -------------------------
# A narrow gutter on the left carries the "primary contrast" bracket.
GUTTER = 0.045
COLS = [
    # key,          title,            subtitle,                         width
    ("cond",  "Condition",        "",                                0.250),
    ("perc",  "Perception input", "Aim 1 runtime adequacy signal",   0.140),
    ("pose",  "Pose control",     "",                                0.150),
    ("force", "Force control",    "",                                0.165),
    ("role",  "Role / what it isolates", "",                         0.250),
]
# resolve left/right x edges for each column
x = GUTTER
COLX = {}
for key, *_rest, w in COLS:
    COLX[key] = (x, x + w * (1 - GUTTER))
    x += w * (1 - GUTTER)


def cx(key):
    a, b = COLX[key]
    return (a + b) / 2


# --- row geometry (y runs 0..1 bottom to top) ----------------------------
TOP = 0.965
HEADER_H = 0.115
ROW_H = 0.132
FOOT_TOP = TOP - HEADER_H - 4 * ROW_H - 0.022  # footnotes start below the table

# row top edges, top to bottom
R = [TOP - HEADER_H - i * ROW_H for i in range(4)]

# --- table content (from the locked spec) --------------------------------
# Each row: condition name, perception state, pose (kind,label,sub),
#           force (kind,label,sub), role lines, accent flag for the role text.
ROWS = [
    dict(
        name="Open-loop\nscripted scanning",
        perc=("absent", "absent"),
        pose=("scripted", "scripted", ""),
        force=("scripted", "scripted", "safety floor only"),
        role="Lower bound\n(open-loop)",
        role_accent=False,
    ),
    dict(
        name="Force-only\nstabilization",
        perc=("absent", "absent"),
        pose=("scripted", "scripted", ""),
        force=("active", "adaptive", ""),
        role="Force-alone isolation\n(control-only)",
        role_accent=False,
    ),
    dict(
        name="Pose-only\nwith image",
        perc=("active", "present"),
        pose=("active", "adaptive", "image-driven"),
        force=("scripted", "scripted", "safety floor only"),
        role="Primary comparator /\ncanonical falsifier:\nimage-driven pose,\nno adaptive force",
        role_accent=True,
    ),
    dict(
        name="Integrated\nclosed-loop",
        perc=("active", "present"),
        pose=("active", "adaptive", ""),
        force=("active", "adaptive", ""),
        role="Full integration:\nboth channels\nperception-driven\n(test condition)",
        role_accent=True,
    ),
]

# ------------------------------------------------------------------------
fig, ax = plt.subplots(figsize=(7.4, 4.9))
fig.subplots_adjust(left=0.0, right=1.0, top=1.0, bottom=0.0)
fs.blank_axes(ax)

# --- primary-contrast band behind the bottom two rows --------------------
band_top = R[2]
band_bot = R[3] - ROW_H
ax.add_patch(plt.Rectangle(
    (GUTTER, band_bot), 1 - GUTTER, band_top - band_bot,
    facecolor=fs.ACCENT_FILL, edgecolor="none", alpha=0.55, zorder=0,
))

# left bracket + rotated label for the primary contrast
bx = GUTTER - 0.012
ax.plot([bx, bx], [band_bot + 0.012, band_top - 0.012], color=fs.ACCENT, lw=1.8, zorder=2)
for yy in (band_bot + 0.012, band_top - 0.012):
    ax.plot([bx, bx + 0.012], [yy, yy], color=fs.ACCENT, lw=1.8, zorder=2)
ax.text(bx - 0.006, (band_bot + band_top) / 2, "PRIMARY CONTRAST",
        rotation=90, ha="center", va="center", fontsize=7.3, fontweight="bold",
        color=fs.ACCENT_INK, zorder=2)

# --- header row ----------------------------------------------------------
hy0 = TOP - HEADER_H
ax.add_patch(plt.Rectangle((GUTTER, hy0), 1 - GUTTER, HEADER_H,
                           facecolor=fs.INK, edgecolor="none", zorder=1))
for key, title, subtitle, _w in COLS:
    ax.text(cx(key), hy0 + HEADER_H * 0.62, title, ha="center", va="center",
            fontsize=9.3, fontweight="bold", color="white", zorder=2)
    if subtitle:
        ax.text(cx(key), hy0 + HEADER_H * 0.27, subtitle, ha="center", va="center",
                fontsize=6.7, color="#c9d4dc", style="italic", zorder=2)

# --- data rows -----------------------------------------------------------
for i, row in enumerate(ROWS):
    ytop = R[i]
    ycen = ytop - ROW_H / 2
    ybot = ytop - ROW_H
    in_band = i >= 2
    # zebra banding only for the non-band rows
    if not in_band and i % 2 == 1:
        ax.add_patch(plt.Rectangle((GUTTER, ybot), 1 - GUTTER, ROW_H,
                                   facecolor=fs.ZEBRA, edgecolor="none", zorder=0))
    # hairline separator under each row
    ax.plot([GUTTER, 1.0], [ybot, ybot], color=fs.HAIR, lw=0.8, zorder=1)

    # condition name
    ax.text(COLX["cond"][0] + 0.012, ycen, row["name"], ha="left", va="center",
            fontsize=9.2, fontweight="bold", color=fs.INK, zorder=3)

    # perception input: filled dot + present, or open dash + absent
    kind, label = row["perc"]
    dot = fs.ACCENT if kind == "active" else fs.HAIR
    glyph = "●" if kind == "active" else "—"  # filled circle / em-dash glyph
    ax.text(cx("perc"), ycen + 0.018, glyph, ha="center", va="center",
            fontsize=12 if kind == "active" else 11, color=dot, zorder=3)
    ax.text(cx("perc"), ycen - 0.030, label, ha="center", va="center",
            fontsize=8.2,
            color=fs.ACCENT_INK if kind == "active" else fs.MID,
            fontweight="bold" if kind == "active" else "normal", zorder=3)

    # pose + force pills (with optional small sub-label)
    for key in ("pose", "force"):
        kind, label, sub = row[key]
        cyp = ycen + (0.020 if sub else 0.0)
        fs.pill(ax, cx(key), cyp, label, kind)
        if sub:
            ax.text(cx(key), cyp - 0.052, sub, ha="center", va="center",
                    fontsize=6.6, color=fs.MID, style="italic", zorder=3)

    # role text
    ax.text(COLX["role"][0] + 0.010, ycen, row["role"], ha="left", va="center",
            fontsize=7.6, color=fs.ACCENT_INK if row["role_accent"] else fs.INK,
            fontweight="bold" if row["role_accent"] else "normal",
            linespacing=1.18, zorder=3)

# outer frame around the table
ax.add_patch(plt.Rectangle((GUTTER, R[3] - ROW_H), 1 - GUTTER,
                           TOP - (R[3] - ROW_H), fill=False,
                           edgecolor=fs.INK, lw=1.3, zorder=4))

# --- footnotes -----------------------------------------------------------
foot_y = FOOT_TOP
footnotes = [
    ("A  Matched across arms:", " platform/controller, phantom fixture, target-view subset, "
     "bounded start-pose blocks, operator role, search-window cap, trial-ending rules, hardware "
     "safety floor, logging/time alignment, blinded rating; run order randomized, blocks counterbalanced."),
    ("B  View scope:", " nominal PLAX, mid-papillary PSAX, and A4C; under pre-specified narrowing, "
     "all arms are evaluated on the matched PLAX + A4C subset."),
    ("C  Perception gate:", " perception-driven arms use the Aim 1 runtime adequacy signal at the "
     "selected latency-stability operating point after static-phantom re-confirmation."),
]
ax.plot([GUTTER, 1.0], [foot_y + 0.028, foot_y + 0.028], color=fs.HAIR, lw=0.8)
for j, (lead, rest) in enumerate(footnotes):
    yy = foot_y - j * 0.058
    t = ax.text(GUTTER, yy, lead, ha="left", va="top", fontsize=6.7,
                fontweight="bold", color=fs.INK)
    # continuation on the same visual line, anchored just after the bold lead
    ax.annotate(rest, xycoords=t, xy=(1.0, 1.0), xytext=(3, 0),
                textcoords="offset points", va="top", ha="left",
                fontsize=6.7, color=fs.MID)

fig.savefig(OUT, dpi=300, bbox_inches="tight", pad_inches=0.10, facecolor="white")
print("wrote", OUT)

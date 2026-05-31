"""Figure 2 (Aim 3) - staged-validation schematic.

Renders the spec at figure_2_aim_3_staged_validation.md as a three-panel
composite:
  Panel A (full width, top): arm x substrate coverage matrix.
  Panel B (bottom-left):     disturbance taxonomy (separate axis).
  Panel C (bottom-right):    severity sweep, schematic / predicted (no data).

Hard constraints honored (from aim_3/phase_1/decisions.md s4.3):
  - no operational values anywhere (Panel C axes are qualitative only);
  - reviewer-facing substrate names (no internal stage numbers);
  - disturbance taxonomy kept off the arm matrix;
  - control-channel internals referenced to Figure 1, not redrawn.

Runnable from anywhere (pyenv local env: qual-echo-figures, resolved from the
figures/ root via .python-version):
    python figure_2_aim_3_staged_validation/figure_2_aim_3_staged_validation.py
"""

import os
import sys

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Rectangle

# shared _figstyle.py lives in the figures/ root (parent of this folder)
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import _figstyle as fs

fs.configure()

OUT = os.path.join(HERE, "figure_2_aim_3_staged_validation.png")


def panel_tag(ax, letter, title):
    """Bold panel letter + title, top-left of a panel."""
    ax.text(0.0, 1.045, letter, ha="left", va="bottom", fontsize=12,
            fontweight="bold", color=fs.INK)
    ax.text(0.052, 1.045, title, ha="left", va="bottom", fontsize=9.5,
            color=fs.INK)


# =========================================================================
# Panel A - arm x substrate coverage
# =========================================================================
def draw_panel_a(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "A", "Arm coverage across substrates of increasing realism")

    GUT = 0.045  # left gutter for the primary-contrast bracket
    # column edges
    col = {
        "arm":  (GUT, 0.30),
        "role": (0.30, 0.545),
        "phan": (0.545, 0.775),
        "vol":  (0.775, 1.0),
    }
    cc = lambda k: (col[k][0] + col[k][1]) / 2

    # vertical bands
    arrow_y = 0.945
    hdr_top, hdr_bot = 0.885, 0.74
    row_h = 0.150
    r_top = [hdr_bot - i * row_h for i in range(4)]          # 0.74, 0.59, 0.44, 0.29
    r_cen = [t - row_h / 2 for t in r_top]
    r_bot = [t - row_h for t in r_top]
    band_top, band_bot = r_top[2], r_bot[3]                  # bottom two rows

    # increasing-realism arrow over the two substrate columns
    ax.add_patch(FancyArrowPatch((col["phan"][0] + 0.01, arrow_y),
                                 (1.0, arrow_y), arrowstyle="-|>",
                                 mutation_scale=11, lw=1.4, color=fs.MID))
    ax.text((col["phan"][0] + 1.0) / 2, arrow_y + 0.028, "increasing realism",
            ha="center", va="bottom", fontsize=7.4, style="italic", color=fs.MID)

    # primary-contrast band + bracket (matches Figure 1)
    ax.add_patch(Rectangle((GUT, band_bot), 1 - GUT, band_top - band_bot,
                           facecolor=fs.ACCENT_FILL, alpha=0.55,
                           edgecolor="none", zorder=0))
    bx = GUT - 0.012
    ax.plot([bx, bx], [band_bot + 0.01, band_top - 0.01], color=fs.ACCENT, lw=1.8)
    for yy in (band_bot + 0.01, band_top - 0.01):
        ax.plot([bx, bx + 0.012], [yy, yy], color=fs.ACCENT, lw=1.8)
    ax.text(bx - 0.006, (band_bot + band_top) / 2, "PRIMARY CONTRAST",
            rotation=90, ha="center", va="center", fontsize=6.8,
            fontweight="bold", color=fs.ACCENT_INK)

    # header bar
    ax.add_patch(Rectangle((GUT, hdr_bot), 1 - GUT, hdr_top - hdr_bot,
                           facecolor=fs.INK, edgecolor="none", zorder=1))
    ax.text(cc("arm"), (hdr_top + hdr_bot) / 2, "Arm", ha="center", va="center",
            fontsize=9.2, fontweight="bold", color="white", zorder=2)
    ax.text(cc("role"), (hdr_top + hdr_bot) / 2, "Aim 3 role", ha="center",
            va="center", fontsize=9.2, fontweight="bold", color="white", zorder=2)
    ax.text(cc("phan"), (hdr_top + hdr_bot) / 2, "Programmable\nmotion phantom",
            ha="center", va="center", fontsize=8.2, fontweight="bold",
            color="white", linespacing=1.1, zorder=2)
    ax.text(cc("vol"), (hdr_top + hdr_bot) / 2, "Exploratory healthy-\nvolunteer feasibility",
            ha="center", va="center", fontsize=7.9, fontweight="bold",
            color="white", linespacing=1.1, zorder=2)

    arms = [
        ("Open-loop\nscripted scanning", "", "Lower bound", True, False),
        ("Force-only\nstabilization", "(no image feedback)",
         "Control-only isolation", True, False),
        ("Pose-only\nwith image", "(no force regulation)",
         "Primary comparator /\nfalsifier", True, True),
        ("Integrated\nclosed-loop", "", "Test condition\n(full integration)",
         True, True),
    ]

    def marker(xc, yc, runs):
        if runs:
            ax.scatter([xc], [yc], s=155, marker="o", color=fs.ACCENT,
                       edgecolors="none", zorder=4)
        else:
            ax.scatter([xc], [yc], s=150, marker="o", facecolors="white",
                       edgecolors=fs.HAIR, linewidths=1.5, zorder=4)
            ax.text(xc, yc - 0.052, "phantom-only", ha="center", va="center",
                    fontsize=6.2, style="italic", color=fs.MID, zorder=5)

    for i, (name, sub, role, on_phan, on_vol) in enumerate(arms):
        yc, yb = r_cen[i], r_bot[i]
        ax.plot([GUT, 1.0], [yb, yb], color=fs.HAIR, lw=0.8, zorder=1)
        accent = i >= 2
        ax.text(col["arm"][0] + 0.012, yc + (0.018 if sub else 0.0), name,
                ha="left", va="center", fontsize=8.5, fontweight="bold",
                color=fs.INK, linespacing=1.05, zorder=3)
        if sub:
            ax.text(col["arm"][0] + 0.012, yc - 0.045, sub, ha="left",
                    va="center", fontsize=6.6, style="italic", color=fs.MID,
                    zorder=3)
        ax.text(cc("role"), yc, role, ha="center", va="center", fontsize=7.6,
                color=fs.ACCENT_INK if accent else fs.INK,
                fontweight="bold" if accent else "normal", linespacing=1.1,
                zorder=3)
        marker(cc("phan"), yc + (0.02 if not on_phan else 0.0), on_phan)
        marker(cc("vol"), yc + (0.02 if not on_vol else 0.0), on_vol)

    # outer frame
    ax.add_patch(Rectangle((GUT, r_bot[3]), 1 - GUT, hdr_top - r_bot[3],
                           fill=False, edgecolor=fs.INK, lw=1.3, zorder=4))

    # legend + internals pointer (below the table frame)
    leg_y = 0.06
    ax.scatter([GUT + 0.01], [leg_y], s=80, marker="o", color=fs.ACCENT, zorder=4)
    ax.text(GUT + 0.03, leg_y, "runs", ha="left", va="center", fontsize=7.2,
            color=fs.INK)
    ax.scatter([0.17], [leg_y], s=80, marker="o", facecolors="white",
               edgecolors=fs.HAIR, linewidths=1.4, zorder=4)
    ax.text(0.195, leg_y, "not run", ha="left", va="center", fontsize=7.2,
            color=fs.INK)
    ax.text(1.0, leg_y, "Control-channel internals: see Figure 1",
            ha="right", va="center", fontsize=7.0, style="italic", color=fs.MID)


# =========================================================================
# Panel B - disturbance taxonomy
# =========================================================================
def draw_panel_b(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "B", "Disturbance taxonomy (a separate axis)")

    # committed anchor
    ax.add_patch(FancyBboxPatch((0.04, 0.80), 0.92, 0.13,
                                boxstyle="round,pad=0.006,rounding_size=0.02",
                                linewidth=1.8, edgecolor=fs.ACCENT,
                                facecolor=fs.ACCENT_FILL, zorder=2))
    ax.text(0.5, 0.885, "Respiratory motion", ha="center", va="center",
            fontsize=9.2, fontweight="bold", color=fs.ACCENT_INK, zorder=3)
    ax.text(0.5, 0.825, "committed anchor: sets the severity axis",
            ha="center", va="center", fontsize=7.0, style="italic",
            color=fs.ACCENT_INK, zorder=3)

    # target additions container (dashed)
    ax.add_patch(FancyBboxPatch((0.04, 0.40), 0.92, 0.33,
                                boxstyle="round,pad=0.006,rounding_size=0.02",
                                linewidth=1.4, edgecolor=fs.MID, facecolor="white",
                                linestyle=(0, (4, 3)), zorder=2))
    ax.text(0.5, 0.685, "Target additions",
            ha="center", va="center", fontsize=8.2, fontweight="bold",
            color=fs.MID, zorder=3)
    ax.text(0.5, 0.638, "build-feasibility bracketed; reported as not built otherwise",
            ha="center", va="center", fontsize=6.6, style="italic",
            color=fs.MID, zorder=3)
    for j, item in enumerate(["Rib interference",
                              "Limited acoustic-window access",
                              "Coupling loss"]):
        ax.text(0.5, 0.565 - j * 0.058, "•  " + item, ha="center",
                va="center", fontsize=7.8, color=fs.INK, zorder=3)

    # two disturbance roles (drawn arrows; Helvetica lacks a unicode arrow glyph)
    def role_arrow(xa, xb, y):
        ax.add_patch(FancyArrowPatch((xa, y), (xb, y), arrowstyle="-|>",
                                     mutation_scale=8, lw=1.1, color=fs.MID,
                                     zorder=3))

    ax.text(0.04, 0.31, "Two roles:", ha="left", va="center", fontsize=7.6,
            fontweight="bold", color=fs.INK)
    ax.text(0.05, 0.235, "fixed imposed profile", ha="left", va="center",
            fontsize=7.2, color=fs.INK)
    role_arrow(0.45, 0.52, 0.235)
    ax.text(0.535, 0.235, "maintenance, recovery", ha="left", va="center",
            fontsize=7.2, color=fs.INK)
    ax.text(0.05, 0.165, "swept severity", ha="left", va="center",
            fontsize=7.2, color=fs.INK)
    role_arrow(0.34, 0.41, 0.165)
    ax.text(0.425, 0.165, "degradation slope", ha="left", va="center",
            fontsize=7.2, color=fs.INK)
    ax.text(0.74, 0.165, "(phantom-only)", ha="left", va="center", fontsize=6.6,
            style="italic", color=fs.MID)

    # volunteer note
    ax.add_patch(Rectangle((0.04, 0.04), 0.92, 0.07, facecolor=fs.ZEBRA,
                           edgecolor=fs.HAIR, lw=0.8, zorder=1))
    ax.text(0.5, 0.075, "In volunteers: natural breathing only "
            "(never programmed or swept severity)", ha="center", va="center",
            fontsize=7.0, color=fs.INK, zorder=2)


# =========================================================================
# Panel C - severity sweep (schematic)
# =========================================================================
def draw_panel_c(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "C", "Severity sweep (schematic, phantom-only)")

    x0, x1 = 0.17, 0.96      # plot-box x
    y0, y1 = 0.24, 0.84      # plot-box y
    # axis arrows
    ax.add_patch(FancyArrowPatch((x0, y0), (x1 + 0.02, y0), arrowstyle="-|>",
                                 mutation_scale=11, lw=1.3, color=fs.INK))
    ax.add_patch(FancyArrowPatch((x0, y0), (x0, y1 + 0.04), arrowstyle="-|>",
                                 mutation_scale=11, lw=1.3, color=fs.INK))

    xs = np.linspace(0, 1, 100)
    y_int = 1 - 0.30 * xs ** 1.25     # integrated: shallower decline (stays high)
    y_pose = 1 - 0.72 * xs ** 1.10    # pose-only: steeper decline
    X = x0 + xs * (x1 - x0)
    Yi = y0 + y_int * (y1 - y0)
    Yp = y0 + y_pose * (y1 - y0)
    ax.plot(X, Yi, color=fs.ACCENT, lw=2.4, zorder=3)
    ax.plot(X, Yp, color=fs.MID, lw=2.0, linestyle=(0, (5, 3)), zorder=3)

    # curve labels
    ax.text(X[62], Yi[62] + 0.045, "Integrated closed-loop", ha="center",
            va="bottom", fontsize=7.4, fontweight="bold", color=fs.ACCENT_INK)
    ax.text(X[70], Yp[70] - 0.05, "Pose-only with image", ha="center",
            va="top", fontsize=7.4, color=fs.MID)

    # axis labels (qualitative only - no numbers)
    ax.text((x0 + x1) / 2, 0.13, "Disturbance severity  (low to high)",
            ha="center", va="center", fontsize=7.6, color=fs.INK)
    ax.text(0.075, (y0 + y1) / 2, "Endpoint performance\n(maintenance / recovery)",
            ha="center", va="center", fontsize=7.0, color=fs.INK, rotation=90,
            linespacing=1.05)
    ax.text((x0 + x1) / 2, 0.035, "Predicted trend, not data.", ha="center",
            va="center", fontsize=6.8, style="italic", color=fs.MID)


# =========================================================================
fig = plt.figure(figsize=(7.4, 6.7))
axA = fig.add_axes([0.045, 0.535, 0.93, 0.40])
axB = fig.add_axes([0.045, 0.055, 0.435, 0.40])
axC = fig.add_axes([0.545, 0.055, 0.43, 0.40])
draw_panel_a(axA)
draw_panel_b(axB)
draw_panel_c(axC)

fig.savefig(OUT, dpi=300, bbox_inches="tight", pad_inches=0.12, facecolor="white")
print("wrote", OUT)

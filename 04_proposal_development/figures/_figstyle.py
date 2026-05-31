"""Shared visual system for the proposal figures (Figure 1, Figure 2).

Design intent: print-safe grayscale with a single accent color, so a figure
survives black-and-white printing (shading, glyphs, line weight, brackets carry
the meaning) while the accent adds clarity on screen and in color print. Both
figures import this module so they read as one set.

Note on dashes: rendered label text uses colons / parentheses instead of em
dashes, matching the proposal's no-em-dash discipline.
"""

import matplotlib

matplotlib.use("Agg")  # headless, file-only rendering

import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

# --- palette: grayscale + one accent -------------------------------------
INK = "#1a1a1a"          # primary text, strong rules
MID = "#5f6b76"          # secondary text, sub-labels
HAIR = "#c2c8ce"         # hairline cell borders
SHADE = "#eef1f4"        # neutral light fill (scripted / inactive channel)
ZEBRA = "#f7f9fb"        # very light row banding
ACCENT = "#0b6e99"       # single accent (active channels, primary contrast)
ACCENT_FILL = "#d8e7ef"  # low-saturation accent tint (prints light gray)
ACCENT_INK = "#08506f"   # darker accent for text on the tint

# font stack: prefer system Helvetica/Arial, fall back to bundled DejaVu Sans
FONT_STACK = ["Helvetica Neue", "Helvetica", "Arial", "DejaVu Sans"]


def configure():
    """Apply shared rcParams. Call once at the top of each figure script."""
    plt.rcParams.update({
        "font.family": "sans-serif",
        "font.sans-serif": FONT_STACK,
        "pdf.fonttype": 42,
        "svg.fonttype": "none",
        "figure.dpi": 150,
        "savefig.dpi": 300,
        "text.color": INK,
        "axes.edgecolor": INK,
    })


def blank_axes(ax):
    """Turn an axes into a clean 0..1 drawing canvas with no ticks or spines."""
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.set_xticks([])
    ax.set_yticks([])
    for spine in ax.spines.values():
        spine.set_visible(False)
    ax.set_aspect("auto")


def pill(ax, cx, cy, text, kind, *, w=0.105, h=0.052, fontsize=8.5):
    """Draw a centered rounded badge encoding a control-channel state.

    kind: 'active'   -> accent fill, accent ink   (adaptive / perception-driven)
          'scripted' -> light gray fill, gray ink (scripted / fixed)
          'absent'   -> outline only, dash glyph   (channel / input not present)
    """
    if kind == "active":
        face, edge, txt, weight = ACCENT_FILL, ACCENT, ACCENT_INK, "bold"
    elif kind == "scripted":
        face, edge, txt, weight = SHADE, HAIR, MID, "normal"
    else:  # absent
        face, edge, txt, weight = "white", HAIR, MID, "normal"
    box = FancyBboxPatch(
        (cx - w / 2, cy - h / 2), w, h,
        boxstyle="round,pad=0.006,rounding_size=0.016",
        linewidth=1.1, facecolor=face, edgecolor=edge, mutation_aspect=0.5,
        zorder=3,
    )
    ax.add_patch(box)
    ax.text(cx, cy, text, ha="center", va="center", fontsize=fontsize,
            color=txt, fontweight=weight, zorder=4)

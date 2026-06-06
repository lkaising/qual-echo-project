"""Figure 2 (Aim 3) - staged-validation schematic.

Renders the spec at figure_2_aim_3_staged_validation.md as a four-panel
composite (post-revision layout, Section 4 of the LOCKED revision spec):
  Panel A (full width, top):     arm x stage coverage matrix.
  Panel B (lower-left):          disturbance taxonomy (text-reduced).
  Panel C (lower-right, LARGEST):runtime adequacy signal s(t) vs time trace,
                                 stacked above a contact-force subpanel that
                                 shares the same time x-axis. Primary endpoints
                                 (maintenance, recovery, force-safety) are the
                                 visual centerpiece.
  Panel D (small inset):         respiratory-severity degradation, secondary,
                                 phantom-only, schematic / predicted (no data).

Hard constraints honored:
  - no operational values anywhere (schematic axes are qualitative only);
  - reviewer-facing stage names (no internal stage numbers);
  - disturbance taxonomy kept off the arm matrix;
  - control-channel internals referenced to Figure 1, not redrawn;
  - canonical strings (Section 2 of the spec) used verbatim;
  - no em dashes anywhere.

Color / line encoding (Section 0 invariant, reused in every panel):
  solid blue (ACCENT) = Integrated closed-loop;
  dashed gray (MID)   = Pose-only with image;
  filled circle       = runs;
  open circle         = not run.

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


def panel_tag(ax, letter, title, *, title_fs=9.5, x_title=0.052):
    """Bold panel letter + title, top-left of a panel."""
    ax.text(0.0, 1.045, letter, ha="left", va="bottom", fontsize=12,
            fontweight="bold", color=fs.INK)
    ax.text(x_title, 1.045, title, ha="left", va="bottom", fontsize=title_fs,
            color=fs.INK)


# =========================================================================
# Panel A - arm x stage coverage
# =========================================================================
def draw_panel_a(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "A", "Arm coverage across stages of increasing anatomical realism")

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

    # increasing-anatomical-realism arrow over the two stage columns
    ax.add_patch(FancyArrowPatch((col["phan"][0] + 0.01, arrow_y),
                                 (1.0, arrow_y), arrowstyle="-|>",
                                 mutation_scale=11, lw=1.4, color=fs.MID))
    ax.text((col["phan"][0] + 1.0) / 2, arrow_y + 0.028,
            "increasing anatomical realism",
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
         "Force regulation, no image", True, False),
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
    ax.text(1.0, leg_y, "Control-channel internals: see Figure 1.",
            ha="right", va="center", fontsize=7.0, style="italic", color=fs.MID)


# =========================================================================
# Panel B - disturbance taxonomy (text-reduced)
# =========================================================================
def draw_panel_b(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "B", "Disturbance taxonomy")

    # orthogonality note (one line, top of panel under the title)
    ax.text(0.0, 0.905,
            "Orthogonal to the arm x stage grid in (A): every run arm\n"
            "is exposed to the disturbance(s) below.",
            ha="left", va="top", fontsize=6.9, style="italic", color=fs.MID,
            linespacing=1.2)

    # committed anchor
    ax.add_patch(FancyBboxPatch((0.04, 0.62), 0.92, 0.135,
                                boxstyle="round,pad=0.006,rounding_size=0.02",
                                linewidth=1.8, edgecolor=fs.ACCENT,
                                facecolor=fs.ACCENT_FILL, zorder=2))
    ax.text(0.5, 0.705, "Respiratory motion", ha="center", va="center",
            fontsize=9.2, fontweight="bold", color=fs.ACCENT_INK, zorder=3)
    ax.text(0.5, 0.648, "committed anchor: the only swept-severity variable",
            ha="center", va="center", fontsize=6.8, style="italic",
            color=fs.ACCENT_INK, zorder=3)

    # target additions container (dashed)
    ax.add_patch(FancyBboxPatch((0.04, 0.23), 0.92, 0.31,
                                boxstyle="round,pad=0.006,rounding_size=0.02",
                                linewidth=1.4, edgecolor=fs.MID, facecolor="white",
                                linestyle=(0, (4, 3)), zorder=2))
    ax.text(0.5, 0.495, "Target additions",
            ha="center", va="center", fontsize=8.2, fontweight="bold",
            color=fs.MID, zorder=3)
    ax.text(0.5, 0.448, "build-feasibility bracketed; reported as not built otherwise",
            ha="center", va="center", fontsize=6.4, style="italic",
            color=fs.MID, zorder=3)
    for j, item in enumerate(["Rib interference",
                              "Limited acoustic-window access",
                              "Coupling loss"]):
        ax.text(0.5, 0.375 - j * 0.052, "•  " + item, ha="center",
                va="center", fontsize=7.6, color=fs.INK, zorder=3)

    # compact roles line (one line; Helvetica lacks a unicode arrow glyph, so use ->)
    ax.text(0.04, 0.115,
            "Roles: fixed profile -> maintenance, recovery  |  swept severity\n"
            "-> degradation slope (phantom only).",
            ha="left", va="center", fontsize=7.0, color=fs.INK, linespacing=1.3)


# =========================================================================
# Panel C - primary endpoints: runtime adequacy signal s(t) + force subpanel
#           (the visual CENTERPIECE; largest plotted element)
# =========================================================================
def draw_panel_c(ax_sig, ax_force):
    """ax_sig: top trace (runtime adequacy signal s(t) vs time).
       ax_force: contact-force subpanel directly below, shared time x-axis."""

    # ---- shared time geometry (same for both subpanels) ----
    t = np.linspace(0, 1, 400)
    t_perturb = 0.42                                   # imposed-perturbation event
    thr = 0.52                                         # runtime control threshold (signal)

    # --------- top subpanel: runtime adequacy signal s(t) ---------
    fs.blank_axes(ax_sig)
    panel_tag(ax_sig, "C",
              "Primary endpoints: view maintenance, recovery, and force-safety (schematic)",
              title_fs=8.2, x_title=0.045)

    sx0, sx1 = 0.20, 0.985     # plot-box x (signal)
    sy0, sy1 = 0.18, 0.86      # plot-box y (signal)

    def SX(tt):
        return sx0 + tt * (sx1 - sx0)

    def SY(vv):
        return sy0 + vv * (sy1 - sy0)

    # axes (L-frame, no arrowheads needed beyond a clean box-corner look)
    ax_sig.add_patch(FancyArrowPatch((sx0, sy0), (sx1 + 0.012, sy0),
                                     arrowstyle="-|>", mutation_scale=10,
                                     lw=1.2, color=fs.INK))
    ax_sig.add_patch(FancyArrowPatch((sx0, sy0), (sx0, sy1 + 0.05),
                                     arrowstyle="-|>", mutation_scale=10,
                                     lw=1.2, color=fs.INK))

    # runtime control threshold (horizontal dashed)
    y_thr = SY(thr)
    ax_sig.plot([sx0, sx1], [y_thr, y_thr], color=fs.INK, lw=1.0,
                linestyle=(0, (3, 2)), zorder=2)
    ax_sig.text(sx1, y_thr + 0.012, "Runtime control threshold", ha="right",
                va="bottom", fontsize=6.6, style="italic", color=fs.INK, zorder=3)

    # --- trace shapes ---
    # both hold high (comparable) pre-perturbation, drop below at perturb,
    # then recover; Integrated holds longer above threshold (crosses DOWN
    # later) and crosses back UP sooner than Pose-only.
    high = 0.86
    def trough_curve(t_fall_start, depth, t_trough, t_recover):
        """Build an s(t): flat-high until t_fall_start, descend to 'depth' at
        t_trough, recover to high by t_recover, then hold high."""
        s = np.full_like(t, high)
        # descending edge
        desc = (t >= t_fall_start) & (t < t_trough)
        frac_d = (t[desc] - t_fall_start) / max(t_trough - t_fall_start, 1e-6)
        s[desc] = high - (high - depth) * (frac_d ** 1.1)
        # recovery edge (smooth-ish ramp)
        rec = (t >= t_trough) & (t < t_recover)
        frac_r = (t[rec] - t_trough) / max(t_recover - t_trough, 1e-6)
        s[rec] = depth + (high - depth) * (frac_r ** 0.85)
        # hold high after recovery
        s[t >= t_recover] = high
        return s

    # Integrated: begins falling later and descends more gently, shallower dip,
    # recovers sooner. -> crosses threshold downward LATER and upward SOONER.
    s_int = trough_curve(t_fall_start=t_perturb + 0.055, depth=0.30,
                         t_trough=0.57, t_recover=0.67)
    # Pose-only: falls right at the perturbation, deeper dip, recovers later.
    #   -> crosses the threshold downward SOONER and upward LATER.
    s_pose = trough_curve(t_fall_start=t_perturb, depth=0.15,
                          t_trough=0.58, t_recover=0.84)

    ax_sig.plot(SX(t), SY(s_pose), color=fs.MID, lw=2.1,
                linestyle=(0, (5, 3)), zorder=4)
    ax_sig.plot(SX(t), SY(s_int), color=fs.ACCENT, lw=2.6, zorder=5,
                solid_capstyle="round")

    # curve labels (placed clear of the maintenance-span annotation)
    ax_sig.text(SX(0.90), SY(high) + 0.018, "Integrated closed-loop",
                ha="right", va="bottom", fontsize=7.0, fontweight="bold",
                color=fs.ACCENT_INK, zorder=6)
    ax_sig.text(SX(0.72), SY(0.20), "Pose-only with image", ha="left",
                va="center", fontsize=7.0, color=fs.MID, zorder=6)

    # imposed perturbation: vertical event marker
    xp = SX(t_perturb)
    ax_sig.plot([xp, xp], [sy0, sy1 + 0.02], color=fs.INK, lw=1.0,
                linestyle=(0, (1, 1.5)), zorder=3)
    ax_sig.annotate("Imposed perturbation", xy=(xp, sy1 + 0.02),
                    xytext=(xp - 0.02, sy1 + 0.085), ha="right", va="bottom",
                    fontsize=6.6, color=fs.INK,
                    arrowprops=dict(arrowstyle="-|>", lw=0.9, color=fs.INK))

    # maintenance duration: horizontal span above threshold, pre-perturbation
    # (drawn just above the flat-high segment, left of the perturbation marker)
    y_maint = SY(high) + 0.05
    ax_sig.annotate("", xy=(SX(0.0), y_maint), xytext=(xp, y_maint),
                    arrowprops=dict(arrowstyle="<|-|>", lw=1.0, color=fs.ACCENT_INK))
    ax_sig.text((SX(0.0) + xp) / 2, y_maint + 0.016, "Maintenance duration",
                ha="center", va="bottom", fontsize=6.6, color=fs.ACCENT_INK)

    # recovery time: horizontal span from down-cross to up-cross of threshold
    # (illustrate for the Pose-only arm, the slower recoverer, at threshold level)
    def cross_times(s):
        below = s < thr
        idx = np.where(below)[0]
        return t[idx[0]], t[idx[-1]]
    td_p, tu_p = cross_times(s_pose)
    y_rec = y_thr - 0.045
    ax_sig.annotate("", xy=(SX(td_p), y_rec), xytext=(SX(tu_p), y_rec),
                    arrowprops=dict(arrowstyle="<|-|>", lw=1.0, color=fs.MID))
    ax_sig.text(SX(tu_p) + 0.012, y_rec, "Recovery time",
                ha="left", va="center", fontsize=6.6, color=fs.MID)

    # y-axis label (signal)
    ax_sig.text(0.055, (sy0 + sy1) / 2,
                "Runtime adequacy signal s(t)\n(0 to 1, higher = better)",
                ha="center", va="center", fontsize=6.8, color=fs.INK,
                rotation=90, linespacing=1.1)

    # directionality note + expert-rating separation note + primary-contrast note
    ax_sig.text(sx0, sy0 - 0.055, "Longer maintenance and shorter recovery are better.",
                ha="left", va="top", fontsize=6.4, style="italic", color=fs.MID)
    ax_sig.text(sx0, sy0 - 0.115,
                "Diagnostic adequacy confirmed separately by blinded expert rating (not shown).",
                ha="left", va="top", fontsize=6.4, style="italic", color=fs.MID)

    # --------- bottom subpanel: contact force (shares the time x-axis) ---------
    fs.blank_axes(ax_force)

    fx0, fx1 = sx0, sx1        # SAME x-extent as the signal subpanel
    fy0, fy1 = 0.30, 0.86      # plot-box y (force)

    def FX(tt):
        return fx0 + tt * (fx1 - fx0)

    def FY(vv):
        return fy0 + vv * (fy1 - fy0)

    # axes
    ax_force.add_patch(FancyArrowPatch((fx0, fy0), (fx1 + 0.012, fy0),
                                       arrowstyle="-|>", mutation_scale=10,
                                       lw=1.2, color=fs.INK))
    ax_force.add_patch(FancyArrowPatch((fx0, fy0), (fx0, fy1 + 0.05),
                                       arrowstyle="-|>", mutation_scale=10,
                                       lw=1.2, color=fs.INK))

    # force cap / safety envelope (horizontal line near the top of the box)
    f_cap = 0.88
    y_cap = FY(f_cap)
    ax_force.plot([fx0, fx1], [y_cap, y_cap], color=fs.INK, lw=1.1,
                  linestyle=(0, (3, 2)), zorder=2)
    ax_force.text(fx1, y_cap + 0.02, "Force cap / safety envelope", ha="right",
                  va="bottom", fontsize=6.6, style="italic", color=fs.INK, zorder=3)

    # both arms within envelope; small bump at the imposed perturbation, stays under cap
    def force_curve(base, bump):
        f = np.full_like(t, base)
        evt = (t >= t_perturb) & (t < t_perturb + 0.18)
        f[evt] = base + bump * np.sin(np.pi * (t[evt] - t_perturb) / 0.18)
        return f
    f_int = force_curve(0.42, 0.22)
    f_pose = force_curve(0.50, 0.30)

    ax_force.plot(FX(t), FY(f_int), color=fs.ACCENT, lw=2.4, zorder=4,
                  solid_capstyle="round")
    ax_force.plot(FX(t), FY(f_pose), color=fs.MID, lw=2.0,
                  linestyle=(0, (5, 3)), zorder=4)

    # x-axis label "Time" (shared time axis; placed under the force subpanel)
    ax_force.text((fx0 + fx1) / 2, fy0 - 0.06, "Time", ha="center", va="top",
                  fontsize=7.2, color=fs.INK)

    # y-axis label (force)
    ax_force.text(0.055, (fy0 + fy1) / 2, "Contact force", ha="center",
                  va="center", fontsize=6.8, color=fs.INK, rotation=90)

    # force-safety primary-endpoint annotation
    ax_force.text(fx0, fy0 - 0.135,
                  "Force-safety (primary endpoint): peak force, contact-force\n"
                  "variance, dwell within envelope. Identical cap across all arms.",
                  ha="left", va="top", fontsize=6.4, style="italic",
                  color=fs.MID, linespacing=1.25)

    # primary-contrast note + predicted-trend note (bottom of the Panel C block)
    ax_force.text(fx0, fy0 - 0.305,
                  "Primary contrast only (Integrated vs Pose-only); Open-loop\n"
                  "and Force-only omitted here.",
                  ha="left", va="top", fontsize=6.4, color=fs.INK,
                  linespacing=1.25)
    ax_force.text(fx0, fy0 - 0.43, "Predicted trend, not data.", ha="left",
                  va="top", fontsize=6.6, style="italic", fontweight="bold",
                  color=fs.INK)


# =========================================================================
# Panel D - secondary respiratory-severity degradation (small inset)
# =========================================================================
def draw_panel_d(ax):
    fs.blank_axes(ax)
    panel_tag(ax, "D", "Secondary (phantom only): respiratory-severity degradation",
              title_fs=7.0, x_title=0.05)

    x0, x1 = 0.20, 0.97      # plot-box x
    y0, y1 = 0.34, 0.80      # plot-box y
    # axis arrows
    ax.add_patch(FancyArrowPatch((x0, y0), (x1 + 0.02, y0), arrowstyle="-|>",
                                 mutation_scale=9, lw=1.2, color=fs.INK))
    ax.add_patch(FancyArrowPatch((x0, y0), (x0, y1 + 0.04), arrowstyle="-|>",
                                 mutation_scale=9, lw=1.2, color=fs.INK))

    xs = np.linspace(0, 1, 100)
    # both arms start comparable at low severity (T12); benefit of integration
    # emerges as severity rises (Integrated declines less)
    y_int = 1 - 0.30 * xs ** 1.6      # integrated: shallower decline
    y_pose = 1 - 0.72 * xs ** 1.25    # pose-only: steeper decline
    X = x0 + xs * (x1 - x0)
    Yi = y0 + y_int * (y1 - y0)
    Yp = y0 + y_pose * (y1 - y0)
    ax.plot(X, Yi, color=fs.ACCENT, lw=2.2, zorder=3)
    ax.plot(X, Yp, color=fs.MID, lw=1.9, linestyle=(0, (5, 3)), zorder=3)

    # curve labels
    ax.text(X[58], Yi[58] + 0.04, "Integrated closed-loop", ha="center",
            va="bottom", fontsize=6.6, fontweight="bold", color=fs.ACCENT_INK)
    ax.text(X[55], Yp[55] - 0.05, "Pose-only with image", ha="center",
            va="top", fontsize=6.6, color=fs.MID)

    # axis labels (qualitative only - no numbers)
    ax.text((x0 + x1) / 2, 0.255, "Respiratory severity (low to high)",
            ha="center", va="center", fontsize=6.8, color=fs.INK)
    ax.text(0.07, (y0 + y1) / 2, "Maintenance duration\n(higher = better)",
            ha="center", va="center", fontsize=6.4, color=fs.INK, rotation=90,
            linespacing=1.05)

    # intentional equal-start annotation (T12)
    ax.text(x0, 0.175,
            "Arms predicted comparable at low severity; benefit of\n"
            "integration emerges as severity rises.",
            ha="left", va="top", fontsize=6.0, color=fs.INK, linespacing=1.2)

    # primary-contrast note + predicted-trend note
    ax.text(x0, 0.075,
            "Primary contrast only (Integrated vs Pose-only);\n"
            "Open-loop and Force-only omitted here.",
            ha="left", va="top", fontsize=5.9, color=fs.INK, linespacing=1.2)
    ax.text(x0, -0.025, "Predicted trend, not data.", ha="left", va="top",
            fontsize=6.2, style="italic", fontweight="bold", color=fs.INK)


# =========================================================================
# Composite layout (Section 4 target map):
#   A : top, full width
#   B : lower-left
#   C : lower-right, LARGEST plotted element (signal trace over force subpanel)
#   D : small inset, beneath B / lower-left corner
# =========================================================================
fig = plt.figure(figsize=(8.4, 9.0))

# Panel A across the top
axA = fig.add_axes([0.045, 0.715, 0.93, 0.245])

# Panel C (largest): right column, two stacked subpanels sharing the time axis.
# Signal trace on top (taller), contact-force subpanel directly below.
axC_sig = fig.add_axes([0.530, 0.345, 0.445, 0.330])
axC_force = fig.add_axes([0.530, 0.045, 0.445, 0.205])

# Panel B: upper-left of the lower block
axB = fig.add_axes([0.045, 0.380, 0.405, 0.300])

# Panel D: small inset, lower-left corner beneath B
axD = fig.add_axes([0.060, 0.060, 0.360, 0.235])

draw_panel_a(axA)
draw_panel_b(axB)
draw_panel_c(axC_sig, axC_force)
draw_panel_d(axD)

fig.savefig(OUT, dpi=300, bbox_inches="tight", pad_inches=0.12, facecolor="white")
print("wrote", OUT)

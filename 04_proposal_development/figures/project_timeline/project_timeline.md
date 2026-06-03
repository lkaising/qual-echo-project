# Project Timeline

36-month program, 3-month resolution. Bars are solid blocks (█) in active quarters; bold rows are aim headers and carry no bar. Time axis is months across the top, labeled as 3-month ranges.

| Activity | 0-3 | 3-6 | 6-9 | 9-12 | 12-15 | 15-18 | 18-21 | 21-24 | 24-27 | 27-30 | 30-33 | 33-36 |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **Aim 1: Establish a control-relevant image-quality feedback signal** | | | | | | | | | | | | |
| Signal-model development and offline characterization | █ | █ | █ | | | | | | | | | |
| Benchtop signal characterization and pose-response envelope | | | █ | █ | | | | | | | | |
| **Aim 2: Test closed-loop attainment of diagnostic-quality views** | | | | | | | | | | | | |
| Feedback-to-force-pose integration and comparators | | | | █ | █ | █ | | | | | | |
| Phantom attainment experiments and analysis | | | | | | █ | █ | █ | | | | |
| **Aim 3: Evaluate maintenance, recovery, and robustness across staged validation** | | | | | | | | | | | | |
| IRB and human-subjects protocol preparation | | | | | █ | █ | █ | █ | | | | |
| Motion-phantom disturbance, maintenance and recovery | | | | | | | | █ | █ | █ | █ | |
| Exploratory healthy-volunteer feasibility | | | | | | | | | | █ | █ | █ |
| Analysis, integration, and reporting | | | | | | | | | | | █ | █ |

---

## Notes (working context, not for insertion)

**Phasing rationale.** The bar overlaps encode the three serialized dependencies in the project, not just elapsed time:

- **Aim 1 closes (~month 12) before Aim 2 commits.** Aim 1 must qualify the feedback signal's latency-stability-pose-response operating envelope, and confirm a usable capture basin, before the signal can serve as the control input to Aim 2; the benchtop bar overlaps the integration bar by one quarter to show that handoff and operating-point re-confirmation, not idle time. Signal-model development and bench/acquisition bring-up are folded into Aim 1's first bar rather than standalone rows.
- **IRB starts early (~month 12), well before the volunteer stage (~month 27).** Human-subjects lead time is the highest-risk serialization in the plan. The IRB bar deliberately begins during Aim 2 and runs through approval (~month 24) so the exploratory volunteer stage is not gated on a protocol that has not cleared review. It is placed as an Aim 3 sub-activity (per the aim-based structure) even though it starts during Aim 2 work.
- **Phantom force data precedes the volunteer stage.** The motion-phantom disturbance work runs before and overlapping the volunteer feasibility bar; the volunteer force-safety ceiling is derived from phantom behavior plus conservative literature anchoring (no validated transthoracic limit exists), so the phantom stage must lead.

**Scope boundary.** The timeline terminates at exploratory healthy-volunteer feasibility plus analysis/reporting. There is intentionally no clinical-validation, deployment, or dissemination-beyond-reporting bar, consistent with the proposal's scope guardrails. The dissemination/buffer time is folded into the final "Analysis, integration, and reporting" bar rather than a separate row.

**Quarter index (for editing).** Q1 = months 0-3, Q2 = 3-6, Q3 = 6-9, Q4 = 9-12, Q5 = 12-15, Q6 = 15-18, Q7 = 18-21, Q8 = 21-24, Q9 = 24-27, Q10 = 27-30, Q11 = 30-33, Q12 = 33-36.

**Rebuild note.** When reformatting in Word/Docs, the `0-3 / 3-6 / ...` range headers can be replaced with single month-tick labels (0, 3, 6, ... 36) placed on the gridlines, matching the example images. Replace the █ cells with native cell shading or merged shaded ranges.

# Phase 3 Within-Phase Audit — Aim 3 Approach Draft

Independent consistency-and-readability check of `phase_3_output/draft.md` against Phase 1 decisions (`051`), Phase 2 fragments (`052`), and the Phase 3 brief (`043`). Phase 4/5 checks not run.

## 1. Move completeness
PASS. All seven required elements present and identifiable:
- Reviewer-orientation opening paragraph (line 3, before Rationale).
- **Rationale** (line 5), **Design and methods** (line 7), **Expected outcomes** (line 9), **Potential problems and alternatives** (line 11), **Rigor** (line 13) — all five moves, bold-led, in canonical order.
- Closing through-line paragraph (line 15, after Rigor).

## 2. Anchor sentences verbatim + placed correctly
PASS. All three Phase 1 §4.4 anchors appear character-for-character exact (verified by exact substring match in Python), each in the correct move:
- **Prediction** anchor → in Rationale (line 5). Exact match.
- **Falsifier** anchor → opens Potential problems and alternatives (line 11). Exact match.
- **Through-line** anchor → the closing paragraph after Rigor (line 15). Exact match.

No paraphrase or deviation. (The three anchors are also the draft's three longest sentences — 54w / 52w / 61w — but their length is Phase-1-locked, not a draft defect.)

## 3. Braiding integrity
PASS on every sub-check:
- PP&A references the comparator defined in Design and methods. Methods names the primary contrast as "integrated closed-loop against pose-only adjustment" (line 7); PP&A contests "image-driven pose adaptation without force regulation matches the integrated closed-loop" (line 11). Same arm, consistent naming ("pose-only adjustment" = "image-driven pose adaptation without force regulation," both defined in Methods' four-arm list).
- Rigor cites the same primary contrast: "the pre-specified primary contrast, integrated closed-loop versus pose-only adjustment" (line 13).
- Rationale prediction matches the PP&A falsifier: the prediction (maintain longer, recover faster, degrade less, within force-safety bounds) and the falsifier (pose-only matches on maintenance duration and recovery time) are the directly opposed pair.
- Circularity guard present and consistent across moves: stated in Methods ("Diagnostic quality is not scored by that signal... the control proxy never grades its own target," line 7) and echoed in PP&A ("a match must be neither self-graded by the runtime proxy," line 11). External blinded multi-rater reference named in Methods, Expected outcomes, PP&A, and Rigor.
- Survivorship guard present and consistent: stated in Expected outcomes ("Each keeps its precondition in the denominator... a success fraction retaining non-recovered trials, so no arm wins by attaining or recovering rarely," line 9) and echoed in PP&A ("nor conditioned on attained or recovered trials alone," line 11).

## 4. Cold-readability and reader experience
PASS. A cold reviewer can follow the argument. Each move leads with its point: the orientation paragraph states the robustness claim and the bounded-negative posture up front; Rationale leads with the attainment-vs-maintenance gap; Methods opens with the trial procedure; Expected outcomes leads with the maintenance/recovery prediction; PP&A leads with the falsifier; Rigor leads with trial counts. The prose is direct and human (e.g., "delivers where acquisition is hardest," "a comparator that keeps pace yields a bounded negative, not a failed aim"), not flat assembly. No sentence forces undue rereading; the longest sentences are the three Phase-1-locked anchors. No filler, no bracketed markers, no TODO/TBD. Nothing to flag.

## 5. Reviewer-facing terminology
PASS. No internal/private labels leaked. Searched and found zero occurrences of `FM-1`/`FM-2`/`FM-3`/`FM-4`, `FM-A1`, `PP4`/`PP5`, `DM3`/`DM7`/`R1`, `Fork A`/`Fork B`, internal stage numbers (`Stage 4`/`Stage 5`), or claim-bank tags (`6C`/`6D`/`9E`). The draft uses reviewer-facing language throughout ("programmable motion phantom," "exploratory healthy-volunteer feasibility"). "Figure 1"/"Figure 2" and "dual-host platform" are reviewer-facing descriptors, not internal labels. `[Mxx]` handles are the accepted citation style and resolve in References.

## 6. Em-dash check
PASS (draft prose clean). Zero em-dashes (`—`, U+2014) anywhere in the draft, including the References. One en-dash (`–`, U+2013) appears at line 41 inside the verbatim [M80] article title ("teleoperated robotic echocardiography – A pilot study"); this is inside a citation title in the References, not the draft prose, and the charter explicitly permits reporting it as such. No em-dash in [M80] (the title here uses an en-dash, not the flagged em-dash). Prose is em-dash-free.

## 7. Citation consistency with Phase 2
PASS on all three sub-checks:
- 15 distinct citations used in prose: M26, M27, M28, M30, M42, M45, M49, M54, M55, M56, M78, M80, M82, M84, M97.
- Every one traces to a Phase 2 fragment `Cite:` (each is a `Cite:` in at least one fragment in `052`). No citation in the prose is absent from Phase 2; no new citation introduced.
- Prose vs. References list match exactly both directions: every prose citation has a References entry, and every References entry is cited in prose (zero orphans either way). References list is in sorted numeric order.

## Content-preservation sanity checks (report only if violated)
- **Superiority posture not contaminated.** Not violated. All four mentions of non-inferiority/equivalence are negations/disclaimers correctly placed: force-safety "characterized descriptively, not as a non-inferiority test" (line 9); cross-stage consistency "assessed descriptively, not powered for equivalence" (line 9); the "match" definition "with no equivalence or non-inferiority reading" (line 11). None imported onto the maintenance/recovery superiority claims.
- **Acoustic-window representation.** Not violated. Represented via rib/intercostal/window-access constraints and build-feasibility-bracketed ("rib interference, limited acoustic-window access, and coupling loss are target additions, build-feasibility-bracketed," line 7); no standalone imposed-disturbance precedent given to it.
- **Pose-only match framed as bounded negative.** Not violated. Framed as a "bounded negative" (lines 3, 11) and explicitly "decides the force-coupling question under disturbance, not by extending Aim 2's attainment result" (line 11). Aim 2's attainment result is not converted into an Aim 3 win.

---

**CLEAN — ready to lock**

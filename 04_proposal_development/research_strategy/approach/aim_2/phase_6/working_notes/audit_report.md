# Aim 2 Phase 6 — Audit Report

## Interface spec

- **Cross-aim-flagged Phase 2 fragments enumerated and mapped:** 5 flags found in `052_phase_2_structured_fragments.md` (L59, L72, L119, L148, L161). Mapping:
  - L59 (four-condition comparator identities, Move 2) → Entry 1.
  - L72 (actuator/control-execution latency leg, Move 2) → Entry 2.
  - L119 (force-control behavior characterization, Move 3) → Entry 3.
  - L148 (FM-A1 force-coupling open question, Move 4) → Entry 4.
  - L161 (IC-2 per-stage signal re-confirmation gate cascade, Move 4) → Entry 5.
  All 5 flags mapped; no unmapped flag and no invented (unflagged) entry. Pass.

- **Draft source spot-checks:** Each entry's `Source in this aim's draft` quotes verified against the locked Phase 5 draft.
  - Entry 1 (reviewer-orientation, "implements the four-condition ablation as internal variants of one controller on one platform", closing handoff) — pass.
  - Entry 2 ("actuator/control-execution latency leg runs from the formed signal..." and closing handoff) — pass.
  - Entry 3 ("Secondary endpoints are trial-to-trial repeatability...", safety floor sentence, closing handoff) — pass.
  - Entry 4 (reviewer-orientation "hands the force-coupling question to Aim 3", FM-A1 fallback paragraph) — pass.
  - Entry 5 ("Aim 2 consumes the runtime adequacy signal at the selected operating point...", "failure of Aim 1 re-confirmation...") — pass.

- **Substrate-reference cross-checks** (against `03_testing_workstream_design.md`):
  - Entry 1 consistent with §C Fork B multi-axis platform lock and §B-Aim 2 comparator row. Pass.
  - Entry 2 consistent with §D1 #2 latency-boundary placement and §D3 same-platform commitment. Pass.
  - Entry 3 consistent with §D3 phantom-to-volunteer force sequencing and §B-Aim 2 force secondary row. Pass.
  - Entry 4 consistent with FM-A1 framing (no substrate-reference conflict; conditional handoff respects Aim 3 scope). Pass.
  - Entry 5 consistent with §A.1 signal-continuity gate and §D3 per-stage re-confirmation commitment. Pass.

## Objection list

- **Draft grounding spot-checks:** All 12 objections' `Source in the draft` phrases verified verbatim against the Phase 5 draft (phantom limitation, four-condition scaffold, FM-A1 fallback, non-inferiority decision rule, PSAX fallback, heterogeneity modeling under variance, multi-axis platform language, per-stage re-confirmation, safety floor, secondary force endpoints, Stage-3 substrate, pre-data fixing of cap/hold/trial counts). Pass.

- **New-commitment check:** No objection response promises content absent from the draft. Pass.

- **Category coverage:** Substrate validity (#1, #11), fairness (#2, #9), falsifiability/falsification-evasion (#3, #4), scope (#5, #10, #11), feasibility (#7), endpoint logic (#4, #6, #10, #12), generalizability (#11), fallback logic (#3, #5, #8). All standard categories covered. Pass.

## Spoken card

- **Claim-match check:** Mostly pass with one minor mismatch — the card labels attainment success rate, time-to-view, and diagnostic-quality rate as "three primary endpoints." The draft frames time-to-view as the "supporting efficiency contrast," not as a primary endpoint; attainment success rate is the primary superiority contrast and diagnostic-quality rate is the primary non-inferiority contrast. Minor revision recommended.

- **Required-element check:**
  - Prediction (opening sentence): present.
  - Primary endpoints: present (attainment success rate, diagnostic-quality rate; time-to-view labeling needs correction).
  - Falsifier (FM-A1 — pose-only matches integration): present.
  - Substrate (static chest-and-heart phantom + multi-axis platform): present.
  - Contribution (isolates integration effect, hands forward comparator identities / actuator-latency leg / force-control characterization to Aim 3): present.

- **Word count:** 210.

- **Within budget (150–250):** Yes.

## Summary

- **Overall:** Minor revision needed.
- **If revisions needed:**
  - Spoken card: revise "We measure three primary endpoints" to reflect the draft's structure — attainment success rate (primary superiority), diagnostic-quality rate at attainment (primary non-inferiority), with time-to-view as a supporting efficiency contrast — rather than asserting three co-equal primaries.

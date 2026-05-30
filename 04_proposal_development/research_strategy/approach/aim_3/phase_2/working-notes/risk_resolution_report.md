# Aim 3 Phase 2 — Depth-and-Specificity Risk Resolution

**Date / session:** 2026-05-28 — Phase 2 depth-and-specificity risk resolution (post within-phase audit lock).

**Scope.** Resolve the specific Phase 2 risks identified by the prior depth-and-specificity audit (PP4/PP5 "matches" deferral, DM7 citation role, DM3 acoustic-window support, R1 field-level negative). This is **not** a Phase 1 reopen and **not** a broad Phase 2 re-audit. Only `phase_2/structured_fragments.md` was edited. Phase 1 (`phase_1/decisions.md`) was **not** edited.

**Note on the two audits.** The within-phase fidelity audit (`audit_report.md`) was a separate, already-resolved pass (five anchor-pointer fixes). The depth-and-specificity audit risks resolved here were supplied as the task packet; its risk set (PP4/PP5, DM7, DM3, R1) is distinct from the within-phase audit's anchor-pointer nits.

---

## Prior audit risks addressed

1. **PP4/PP5 — "matches" falsifier deferral (highest risk).** The primary falsifier rests on pose-only-with-image "matching" the integrated loop on maintenance/recovery, but the Phase 1 deferral of the operational definition of "matches" (Phase 1 §3.8; "Owed to later phases") was invisible in the Phase 2 fragments Phase 3 composes from.
2. **DM7 — citation-role discipline.** Cite `[M97]` carried no caveat explaining what it supports for the claim.
3. **DM3 — acoustic-window support.** "acoustic-window change" appears in the claim with no distinct citation handle, risking parallel Phase 3 enumeration that implies independent support.
4. **R1 — field-level negative (optional main-agent check).** Risk that Phase 3 would cite `[M30]` as the sole basis for the field-level "prior cardiac art does not measure maintenance/recovery" negative.

---

## Subagents dispatched

- **Subagent A — PP4/PP5 "matches" deferral.** Confirmed the deferral is a genuine Phase 1 commitment (§3.8 + "Owed to later phases") absent from Phase 2; confirmed Phase 1 §2.8 sets maintenance/recovery posture to superiority with no equivalence/non-inferiority authorization; flagged that Aim 2 legitimately uses non-inferiority for *attainment* (objections #4/#12), creating import risk. Recommended a deferral clause in PP5. Direct-edit safe; no user decision.
- **Subagent B — DM7 `[M97]`.** Resolved `[M97]` = An & Ko 2026 via master_sources (verified by author, not bare local number); its role is the dual-host / two-rate (100 Hz prediction → 1 kHz control) compute-platform pattern underlying the inherited latency leg and Stage-2-onward continuity (Aim 1 interface entry 8; Aim 2 interface entry 2; F8 §3.6–§3.7; F7 §3.2). `[M97]` is the correct, unique handle; only the role was unstated. Recommended a one-clause role note. Direct-edit safe; no user decision.
- **Subagent C — DM3 acoustic-window.** Found no distinct in-corpus handle for acoustic-window as an *imposed disturbance*; `[M88]` Chatelain (acoustic-window optimization) is non-cardiac, uncited in Aim 3, and a control objective — correctly not imported. Acoustic-window folds into the rib/intercostal/window-access constraint ([M28], [M84]); F3a §8 maps [M28] to "acoustic-window sensitivity." Recommended keeping the term and clarifying its representation. Direct-edit safe; no user decision. Also supplied F6 §4.2 / F5 §4.2 / F7 §3.4 passages for the R1 check, confirming the field-level negative is multi-system (not [M30]-only).

---

## Edits made (all in `phase_2/structured_fragments.md`)

1. **R1 (Move 1 — Rationale, Cite [M30]).** Appended to the Caveat: `[M30]` is the single-system exemplar; the field-level negative rests on the broader cardiac/TTE comparator cluster in the F6 §4.2 / F5 §4.2 anchors, not on `[M30]` alone. *(Optional R1 check applied as cheap overclaim insurance.)*

2. **DM3 (Move 2 — Design and Methods, Cite [M84]).**
   - Caveat: added a clause stating acoustic-window change has no distinct precedent of its own and is represented through the same rib/intercostal/window-access constraint ([M28], [M84]) rather than as an independently cited disturbance. (Existing rib/intercostal/coupling precedents and the build-feasibility-bracketed framing preserved; term "acoustic-window" retained per Phase 1 §1.2/§3.5.)
   - Lit anchor: added `F3a §8 (rib/intercostal access as the acoustic-window constraint)` to document where the fold-in lives.

3. **DM7 (Move 2 — Design and Methods, Cite [M97]).** Caveat: added a one-clause role note — `[M97]` anchors only the dual-host / two-rate compute-platform pattern (An & Ko's 100 Hz-prediction-to-1 kHz-control architecture) underlying the inherited latency leg and Stage-2-onward continuity, while the operating-range and latency-leg commitments are cross-aim inheritances, not `[M97]` results. (Cite, Lit anchor, and Cross-aim flag unchanged. Real-time-vocabulary discipline respected: the rates are attributed to An & Ko as prior art.)

4. **PP4 (Move 4 — FM-4, the primary falsifier, Cite [M30]).** Caveat: added a minimal pointer that whether pose-only-with-image "matches" is an operational definition owed to later phases (Phase 1 §3.8), not an invented equivalence or non-inferiority margin, with the falsification-logic fragment carrying the deferral and the guards.

5. **PP5 (Move 4 — Falsification logic, Cite [M42]).** Caveat: added the full deferral clause — the operational definition of "matches" is owed to later phases (Phase 1 §3.8; "Owed to later phases"), carries no equivalence/non-inferiority/within-margin reading (posture stays superiority), and the circularity guard and survivorship guards keep "matches" from being silently conditioned on attained/recovered trials only, so a negative reads as a negative without converting Aim 2's attainment-side result into an Aim 3 win.

All edits are caveat/Lit-anchor level. No Claim was rewritten; no Cite handle was changed; the five-Move structure and each fragment's schema are preserved.

---

## User decisions surfaced

**None.** Every fix was an evidence-grounded caveat / citation-role / lit-anchor clarification of material already locked in Phase 1, the literature, or the inherited interface specs. No threshold, minimum meaningful difference, equivalence/non-inferiority margin, effect-size cutoff, statistical model, estimator, sample size, endpoint rule, comparator, or new citation was introduced. No disturbance term was removed, renamed, or demoted. No Aim 1/Aim 2 logic was reinterpreted.

---

## Confirmation

- **Phase 1 was not edited.** `phase_1/decisions.md` is untouched; all deferrals cited (notably the "matches" deferral) already exist there.
- No operational values, margins, models, or sample sizes were invented.
- The shared-/supervised-autonomy guardrails and the constraint-satisfaction force-safety posture are unchanged.
- Phases 3–6 can now compose from the revised fragments without rediscovering these risks: the "matches" deferral and guards are visible at the falsifier fragments, `[M97]`'s role is stated, acoustic-window's representation is explicit, and R1's field-level negative is anchored to the multi-system synthesis rather than `[M30]` alone.

**Status:** All four flagged risks resolved by direct edit. No open risks; no user decisions required.

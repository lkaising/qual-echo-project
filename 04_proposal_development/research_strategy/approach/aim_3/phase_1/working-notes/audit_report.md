# Aim 3 Phase 1 — Within-Phase Audit Report

**Verdict: PASS.** decisions.md is internally consistent and cold-readable for a Phase 2 agent. No contradictions found; no blocking cold-readability gaps. Deferred items are correctly isolated in "Owed to later phases."

## Contradictions

None found.

Targeted checks on the high-risk sites all hold:
- Endpoint classification (three primary / two secondary / volunteer-only supporting) is identical at §2.1 (L59), §2.7 (L91), and the architecture/anchor guard §4.1 (L170). No co-primary set; the four-arm scaffold is consistently "mechanistic ablation context."
- Claim posture per endpoint is stable across §2.2–2.6 and the §2.8 posture map: maintenance/recovery = superiority; force-safety = constraint satisfaction + descriptive; degradation = superiority (phantom-only); consistency = descriptive. No place restates any of these inconsistently.
- Force-safety is treated uniformly: a primary *family* whose *posture* is constraint satisfaction, and explicitly a "narrowing condition, not a separate primary falsifier" (§3.8 L150). It is never described as a falsifier. No "force-safety as both falsifier and narrowing condition" conflict.
- Primary contrast (integrated vs. pose-only-with-image) and primary falsifier (pose-only matching integrated on maintenance/recovery under disturbance) are aligned at §2.1, §2.8, §3.1, §3.8, and the anchor sentences (L199/L202). Falsifier is correctly scoped to maintenance/recovery only; force-safety and degradation are narrowing conditions.
- Stage partition is consistent everywhere: Stage 4 = all four arms (§1.2, §2.7, §3.1, §4.3 fig item 1); Stage 5 = integrated + pose-only-with-image only (§3.2, §4.3 fig item 1). No section implies otherwise; §3.3 explicitly forbids conflating "no new arms" with "all four arms in volunteers."
- Runtime-signal fallback: §1.3, §3.6 (FM-2), and §3.7 all route gate failure to the inherited Aim 1 fallback only, with "no Aim-3-specific runtime-signal fallback flavor." No contradicting fallback flavor appears.
- Scope boundary: §1.9 and §2.6 both bind to exploratory volunteer feasibility; §1.9 L51 explicitly disclaims clinical-deployment / all-patient / all-setting claims; the through-line ends "without claiming clinical validation." No scope drift.
- The Rationale's prediction phrasing "maintain longer, recover faster, degrade less, within force-safety bounds" (§4.1 L164) is the central-hypothesis *prediction* wording (matches the anchor Prediction L199), not an endpoint reclassification; L170 immediately guards the four-families misread. Not a contradiction.

## Cold-readability

Reads cold. A Phase 2 agent could start from decisions.md alone. Every term used as settled is defined in-document: circularity/survivorship guards (§2.1), four-moment force profile (§2.4), the four comparator identities (§1.4), the disturbance taxonomy and its two roles (§3.5), the three fallback flavors plus two structural postures (§3.7), and FM-1 through FM-4 (§3.6). The inherited commitments (§1.3–1.8) are each stated self-containedly and match the Aim 2 interface spec. The "Owed to later phases" section cleanly enumerates the deferred operational values, so references to undefined thresholds/windows/margins/"matches" are owed items, not gaps.

Minor (non-blocking) note: the closing "Owed" item about the testing-workstream degradation row's 6D claim-bank tag (decisions.md L219) references the 6C/6D claim-bank labels, which live in the cluster notes (cluster_2 C2.4), not in decisions.md. This is correctly filed as a deferred labeling cleanup, not a decision a Phase 2 evidence agent must act on to proceed, so it does not impair cold-readability of the locked decisions.

## Spot-checks

- Three primary families (maintenance, recovery, force-safety); degradation + consistency secondary; volunteer-only supporting — consistent at §2.1, §2.7, §4.1 incl. architecture guard L170. **OK**
- Stage 4 = all four arms; Stage 5 = integrated + pose-only-with-image only — no section implies otherwise. **OK**
- Primary contrast and primary falsifier aligned; force-safety/degradation are narrowing conditions, not separate primary falsifiers. **OK**
- Conditional force-coupling handoff stated as "conditional in interpretation, unconditional in design posture" (§1.8 L45). **OK**
- Runtime-signal gate failure routes only to inherited Aim 1 fallback; no Aim-3-specific runtime-signal fallback flavor (§1.3, §3.6, §3.7). **OK**
- Length bands are shares of the ~885–930-word five-move body after carving out the orientation (~50–90 w) and through-line/handoff (~20–25 w) from ~1,000; not additive. Arithmetic checks: stated per-move ranges fall within pct×body; reconstruction body+orientation+through-line = 955–1,045, midpoint 1,000 (§4.2 L174). **OK**
- Three anchor sentences are em-dash-free (verified L198–205); through-line says Aim 2 is "tested as the driver of view attainment," not "shown to drive" (L205). **OK**

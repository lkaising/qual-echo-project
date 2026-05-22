# Aim 1 — Operationalization-Readiness Ledger

**File:** `04_proposal_development/research_strategy/approach/aim_1/operationalization_readiness_ledger.md`

**Role:** A pre-pipeline analysis artifact for Approach Aim 1. It extracts every operational commitment Aim 1 owes — latency budgets, metric definitions, protocols, thresholds, baseline/force bounds — and sorts each into who resolves it and when. It exists so the heavy drafting step *executes decisions* rather than improvising them mid-prose, and so scope-guardrail violations are caught before any sentence is written.

**This document is:** a decision sheet and a worklist. **This document is not:** a draft, a step card, a literature review, or a redefinition of the claim bank. It reads `04_proposal_development/claim_bank.md` and `04_proposal_development/specific_aims/specific_aims.md`; it does not modify them.

**Sources:** Aim 1 scope and endpoints from `specific_aims/specific_aims.md` line 7; claim readiness/guardrail metadata from `claim_bank.md` (housekeeping pass dated 2026-05-18). Compiled 2026-05-21.

---

## How to read the category column

Each owed commitment is sorted into one of three categories. The category — not the readiness tag — is what tells the heavy step what to do.

- **decide-now** — A real engineering/design choice the proposal will be judged on. *You* make it deliberately before drafting. Usually a metric definition or a framing rule, not necessarily a hard number.
- **commit-in-heavy-step** — The draft proposes a *protocol or design* lifted from the methods/validation literature, without you pre-deciding anything. Defensible at qualifier level: you propose to characterize; you do not report a result.
- **do-NOT-decide** — Committing would *violate a scope guardrail*. The draft must present the option space and a selection criterion, and pointedly **not** pick one. The readiness tag looks identical to a decide-now; only the guardrail tells them apart.

---

## Aim 1, in its own words

> *Establish a control-relevant image-quality feedback signal for runtime TTE acquisition.* … we test whether a deep-learning view-adequacy model yields a low-latency, stable signal suitable for closed-loop control rather than offline classification. We will characterize signal behavior across cardiac and respiratory cycles, partial acoustic windows, varied inference rates, and frame-level versus temporally aggregated outputs. **Primary endpoints are end-to-end latency, signal stability, and graded confidence decline during controlled loss of acoustic coupling; agreement with offline expert-rated view adequacy is secondary.** The expected outcome is a feedback signal with a defined latency-and-stability operating envelope, qualifying it as the image-quality control input for Aims 2 and 3.
> — `specific_aims/specific_aims.md` line 7

So Aim 1 owes operationalization for three primary endpoints (latency, stability, graded-confidence decline), one secondary endpoint (expert-agreement), the scoring substrate that produces the signal, the characterization-factor matrix, and the contact-force safety bounds that bound any contact manipulation.

---

## Scoping filter — which operationalization-debt claims are actually Aim 1

The claim bank has 14 entries tagged `Needs operationalization`. Most belong to Aims 2/3. Filtering to Aim 1 keeps the ledger honest about what this aim must resolve versus what it inherits from later aims.

| Claim | Owed item (per bank) | Aim |
|---|---|---|
| **4C** Integration gap — latency-aware perception | latency budget + characterization protocol | **Aim 1 — IN** |
| **9C** Latency operationalization | latency budget + measurement protocol | **Aim 1 — IN** |
| **9B** Image-quality scoring methods | scoring method choice + latency/stability characterization | **Aim 1 — IN** |
| **9F** Contact-force metrics | cap values + reporting protocol | **Aim 1 touch** (force-safety reporting; tagged "Aim 1 + Aim 2") |
| 10B Force/torque sensing + safety architecture | cap values, sensor topology, supervisory protocol | Shared reference (platform); Aim 1 inherits safety bounds only |
| 4E Contact-aware joint image/pose/force adaptation | controller spec | Aim 2 (controller) |
| 4F Attainment vs. maintenance | maintenance/recovery metrics | Aim 2/3 |
| 6A/6B Diagnostic-quality rate; attainment vs. baselines | baseline + matched-condition protocol | Aim 2 |
| 6C/6D Maintenance; degradation across conditions | perturbation protocol; condition matrix | Aim 2/3 |
| 7C Mid-pap PSAX success criteria | level/rotation tolerance | Aim 2 (attainment criteria) |
| 9D Attainment endpoints | success threshold, search window | Aim 2 |
| 9E Maintenance & recovery endpoints | thresholds, disturbance protocol | Aim 2/3 |
| 10D Two-rate control architecture | loop rates, controller structure | Aim 2 (the image-driven loop rate is *constrained by* Aim 1 latency, but the controller is Aim 2) |
| 10E Respiratory motion handling | prediction/compensation strategy | Aim 2/3 |

**Net Aim-1 scope:** claims **4C, 9C, 9B, 9F** (+ **10B** as inherited safety reference, **9A** as the Ready-now adequacy anchor). Everything else routes out — note for the eventual Step-10 handoff that Aims 2/3 carry the bulk of the operationalization debt.

---

## The ledger

Organized by Aim-1 endpoint. One row per distinct owed commitment.

### Primary endpoint 1 — End-to-end latency  (claims 9C, 4C)

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| L1 | **Latency budget** (target value or derivation rule) | **decide-now (framing)** | State the budget as *derived from* expected cardiac and respiratory loop-bandwidth, not an ad-hoc number. At qualifier level, give the derivation principle (and an order-of-magnitude band if you want a concrete anchor); leave the precise value to be *measured* — that measurement is literally what Aim 1 produces ("defined latency-and-stability operating envelope"). | 9C: do **not** claim "real-time" without stating the budget that defines it. Tie to 4C bandwidth, not convenience. |
| L2 | **Measurement protocol — two layers** (per-frame inference time; end-to-end sensor-to-actuator) | **commit-in-heavy-step** | Already specified in claim 9C. Draft states both layers are measured because perception-only latency does not capture loop bandwidth. No decision owed from you. | 9C: per-frame inference time alone is insufficient as an endpoint — report end-to-end. |
| L3 | **Inference-rate factor** (the range of inference rates characterized) | **commit-in-heavy-step** | Propose a tested range from the methods/hardware corpora (F7, F8). Frames the "varied inference rates" characterization factor named in the Aims page. | — |

### Primary endpoint 2 — Signal stability  ⚠ NO DEDICATED CLAIM

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| S1 | **Stability metric definition** (what quantity makes the signal "stable" — e.g., temporal variance/jitter of the score at fixed pose; frame-to-frame consistency; drift over a fixed window) | **decide-now (definition)** | Headline primary endpoint with **no lift-ready claim** in the bank (9B mentions "characterized for stability" only in passing). You must define what "stable" means before drafting; the heavy step then builds the protocol around your definition, anchored to the methods corpus (F7). | This is project-introduced — phrase as a characterization endpoint, not a performance claim. Do not imply a stability *threshold has been met*; Aim 1 *measures* it. |
| S2 | **Frame-level vs. temporally aggregated outputs** (the aggregation factor) | **commit-in-heavy-step** | Named in the Aims page as a characterization factor; ties directly to S1 (aggregation is a lever on stability). Draft enumerates both as tested conditions. | — |

### Primary endpoint 3 — Graded confidence decline during controlled coupling loss  ⚠ NO DEDICATED CLAIM

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| G1 | **"Graded decline" definition** (what behavior counts — e.g., monotonic confidence decrease as coupling degrades; correlation between coupling quality and signal confidence) | **decide-now (definition)** | Headline primary endpoint, **no claim entry**, project-introduced. The closest bank material is 12E (graceful-degradation framing — an oral-defense tactic, not an operationalized endpoint). You define the expected/measured behavior before drafting. | Frame as a desirable, *measured* signal property that supports safe control handoff — not as a solved capability. Cross-link to 12E for the defense narrative. |
| G2 | **Controlled-coupling-loss protocol** (how graded loss is induced in offline/benchtop — e.g., progressive gel/contact reduction, partial-window occlusion) | **commit-in-heavy-step** | Propose from the validation-models corpus (F5) and methods corpus. "Partial acoustic windows" is already named as a characterization factor in the Aims page. | Keep at benchtop/offline scope — the *realistic* disturbance stack (respiration, rib interference) is Aim 2/3, not Aim 1. Do not let the coupling-loss protocol drift into Aim-2 perturbation territory. |

### Secondary endpoint — Agreement with offline expert-rated view adequacy  (claims 9A, 9B)

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| A1 | **Agreement statistic** (correlation / agreement coefficient / AUC of the runtime signal against expert labels) | **commit-in-heavy-step** | Standard practice; propose from the methods corpus (F7). Marked secondary in the Aims page, so it gets proportionally less prose. | — |
| A2 | **Expert-rating reference standard** | *(ready — no debt)* | Anchor to **9A** (diagnostic-quality via BSE/ASE guidelines, `Readiness: Ready now`). Cite, don't re-derive. | 9A guardrail: stay within the BSE/ASE adequacy framing. |

### Signal substrate — Scoring method / view-adequacy model  (claim 9B)

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| M1 | **Scoring architecture choice** (DL view-classifier confidence vs. expert-rated rubric vs. feature-engineered scalar) | **do-NOT-decide** | Present all three method classes (per 9B) and the **selection criterion** (matched to control-loop latency, per 4C). Pointedly do **not** name a specific model. This is the protected fork: an unguarded agent would helpfully write "we use a DL view-classifier CNN" and silently break neutrality. | **9B + 1C platform-neutrality + 4I method-space neutrality.** Committing to a specific architecture in a proposal-level document is a guardrail violation. Latency/stability characterization is a *control-design* requirement, not a perception-accuracy claim — flag both. |

### Inherited — Contact-force safety bounds  (claims 9F, 10B)

| # | Owed commitment | Category | Resolution / note for the heavy step | Guardrail watch |
|---|---|---|---|---|
| F1 | **Force cap values** | **decide-now (conservative bound) / inherited** | Aim 1's coupling-loss manipulation involves probe contact, so a safe force envelope must be stated. Pull conservative bounds from the safety architecture (10B); the heavy *force experiments* are Aim 2/3. For Aim 1, this is a safety guardrail, not a primary endpoint. | Report force-safety as a bound, not an Aim-1 result. Keep peak/variance characterization light here; it belongs to Aims 2/3. |
| F2 | **Force reporting protocol** (peak, mean, variance) | **commit-in-heavy-step** | Per 9F. Propose the reporting set; full force analysis is downstream. | 9F: report the full set when force is in play, even if Aim 1's force role is minor. |

---

## The decide-now worklist (what you must settle before the heavy step)

Five decisions, in priority order. Everything else either lifts from literature (commit-in-heavy-step) or is deliberately left open (do-NOT-decide).

1. **S1 — Define the signal-stability metric.** No claim exists; it is a headline primary endpoint. Highest priority because the heavy step cannot characterize an undefined quantity.
2. **G1 — Define what "graded confidence decline" means.** Same situation: headline endpoint, no claim, project-introduced.
3. **L1 — Decide how the latency budget is expressed** (derivation-from-bandwidth principle vs. a concrete band). Likely "principle now, value measured."
4. **F1 — Fix a conservative force-safety bound** for the coupling-loss manipulation (or confirm it inherits 10B wholesale).
5. **Confirm M1 stays do-NOT-decide** — i.e., ratify that Aim 1 presents scoring method *classes* and does not commit to one. (No work, but an explicit ratification protects the draft.)

## Claim-bank gaps surfaced (feed back into claim_bank.md upkeep, separately)

Two of Aim 1's three **primary** endpoints have no dedicated claim entry:
- **Signal stability** — only a passing mention inside 9B.
- **Graded confidence decline under coupling loss** — only the 12E graceful-degradation framing tactic, which is not an operationalized endpoint.

These are not failures of the claim bank for B&S/Innovation/Aims work, but they mean the Aim-1 heavy step will *originate* these two endpoint definitions rather than lift them. Worth a future claim-bank pass to add 9-series entries for both once S1/G1 are decided — but that is downstream upkeep, out of scope for this ledger.

---

## How this ledger plugs into the pipeline

- **Tier-2/3 input** listed in the Aim-1 `AGENT_BOOTSTRAP.md` (when authored), loaded before the heavy evidence step.
- The **heavy step** consumes the `commit-in-heavy-step` rows as its drafting worklist and the `do-NOT-decide` rows as hard constraints.
- The **decide-now worklist** is resolved by you (or in a short decision pass) and the resolutions folded back here as a dated addendum before the heavy step runs.
- The **scoping filter** table feeds the Step-10 Aim-1→Aims-2/3 interface note: it already records which operational debt those aims carry.

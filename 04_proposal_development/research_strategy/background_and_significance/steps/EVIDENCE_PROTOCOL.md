# B&S Evidence Retrieval Protocol

## Purpose

This protocol governs how claims, citations, numbers, quotations, comparator names, and caveats reach the B&S draft. It exists to prevent five failure modes:

- Fabricated citations (a citation written from memory that the source does not actually support).
- Coined claim variants (a sentence that paraphrases a `claim_bank.md` entry beyond its `Guardrail:` bounds, creating a parallel version that drifts from the canonical one).
- Decorative citation stacks (three sources cited where one is load-bearing — guide §7 Drift 1).
- Overstating sources (a sentence that strengthens a finding past what the F-file actually says).
- Drift between layers (the `[Mxx]` in `claim_bank.md` no longer matches what `master_sources.md` resolves to, or the F-file passage says something different from the claim_bank `Claim:` field).

It produces one of two outcomes per use: a verified citation that the writer can commit to the draft, or a logged draft-log entry that surfaces the gap to a later step.

## When this protocol fires

| Step | Role of the protocol |
|---|---|
| 3 | Attaches evidence handles to objection rows in the objection/defense map. |
| 4 | Builds the bulk citation budget for the draft. **This step does the heavy descents.** |
| 6 | Drafts B&S v0 using the Step 4 citation budget. **Lifts only — does not re-descend.** |
| 7 | Audits citation load against the Step 4 budget in Test 4. |
| 8 | Runs the citation discipline pass, including the Q7 fidelity check on every cited claim. |

**Load-balancing rule.** Step 4 carries the bulk of descents (Q5–Q7). Step 6 should be able to lift its citations from the Step 4 budget without re-descending. If Step 6 needs a fresh descent, that is a Step 4 gap — surface it in the Step 6 draft log and return to Step 4. Do not patch the gap in place during drafting.

## Decision tree

**Trigger.** A claim, citation, number, quotation, comparator name, or caveat is about to enter text.

Terminal outcomes are drawn from this set: **cite**, **revise**, **cut**, **log**, **flag**.

### Q1. Is the claim already in `claim_bank.md`?

- **Yes** → Q2.
- **No** → Q4.

### Q2. Is the claim_bank entry lift-ready for this role?

Check four fields on the entry:

- `Priority` matches the role. Core is required for load-bearing argument moves; Secondary is acceptable for support; Guardrail is only for scope-bounding sentences, not positive claims.
- `Readiness` is `Ready now`. `Needs verification` is acceptable only if you are about to perform that verification right now (i.e., proceed through Q5–Q7 immediately). `Needs operationalization` and `Provisional` are not lift-ready for B&S prose.
- `Use in:` includes `significance`. If the entry is scoped to aims, innovation, approach, or oral defense only, do not lift it into B&S — the wording is tuned to a different section.
- `Lit anchor` is non-empty (names at least one F-file, or `Baseline`).

- **All four pass** → **cite** the `[Mxx]` listed under `Evidence > Primary`; **log** "Lifted from claim_bank §X.Y." Stop.
- **Any fails** → Q3.

### Q3. Am I using claim_bank phrasing, a paraphrase inside its `Guardrail:` bounds, or coining a variant?

The `Claim:` field is canonical, lift-ready prose. The `Guardrail:` field bounds permissible paraphrase.

- **Claim_bank phrasing as-is** → **cite**.
- **Paraphrase within `Guardrail:` bounds** → **cite**; **log** the paraphrase alongside the canonical wording.
- **Variant that escapes the `Guardrail:`** → either **revise** your sentence to fit the canonical claim, or descend (Q5) to verify the variant is independently supported by a source. Do not coin a parallel claim_bank-style entry inside the draft.

### Q4. Is the claim load-bearing or decorative?

A claim is load-bearing if it sits in one of the five argument moves (Stake, Field state, Barrier, Persistence, Opportunity — guide §2). Decorative claims add color but do not advance the funnel.

- **Decorative** → **cut**, or **log** and continue without citation. Do not chase support for ornament.
- **Load-bearing without claim_bank backing** → **flag** to user (this is the dangerous case). Descent (Q5) is still required to find support for the draft, but the permanent fix lives in `claim_bank.md`, not the draft.

### Q5. Descent — open `master_sources.md` and find `[Mxx]` candidates.

Search for sources that plausibly support the claim.

- **0 candidates** → Q6.
- **1 candidate** → Q7.
- **2 or more candidates** → run Q7 on each, then pick the single strongest citation. One source in the draft, not a stack (guide §7 Drift 1 — citation parade). The full supporting set may live in `claim_bank.md`, but the draft cites one.

### Q6. No source supports this claim.

- **Load-bearing** → **flag** to user. Three options: **cut** the claim, **revise** to a defensible weaker version, or surface the gap as a research gap that the proposal addresses (only if it genuinely is one). Do not add a new source to `master_sources.md` mid-draft.
- **Decorative** → **cut**.

### Q7. Fidelity check — open the F-file the source is anchored in and compare phrasings.

Find the passage that supports the claim in the relevant `03_literature/` F-file synthesis. Compare what the F-file actually says to what the draft sentence is about to say.

- **F-file phrasing matches the draft sentence** → **cite** `[Mxx]`. Stop.
- **Draft is stronger than the source** → **revise** the draft to fit source bounds, then **cite** (guide §7 Drift 1 / overstating).
- **Draft is weaker than the source** → acceptable. **Cite** as-is.
- **F-file's finding is related but a different point** → this is the wrong source. Return to Q5 with a sharper query.

## Stale or wrong claim_bank entries

Descent may reveal that a `claim_bank.md` entry is wrong, under-anchored, or misleading. Two paths:

**Default — flag.** Note the entry ID (e.g., §5.3 or the claim title) and what the F-file actually supports. Recommended action: the user updates `claim_bank.md` in a separate pass. The step's draft log carries the flag forward.

**Direct edit — allowed only when both conditions hold.**

- The entry is unambiguously stale. Examples: the `[Mxx]` no longer resolves in `master_sources.md`; the F-file plainly contradicts the `Claim:` line; the `Lit anchor` field is empty and the F-file is now obvious.
- The fix is mechanical: a typo, a dead source ID swap, a missing `Lit anchor` line. Anything that touches the `Claim:` or `Guardrail:` wording is not mechanical and must be flagged instead.

Every direct edit must be surfaced in the step's draft log so the user sees it in `git diff`. When in doubt, flag.

## Sub-agent gate

Default to inline lookups. Delegate to an `Explore` sub-agent only when the work balloons beyond what you can do without losing prose flow or context.

### Always inline

- `claim_bank.md` lookups. It is already loaded under Tier 1 or Tier 2.
- Single-key `grep` into `master_sources.md`.
- Reading a passage from an F-file already named in the step's `Inputs > Canonical files`.

### Delegate to `Explore`

- "Which F-file covers topic X?" — cross-folder scans across `03_literature/`.
- Batched verification across three or more citations.
- Comparator scans across multiple F-files (relevant in Step 8's comparator pass).
- Any descent that would derail prose flow in Step 6.

### Step-specific defaults

- **Step 3** — inline. The objection map references existing claim handles; it should not need new descents.
- **Step 4** — inline by default. Delegate when an evidence bin requires scanning across multiple F-files for the same claim. This is the step that does the heavy descending.
- **Step 6** — inline only. If a descent is needed, that is a Step 4 gap: log it and return to Step 4. Do not delegate mid-draft.
- **Step 7** — inline. Test 4 audits citation load against the Step 4 budget; it does not re-descend per claim.
- **Step 8** — inline for fidelity rechecks (Q7). Delegate when the comparator pass needs to re-scan prior-systems F-files for fair acknowledgement.

### Generic runtime override

If at any point a step's evidence work is about to consume more time or context than the step's primary task, stop inline work and delegate the remaining descents to an `Explore` sub-agent. Capture the agent's findings in the step's output log so the trace is preserved.

## Output discipline

Every descent that reaches Q5 or deeper leaves a trace in the step's draft log. Minimum fields:

- **Claim** — the claim being checked.
- **Trace end** — where the lookup stopped (claim_bank entry ID, `[Mxx]`, F-file passage).
- **Outcome** — cite / cut / weaken / flag / coin-blocked.

Steps that already define a draft log (Step 6, Step 8, Step 9) carry this trace inside their existing log sections. Steps 3, 4, and 7 add an "Evidence retrievals" subsection to their output if any descent occurred.

## Anti-drift principles (summary)

1. `claim_bank.md`'s `Claim:` field is canonical phrasing. Paraphrase only within `Guardrail:` bounds.
2. No mid-draft source additions. Missing support → cut, weaken, or flag.
3. One citation per claim in prose. Stacks live in `claim_bank.md`, not the draft.
4. F-file phrasing is the truth source for fidelity. Memory of the source is not.
5. Stale claim_bank entries: flag by default; direct edit only when mechanical.

## Decision tree at a glance

```
TRIGGER: claim / citation / number / quotation / comparator / caveat
         about to enter text
  │
  ▼
[Q1] In claim_bank.md?
  │
  ├─yes─▶ [Q2] Lift-ready? (Priority, Readiness, Use in, Lit anchor)
  │         │
  │         ├─all pass─▶ CITE  +  LOG "lifted from claim_bank §X.Y"
  │         │
  │         └─any fail─▶ [Q3] Phrasing match?
  │                       │
  │                       ├─as-is─────────────▶ CITE
  │                       ├─within Guardrail──▶ CITE + LOG the paraphrase
  │                       └─escapes Guardrail─▶ REVISE to canonical
  │                                              or descend to [Q5]
  │
  └─no──▶ [Q4] Load-bearing or decorative?
            │
            ├─decorative────▶ CUT  or  LOG-without-citation
            │
            └─load-bearing──▶ FLAG (permanent fix lives in claim_bank)
                              and descend to [Q5]


[Q5] Descent — [Mxx] candidates in master_sources.md?
  │
  ├─0 candidates──▶ [Q6] No source supports the claim
  │                  │
  │                  ├─load-bearing──▶ FLAG → CUT / WEAKEN /
  │                  │                  surface as research gap
  │                  │                  (no new sources mid-draft)
  │                  │
  │                  └─decorative────▶ CUT
  │
  ├─1 candidate───▶ [Q7]
  │
  └─2+ candidates─▶ [Q7] for each, then pick the single strongest
                    (one citation in prose; the rest stay in claim_bank)


[Q7] Fidelity check — F-file passage vs. draft sentence
  │
  ├─matches─────────────▶ CITE [Mxx]
  ├─draft stronger──────▶ REVISE to source bounds, then CITE
  ├─draft weaker────────▶ CITE as-is (acceptable)
  └─different point─────▶ wrong source — return to [Q5] with sharper query


Terminal outcomes: CITE  ·  REVISE  ·  CUT  ·  LOG  ·  FLAG
```

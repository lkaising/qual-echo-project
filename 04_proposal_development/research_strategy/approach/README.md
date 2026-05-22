# Approach Section — State, Roadmap, and Readiness Gates

**File:** `04_proposal_development/research_strategy/approach/README.md`

**Role:** The entry point for the Approach subsection of the Research Strategy. It records where the work stands, what each file is for, the ordered plan to the per-aim drafting pipelines, the live todo list, and the gates that must close before any aim's pipeline starts. Read this first.

**This document is:** the project-state tracker and roadmap. **This document is not:** a craft guide (`understanding_the_approach_section.md`), a pipeline build-reference (`pipeline_design_notes.md`), or a draft.

**Last updated:** 2026-05-22.

---

## 1. Current state (one paragraph)

The Approach is being built scaffold-first, mirroring B&S. The craft guide is written. The cross-aim testing workstream is designed. Aim 1's endpoint operationalization is locked and now folded into the claim bank (Step B), and the B&S pipeline has been autopsied so its design can be replicated. **Not yet done:** reconciling cross-document conflicts, retiring spent scaffolding, and authoring/running the per-aim pipelines. Aim 1 is the first to draft (it produces the control-relevant signal Aims 2–3 consume); Innovation is deferred until after the Approach aims.

## 2. File roles (authoritative surfaces)

| File | Role | Status |
|---|---|---|
| `README.md` (this file) | State, roadmap, todo, readiness gates | Living |
| `understanding_the_approach_section.md` | Craft guide for the Approach genre (§§1–13) + project-tailored notes (§14) | Authoritative |
| `testing_workstream_design.md` | Cross-aim experimental design: how data for each aim's endpoints is physically produced across the 5-stage validation chain | Authoritative |
| `pipeline_design_notes.md` | B&S-autopsy-derived build-reference for the per-aim step pipelines | Authoritative (reference) |
| `aim_1/` `aim_2/` `aim_3/` | Per-aim drafting pipelines (`steps/` + `outputs/`) | To build |
| `claim_bank.md` (in `04_proposal_development/`) | Single source of truth for claims, sources, and **operationalization answers** (folded in — Step B done) | Canonical |

**Pending archive** (content folded elsewhere, awaiting Step D): `prompt.md` (spent — briefed the craft guide), `approach_buildout_plan.md` (superseded by this README), `aim_1/operationalization_readiness_ledger.md` and `aim_1/operationalization_decision_locks.md` (operationalization answers folded into `claim_bank.md` §9; design-rationale relocated to `pipeline_design_notes.md` §7 — Step C must still reconcile the locks' open questions before these archive).

## 3. Roadmap (ordered)

**Step A — Document-now (anti-amnesia).** ✅ Done 2026-05-22. Authored `pipeline_design_notes.md` and this `README.md`.

**Step B — Consolidate operationalization into the claim bank.** ✅ Done 2026-05-22. Updated readiness on claims 4C / 9C / 9B / 9F to Ready now with locked-answer notes (T1 flagged on 9C for Step C); added the two primary-endpoint claims (9G signal-stability, 9H graded-confidence-decline); added the biomechanical force/pressure references ([M100] ISO/TS 15066, [M101] IEC 60601-2-37) as F1 derivation references in 9F. Relocated the locks' cross-links + carry-forwards to `pipeline_design_notes.md` §7; the locks' open-questions / force-envelope sourcing intentionally stay in the locks for Step C.

**Step C — Reconcile cross-document conflicts.** Resolve the locks ↔ testing-workstream disagreements (see todo T1), then sweep for others, before archiving any file.

**Step D — Clean up.** Move the four pending-archive files to `99_archive/approach/` once their content has a confirmed home.

**Step E — Build the Aim-1 pipeline.** Author `aim_1/steps/` infra + step cards per `pipeline_design_notes.md` §3, write the Aim-1 per-aim notes (largely assembled from the locks + testing workstream), then run the pipeline.

**Step F — Repeat for Aims 2 and 3**, with a cross-aim consistency check after each Step 10.

**Later — Innovation**, after the Approach aims are drafted.

## 4. Todo list

**Blocking the Aim-1 build:**
- [ ] **T1 — Reconcile Aim-1 latency scope.** `operationalization_decision_locks.md` (L1) says Aim 1 measures *only the sensor-to-formed-signal leg* (no actuator); `testing_workstream_design.md` (Aim-1 latency row + D1.2) describes measuring the *composite sense→infer→actuate path* to commanded actuation. Decide which is the Aim-1 primary endpoint; propagate to both docs / the claim bank. *(Step C)*
- [ ] **T2 — Sweep for other locks ↔ testing-workstream conflicts** (e.g., cyclic-handling/latency interactions, force-envelope sourcing). *(Step C)*
- [x] **T3 — Fold operationalization answers into the claim bank** (readiness updates + 2 new endpoint claims + force refs). *(Step B — done 2026-05-22)*
- [x] **T4 — Relocate the locks' design-rationale** before archiving the locks. *(Step B — done 2026-05-22; cross-links + carry-forwards now in `pipeline_design_notes.md` §7)*
- [ ] **T5 — Resolve the testing-workstream §D open questions** to heavy-step depth (per-endpoint methods: S1 cyclic-separation, G1 induction levels, L1 timestamping, F1 sensing choice). *(Gate 2)*
- [ ] **T6 — Author `aim_1/steps/` infra + 10 step cards** per `pipeline_design_notes.md`. *(Step E)*
- [ ] **T7 — Write the Aim-1 per-aim notes** (Tier-3), assembled from the locks + testing workstream. *(Step E)*

**Housekeeping:**
- [ ] **T8 — Archive spent files** to `99_archive/approach/`. *(Step D)*
- [ ] **T9 — Add reference [6] to `05_bibliography`** (flagged TODO in `specific_aims.md`).

## 5. Readiness gates — all must close before the Aim-1 pipeline build starts

| # | Gate | Status |
|---|---|---|
| 1 | Endpoint operationalization locked | ✅ (`operationalization_decision_locks.md`) |
| 2 | Testing substrate resolved to heavy-step depth | ⚠️ Design done; §D open questions remain (T5) |
| 3 | Claim bank reflects the operationalization answers | ✅ (T3 — done 2026-05-22) |
| 4 | Cross-document conflicts reconciled | ❌ (T1, T2) |
| 5 | Pipeline design captured | ✅ (`pipeline_design_notes.md`) |
| 6 | Folder in authoritative state (spent files archived) | ❌ (T8) |

None of the work that closes these gates is wasted — it is the heavy step's input layer.

## 6. Key decisions on record

- **Aim 1 drafted first** — dependency order (it produces the signal Aims 2–3 consume) and Innovation reads better after Approach is specified.
- **Scaffold-first**, mirroring B&S.
- **Full 10-step pipeline mirror** per aim (not a lighter process).
- **One pipeline per aim**, each self-contained, with a cross-aim consistency check after each.
- **Claim bank is the canonical home** for operationalization answers; standalone locks/ledger docs are being folded in and archived.
- **One image-quality signal carried unchanged across all five validation stages** (`testing_workstream_design.md`); no human subjects in Aims 1–2.

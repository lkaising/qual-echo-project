# Approach Section — State, Roadmap, and Readiness Gates

**File:** `04_proposal_development/research_strategy/approach/README.md`

**Role:** The entry point for the Approach subsection of the Research Strategy. It records where the work stands, what each file is for, the ordered plan to the per-aim drafting pipelines, the live todo list, and the gates that must close before any aim's pipeline starts. Read this first.

**This document is:** the project-state tracker and roadmap. **This document is not:** a craft guide (`understanding_the_approach_section.md`), a pipeline build-reference (`pipeline_design_notes.md`), or a draft.

**Last updated:** 2026-05-22.

---

## 1. Current state (one paragraph)

The Approach is being built scaffold-first, mirroring B&S. The craft guide is written. The cross-aim testing workstream is designed. Aim 1's endpoint operationalization is folded into the claim bank (Step B); the cross-document conflicts the operationalization surfaced are reconciled across the claim bank and the testing-workstream design (Step C); the B&S pipeline has been autopsied so its design can be replicated; and the four spent scaffolding files (`prompt.md`, `approach_buildout_plan.md`, the Aim-1 operationalization ledger and decision locks) are now archived to `99_archive/raw_dumps/5-21/` (Step D). **Not yet done:** authoring / running the per-aim pipelines (Steps E–F). Aim 1 is the first to draft (it produces the control-relevant signal Aims 2–3 consume); Innovation is deferred until after the Approach aims.

## 2. File roles (authoritative surfaces)

| File | Role | Status |
|---|---|---|
| `README.md` (this file) | State, roadmap, todo, readiness gates | Living |
| `understanding_the_approach_section.md` | Craft guide for the Approach genre (§§1–13) + project-tailored notes (§14) | Authoritative |
| `testing_workstream_design.md` | Cross-aim experimental design: how data for each aim's endpoints is physically produced across the 5-stage validation chain | Authoritative |
| `pipeline_design_notes.md` | B&S-autopsy-derived build-reference for the per-aim step pipelines | Authoritative (reference) |
| `aim_1/` `aim_2/` `aim_3/` | Per-aim drafting pipelines (`steps/` + `outputs/`) | To build |
| `claim_bank.md` (in `04_proposal_development/`) | Single source of truth for claims, sources, and **operationalization answers** (folded in — Step B done) | Canonical |

**Archived (Step D, 2026-05-22)** in `99_archive/raw_dumps/5-21/`: `prompt.md` (spent — briefed the craft guide), `approach_buildout_plan.md` (superseded by this README), `aim_1/operationalization_readiness_ledger.md` and `aim_1/operationalization_decision_locks.md`. Their live content lives in `claim_bank.md` §9 (operationalization answers, with archive-safe descriptive provenance), `pipeline_design_notes.md` §7 (cross-links + carry-forwards), and `testing_workstream_design.md` §D5 (per-endpoint methods deferred to heavy-step depth).

## 3. Roadmap (ordered)

**Step A — Document-now (anti-amnesia).** ✅ Done 2026-05-22. Authored `pipeline_design_notes.md` and this `README.md`.

**Step B — Consolidate operationalization into the claim bank.** ✅ Done 2026-05-22 (initial assimilation + cleanup pass + lock-ID-strip pass). Rewrote claims 4C / 9B / 9C / 9F so the locked operationalization answers live in the Claim / Guardrail / Evidence fields of the canonical schema (no out-of-schema fields, no warning blocks); added two project-introduced Aim-1 primary-endpoint claims (9G signal-stability, 9H graded-confidence-decline); added biomechanical-derivation references in 9F ([M100] ISO/TS 15066, [M101] IEC 60601-2-37) as derivation-only sources, not compliance claims; relocated the cross-links and carry-forwards to `pipeline_design_notes.md` §7; replaced all temporary lock-ID terminology with archive-safe descriptive provenance (e.g., "project-defined Aim-1 latency-scope resolution") so the claim bank reads as self-contained after the locks are archived.

**Step C — Reconcile cross-document conflicts.** ✅ Done 2026-05-22. **T1 (Aim-1 latency scope)** resolved in favor of the Aim-1 sensor-to-formed-signal leg: `testing_workstream_design.md` Aim-1 latency row, §D1.2, and §D3 keystone item rewritten so Aim 1 measures from the frame-grabber output boundary to the formed runtime signal, and Aim 2 inherits the actuator / control-execution leg as the robotic-loop extension. **T2 sweep:** (i) cyclic-handling × latency clarified — phase-gating wait counts inside the Aim-1 envelope, decomposition introduces no gating-wait term; (ii) signal-stability vs. graded-degradation already separated as distinct Aim-1 primary endpoints — documented non-issue; (iii) Aim-1 force-as-validity-condition discipline added to §B Aim 1 (force-control behavior → Aim 2, force-safety endpoint → Aim 3); (iv) runtime signal class committed to deep-learning view-adequacy (architecture / model / vendor remain uncommitted) in the Stage × dimension matrix and the bracketed method-neutral note. Claim bank, testing-workstream design, and locks now agree on what Aim 1 measures, what is deferred, and what belongs to Aim 2 / Aim 3.

**Step D — Clean up.** ✅ Done 2026-05-22. Moved the four pending-archive files to `99_archive/raw_dumps/5-21/`. Before the move, confirmed coverage of the locks' "Open questions → testing-methodology workstream" section: most items were already represented in `testing_workstream_design.md` §0/§A/§B/§C/§D1–§D4 and `claim_bank.md` §9; the granular per-endpoint sub-items not captured at sub-item granularity were migrated to a new `testing_workstream_design.md` §D5. Surviving documents had their references to the archived paths removed or generalized (no archive-path redirects).

**Step E — Build the Aim-1 pipeline.** Author `aim_1/steps/` infra + step cards per `pipeline_design_notes.md` §3, write the Aim-1 per-aim notes (largely assembled from the locks + testing workstream), then run the pipeline.

**Step F — Repeat for Aims 2 and 3**, with a cross-aim consistency check after each Step 10.

**Later — Innovation**, after the Approach aims are drafted.

## 4. Todo list

**Blocking the Aim-1 build:**
- [x] **T1 — Reconcile Aim-1 latency scope.** *(Step C — done 2026-05-22.)* Resolved in favor of Aim-1 sensor-to-formed-signal leg; actuator / control-execution leg inherited by Aim 2 as the robotic-loop extension. `testing_workstream_design.md` Aim-1 latency row, §D1.2 latency-boundary placement, and §D3 keystone item rewritten accordingly; claim bank 9C already carries the two-layer framing.
- [x] **T2 — Sweep for other locks ↔ testing-workstream conflicts.** *(Step C — done 2026-05-22.)* Four sub-items: cyclic-handling × latency clarified (phase-gating wait counts inside the Aim-1 envelope; decomposition introduces no gating-wait term); signal-stability vs. graded-degradation already correctly separated — non-issue; Aim-1 force-as-validity-condition discipline added (force-control → Aim 2, force-safety → Aim 3); runtime signal class committed to deep-learning view-adequacy (architecture / model / vendor open).
- [x] **T3 — Fold operationalization answers into the claim bank** (readiness updates + 2 new endpoint claims + force refs). *(Step B — done 2026-05-22)*
- [x] **T4 — Relocate the locks' design-rationale** before archiving the locks. *(Step B — done 2026-05-22; cross-links + carry-forwards now in `pipeline_design_notes.md` §7)*
- [ ] **T5 — Resolve the testing-workstream §D open questions** to heavy-step depth (per-endpoint methods: signal-stability cyclic-separation, graded-degradation induction levels, latency timestamping instrumentation, force-bound sensing choice). *(Gate 2)*
- [ ] **T6 — Author `aim_1/steps/` infra + 10 step cards** per `pipeline_design_notes.md`. *(Step E)*
- [ ] **T7 — Write the Aim-1 per-aim notes** (Tier-3), assembled from the locks + testing workstream. *(Step E)*

**Housekeeping:**
- [x] **T8 — Archive spent files** to `99_archive/raw_dumps/5-21/`. *(Step D — done 2026-05-22; the four files now live under `99_archive/raw_dumps/5-21/`)*
- [ ] **T9 — Add reference [6] to `05_bibliography`** (flagged TODO in `specific_aims.md`).

## 5. Readiness gates — all must close before the Aim-1 pipeline build starts

| # | Gate | Status |
|---|---|---|
| 1 | Endpoint operationalization locked | ✅ (resolved decisions live in `claim_bank.md` §9 with archive-safe descriptive provenance; original locks archived to `99_archive/raw_dumps/5-21/` as part of Step D) |
| 2 | Testing substrate resolved to heavy-step depth | ⚠️ Design done; §D open questions remain (T5) |
| 3 | Claim bank reflects the operationalization answers | ✅ (T3 — done 2026-05-22) |
| 4 | Cross-document conflicts reconciled | ✅ (T1, T2 — Step C done 2026-05-22) |
| 5 | Pipeline design captured | ✅ (`pipeline_design_notes.md`) |
| 6 | Folder in authoritative state (spent files archived) | ✅ (T8 — Step D done 2026-05-22) |

None of the work that closes these gates is wasted — it is the heavy step's input layer.

**Step D archival note (2026-05-22, done).** The four pending-archive files were moved (byte-unchanged) to `99_archive/raw_dumps/5-21/`. Coverage of the locks' "Open questions → testing-methodology workstream" section was confirmed in `testing_workstream_design.md` §0/§A/§B/§C/§D1–§D4 and `claim_bank.md` §9 before the move; the granular per-endpoint sub-items that were not captured at sub-item granularity elsewhere were migrated to a new `testing_workstream_design.md` §D5. References to the archived paths in surviving documents were removed or generalized rather than redirected to archive paths.

## 6. Key decisions on record

- **Aim 1 drafted first** — dependency order (it produces the signal Aims 2–3 consume) and Innovation reads better after Approach is specified.
- **Scaffold-first**, mirroring B&S.
- **Full 10-step pipeline mirror** per aim (not a lighter process).
- **One pipeline per aim**, each self-contained, with a cross-aim consistency check after each.
- **Claim bank is the canonical home** for operationalization answers; the standalone locks/ledger docs have been folded in and archived.
- **One image-quality signal carried unchanged across all five validation stages** (`testing_workstream_design.md`); no human subjects in Aims 1–2.

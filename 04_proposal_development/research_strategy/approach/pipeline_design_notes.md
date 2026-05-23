# Approach Pipeline — Design Notes (B&S Autopsy + Aim Pipeline Skeleton)

**File:** `04_proposal_development/research_strategy/approach/pipeline_design_notes.md`

**Role:** Durable record of *how to build the per-aim drafting pipeline*, distilled from a forensic autopsy of the completed Background & Significance (B&S) pipeline. It captures the B&S architecture, the operational principles that made it work, the proposed Aim-1 step skeleton, and what carries over versus what must be adapted. It exists so the pipeline-building knowledge is not lost between sessions.

**This document is:** a build-reference and design rationale. **This document is not:** the pipeline itself (that becomes `aim_N/steps/` + `aim_N/outputs/`), a craft guide (that is `understanding_the_approach_section.md`), or a project-state tracker (that is `README.md`).

**The live template is on disk.** The B&S pipeline at `../background_and_significance/steps/` and `../background_and_significance/outputs/` is the working reference implementation. This file says what to copy, what to change, and why — it does not re-transcribe those files. When building, open the B&S originals alongside.

**Date:** 2026-05-22.

---

## 1. The B&S pipeline is a four-layer object

Mirror all four layers for each aim.

| Layer | What it is | B&S instance | Aim-1 status |
|---|---|---|---|
| **1. Conceptual guide** | The "physics" of the section; genre-general craft + a quarantined project-tailored tail | `understanding_background_and_significance.md` (§§1–13; project notes in §11) | ✅ Exists: `understanding_the_approach_section.md` (§§1–14; project notes in §14) |
| **2. Step pipeline** | The operating system: infra files + ordered step cards | `steps/` — `README.md`, `AGENT_BOOTSTRAP.md`, `EVIDENCE_PROTOCOL.md`, `step_1..10.md` | ❌ To author in `aim_1/steps/` |
| **3. Output artifacts** | One per step, escalating depth, deliberately asymmetric in size | `outputs/step_1..10_*.md` | ❌ Produced by running the pipeline |
| **4. Meta layer** | Mid-pipeline forensic autopsy + the lifted working draft | `mid_pipeline_autopsy.md`, `bs_working_draft.md` | ❌ Produced mid-build |

---

## 2. Why the B&S pipeline worked (principles to preserve)

1. **Evidence-first, architecture-second load balancing.** One heavy step (B&S Step 4, ~54 KB) carries *all* fresh evidence descents so the drafting steps only *lift*. If drafting needs a new descent, that is a defect routed back to the heavy step, not patched in place.
2. **Linear pipeline with explicit loopback rules.** Argument-shape failures route back to argument steps; discipline failures route back to evidence/architecture steps; surface failures stay put. *"Do not patch a structural problem in place; the funnel will leak elsewhere."*
3. **Three-layer audit separation.** Audit argument structure first (Step 7) → run discipline passes (Step 8: scope/comparator/citation) → compress last (Step 9). Compressing before auditing locks in defects.
4. **Tiered file loading.** Tier 1 always-load; Tier 2 evidence-step additions; Tier 3 on-demand; Tier 4 never pre-load. Stops context drowning.
5. **The Q1–Q7 evidence decision tree.** Every claim/cite/number routes through a fixed lookup order with five terminal outcomes (cite/revise/cut/log/flag). Converts "should I cite this?" from intuition to a checkable trace.
6. **Sub-agent gate.** Default inline; delegate to Explore only when work balloons (multi-file scans, batched verification). The pipeline budgets its own context.
7. **Per-step drift warnings.** Each step card names which drift modes to police, so the same drift catalog is checked from multiple angles.
8. **Self-documenting revision.** Every evidence-touching step leaves a trace in a draft log. This is what made the autopsy possible — it had a forensic trail to read.

---

## 3. Proposed Aim-1 step skeleton (full 10-step mirror)

Numbers illustrative; the heavy step will be larger than B&S Step 4 because Approach commits operationally, not just citationally.

| Step | Job | Aim-1-specific notes |
|---|---|---|
| 1 | Working brief | Page target (~2 pp, ~1,000–1,400 words; lower if a figure), bib share, the prediction Aim 1 tests, dependency contract with Aims 2/3, scope guardrails applied to Approach |
| 2 | Prediction-and-endpoint lock | The prediction (verbatim from `central_hypothesis.md`), primary + secondary endpoints with operational definitions, the comparator that would falsify, the Aim-2/3 dependency. **Locked verbatim downstream — this is the barrier-sentence analog.** |
| 3 | Aim-anatomy map + comparator/fallback skeleton | 5-move map (Rationale / Design&Methods / Expected Outcomes / Potential Problems & Alternatives / Rigor) + comparator-condition table + named failure modes with fallback sketches |
| 4 | **Heavy step** — methods evidence + endpoint operationalization + citation budget | Methods substrate descents (`03_literature/04_methods_and_control`, `07_methods_extraction`, `08_hardware_and_system_architecture`), staged-validation logic (`05_validation_models`), comparator fairness vs. `06_competitors_and_prior_systems`. **Largest artifact; build a self-revision pass *inside* it.** Consumes the operationalization answers + testing workstream as inputs. |
| 5 | Paragraph architecture + figure placement + load-bearing sentences | Per-move topic sentences and word budgets; figure decision (control-loop vs. methods vs. none); 10–15 sentences that survive into the draft |
| — | **Mid-pipeline autopsy** (Step 5/6 boundary) | Forensic critique modeled on `../background_and_significance/mid_pipeline_autopsy.md`. Catch structural defects before drafting. |
| 6 | Draft v0 + draft log | First prose at 120–130% of target; draft log captures unresolved cites, guardrail flags, parked-for-Innovation material, Aim-2/3 dependency notes |
| 7 | Aim-discipline audit + Draft v1 | Run the Approach guide §11 discipline tests; argument-shape audit *before* style |
| 8 | Border/comparator/citation discipline + Draft v2 | Three orthogonal passes: Border (vs. B&S/Innovation/Aims), Comparator (fairness + isolation), Citation (Q7 fidelity + Use-in: approach tags) |
| 9 | Compression + near-final + checklist | Cut in Approach-specific order (see §5); run the Approach guide §12 sub-checklists line-by-line |
| 10 | Spoken card + objection list + handoff + **Aim-1→Aim-2/3 interface spec** | **Four artifacts** — one more than B&S, because Aim 1 feeds Aims 2/3 (latency envelope, stability metric, graded-confidence behavior the later aims consume) |

### Infrastructure files to author in `aim_1/steps/`
- `README.md` — pipeline index, cross-reference convention into the Approach guide (§N / Drift N / Test N), the loopback table re-derived for Approach moves, consistency checks.
- `AGENT_BOOTSTRAP.md` — Tier 1: Approach guide + Aims page + `central_hypothesis.md` + `scope_and_non_goals.md` + Aim-1 working brief. Tier 2: claim bank + the four methods/validation/competitors/architecture corpora + **the operationalization answers (now in the claim bank)** + `testing_workstream_design.md`. Tier 3: B&S handoff card.
- `EVIDENCE_PROTOCOL.md` — Q1–Q7 with lookup order shifted to the methods corpora, plus two Approach-specific verifications: operational-level fidelity (does the source describe the method at the operational level the draft claims?) and comparator fairness.

---

## 4. Carry-over vs. adapt vs. don't-transfer

**Carry over unchanged:** the four-layer object model; the three infra-file shapes; the 6-block step-card template (Purpose / Inputs / Task / Output Artifact / Done Criteria / Drift warnings); tiered loading; the Q1–Q7 tree; loopback rules; three-layer audit separation; the mid-pipeline autopsy practice.

**Adapt:**
- **Evidence protocol** — lookup order moves to the methods/validation/architecture corpora; add operational-level and comparator-fairness verification dimensions (fold into Q7 or add Q8/Q9).
- **Heavy step content** — methods + endpoint operationalization + comparator + fallback, not evidence bins alone. Larger than B&S Step 4.
- **The canonical anchor** — B&S locked one barrier sentence across all steps; Aim 1 locks the prediction + primary endpoint + falsifying comparator + Aim-2/3 dependency contract.
- **Drift/test catalog** — use the Approach guide's §10 drift modes and §11 discipline tests, not the B&S §6/§7 set.
- **Step-10 handoff** — gains a 4th artifact (Aim-1→Aim-2/3 interface spec).
- **Compression cut order** — Approach-specific: (1) re-arguing the field gap [B&S creep], (2) novelty claims [Innovation creep], (3) aim-title restatement [Aims creep], (4) gadget-catalog component prose, (5) boilerplate problems paragraphs, (6) generic stats language.

**Do NOT transfer (transfers misleadingly):**
- The **"funnel narrows monotonically"** metaphor — Aim 1's center of mass is Methods, not a barrier. The discipline is *traceability* (endpoint→prediction, comparator→isolated effect), not narrowing.
- The **4-vs-5-paragraph variant** decision — Approach instead has figure-yes/no and shared-preamble-vs-distributed-setup decisions.
- The **establishing-vs-positioning citation taxonomy** — Approach cites anchor instrumentation precedent, endpoint operationalization, failure-mode plausibility, and fallback feasibility; write the taxonomy fresh.

---

## 5. Inherited risk lessons (bake into the Aim-1 pipeline before building)

1. **Self-correction lands one or two steps late.** B&S defects originated in Steps 1/3/4 but were caught in Step 5. *Mitigation:* every step's Done Criteria ends with "run each output element against the Approach §10 drift catalog and §11 discipline tests."
2. **The heavy step is a single point of failure.** *Mitigation:* build a self-revision pass *inside* the heavy step with its own audit trail; do not rely on Step 7 to catch a structural error in a 70+ KB artifact.
3. **Asymmetric load-balancing is intentional.** Do not equalize step sizes. The descent step is meant to dwarf the audit/compression steps.
4. **Hypothesis centering works because the anchor is verbatim.** The single most reassuring B&S finding: the barrier sentence was identical across Steps 2/3/5. Lock the Aim-1 anchor (§3, Step 2) the same way.

---

## 6. Cross-aim concerns

- **One pipeline per aim** (per `README.md` roadmap), each self-contained. Add a cross-aim consistency check after each aim's Step 10 that verifies the dependency interfaces hold.
- **Shared reference layer** (platform, phantom, view-adequacy model, diagnostic-quality definition, staged-validation logic) lives in the Approach guide §14 and `testing_workstream_design.md`. The per-aim pipelines *reference* it; they do not redefine it.

---

## 7. Aim-1 endpoint connective reasoning (relocated from the decision locks)

The claim bank holds the *answers* (S1→9G, G1→9H, L1→9C, F1→9F, M1→9B); this file holds the *connective design reasoning* — the cross-links and carry-forwards that do not fit a claim-bank row. Relocated here in Step B (T4) from the Aim-1 operationalization decision locks ahead of those locks' archival in Step D.

### 7.1 Cross-links (how the four measured endpoints interlock)

- **S1 ↔ L1 — one curve, two coordinates.** Temporal aggregation is the shared axis (inference rate a second lever): as aggregation grows, dispersion (S1) falls and delay (L1) rises. The locus of (latency, stability) points **is** the Aim-1 deliverable — the latency-and-stability operating envelope.
- **S1 ↔ G1 — spread vs. location.** Same windowed, cyclic-accounted signal; S1 reads its dispersion at a fixed condition, G1 reads its central tendency across varied conditions.
- **Cyclic inheritance.** G1 inherits S1's cyclic-accounted signal. L1 conditionally inherits S1's cyclic handling: if phase-gating is chosen, the gating wait counts inside sensor-to-formed-signal latency.
- **F1 ↔ G1 / S1.** F1 caps the upper force/pressure envelope; G1 may use *reduced* force as its degradation lever (the two meet at the interface). G2's most-concentrated induction geometry sets the worst-case contact area driving F1's force cap. Contact force is also a coupling determinant → it sits within S1's "held-constant conditions"; force-trace logging is a validity condition on S1/G1/L1.
- **M1 ↔ S1/G1/L1.** The four measured endpoints *are* M1's deferred architecture-selection criterion. M1 is a principled deferral, not a punt.

### 7.2 Recurring carry-forwards (constraints the heavy step must honor)

1. **No testing methods locked inside any endpoint.** Definitions only; substrate, hardware, instrumentation, protocols, and specific numeric values go to the testing-methodology workstream.
2. **Force-trace logging is a validity condition** on S1/G1/L1, not optional QC — the workstream must specify recording, time-alignment with signal data, and filtering of non-representative-regime samples.
3. **Cyclic-handling choice is preserved at the heavy step** and propagates: decomposition → no L1 latency term; phase-gating → gating wait counts in L1.
4. **Single vs. multiple candidate DL architectures** in Aim 1 is a testing-methodology decision; M1 only forbids committing one as *the answer* in the proposal.

### 7.3 Scope note

Only the cross-links and carry-forwards above were relocated in Step B. The per-endpoint open methods deferred to heavy-step depth (cyclic-separation specifics, graded-degradation induction levels, latency timestamping, force-bound enforcement choice, envelope traversal design) live in `testing_workstream_design.md` §D5; cross-document conflict resolution from Step C is reflected throughout `testing_workstream_design.md` §B Aim 1 and §D1.2.

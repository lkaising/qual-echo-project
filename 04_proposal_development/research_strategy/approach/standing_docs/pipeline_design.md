# Pipeline Design — Cross-Aim Reference for the Per-Aim Drafting Pipelines

**File:** `04_proposal_development/research_strategy/approach/standing_docs/pipeline_design.md`

**Role:** The standing cross-aim reference for the per-aim Approach drafting pipelines. Defines the four-layer pipeline object, the operating principles each pipeline preserves, the step skeleton each aim instantiates, the per-aim decision slots, the risk lessons each pipeline must bake in, and the cross-aim concerns that govern multiple aims at once.

**This document is:** a build-reference and design rationale for the per-aim pipelines. **This document is not:** the pipeline itself (each aim's pipeline lives in `aim_N/steps/` + `aim_N/outputs/`), a craft guide (that is `understanding_the_approach_section.md`), or a project-state tracker (that is `README.md`). The doc is self-contained — readers do not need to open any prior pipeline to use it.

**Date:** 2026-05-23.

---

## 1. The pipeline is a four-layer object

Each aim's drafting pipeline is a four-layer object. All four layers are required.

| Layer | What it is | Artifact surface |
|---|---|---|
| **1. Conceptual guide** | The "physics" of the section: genre-general craft plus project-tailored notes | The standing Approach guide (`understanding_the_approach_section.md`) |
| **2. Step pipeline** | The operating system: infrastructure files + ordered step cards that run the drafting workflow | `aim_N/steps/` |
| **3. Output artifacts** | One artifact per step, escalating depth, deliberately asymmetric in size | `aim_N/outputs/` |
| **4. Meta layer** | Mid-pipeline forensic audit + lifted working draft + handoff artifacts | Co-located with `aim_N/steps/` and `aim_N/outputs/` |

---

## 2. Operating principles to preserve

Cross-aim invariants. They shape every per-aim pipeline; they are stated as rules of the operating system, not as observations of any one instance.

1. **Evidence-first, architecture-second load balancing.** One heavy step carries *all* fresh evidence descents so the drafting steps only *lift*. If drafting needs a new descent, that is a defect routed back to the heavy step, not patched in place.
2. **Linear pipeline with explicit loopback rules.** Argument-shape failures route back to the argument steps; discipline failures route back to evidence/architecture steps; surface failures stay put. *Do not patch a structural problem in place; the funnel will leak elsewhere.*
3. **Three-layer audit separation.** Audit argument structure first → run discipline passes (scope/comparator/citation) → compress last. Compressing before auditing locks in defects.
4. **Tiered file loading.** Tier 1 always-load; Tier 2 evidence-step additions; Tier 3 on-demand; Tier 4 never pre-load. Stops context drowning.
5. **The evidence decision tree.** Every claim, cite, and number routes through a fixed lookup order with terminal outcomes (cite / revise / cut / log / flag). Converts "should I cite this?" from intuition to a checkable trace.
6. **Sub-agent gate.** Default inline; delegate to a sub-agent only when work balloons (multi-file scans, batched verification). The pipeline budgets its own context.
7. **Per-step drift warnings.** Each step card names which drift modes to police, so the same drift catalog is checked from multiple angles.
8. **Self-documenting revision.** Every evidence-touching step leaves a trace in a draft log. The forensic trail is what makes mid-pipeline audit possible.

---

## 3. Step skeleton and infrastructure files

Nine steps. The skeleton is invariant across aims; the *Per-aim decision slot* column names where each aim makes a local call.

| Step | Job | Per-aim decision slot |
|---|---|---|
| 1 | **Working brief** — page target, bib share, the prediction the aim tests, dependency contract with sibling aims, scope guardrails applied to Approach | Page target, prediction-equivalent statement, sibling-aim dependency contract |
| 2 | **Canonical anchor lock** — the verbatim sentence(s) locked downstream; reproduced character-for-character in every later step | Which sentence(s) constitute the anchor (the aim's barrier analog) |
| 3 | **Aim-anatomy map + comparator/fallback skeleton** — the 5-move map (Rationale / Design&Methods / Expected Outcomes / Potential Problems & Alternatives / Rigor); comparator-condition table; named failure modes with fallback sketches | Comparator set, fallback shapes |
| 4 | **Heavy step** — all fresh evidence descents (methods, validation, comparators, architecture) + endpoint operationalization + citation budget. Largest artifact; build a self-revision pass *inside* it | Which evidence corpora the heavy step descends into; what is operationalized at what depth |
| 5 | **Paragraph architecture + figure placement + load-bearing sentences** — per-move topic sentences and word budgets; figure decision; 10–15 sentences that survive into the draft | Figure decision (yes/no, which), paragraph variant choice |
| — | **Mid-pipeline autopsy** (between Steps 5 and 6) — forensic critique catches structural defects before drafting. Routes detected defects back to their originating step under the §2.2 loopback rules | Whether the autopsy surfaces defects requiring loopback |
| 6 | **Draft v0 + draft log** — first prose at 120–130% of target; draft log captures unresolved cites, guardrail flags, parked material, sibling-aim dependency notes | What is parked vs. surfaced in the draft log |
| 7 | **Audit-and-revision** — two named sub-passes, in order: (i) **argument-shape audit** against the Approach-guide discipline tests; (ii) **discipline passes** — border (vs. sibling sections), comparator (fairness + isolation), citation (decision-tree fidelity), prose-craft (against `04_proposal_development/quality_writing_guide.md`). Single output: post-audit revised draft | Which discipline passes apply; what comparator-fairness verification is required |
| 8 | **Compression + final checklist** — cut in the Approach-specific order; run the Approach-guide sub-checklists line-by-line | The aim-specific compression cut order |
| 9 | **Terminal handoff bundle** — spoken card; objection list; handoff to next aim or to Innovation; cross-aim interface spec where applicable | How many handoff artifacts; which interface specs to produce |

### Infrastructure files (per aim)

Each `aim_N/steps/` folder contains three infrastructure files alongside the numbered step cards. These files are not optional; they are what make the step cards runnable by a fresh agent without reopening the pipeline-design document.
- **`README.md`** — The local operating index for the aim's pipeline. It must define the folder's purpose, state that step cards are task cards rather than draft prose, name the output path and file-naming convention, list the step sequence with each step's output artifact, define the cross-reference convention into the Approach guide, identify which steps invoke the evidence protocol, state loopback rules, and list final consistency checks.
- **`AGENT_BOOTSTRAP.md`** — The context-loading and execution contract for any fresh agent running one step. It must define the agent's role, the required Tier 1 always-load files, the Tier 2 additions for evidence-heavy steps, Tier 3 on-demand resources, Tier 4 never-preload material, the prior-step artifact loading rule, the first-run/missing-output rule, output discipline, and the loopback reminder.
- **`EVIDENCE_PROTOCOL.md`** — The aim-specific evidence decision system. It must define when the protocol fires, which steps invoke it, the lookup order through claim bank / bibliography / literature corpora, terminal outcomes, fidelity checks, handling of stale or unsupported claims, sub-agent delegation thresholds, and the required draft-log trace for every evidence descent. Each aim may add verification dimensions required by its methods burden, such as operational-level fidelity, comparator fairness, endpoint-definition fidelity, or fallback-feasibility support.

---

## 4. Per-aim decision slots

The skeleton is invariant; instantiation varies by aim. The slots below are where each aim makes its local calls.

- **Heavy-step center of mass.** What content the heavy step descends into. Determined by where the aim's epistemic load sits — field-corpus synthesis, methods substrate plus endpoint operationalization, perturbation-and-recovery characterization, etc. The heavy step is larger when the aim commits *operationally*, not only citationally.
- **Canonical anchor identity.** Which sentence(s) are locked verbatim in Step 2 and reproduced identically downstream. The anchor's *content* varies by aim (field-gap barrier; prediction + primary endpoint + falsifying comparator + dependency contract; maintenance-and-recovery falsifier; etc.); the *discipline* — verbatim, identical across every downstream step — is invariant.
- **Drift catalog selection.** Which subset of the Approach-guide drift modes the pipeline polices at each step. The Approach guide names the modes; the per-aim pipeline names which apply where.
- **Handoff artifact set.** Which terminal-step artifacts the aim produces. Always includes the spoken card and the objection list. May additionally include a cross-aim interface spec when the aim feeds another aim's pipeline.
- **Compression cut order.** Approach-specific cut priorities applied in Step 8. The order varies by aim because the genre-creep modes differ — re-arguing the field gap, novelty claims, aim-title restatement, gadget-catalog component prose, boilerplate problems paragraphs, generic stats language are all candidates, and their relative priority depends on which the aim is most prone to.

Two cross-cutting cautions:

- A rhetorical scaffold that fits one aim's argument shape (e.g., a monotonically-narrowing funnel) may not fit another aim whose discipline is *traceability* rather than narrowing. Do not transfer rhetorical scaffolding wholesale across aims.
- A citation taxonomy that fits one aim's evidence base may not fit another's. Each aim writes its citation taxonomy fresh against the corpora it consumes.

---

## 5. Risk lessons and mitigations

Four lessons every per-aim pipeline bakes in at build time.

1. **Self-correction tends to land one or two steps late.** Defects originating in early steps are often caught in middle steps, after downstream work has compounded. *Mitigation:* every step's Done Criteria ends with "run each output element against the Approach-guide drift catalog and discipline tests." Each step also names the drift modes it polices.
2. **The heavy step is a single point of failure.** A large heavy-step artifact with a structural defect poisons the entire downstream pipeline. *Mitigation:* build a self-revision pass *inside* the heavy step with its own audit trail. Do not rely on Step 7 to catch a structural error in the heavy artifact.
3. **Asymmetric load-balancing is intentional.** Do not equalize step sizes. The descent step is meant to dwarf the audit and compression steps. Equalizing forces the heavy step to either skimp on descent or absorb work that belongs in audit or compression.
4. **Verbatim canonical anchors work because they are verbatim.** The anchor's load-bearing job is to be identical across steps. *Mitigation:* lock the canonical anchor in Step 2 and reproduce it character-for-character in every downstream step. Paraphrased reproduction defeats the purpose.

---

## 6. Cross-aim concerns

One pipeline per aim, each self-contained. After each aim's Step 9, run a cross-aim consistency check that verifies the dependency interfaces hold — latency envelope, stability metric, graded-confidence behavior, force-safety inheritance, or whatever the downstream aim consumes from the upstream one.

The shared reference layer — platform, phantom, view-adequacy model, diagnostic-quality definition, staged-validation logic, cross-aim consistency commitments — lives in `understanding_the_approach_section.md` §14 and `testing_workstream_design.md`. The per-aim pipelines *reference* these documents; they do not redefine them per-aim. Inconsistency between a per-aim instantiation and the shared reference layer is a defect routed back to the relevant cross-aim doc, not patched per-aim.

# Approach Section — Buildout Plan

**File:** `04_proposal_development/research_strategy/approach/approach_buildout_plan.md`

**Role:** A living planning record for how the Approach subsection of the Research Strategy will be built. It documents the decisions reached in the planning session, the file/folder structure agreed on, and — just as importantly — what is *not yet* decided. It is a planning note, not a craft guide and not a draft. The craft guide is `understanding_the_approach_section.md` (planned, not yet written); the drafts live in the per-aim folders (not yet created).

**Status legend used throughout:**

- **[Decided]** — agreed in session; safe to build against.
- **[Proposed]** — put forward but not yet ratified; revisit before building.
- **[Open]** — explicitly not worked out yet; further work needed.

---

## 1. Top-level direction

- **[Decided] The next section to write is Approach, Aim 1 — not Innovation.** Two reasons: (1) dependency order — Aim 1 establishes the control-relevant image-quality feedback signal that Aims 2 and 3 consume (`specific_aims/specific_aims.md`); (2) Innovation is better written *after* Approach, because its job is to state what is distinctive about the approach, which cannot be stated crisply until the approach is specified.
- **[Decided] Innovation is deferred** until after the Approach aims are drafted.
- **[Decided] Approach is built scaffold-first** (the same way B&S was): write the craft/understanding guide before drafting any prose.
- **[Context] The evidence base for Approach already exists.** The methods, validation, hardware, and architecture syntheses (`03_literature/04_methods_and_control`, `05_validation_models`, `07_methods_extraction`, `08_hardware_and_system_architecture`) are written and feed Approach. No new literature synthesis is a precondition for drafting.

---

## 2. Folder and file structure

The approach folder gets one child folder per aim. The shared craft guide sits at the base; each aim owns its own notes, steps, and outputs.

```
approach/
  approach_buildout_plan.md              ← this file (planning record)
  understanding_the_approach_section.md  ← [Open content] general craft guide + project-wide notes at bottom
  aim_1/
    [aim-1 project-tailored notes]        ← [Open content]
    steps/                                ← [Open content]
    outputs/                              ← [Open content]
  aim_2/   (same shape as aim_1)
  aim_3/   (same shape as aim_1)
```

- **[Decided]** One child folder per aim (`aim_1/`, `aim_2/`, `aim_3/`).
- **[Decided]** `understanding_the_approach_section.md` lives at the **base** of the approach folder.
- **[Decided]** `steps/` and `outputs/` live **inside each aim folder**, not at the base. Each aim is its own self-contained drafting unit.
- **[Open]** Exact filenames for the per-aim notes files and the internal layout of `steps/` and `outputs/` are not finalized.
- **[Decided] No separate project-wide notes file.** A standalone Tier-2 file was considered and rejected as unneeded complexity; the project-wide shared notes live at the bottom of the master craft guide instead (see §3 and §4).

---

## 3. Content model: three tiers, two homes

Content is separated by scope. There are three tiers of content but only two physical homes for it.

| Tier | Scope | Lives in | Status |
|---|---|---|---|
| **Tier 1 — general craft** | How an Approach section / aim works as a genre; reusable, not specific to this project | Body of `understanding_the_approach_section.md` | [Decided: home] / [Open: content] |
| **Tier 2 — project-wide shared facts** | Project-specific but shared across all three aims | Final, clearly-marked section at the **bottom** of `understanding_the_approach_section.md` | [Decided: home] / [Proposed: content list] |
| **Tier 3 — per-aim specifics** | Specific to a single aim | That aim's folder (`aim_N/`) notes | [Decided: home] / [Open: content] |

- **[Decided]** This mirrors the B&S precedent exactly: in `understanding_background_and_significance.md`, §§1–10/12/13 are general craft and only §11 ("Project-Tailored Notes for the Closed-Loop TTE Proposal") is project-specific, sitting at the end.
- **[Decided]** The dividing line for project content: **shared-across-aims facts** go at the bottom of the master doc; **this-aim-only specifics** go in that aim's folder. This keeps each aim folder lean and avoids restating the platform/phantom/model three times.
- **[Decided]** The Tier-2 section must be unmistakably marked (its own heading + a horizontal rule above it), so the general craft above stays cleanly reusable — strip the tail and the guide is genre-general.

---

## 4. The master craft guide — `understanding_the_approach_section.md`

- **[Decided] It stays generalizable.** It is a guide to *how an Approach section / aim works*, not "how to write the Approach for my closed-loop TTE proposal." The bulk is reusable craft; project specifics are quarantined to the final section only.
- **[Decided] It pairs with, does not duplicate,** the B&S understanding guide and `specific_aims/specific_aims_guide.md` — sibling documents that cross-reference shared concepts (e.g., the substitution test, the eight scope guardrails) rather than re-explaining them.
- **[Decided] It encodes the logic, not a step pipeline.** Whether the aims later get a step pipeline (like the B&S `steps/` folder) is a separate decision (see §6).

### Proposed section skeleton

**[Proposed]** — the section list below was drafted in session but not ratified. The final section (project-wide notes) replaces what would have been a B&S-style §11.

| # | Section | Notes |
|---|---|---|
| 1 | What the Approach section is for | B&S earns the right to propose; Approach executes. Unit of argument = the per-aim experiment. |
| 2 | The aim anatomy | See §5 below. |
| 3 | The Approach architecture (≈6 pages) | Shared setup + 3 aims; page/figure budget. |
| 4 | Hypothesis-to-endpoint logic | Every aim tests a named prediction; every endpoint maps to a prediction. |
| 5 | Comparator & baseline discipline | Isolating the integration effect. |
| 6 | Potential Problems & Alternatives | The move that most separates strong vs. weak feasibility scores. |
| 7 | Border discipline | Approach vs. B&S / Innovation / Aims. |
| 8 | Rigor, trials, and stats posture | At qualifier level, not clinical-trial level. |
| 9 | Figures discipline | Control-loop, experimental-design, phantom/disturbance diagrams. |
| 10 | Drift & failure modes | Gadget-build, milestone-not-experiment, missing fallbacks, validation-jump, endpoint overclaim, scope creep. |
| 11 | Discipline tests + final checklist | Self-audit analog of B&S §6/§12; kept general. |
| 12 | The core rule | One-line formulation. |
| — | **Project-Tailored Notes for the Closed-Loop TTE Proposal** | Tier-2 shared notes; clearly marked; at the bottom. |

### Proposed Tier-2 (project-wide) content set

**[Proposed]** — candidate contents for the bottom project-notes section, all shared across aims: the robot platform, the phantom, the view-adequacy model, the definition of "diagnostic quality," the staged-validation logic, the eight scope guardrails as they apply to Approach, the three-view discipline, the platform-as-vehicle framing, and a literature-folder→Approach map. The exact list is not finalized.

---

## 5. The per-aim structure (aim anatomy)

- **[Proposed] Aim anatomy:** Rationale → Design/Methods → Expected Outcomes → Potential Problems & Alternatives → Rigor. This is the Approach analog of the B&S "five moves." Proposed in session; not yet ratified as canonical.
- **[Decided] Each aim folder will contain** per-aim notes + `steps/` + `outputs/`.
- **[Open] The content of the per-aim notes is not planned** for any of the three aims. Further work needed.

---

## 6. Steps and outputs (the per-aim pipeline)

- **[Decided]** Each aim folder will have `steps/` and `outputs/` subfolders.
- **[Open] The pipeline itself is not designed.** For reference, the B&S pipeline used a 10-step sequence plus `AGENT_BOOTSTRAP.md`, `EVIDENCE_PROTOCOL.md`, and a `README.md`. Whether the Approach aims mirror that, use a different step count, or use a lighter process is undecided. No step or output plans exist for any aim yet. Further work needed.

---

## 7. Aim 1 — what is known vs. open

**Known / decided:**

- **[Decided] Aim 1's job** (from `specific_aims/specific_aims.md`): establish a control-relevant image-quality feedback signal for runtime TTE acquisition — characterize a view-adequacy model as a low-latency, stable control signal rather than an offline classifier.
- **[Decided] Aim 1 endpoints** (from the Aims page): primary = end-to-end latency, signal stability, graded confidence decline during controlled coupling loss; secondary = agreement with offline expert-rated view adequacy.
- **[Decided] Length target:** ~2 pages, roughly 1,000–1,400 words. Lower end (~1,000–1,100) if a figure is included; higher end if not. (For calibration, the finished B&S near-final draft is ~1,073 words for ~2 pages.)
- **[Proposed] The closed-loop / system concept figure likely belongs in Approach** (Aim 1 or the shared setup), since the B&S guide routes system/control-loop figures out of B&S. A figure in Aim 1 is what pushes it toward the lower word band.

**Open:**

- **[Open] Aim 1 notes content** — not planned.
- **[Open] Aim 1 internal outline** — beyond the proposed generic aim anatomy (§5), not specified.

---

## 8. Shared setup / preamble

- **[Decided] The reference-layer facts** (platform, phantom, view-adequacy model, "diagnostic-quality" definition) live in the Tier-2 notes at the bottom of the master craft guide.
- **[Open] Whether the proposal prose carries a standalone shared preamble** (before Aim 1) **or distributes that setup inside each aim** is deferred — to be decided while drafting Aim 1. The reference notes inform this; the prose placement is the open part.

---

## 9. Consolidated list of open items

Everything not yet worked out, in one place:

1. **[Open]** Content of `understanding_the_approach_section.md` (skeleton proposed in §4, not ratified).
2. **[Open]** Final content list of the Tier-2 project-wide notes (candidates proposed in §4).
3. **[Open]** Ratification of the aim anatomy (§5).
4. **[Open]** Per-aim notes content — Aim 1, Aim 2, Aim 3.
5. **[Open]** Step + output pipeline design for the aims (count, names, process, bootstrap/evidence/README analogs).
6. **[Open]** Filenames and internal layout for per-aim notes, `steps/`, and `outputs/`.
7. **[Open]** Shared-preamble prose placement (standalone vs. inside aims).
8. **[Open]** Aim 2 and Aim 3 length/figure specifics (only Aim 1 has been discussed; ~2 pp each by extension).
9. **[Open]** Innovation section — deferred entirely until after Approach; no plan yet.

---

## 10. Immediate next action

**[Decided] Write `understanding_the_approach_section.md`** to the structure in §4 (general craft body + clearly-marked Tier-2 project-wide notes at the bottom). The per-aim folders, notes, and pipelines come after the craft guide exists.

# Design Spec: central_hypothesis.md

**What this file is:** A reference document for any AI agent working on the qualifying exam project. It explains what `central_hypothesis.md` is supposed to do, what it is not supposed to do, and the design decisions behind its current form.

---

## Document Role

`central_hypothesis.md` is a **project-baseline file** in `01_project_baseline/`. Its single job is to state the project's central scientific hypothesis and unpack it clearly enough that all downstream documents can stay aligned with it.

It is the authoritative source for: *what is this project hypothesizing, about what, relative to what, and under what conditions?*

---

## What It Does

- States one canonical hypothesis sentence for the project
- Unpacks what that hypothesis means in four dimensions: perception signal, control mechanism, comparison logic, and bounded conditions
- Lists what the hypothesis predicts at the engineering-scientific level
- Provides brief interpretive guardrails (what the hypothesis does *not* claim)
- Notes how the hypothesis connects to downstream project structure (briefly)

---

## What It Does Not Do

This is the more important list. The document was deliberately kept narrow through multiple revision rounds. Each of the following is handled by a companion file, and `central_hypothesis.md` must not drift into their territory:

| Not this document's job | Belongs in |
|---|---|
| Project overview, motivation, why robotics matters | `project_brief.md` |
| Scope boundaries, exclusions, claim limits | `scope_and_non_goals.md` |
| Term definitions | `key_definitions.md` |
| Specific Aims structure or draft aims prose | `04_proposal_development/` documents |
| Methods, algorithms, hardware, implementation details | Downstream methods/approach documents |
| Literature review or evidence summaries | `03_literature/` documents |
| Topic selection rationale or comparison to alternatives | `02_topic_history/` documents |

**If you find yourself re-explaining the whole project, writing aims scaffolding, or listing what the project excludes in detail — you have drifted out of this file's role.**

---

## Key Design Decisions

**Conciseness over completeness.** The file was cut ~40% from its first draft. A baseline hypothesis memo should be scannable, not exhaustive. If content is useful but belongs elsewhere, it goes elsewhere.

**No overlap with companion files.** The guardrails section is intentionally short — one sentence listing the bounded claims, then a pointer to `scope_and_non_goals.md`. Earlier drafts duplicated that file's content; this was treated as a defect.

**Plain comparison language over formal statistical terminology.** The file uses "not worse than relevant baselines" rather than "noninferior." This was a deliberate choice to avoid sounding like a locked-in study design commitment at the baseline-document level. Downstream proposal documents can adopt more formal language when the comparison framework is fully specified.

**Two-level comparison structure.** The hypothesis makes two related but hierarchically ordered predictions:
1. **Primary:** Diagnostic-quality acquisition not worse than appropriate baselines
2. **Secondary:** Greater robustness under realistic acquisition constraints than less-integrated approaches

This hierarchy should be preserved. Do not flatten these into a single claim or reverse their order.

**No method-level commitments.** The hypothesis states what the closed-loop integration should *achieve*, not how it will be implemented. Named algorithms, specific neural network architectures, hardware platforms, and detailed endpoint lists belong in later documents. The hypothesis file stays one level more abstract.

**Dense hypothesis sentence is intentional.** The canonical hypothesis is a single dense sentence. This is acceptable for a baseline reference document. However, when generating proposal-facing text (Specific Aims, topic submissions, oral defense framing), the hypothesis should be split into a cleaner two-sentence structure for readability.

---

## The Hypothesis at a Glance

The project hypothesizes that integrating real-time image-quality feedback into adaptive robotic force-pose control will enable reliable closed-loop attainment and maintenance of a defined subset of standard TTE views, at diagnostic quality not worse than relevant baselines, with greater robustness under realistic acquisition constraints.

Key elements that must be preserved in any revision:
- **Closed-loop integration** (not just robotics, not just image analysis — the coupling is the claim)
- **Attainment and maintenance** (both finding a view and holding it under perturbation)
- **Defined subset of standard TTE views** (not all views, not universal)
- **Bounded/shared autonomy** (human oversight assumed, not unsupervised operation)
- **Comparison to relevant baselines** (not an absolute claim — a comparative one)
- **Engineering-scientific endpoints** (not downstream clinical outcomes)

---

## Downstream Notes

Two items were flagged during review as decisions the hypothesis memo leaves open for later documents:

1. **Target view subset.** The hypothesis refers to "a defined subset of standard TTE views" without naming them. This is appropriate for the baseline memo. Specific Aims and methods-facing documents should eventually name and justify the selected views.

2. **Formal comparison framework.** The hypothesis uses plain comparison language. Downstream documents may adopt formal noninferiority framing once the study design is specified, but the baseline memo intentionally avoids locking this in.

---

## Quality Bar

The document should feel like a **durable internal reference memo** — firm, scannable, and hypothesis-centered. It should not feel like a brainstorm, a grant draft, a literature review, or a mini research strategy. If there is a choice between sounding impressive and sounding precise, choose precision.

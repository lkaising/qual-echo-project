# Design Spec: scope_and_non_goals.md

## What this document is

`scope_and_non_goals.md` is a **guardrail document** in the `01_project_baseline/` folder of a Rutgers BME PhD qualifying exam project on closed-loop robotic TTE acquisition. Its job is to define the project's **scope boundaries, exclusions, and claim limits** so that every downstream document (aims, significance, approach, defense prep) stays within defensible bounds.

It is a standing reference, not a working draft or planning note. It should rarely change, and only through deliberate scope decisions—never to retroactively accommodate language that drifted.

## What this document is NOT

- **Not a project summary.** That job belongs to `project_brief.md`. This file should not re-describe what the project does in detail; it should say where the boundary lines are.
- **Not a hypothesis statement.** That belongs in `central_hypothesis.md`.
- **Not a definitions glossary.** That belongs in `key_definitions.md`.
- **Not a proposal section.** It should not read like significance, aims, or approach writing. No persuasion, no literature citations, no rhetoric.
- **Not a brainstorming note, status update, or conversation recap.**

## The core design philosophy

The qualifying exam's biggest risk is **overclaiming**—drifting into language that implies full autonomy, sonographer replacement, all-patient generalizability, clinical outcome improvement, or deployment readiness. This document exists to **prevent that drift** by making the exclusions explicit and consultable.

The document should be **boundary-oriented, not descriptive.** A minimal "what's in scope" section is fine to orient the reader, but the weight of the file should be on what is out of scope and how claims should be bounded. If a section starts reading like a miniature project brief, it has drifted.

## Key content commitments

The document must clearly establish these boundaries:

1. **Autonomy:** Shared/bounded autonomy only. No fully autonomous or unsupervised operation claims.
2. **Workforce framing:** Extends access and reduces operator dependence. Does not replace sonographers.
3. **View coverage:** Limited subset of standard TTE views. Not all views, not comprehensive exams.
4. **Patient/setting scope:** Bounded populations and conditions. No all-patients/all-settings claims.
5. **Endpoints:** Measurable intermediate acquisition endpoints (view quality, time-to-view, robustness, force metrics). Not downstream clinical outcomes.
6. **Validation:** Staged—computational/benchtop → phantom → healthy volunteer. No clinical deployment, no acute-patient trials.
7. **Robotics framing:** Robotics is central (physical interaction problem), but the contribution is the closed-loop perception-control integration, not novel hardware. Should not read like "build a gadget."
8. **Translational/regulatory:** No deployment, regulatory, or end-to-end workflow claims.

## Writing style

- Plainspoken, practical, structured, scannable.
- No hype, no AI buzzwords, no overdramatized novelty.
- Durable and time-insensitive—should age well without edits.
- Tone communicates clarity, discipline, and committee-awareness.

## Structural principles learned during drafting

- **Each section should have a distinct job.** Redundancy across sections was the main defect in early drafts. If two sections say the same thing, one should be cut or merged.
- **Minimize overlap with project_brief.md.** The "in scope" material should be lean boundary statements, not a re-description of the project.
- **Avoid over-specific examples** that import assumptions not settled elsewhere in the project (e.g., naming specific Doppler modes, specific IT systems, specific workflow details). State the category of exclusion rather than listing many examples.
- **The out-of-scope framing should be firm but not absolute.** Some excluded items may be natural future directions beyond the qualifier. The language should say they are outside this proposal's claims and validation logic, not that they are permanently irrelevant.
- **End sections should be compact.** A brief "why boundaries matter" rationale plus a quick-reference checklist is sufficient. These should not re-enumerate everything already stated above.

## How another agent should use this spec

If you are revising or evaluating `scope_and_non_goals.md`:

- Check that every section does a **distinct** job. Flag redundancy.
- Check that it is not duplicating `project_brief.md`. If it starts summarizing the project, trim it back to boundary statements.
- Check that the eight content commitments above are all present and clearly stated.
- Check that the tone is practical and non-rhetorical—no proposal-style persuasion.
- Preserve the current structure unless there is a clear structural defect. The document has been through multiple revision cycles and is considered near-final.

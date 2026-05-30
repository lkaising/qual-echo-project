# Pipeline — Innovation Subsection Drafting

## What this document is

This document is the authoritative reference for how the Innovation subsection is drafted. It defines the phases the pipeline runs, the principles that bind every phase, and the relationship between this document and the per-phase briefs that implement it.

It is forward-direct. It states the rules. It binds Innovation subsection drafting only.

The Innovation subsection is one page (~500–650 words). Its pipeline is a reduced fold of the six-phase Approach pipeline, not a parallel construction. The fold is recorded in §"The 6→3 fold" below so the reduction stays legible.

## The three phases

Every drafting run goes through three phases in order:

1. **Frame & Evidence Lock.** Resolves what the section claims before any prose is written: the two-to-three innovation claims, each run through the three moves and paired with a credibility anchor, an aim trace, and its citation; the comparator positioning against nearest prior systems; and the explicit non-claims. The one phase exempt from the prose-first rule. Deliverable: `phase_1/frame_and_evidence_lock.md`.
2. **Prose Build.** Drafts the full subsection in one composing pass at near-final quality, lifting from the locked frame. Deliverable: `phase_2/draft.md`.
3. **Coherence, Polish & Compress.** Audits the drafted prose against the genre guide (the "so what?" test, the failure-mode sweep, aim-trace and credibility-anchor checks, comparator fairness), then works it at sentence grain — shape, transitions, jargon, vocabulary discipline — and compresses to the word band. Deliverable: `phase_3/near_final_draft.md`.

Each phase is implemented by a brief in `phase_briefs/`. The briefs are the operating documents the phase agents read; this doc states the principles those briefs encode.

## How phases relate

The pipeline is linear. Phases run in order, one at a time. A phase reads its prior phases' locked deliverables as input but does not edit them.

When a later phase finds a problem that traces back to an earlier phase, the fix lands in the later phase. The newer phase wins. The earlier phase's locked deliverable stays as-is. There is no loopback.

## Principles

These carry over from the Approach pipeline philosophy, narrowed to what this section enforces.

### Prose-first
Every phase's deliverable is prose, or revisions to prose. The single exception is Phase 1 (Frame & Evidence Lock), whose deliverable is a structured decisions-and-evidence document. No audit trails, decision logs, or process notes appear in locked deliverables; working notes the agent needs for its own execution stay out of the locked output.

### Lock-when-done
A phase produces its locked deliverable. Once locked, it stays locked. If two phases contradict, the later one wins; the earlier deliverable is not amended retroactively.

### Decision-surfacing up front
Every framing decision the section needs is surfaced to the user and resolved before any prose is written. Each decision comes in three parts: a clear question, the context needed to decide it, and the agent's recommendation. This applies most heavily to Phase 1, whose entire deliverable is resolved framing.

### Literature is ground truth; the claim bank is a starting-point index
Evidence lands in the literature reviews in `03_literature/`. The claim bank indexes them; every entry points at the review behind it. When a phase touches evidence it follows those pointers and reads from the reviews. The comparator synthesis at `03_literature/06_competitors_and_prior_systems/` is the primary source for distinctiveness positioning.

### Consequence over novelty
Under the post-January-2025 simplified review framework, Significance and Innovation share one scored factor (Factor 1, Importance of the Research), and reviewers score novelty by how much it raises the importance of doing the work. The "so what?" test is therefore the literal review question, not a style note. Every claim states what the field can do, know, measure, or test once the work succeeds. Novelty by absence ("first to…") is not a claim.

### Claim only what the aims deliver, anchored
Each innovation claim traces to a Specific Aim that operationalizes and tests it, and is paired with the one thing that makes it credible (preliminary precedent, a plausible mechanism, or prior validation in an adjacent context). Under-claim innovation and let significance carry the rest; a claim without an aim reads as decoration, a claim without an anchor reads as speculation.

## Environment

The whole pipeline runs in one environment (Claude Code, full project tree). Phase 1 needs `03_literature/` and the claim bank, which are present here, so the Approach pipeline's curated/project split is not needed.

## The 6→3 fold

For traceability against the Approach pipeline (`approach/standing_docs/pipeline_philosophy.md`):

| Approach phase | Innovation phase |
|---|---|
| 1 Decision Lock + 2 Evidence Consolidation | 1 Frame & Evidence Lock |
| 3 Prose Build | 2 Prose Build |
| 4 Structural Coherence + 5 Reader Polish | 3 Coherence, Polish & Compress |
| 6 Cross-Aim Handoff | dropped — Innovation is not an aim; nothing downstream consumes a handoff |

Also dropped: the per-phase within-phase audit sub-agent (one consolidated audit is folded into Phase 3) and the oral-defense card (a slim spoken-narrative/objection step the Approach and B&S pipelines produced; omitted here by decision, and addable later if the oral defense needs it).

## Sub-agents

Sub-agents are used only where the work splits cleanly into independent sub-tasks or where exhaustive search would flood the primary agent's context — for example, a single comparator-mining descent into `06_competitors_and_prior_systems/` during Phase 1. For a one-page section the default is inline work in the primary agent's context. Each brief names any sub-agent pattern specific to its phase.

## Doc set

Authoritative drafting docs for the Innovation subsection:

- `standing_docs/understanding_the_innovation_section.md` — Innovation-genre craft reference and Phase 3 audit corpus.
- `standing_docs/pipeline.md` — this document.
- `standing_docs/phase_briefs/` — the three phase briefs.

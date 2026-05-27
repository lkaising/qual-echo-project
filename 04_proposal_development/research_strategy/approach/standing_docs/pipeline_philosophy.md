# Pipeline Philosophy — Approach Subsection Drafting

## What this document is

This document is the authoritative reference for how each aim's Approach subsection is drafted. It defines the phases the pipeline runs, the principles that bind every phase, and the relationship between this document and the per-phase briefs that implement it.

It is forward-direct. It states the rules. It does not justify the rules by reference to past drafting work.

This document binds Approach subsection drafting only. It does not bind Background and Significance, Innovation, the Specific Aims page, or the oral defense materials.

## The six phases

Every aim runs through six phases in order:

1. **Decision Lock.** Resolves the architectural decisions the aim's Approach subsection needs before any prose is written. The one phase exempt from the prose-first rule below.
2. **Evidence Consolidation.** Sources evidence for each move the aim will make, producing structured fragments — short claim summaries paired with citations and one-line caveats — that Phase 3 lifts from when composing.
3. **Prose Build.** Drafts all five moves of the aim in one composing pass, at near-final quality.
4. **Structural Coherence.** Audits the drafted prose at argument grain: does the falsification logic hold, do comparators isolate, are fallbacks present, do moves connect.
5. **Reader Polish.** Works the prose at sentence grain: sentence shape, transitions, jargon, compression to length bands.
6. **Cross-Aim Handoff.** Produces the interface spec the next aim's Decision Lock reads in, the objection list, and the spoken card.

Each phase is implemented by a brief that lives in `phase_briefs/`. The briefs are the operating documents the phase agents read; this philosophy doc states the principles those briefs encode.

## How phases relate

The pipeline is linear. Phases run in order, one at a time. A phase reads its prior phases' locked deliverables as input but does not edit them.

When a later phase finds a problem that traces back to an earlier phase, the fix lands in the later phase. The newer phase wins. The earlier phase's locked deliverable stays as-is — readers should be able to trust that what's locked is what's authoritative for everything before the current phase.

There is no loopback. Phases that are locked do not get reopened to make a fix elsewhere easier.

## Principles

### Prose-first

Every phase's deliverable is prose, or revisions to prose. The single exception is Phase 1 (Decision Lock), whose deliverable is a structured decisions document.

What this rules out: audit trails embedded in artifacts, decision logs, "user block surfaced here" markers, paragraphs justifying what was kept and what was cut. None of that appears in deliverables. Process notes the phase agent needs for its own execution live as working notes that do not become part of the locked output.

### Lock-when-done

A phase produces its locked deliverable. Once locked, it stays locked. No later phase reopens it. Fixes happen at the surface in the current phase.

If two phases contradict, the later one wins. The earlier phase's deliverable is not amended retroactively.

### Decision-surfacing up front

Every decision a phase needs is surfaced to the user and resolved before the phase writes. Each decision comes in three parts: a clear question, the context needed to decide it, and the agent's recommendation. The agent does not write through ambiguity. It does not leave `[DEFER-X]` markers for a later phase to handle.

This applies most heavily to Phase 1, whose entire deliverable is resolved decisions. It also applies any time a non-trivial choice arises mid-phase.

### Literature reviews are ground truth; the claim bank is a starting-point index

Evidence work lands in the literature review files in `03_literature/`. The claim bank is an index into those files — every entry points at the literature review behind it. When a phase touches evidence, it follows those pointers into the literature reviews and reads from there. The claim bank's pointers are a starting point, not a fence; an agent looking for evidence on a claim is free to read beyond the entries the claim bank lists, including adjacent literature review files that may cover the same territory.

The claim bank's `Claim:` field is canonical phrasing for already-resolved claims, useful for prose lift. But the claim bank is not authoritative on what the literature supports. The literature is.

### Two environments

Most phases run in a curated environment containing a small, focused file set. Phase 2 (Evidence Consolidation) runs in the full project environment because it needs `03_literature/`, which is not in the curated env.

Phase briefs use role-based file references, not filenames. A brief refers to "the claim bank," "the writing guide," "the canonical Specific Aims," not to specific paths. The agent resolves each role to whichever file exists in the environment it's running in. The same brief works as-is in either environment.

## Sub-agents

Sub-agents are used where they make the work better, not as a default pattern.

Use a sub-agent when the work splits cleanly into independent sub-tasks (for example, evidence search across multiple claims), when a second perspective genuinely helps (the within-phase audit, below), or when exhaustive search work would flood the primary agent's context.

Do not use sub-agents for work the primary agent can do inline. Do not use them for sub-tasks that depend on each other — those must run sequentially in the primary agent's context.

Each phase brief names the sub-agent patterns specific to that phase.

### Sub-agent mechanism varies by environment

The sub-agent mechanism is environment-dependent. In the project environment (Claude Code), sub-agents are invoked via the Task tool. In the curated environment (Claude Project), a sub-agent is realized by the user starting a fresh conversation in the same project; the result is returned to the primary agent's next message.

Default environment per phase:

- **Phase 1 (Decision Lock)** — curated env. Local Claude Code is available if a sub-decision needs sub-agent work.
- **Phase 2 (Evidence Consolidation)** — project env. Phase 2 needs `03_literature/`, which is not in the curated env.
- **Phases 3 through 6** — curated env. Local Claude Code is available as a fallback if circumstances warrant.

## Within-phase audit

Every phase produces its locked deliverable through two agents: a primary agent that does the phase's work and writes the deliverable, and an audit agent that reviews the deliverable before lock.

The audit's job is consistency checking, not decision quality. It looks for contradictions inside the deliverable and verifies the deliverable can be read cold by the next phase's agent. It does not re-litigate decisions the primary agent and user have already resolved.

The audit produces a short report. The user reviews the deliverable and the report, then either locks the phase or sends the deliverable back to the primary agent for revision.

### Lock convention

Locking a phase means committing the locked deliverable to the project's git repository with a conventional commit message (for example, "Lock Aim N Phase M deliverable"). The phase agent does not handle the commit. The user handles git and file transfers between environments.

## How phase briefs work

Each phase brief is self-contained. An agent reading just that brief has what it needs to run the phase.

Every brief contains:

- The principles relevant to the phase, inlined at the top — only the subset of this document's principles that the phase enforces or relies on, not the whole set.
- The phase's role and locked deliverable.
- The procedure the primary agent follows.
- The context-loading manifest, written as roles rather than filenames.
- The done criteria.
- The sub-agent guidance specific to the phase.

Briefs may cite this document for canonical principle definitions, but they encode enough principle context inline that an agent can do the work without opening this doc.

## Doc set

Authoritative drafting docs for the Approach subsection live in `standing_docs/`:

- `pipeline_philosophy.md` — this document.
- `phase_briefs/` — the six phase briefs.
- `understanding_the_approach_section.md` — Approach-genre craft reference.
- `testing_workstream_design.md` — cross-aim experimental substrate reference.

Reusable content from the previous pipeline's documents has been harvested into the documents above. The older pipeline-machinery documents have been archived and are not current.

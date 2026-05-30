# Phase 1 — Frame & Evidence Lock

## Role

Phase 1 resolves what the Innovation subsection claims before any prose is written. Its locked deliverable is a structured frame-and-evidence document that Phase 2 reads in as its primary input.

This is the one phase exempt from the prose-first principle. The deliverable is a structured decisions-and-evidence doc, not a draft.

This phase folds the Approach pipeline's Decision Lock and Evidence Consolidation into one: the section is short enough that the framing decisions and the evidence that backs them resolve together.

## Principles for this phase

**Surface decisions before writing.** Every decision is surfaced to the user as three parts: a clear question, the context needed to decide it, and the agent's recommendation. The agent does not resolve framing through ambiguity and does not leave deferral markers. If a decision cannot be framed cleanly as question, context, and recommendation, it is not ready — work it until it is.

**Lock-when-done.** Once locked, the frame is not reopened. If a later phase finds a problem, the fix lands there, not back here. Phase 1 must finish strong.

**Literature is ground truth; the claim bank is the index.** Every evidence handle the frame carries points at a literature review behind it. The comparator synthesis in `06_competitors_and_prior_systems/` is the primary source for distinctiveness positioning; follow the claim bank's pointers into it and read from there.

**Consequence over novelty.** Each claim is scored by what the field can do once the work succeeds, not by priority. Novelty by absence ("first to…") is not a claim. The "so what?" answer is part of the claim, not an afterthought.

**Claim only what the aims deliver, anchored.** Each claim traces to a Specific Aim and carries the one thing that makes it credible. Under-claim innovation; let significance carry the rest.

**Working notes are not deliverables.** Scratch material used to consolidate the frame stays out of the locked doc.

## The four clusters

Phase 1 runs four clusters of decisions in order; each depends on the prior being resolved.

**Cluster 1 — Scope and non-claims.** Word target (default 500–650; one page). The explicit non-claims the section must not drift into, inherited from the canonical Specific Aims disclaimer and project scope guardrails: no component invention, no sonographer replacement, no autonomous diagnosis, no clinical deployment, no patient-outcome claim, no paradigm-change overclaim at a scale the Approach cannot support.

**Cluster 2 — The claim set.** Select two or three innovation claims (genre guide: two or three, developed at the level of field consequence). For each: its type (conceptual / methodological / technical / translational / integrative), and its three moves — the paradigm or limitation it departs from (one sentence), the innovative move, and the advantage stated as field consequence and legible to a non-specialist. Bound each claim so it states only what the work contains.

**Cluster 3 — Credibility anchors and aim traces.** For each claim, the one thing that makes it achievable (preliminary precedent, a plausible mechanism, or prior validation in an adjacent context) — this carries the integrative claim's burden of showing the coupling can work, not merely that the parts exist. And the Specific Aim(s) that operationalize and test the claim. Confirm no claim is an orphan and no aim's novelty goes unaccounted for.

**Cluster 4 — Comparator positioning and citation budget.** From the comparator synthesis, how the proposed work differs from the nearest prior systems (image-guidance prototypes, recognition-to-action integrations, robotic-ultrasound prior art), stated as distinctiveness rather than as a field-level gap. Which comparators to name. The `[Mxx]` citation each claim, anchor, and comparator carries — Innovation cites more loosely than B&S, but every credibility anchor needs its handle.

## Procedure

1. Load context per the role manifest below.

2. Mine the comparator synthesis for the distinctiveness positioning Cluster 4 needs. This may run as a sub-agent descent (see below).

3. For each cluster in order:
   - Identify every decision the cluster requires.
   - Frame each decision as question, context, recommendation.
   - Surface the decisions to the user as a batch.
   - User resolves.

4. After all four clusters resolve, consolidate into the frame-and-evidence doc. It is organized by topic (Scope and Non-Claims / Claim Set with three moves / Credibility Anchors and Aim Traces / Comparator Positioning and Citations), reads cold to a Phase 2 agent, and carries no process metadata.

5. User reviews and locks Phase 1, or sends the doc back for revision.

## Context loading

Load these roles before starting:

- The Innovation genre guide
- The pipeline doc
- The canonical Specific Aims doc
- The project baseline files (central hypothesis, scope and non-goals)
- The comparator synthesis in `06_competitors_and_prior_systems/`
- The claim bank (for the citation handles each claim and anchor needs)

Filenames vary; references are by role. Resolve to whatever the environment provides.

## Sub-agent guidance

A single comparator-mining descent into `06_competitors_and_prior_systems/` may run as a sub-agent when the distinctiveness positioning needs more than a skim — the synthesis is long, and pulling the per-system differences out of it can flood the primary agent's context. Otherwise the cluster sequencing keeps the work inline. This phase runs no within-phase audit sub-agent; the consolidated audit is folded into Phase 3.

## Done criteria

Phase 1 is done when:

- All four clusters have been resolved with the user.
- The frame-and-evidence doc exists, is organized by topic, and reads cold.
- Every claim has a type, three moves, a credibility anchor, an aim trace, and a citation.
- The user has reviewed and locked the doc.

The frame-and-evidence doc is the locked deliverable. Phase 2 reads it in as its primary input.

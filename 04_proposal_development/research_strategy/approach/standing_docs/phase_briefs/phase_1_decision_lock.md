# Phase 1 — Decision Lock

## Role

Phase 1 resolves every architectural decision the aim's Approach subsection needs before any prose is written. Its locked deliverable is a unified decisions document that Phase 2 reads in as its primary input.

This is the one phase exempt from the prose-first principle. The deliverable is a structured decisions doc, not a draft.

## Principles for this phase

**Surface decisions before writing.** Every decision is surfaced to the user as three parts: a clear question, the context needed to decide it, and the agent's recommendation. The agent does not write the decisions doc through ambiguity. It does not leave `[DEFER-X]` markers for a later phase to handle. If a decision cannot be framed cleanly as question, context, and recommendation, it is not ready to be surfaced — work the decision until it is.

**Lock-when-done.** The unified decisions doc, once locked, is not reopened. If a later phase finds a problem with a Phase 1 decision, the fix lands in that later phase, not back here. Phase 1 must therefore finish strong; partial resolution does not survive downstream.

**Working notes are not deliverables.** Phase 1 generates per-cluster working notes as it goes. They are scratch material the primary agent uses to consolidate into the final unified doc. They are not part of the locked output and they do not appear in the deliverable.

## The four clusters

Phase 1 runs through four clusters of decisions in order. Each cluster's decisions depend on the prior cluster's being resolved.

**Cluster 1 — Scope and inherited commitments.** Page target for the aim. Scope guardrails inherited from project-level docs (no clinical deployment, defined view subset, platform-as-vehicle framing, and others as the aim's content requires). Sibling-aim dependency contracts: what this aim inherits from prior aims, what it hands forward.

**Cluster 2 — Endpoints.** Primary endpoints. Secondary endpoints. Operationalization approach at sketch level. Full operationalization defers to Phase 2.

**Cluster 3 — Comparators and failure modes.** Comparator set. Ablation set. Comparator-condition table structure (rows and columns; cell contents come later). Failure-mode set. Fallback flavors. Falsification logic.

**Cluster 4 — Architecture and anchor.** Five-move concept at topic level. Soft length-distribution bands per move. Figure decision (yes or no; which figure). The three verbatim anchor sentences — these come last because they synthesize everything prior, stating the prediction, the falsifier, and the through-line.

## Procedure

1. Load context per the role manifest below.

2. For each cluster in order:
   - Identify every decision the cluster requires.
   - Frame each decision as question, context, recommendation.
   - Surface the decisions to the user as a batch.
   - User resolves.
   - Write a working-notes file for the cluster recording what was asked, what was decided, and one line of reasoning each.

3. After all four clusters resolve, consolidate the four working-notes files into the unified decisions doc. The unified doc is organized by topic (Scope and Inherited Commitments / Endpoints / Comparators and Failure Modes / Architecture / Anchor), reads cold to a Phase 2 agent, and carries no process metadata.

4. The within-phase audit runs (see below).

5. User reviews the unified doc and the audit report. User locks Phase 1, or sends the doc back for revision.

6. Once locked, the working notes are moved to a `phase_1/working_notes/` subfolder and marked non-authoritative.

## Within-phase audit

A second agent reads the unified decisions doc and the working notes before lock. It checks two things:

- Are there contradictions between decisions? A comparator choice in Cluster 3 that conflicts with an endpoint decision in Cluster 2 is the kind of thing this catches.
- Can a Phase 2 agent start work from the unified doc alone? In other words, does the doc read cold?

The audit does not re-litigate decisions. It does not second-guess what the user has resolved. It catches contradictions and confirms cold-readability.

The audit produces a short report — no more than a page. If it finds nothing, it says so. If it finds something, it names the issue and points at the working notes that show the contradiction or the gap.

## Context loading

Load these roles before starting:

- The pipeline philosophy doc
- The Approach craft reference
- The cross-aim experimental substrate reference
- The writing guide (relevant for anchor-sentence prose craft)
- The canonical Specific Aims doc
- The project baseline files (central hypothesis, project brief, scope and non-goals)
- The claim bank (for endpoint and comparator decisions that need evidence handles)
- Any prior aims' locked deliverables (working draft and Cross-Aim Handoff interface spec, when drafting Aim 2 or later)

Filenames vary by environment. References above are by role. Resolve to whatever the current environment provides.

## Sub-agent guidance

The within-phase audit always uses a separate agent. That is what makes the audit a check rather than a self-review.

Within the primary agent's work, sub-agents are usually unnecessary. The cluster-by-cluster sequencing keeps the work focused. If a single cluster's decisions require deep search across multiple sources — for example, confirming a comparator baseline exists by reading several literature review files — the primary agent may delegate that search and integrate the findings before surfacing the decision.

## Done criteria

Phase 1 is done when:

- All four clusters have been resolved with the user.
- The unified decisions doc exists, is organized by topic, and reads cold.
- The within-phase audit has run and the audit report exists.
- The user has reviewed both and locked the unified doc.

The unified decisions doc is the locked deliverable. Phase 2 reads it in as its primary input.

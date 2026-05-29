# Phase 2 — Evidence Consolidation

## Role

Phase 2 sources the evidence each of the aim's five moves will rest on, producing structured fragments that Phase 3 lifts from when composing. Each fragment is a short claim summary paired with a citation and, where relevant, a one-line caveat.

Phase 2 runs in the full project environment because it needs access to the literature review files in `03_literature/`, which are not in the curated environment.

## Principles for this phase

**Literature reviews are ground truth; the claim bank is a starting-point index.** Evidence work lands in the literature review files. The claim bank is an index — every entry points at the literature review file behind it. The pointers are a starting point, not a fence. An agent looking for support for a claim is free to read beyond what the claim bank lists, including adjacent literature review files that cover the same territory. The claim bank is not authoritative on what the literature says. The literature is.

**Minimum sufficient evidence.** Phase 2's deliverable is the minimum Phase 3 needs to compose the aim, not an exhaustive evidence inventory. One fragment per load-bearing claim. Decorative claims do not get fragments. If the deliverable starts to look like a literature review or a dashboard, it has overshot.

**What "load-bearing" means here.** Load-bearing claims are the ones Phase 1's locked unified decisions doc commits the aim to making. Enumerate them from that doc's structure: each named endpoint (primary and secondary), each comparator arm, each failure mode (bounded, aim-invalidating, inherited contingency), each inheritance interface, each decision-rule structure the aim relies on, and each anchor sentence's referent. Decorative claims and matter-of-fact background mentions do not require fragments.

**PP&A is first-class evidence territory.** PP&A is the move reviewers score hardest on, and its failure-mode fragments need evidence backing comparable to primary-path fragments. A failure mode named without literature support (or without a clear "project-introduced; no consensus precedent" framing) reads as boilerplate. Fragments for failure modes and fallbacks are not afterthoughts to the Methods fragments.

**Surface decisions before writing.** If literature reading turns up a substantive conflict with a Phase 1 decision — the claim as Phase 1 stated it is not what the literature supports — surface the conflict to the user as a question, context, and recommendation, and resolve before drafting the fragment. Lock-when-done means Phase 1 is not reopened; if the user wants to substitute, the substitution lands in Phase 2's fragment, not back in Phase 1's decisions doc.

**Lock-when-done.** Phase 2's structured fragments doc, once locked, is what Phase 3 composes against. Phase 3 does not redo evidence work. If Phase 3 needs evidence that Phase 2 did not provide, that is handled in Phase 3 at the surface — Phase 2 is not reopened.

## The structured fragment

Each fragment Phase 3 lifts from is small and uniform. Format:

```
**Move:** [Rationale / Design & Methods / Expected Outcomes / Potential Problems and Alternatives / Rigor]
**Claim:** [one-line summary of what Phase 3 will say]
**Cite:** [Mxx]
**Caveat:** [one line, when relevant; omitted when not]
**Lit anchor:** [literature review file and section]
**Cross-aim flag:** [present only when this claim creates a downstream commitment the Handoff phase needs to record]
```

The deliverable is one document organized by move, with the fragments grouped under each move's heading.

**Citation format.** Citations follow the `[Mxx]` schema and are resolvable through the master sources file. Flag and resolve non-`[Mxx]` references (e.g., a `[6]` BSE/ASE guideline citation) before lock — either resolve the source into the `[Mxx]` master sources index, or surface the citation-resolution gap to the user.

## Decision tree

Trigger: a claim Phase 1 committed the aim to making is about to become a fragment.

**Q1 — Where in the literature might this claim be supported?**

Consult the claim bank for pointers. The `Lit anchor` field on a claim bank entry names which literature review file(s) the claim is indexed against. Note adjacent entries that cover related territory. If the claim bank has no entry for this claim, identify the most plausible literature review file from the literature folder taxonomy.

**Q2 — Read the literature.**

Open the named literature review file(s) and read the relevant sections. Read broadly enough to confirm the claim — adjacent files may cover related territory. The pointers are where to start. Read beyond them if the support is thin or if a stronger source lives in an adjacent file.

**Q3 — Does the literature support the claim as Phase 1 stated it?**

- **Supports clearly.** Identify the load-bearing `[Mxx]`. Proceed to Q4.
- **Supports with caveats.** Identify the load-bearing `[Mxx]` and the one-line caveat. Proceed to Q4. If the caveat would change what Phase 3 will say (the size of the claim, the comparator framing, the strength of a fallback), treat it as substantive and surface to the user as a sub-decision before finalizing. If the caveat is purely descriptive context, proceed.
- **Supports a related but different claim.** Revise the fragment's claim summary to match what the literature actually supports. If the revision is substantive (changes what Phase 3 will say), surface to the user as a sub-decision before proceeding.
- **Does not support.** Surface to the user as a sub-decision: drop the claim, revise it to a defensible weaker version, or surface it as a research gap the proposal addresses. No new sources are introduced mid-phase to chase a load-bearing claim that the existing literature does not support.

**Q4 — Fidelity check.**

For the chosen `[Mxx]`, find the passage in the literature review file that supports the claim. Compare what the literature actually says to what Phase 3 will lift from this fragment.

- **Match** — finalize the fragment.
- **Fragment summary stronger than source** — revise the summary to fit source bounds, then finalize.
- **Fragment summary weaker than source** — acceptable. Finalize as-is.
- **Different point** — wrong source. Return to Q2 with a sharper query.

**Q5 — Verification dimensions.**

Every finalized fragment runs through five additional checks:

1. **Operational-level fidelity.** The method depth implied by the fragment does not exceed what the cross-aim experimental substrate reference locks in. If it does, revise down or surface the conflict.
2. **Endpoint-definition fidelity.** Canonical wording for primary endpoints comes from the Approach craft reference and the cross-aim experimental substrate reference. Synonyms count as drift. Use the canonical phrasing.
3. **Comparator fairness.** Prior-art comparator descriptions are not strawmanned. The axis of comparison is fair. If the fragment's framing weakens prior work for argumentative convenience, revise.
4. **Cross-aim interface check.** If the fragment commits the aim to something a downstream aim will inherit (timing envelopes, force-safety bounds, signal continuity, platform commitments, gating-method choices), set the cross-aim flag on the fragment. The Handoff phase reads this flag.
5. **Fallback-feasibility support.** Fragments for fallback claims need evidence backing comparable to primary-path fragments. A fallback with thinner support than its primary is a flag, not a fragment.

## Within-phase audit

A second agent reads the structured fragments doc before lock. The audit spot-checks fidelity:

- For each fragment, does the cited `[Mxx]` appear in the named literature review file in a way that supports the claim summary?
- Are there fragments where the literature has been over-reached or under-utilized?
- Is the deliverable minimum-sufficient — not exhaustive, not under-populated?
- **No quiet Phase 1 reopen.** Does any fragment silently rewrite a Phase 1 decision (softer scope-narrowing language, drifted endpoint definition, weakened comparator framing, altered failure-mode label)? Phase 1 reopens must be surfaced as sub-decisions and recorded in the affected fragment, never absorbed silently.
- **Citation resolution.** Every citation is in `[Mxx]` form and resolves through master sources. Non-`[Mxx]` references have been resolved or surfaced.

The audit does not redo the evidence search. It checks that what is here is sound.

The audit produces a short report. If it finds nothing, it says so. If it finds something, it names the fragment and the issue.

## Context loading

Load these roles before starting:

- The pipeline philosophy doc
- This phase brief
- The Approach craft reference
- The cross-aim experimental substrate reference
- The claim bank
- Phase 1's locked unified decisions doc for this aim
- The literature review folder (`03_literature/`)
- Master sources (for `[Mxx]` resolution)
- Any prior aims' Cross-Aim Handoff interface specs, when relevant to a fragment

## Sub-agent guidance

Sub-agents are useful in Phase 2 where they are not in most other phases.

**Use a sub-agent for holistic literature search on a claim.** Delegate the search across the literature review files for a load-bearing claim. The sub-agent reads the claim bank pointers as a starting point, then reads adjacent literature review files, then broader if support is thin. The sub-agent reports back with the candidate `[Mxx]` set and the passages that support the claim. The primary agent runs the fidelity check (Q4) and the verification dimensions (Q5) on the returned material.

**Use a sub-agent when several fragments need parallel verification.** When the same claim type appears in multiple moves, or when several fragments cite the same literature review file, delegating the parallel reads keeps the primary agent's context clean.

**Do not delegate the fidelity check or the verification dimensions.** Those run in the primary agent's context so the final fragment is the primary agent's commitment, not a sub-agent's summary.

## Done criteria

Phase 2 is done when:

- Every load-bearing claim Phase 1 committed the aim to making has a fragment.
- Every fragment has been run through Q4 fidelity and Q5 verification.
- Cross-aim flags are set on fragments that create downstream commitments.
- Sub-decisions surfaced during Phase 2 have been resolved with the user and recorded in the affected fragments.
- The within-phase audit has run and the audit report exists.
- The user has reviewed both and locked the structured fragments doc.

The structured fragments doc is the locked deliverable. Phase 3 reads it in and composes against it.

# Phase 6 — Cross-Aim Handoff

## Role

Phase 6 produces the artifacts that connect this aim's locked near-final draft to what comes after it. Up to three deliverables, depending on whether another aim follows:

1. **Interface spec** — the structured handoff document the next aim's Phase 1 (Decision Lock) reads in. Produced only when there is a next aim. The final aim in the proposal does not produce an interface spec.
2. **Objection list** — a structured list of likely reviewer objections to this aim's argument, each paired with the response the draft already supports.
3. **Spoken card** — a short summary of the aim, around 30 to 60 seconds of speaking time, for the oral defense.

Phase 6 does not edit the prose. The near-final draft from Phase 5 is locked. Phase 6 builds artifacts that reference and depend on the draft.

## Principles for this phase

**The cross-aim flags on Phase 2's fragments drive the interface spec.** Every fragment Phase 2 flagged with a cross-aim concern names a commitment this aim makes that a downstream aim will inherit. Phase 6 reads those flags and turns them into interface entries. New cross-aim commitments are not invented in Phase 6 — if Phase 6 finds one that should be in the spec but is not flagged in Phase 2's fragments, that is a Phase 2 gap. Surface it to the user.

**The objection list is grounded in the draft.** Each objection is one a reviewer might raise; each response is one the locked near-final draft already supports. Phase 6 does not promise things the draft does not say. If the draft does not yet have a response a likely objection requires, surface that to the user as a question, context, recommendation. Lock-when-done means the fix lands in Phase 6's framing of the response, not back in the draft.

**The spoken card matches the draft's claims.** It compresses the aim into a verbal summary that preserves the load-bearing claims. It does not add new content.

## Deliverables

### Interface spec

Saved at `aim_N/phase_6/interface_spec.md`. Structured per-commitment.

For each cross-aim commitment, the spec records:

- **Commitment name** — short identifier the next aim can refer to.
- **What is locked** — the substantive content of the commitment. The next aim inherits this as a precondition; it does not re-derive.
- **What the next aim may vary** — the slack available to the next aim. Some commitments are tight (this is the exact value), others have a band (this is the operating range).
- **Source in this aim's draft** — where in the near-final draft the commitment appears.
- **Source Phase 2 fragment** — the cross-aim-flagged fragment that grounds the commitment.
- **Conditions on inheritance** — any per-stage re-confirmation, per-substrate re-validation, or other gating the next aim must respect.

For the final aim in the proposal, the interface spec is omitted entirely. Phase 6 for the final aim produces only the objection list and the spoken card.

### Objection list

Saved at `aim_N/phase_6/objections.md`. Structured per-objection.

For each anticipated reviewer objection:

- **Objection** — the question or critique a reviewer is likely to raise.
- **Response** — the answer the draft supports, in one or two sentences.
- **Source in the draft** — where the response is grounded.

The list is exhaustive within reason. Common objection categories include feasibility (can this actually be done?), fairness (are comparators strawmen?), generalizability (does this generalize beyond the tested conditions?), scope (is this the right slice of the problem?), and falsifiability (what would actually invalidate the prediction?).

### Spoken card

Saved at `aim_N/phase_6/spoken_card.md`. Short prose, around 150 to 250 words.

The spoken card opens with the aim's prediction in one sentence, names the primary endpoints and the falsifier, describes the substrate the aim runs on at a high level, and closes with the aim's contribution to the proposal's argument. The card is meant to be spoken, not read silently — short sentences, plain language, no jargon a non-specialist would stumble on.

## Building the artifacts

The work shape is read-then-structure, applied across the three deliverables.

**Start with the interface spec, when there is a next aim.** Open Phase 2's structured fragments doc. Filter to fragments with cross-aim flags. For each one, build an interface entry using the format above. Cross-check against the near-final draft to confirm the commitment appears there as the entry describes. Cross-check against the cross-aim experimental substrate reference to make sure the commitment is consistent with what that doc already locks. For the final aim in the proposal, skip this step and begin with the objection list.

**Then the objection list.** Read the near-final draft as a reviewer would. For each move, ask: what is the strongest objection a reviewer could raise here? Write the objection. Write the response the draft supports. If a likely objection has no response in the draft, surface to the user.

**Then the spoken card.** Compress the locked near-final draft into the spoken format. Lead with the prediction. Lead the spoken delivery the same way the draft leads.

## Within-phase audit

A second agent reads all three deliverables alongside the locked near-final draft and Phase 2's structured fragments. The audit checks:

- **Interface spec, when produced.** Every cross-aim-flagged fragment in Phase 2 is represented in the spec. No unflagged commitments have been invented. Each spec entry's "source in this aim's draft" reference actually points to draft content.
- **Objection list.** Each response is grounded in the draft. No promises the draft does not make.
- **Spoken card.** The card's claims match the draft's claims. No new commitments. The card is within speaking-time budget.

The audit produces a short report.

## Context loading

- The pipeline philosophy doc
- This phase brief
- The cross-aim experimental substrate reference (for consistency checks on interface entries)
- Phase 2's locked structured fragments doc (the source of cross-aim flags)
- Phase 5's locked near-final draft (the source of grounding for objections and spoken card)
- Phase 1's locked unified decisions doc (for context on what the aim is locked to)
- Prior aims' interface specs, if any (for format consistency across aims)

References are by role; the agent resolves to filenames in the current environment.

## Sub-agent guidance

The within-phase audit always uses a separate agent.

Within the primary agent's work, the three deliverables can in principle be fanned out — one sub-agent per deliverable. In practice, the deliverables share inputs (the near-final draft, Phase 2's fragments) and benefit from one agent holding the whole context. Default to inline. Delegate the interface-spec extraction to a sub-agent only when Phase 2 has produced an unusually large number of cross-aim flags.

## Done criteria

Phase 6 is done when:

- For non-final aims: the interface spec exists, covers every cross-aim-flagged Phase 2 fragment, and has been cross-checked against the near-final draft.
- The objection list exists, with each response grounded in the draft.
- The spoken card exists, within speaking-time budget.
- For non-final aims: any Phase 2 gaps surfaced during interface-spec construction have been raised with the user.
- The within-phase audit has run and the audit report exists.
- The user has reviewed the produced deliverables plus the audit report and locked them.

When there is a next aim, the locked interface spec feeds its Phase 1. The objection list and spoken card feed the oral defense.

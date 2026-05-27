# Phase 3 — Prose Build

## Role

Phase 3 drafts the aim's Approach subsection. All five moves are composed in one continuous pass, at near-final quality, at the aim's target word length. Its locked deliverable is the draft itself.

This is the first phase that produces prose readers will see. Earlier phases gather inputs; Phase 4 audits this prose at argument grain; Phase 5 polishes it at sentence grain.

## Principles for this phase

**Prose-first.** The deliverable is the draft. Process notes, rationale paragraphs about what made it in or what didn't, parking lots for things to reconsider — none of these appear in the deliverable. The locked output is the prose Phase 4 reads in.

**One composing pass.** The five moves of an Approach aim — Rationale, Design and Methods, Expected Outcomes, Potential Problems and Alternatives, Rigor — reference each other. PP&A names the comparators from Methods. Rigor cites the primary contrast set up in Methods. Expected Outcomes uses the endpoints Methods defines. Composing the moves in separate sittings breaks these references and forces patch-up work later, which lock-when-done does not allow. Phase 3 composes all five moves together.

**Near-final quality, target length.** The draft lands at the aim's word target locked in Phase 1, not at 120-130% to be cut later. Compression-as-its-own-pass is one of the failure modes the new pipeline exists to avoid. Phase 5 polishes; it does not finish the draft.

**No wordsmithing during the composing pass.** Sentence-grain polish is Phase 5's work. Compose first; let Phase 5 polish. If Phase 3 catches itself wordsmithing during composition, that is a signal it has drifted out of scope.

**Surface decisions before writing through them.** If a composition-time question arises, surface it to the user as question, context, recommendation. Resolve before continuing. Do not write through ambiguity. Do not leave bracketed markers in the draft. Typical Phase 3 sub-decision categories include: the order of comparators in PP&A, whether a Phase 2 fragment with a thin caveat is strong enough to carry a load-bearing sentence, where exactly an anchor sentence lands within its move, how to compress a dense methods paragraph without losing the braiding to PP&A, which prior-art system to name first when several are comparator-relevant, and how to phrase a fallback in scope-narrowing terms without overclaiming what the narrowed result supports.

**PP&A is reviewer-critical.** Of the five moves, PP&A is the one reviewers score hardest on, and it is the move most likely to thin out at the end of a composing pass. Allocate accordingly. Treat it as a first-class move, not the place to absorb whatever budget remains.

**No em-dashes in the draft prose.** Use commas, parentheses, colons, or sentence breaks instead. This is a project-specific convention for the near-final draft. Em-dashes elsewhere — in this brief, in the working notes, in internal pipeline docs — are fine. The full prose-craft standards live in the writing guide; this is the one called out here because it is easy to forget.

## Deliverable

A draft of the aim's Approach subsection at the locked word target, with all five moves present and the three Phase 1 anchor sentences appearing verbatim where they belong (typically in Rationale, in PP&A, and in the closing Rigor or post-Rigor cascade pointer, depending on Phase 1's anchor placement decision).

Saved at `aim_N/phase_3/draft.md`.

## Composing the draft

The work is composition, not procedure. A few guidelines, not a script.

**Plan the move-by-move use of Phase 2 fragments before writing.** Open Phase 2's structured fragments doc. For each move, identify which fragments will support which load-bearing sentences. Note which fragments carry cross-aim flags so they read naturally in prose now and so Phase 6 finds them later.

**Compose in move order — Rationale, then Methods, then Expected Outcomes, then PP&A, then Rigor — but compose continuously.** Do not finalize the Rationale before starting Methods. Read back across moves as the draft grows. When PP&A is being written, the Methods comparator structure should be fresh in mind, not several days old.

**Anchor sentences appear verbatim where Phase 1 placed them.** They are not paraphrased. If Phase 1 placed an anchor sentence in Rationale, that sentence appears in Rationale exactly as Phase 1 locked it. Same for the other two anchor placements.

**Lift from Phase 2 fragments; do not re-derive evidence.** Phase 2's fragments are the source for citations and caveats. If a fragment Phase 3 needs is missing, that is a Phase 2 gap. Surface it to the user as a sub-decision. Do not re-open Phase 2 and do not invent the citation in-place.

**Read the whole draft back as a draft, not as separate moves.** Once the five moves are composed, read end-to-end at least once. Check the braiding: do the cross-move references actually connect? Does Methods set up what PP&A and Rigor refer back to? Does the Rationale prediction match what PP&A's falsifier contests?

**Apply prose-craft standards as you write.** The writing guide is the canonical reference. Named-consistently. Topic and stress positions. Cut filler. Lead with the point. Make logic visible. No em-dashes.

## Within-phase audit

A second agent reads the draft before lock. The audit checks:

- **Move completeness.** Are all five moves present? Are the three anchor sentences placed verbatim where Phase 1 locked them?
- **Braiding integrity.** Do cross-move references work? Does PP&A reference the Methods comparators that are actually in Methods? Does Rigor cite the primary contrast Methods establishes?
- **Cold-readability.** Can a reader unfamiliar with the project follow the argument? Does each move lead with its point?
- **Em-dash check.** The draft contains no em-dashes.
- **Citation consistency with Phase 2.** Every citation in the draft traces to a Phase 2 fragment. No new citations have been introduced.

The audit does not run the §11 discipline tests. That work is Phase 4. The audit does not work sentences. That work is Phase 5. The audit catches what Phase 3 was supposed to deliver and did not.

The audit produces a short report. If it finds nothing, it says so. If it finds something, it names the issue and the move it appears in.

## Context loading

- The pipeline philosophy doc
- This phase brief
- The Approach craft reference (especially the five-move anatomy and the length-distribution guidance)
- The writing guide (full prose-craft standards including the em-dash rule)
- Phase 1's locked unified decisions doc for this aim
- Phase 2's locked structured fragments doc for this aim
- The canonical Specific Aims doc
- Any prior aims' working drafts, for voice continuity

References are by role; the agent resolves to filenames in the current environment.

## Sub-agent guidance

The within-phase audit always uses a separate agent.

Within the primary agent's composing work, sub-agents typically do not add value. Composition is not a delegate-friendly task — voice and braiding are easier to maintain in a single agent's context than across handoffs. The exception is when a sub-decision arises that requires extensive search across Phase 2's fragments or the writing guide; in that case, delegate the search and return to composing.

## Done criteria

Phase 3 is done when:

- The draft exists at the aim's locked target word length.
- All five moves are present.
- The three anchor sentences appear verbatim where Phase 1 placed them.
- Sub-decisions surfaced during composition have been resolved with the user.
- The within-phase audit has run and the audit report exists.
- The user has reviewed both and locked the draft.

The locked draft is what Phase 4 reads in.

# Phase 4 — Structural Coherence

## Role

Phase 4 audits the Phase 3 draft at argument grain. It runs the Approach craft reference's discipline tests against the prose, finds problems at paragraph-and-larger scale, and fixes them. Its locked deliverable is a revised draft with paragraph-grain fixes folded in.

Phase 4 does not work sentences — that is Phase 5. It does not introduce new evidence — that is Phase 2. Its scope is argument structure: does the prose actually do what an Approach aim is supposed to do.

## Principles for this phase

**Argument grain, not sentence grain.** Phase 4 fixes the kind of problem where a paragraph is missing, a comparator framing is misleading, a fallback is absent, or the falsification logic does not close. It also fixes paragraph-shape problems where a paragraph is structurally sound but reads poorly at the paragraph level — transitions that don't land, openings that don't earn their weight, paragraphs that wander before reaching their point. Phase 4 owns paragraph shape and paragraph logic. It does not fix word choice, sentence rhythm, or filler. Those are Phase 5 concerns. If Phase 4 catches itself wordsmithing at the sentence level, that is a signal it has drifted out of scope.

**Fix at the surface in this phase.** Lock-when-done means Phase 3's draft is not edited. Phase 4 produces a separate revised draft (saved at `aim_N/phase_4/revised_draft.md`) that holds the fixes. If an issue traces back to a Phase 1 or Phase 2 decision, the fix still lands here — newer phase wins. Phase 4 does not reopen Phase 1, Phase 2, or Phase 3.

**Surface substitutions when they are substantive.** If a fix requires more than a paragraph-level edit — say, a comparator that turns out to be unfair and needs to be swapped for a different one, or a fallback that needs different evidence — surface the substitution to the user as question, context, recommendation before applying it. Small paragraph-grain repairs proceed without surfacing.

**PP&A allocation is explicitly checked.** PP&A is reviewer-critical and the move most likely to thin out in a composing pass. Phase 4 checks the PP&A allocation: is its weight in the draft sufficient relative to its importance? If PP&A is visibly under-allocated, the fix is a paragraph-grain rebuild of PP&A within Phase 4's revised draft, not a flag for someone else to address.

## Deliverable

A revised draft of the aim's Approach subsection at the locked word target, with paragraph-grain fixes applied. The three anchor sentences from Phase 1 remain verbatim. The revised draft is what Phase 5 reads in.

Saved at `aim_N/phase_4/revised_draft.md`.

## The audit corpus

The Approach craft reference's discipline tests are the audit corpus. They cover, at minimum:

- **Aim-anatomy completeness.** Are all five moves present and doing their respective jobs?
- **Substitution.** Does each topic sentence promise something the rest of the paragraph delivers? Can a reader substitute the paragraph's first sentence as a summary of the paragraph?
- **Hypothesis-to-endpoint traceability.** Does the aim's prediction trace cleanly to the endpoints, and the endpoints to what is measured?
- **Comparator isolation.** Do the comparators contest a single dimension each? Is the comparison fair (no strawmen)?
- **Fallback presence.** Are fallbacks named for the failure modes the aim acknowledges?
- **Scope-guardrail vocabulary.** Does the prose stay inside the project's scope language? No drift into clinical-deployment claims, autonomy claims, or other guardrail violations.

In addition to these, Phase 4 runs the PP&A allocation check (above) and the drift catalog in the craft reference (the named drift modes). The full list of tests and drifts lives in the craft reference; this brief names the categories so the agent knows what to load.

## Running the audit

The work shape is read-then-revise, applied across the discipline tests.

**Read the Phase 3 draft cold.** First reading is for fresh impressions. Note where the argument feels off, where a paragraph promises something it does not deliver, where a move is missing weight.

**Run each discipline test against the draft.** Take each test in turn. For each one, identify whether the draft passes, partially passes, or fails. Note the specific paragraphs implicated.

**Cluster the findings.** A single paragraph may be implicated in multiple tests. A single test may surface multiple issues. Group findings by paragraph so the revision pass can address them coherently.

**Revise in the Phase 4 revised draft, not Phase 3's locked draft.** Copy Phase 3's draft to the Phase 4 location, then apply fixes there. Anchor sentences are not edited. Paragraph-grain rewrites are fine; whole-move rewrites are fine when warranted. Sentence-grain edits are out of scope.

**Surface any substantive substitutions before applying.** If a fix requires changing what the aim says — substituting a comparator, dropping a failure mode, adding a fallback — surface as question, context, recommendation. Resolve with the user, then apply.

## Within-phase audit

A second agent reads the revised draft alongside Phase 3's locked draft and the discipline-test findings. The audit checks:

- **Do the applied fixes actually address the findings?** A finding that the comparators were strawmanned should produce a revised draft where the comparators are no longer strawmanned. The audit verifies this.
- **Were any sentence-grain edits applied that belong to Phase 5?** Phase 4's discipline is paragraph-grain only. If Phase 5 work has crept in, the audit flags it.
- **Anchor sentences are still verbatim.** Phase 4 must not have edited them.
- **PP&A allocation is sufficient in the revised draft.** Even if Phase 3 under-allocated, Phase 4 should have rebuilt.
- **The revised draft passes the discipline tests it was supposed to fix.** Issues identified should be issues resolved.

The audit does not run the discipline tests fresh; it checks that Phase 4 ran them and addressed what was found.

The audit produces a short report. If everything checks out, it says so. If not, it names the issue.

## Context loading

- The pipeline philosophy doc
- This phase brief
- The Approach craft reference (the full discipline-test corpus and drift catalog live here)
- The writing guide (relevant to know what is Phase 5's territory and not to encroach)
- Phase 1's locked unified decisions doc
- Phase 2's locked structured fragments doc
- Phase 3's locked draft

References are by role; the agent resolves to filenames in the current environment.

## Sub-agent guidance

The within-phase audit always uses a separate agent.

Within the primary agent's work, the discipline tests can in principle be fanned out across sub-agents — one per test. In practice, the tests are not independent (a finding under substitution often relates to a finding under traceability), and the revision pass that follows benefits from one agent having read all the findings. Default to inline. Delegate only if the draft is unusually long or the findings are unusually numerous.

## Done criteria

Phase 4 is done when:

- Every discipline test has been run against Phase 3's draft.
- Findings have been clustered by paragraph and addressed in the revised draft.
- PP&A allocation has been explicitly checked and addressed if needed.
- Substantive substitutions have been surfaced to the user and resolved before being applied.
- The revised draft preserves the three anchor sentences verbatim.
- The within-phase audit has run and the audit report exists.
- The user has reviewed both and locked the revised draft.

The locked revised draft is what Phase 5 reads in.

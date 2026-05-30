# Phase 3 — Coherence, Polish & Compress

## Role

Phase 3 audits the Phase 2 draft at argument grain, then works it at sentence grain and compresses it to the word band. Its locked deliverable is the near-final draft.

This phase folds the Approach pipeline's Structural Coherence and Reader Polish into one, and absorbs the consolidated audit that the reduced pipeline drops from the earlier phases.

## Principles for this phase

**The later phase wins.** Problems that trace back to Phase 1 or Phase 2 are fixed here, at the surface. The earlier deliverables are not reopened.

**The genre guide is the audit corpus.** The audit is run against `understanding_the_innovation_section.md` — its three moves, its failure modes, and its "so what?" test are the checklist.

**Consequence over novelty, legible to a non-specialist.** The audit's central question is the review question: for each claim, if it is true, what can the field now do that it could not before, and would a smart reader outside the subfield see it.

## Pass A — Coherence audit

Run against the genre guide:

- **"So what?" test** on every claim. If the answer is only "it is new," the claim is novelty, not innovation — fix or cut.
- **Failure-mode sweep:** first-ever (priority over consequence), gadget catalog (tools listed without the shift they create), approach drift (protocols, endpoints, statistics), significance drift (re-arguing why the problem matters), overclaiming (transformation at a scale the Approach cannot support), manufactured novelty (an angle the work does not need).
- **Aim trace:** every claim maps to a Specific Aim, and every aim's novel element is accounted for here.
- **Credibility anchor:** every claim carries the one thing that makes it achievable; the integrative claim shows the coupling can work, not just that the parts exist.
- **Comparator fairness:** the distinctiveness positioning describes prior systems honestly and differentiates from the nearest ones rather than knocking down weak versions.
- **Boundary:** no sentence does Significance's or Approach's work.

## Pass B — Polish

Work the prose at sentence grain:

- Sentence shape, transitions between claims, jargon reduction for the non-specialist reader.
- **Vocabulary discipline:** "real time" appears only as a description of prior art (e.g., the image-guidance model it derives from); the project's own framing uses "runtime," "low-latency," or "sensor-to-formed-signal latency." Match the canonical Specific Aims vocabulary.
- Natural prose over mechanical phrasing; preserve reference diacritics. Reread every edited sentence in full rather than trusting a scan.

## Pass C — Compress

Compress to the 500–650 word band without dropping any claim's three moves or its anchor. Tightening is the first lever; cutting a whole claim is a Phase-1-level change and, if it proves necessary, is surfaced to the user rather than done silently.

## Procedure

1. Load context per the role manifest below — the Phase 2 draft and the genre guide are primary.
2. Run Pass A. A sub-agent may run it as an independent second perspective (see below); the primary agent then applies the fixes.
3. Run Pass B, then Pass C, in the primary agent's context.
4. Save the near-final draft.
5. User reviews and locks Phase 3, or sends it back for revision.

## Context loading

Load these roles before starting:

- The Phase 2 draft
- The Innovation genre guide (the audit corpus)
- The locked Phase 1 frame-and-evidence doc (to confirm claims, anchors, and comparators survived drafting intact)
- The canonical Specific Aims doc (for vocabulary and aim-trace fidelity)

## Sub-agent guidance

Pass A may run as a sub-agent — an independent reader auditing the draft against the genre guide is a genuine second perspective, and it replaces the per-phase within-phase audits the reduced pipeline drops. Passes B and C stay in the primary agent's context, where sentence-grain judgment and compression are best held in one head.

## Done criteria

Phase 3 is done when:

- Pass A found nothing outstanding, or every finding was resolved.
- The prose holds the genre guide's discipline and the project's vocabulary.
- The draft is within the 500–650 word band with every claim's three moves and anchor intact.
- The user has reviewed and locked the near-final draft.

The near-final draft is the Innovation subsection.

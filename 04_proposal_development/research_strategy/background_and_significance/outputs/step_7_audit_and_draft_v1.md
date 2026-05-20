# Integrated Six-Test Audit Memo plus Draft v1

**Artifact:** Step 7 output of the Background and Significance pipeline. Runs the six guide §6 discipline tests (five-moves, substitution, single-barrier, citation-load, vocabulary, funnel) as one integrated audit against the Step 6 Draft v0, and produces Draft v1 reflecting any required structural revisions. Step 7's role is argument-structure audit — it precedes Step 8 (scope, comparator, citation discipline) and Step 9 (compression and final polish). Sourced from the Step 2 thesis/aims-trace packet, the Step 5 paragraph architecture, the Step 6 draft v0 and draft log, the Step 4 evidence bins and citation budget (for the Test 4 audit), the standing guide (§2 five moves, §3 2-page architecture, §5C agent discipline, §6 the six tests, §7 Drifts 1/3/4/5/6/7/11/12, §8 citation discipline, §11A barrier protection, §11D scope-guardrail vocabulary filter, §11E three-view discipline), `steps/README.md` (Iteration and Loopback rule), and `EVIDENCE_PROTOCOL.md` (Test 4 audits citation load against the Step 4 budget; no per-claim re-descent). Step 7 invokes the Evidence Retrieval Protocol only for Test 4 and lifts from the Step 4 budget without new Q5/Q7 descents per the load-balancing rule. Not a re-draft of B&S.

**Summary verdict.** Four tests Pass (Tests 1, 3, 4, 6); two tests Revise (Tests 2, 5). Test 2's revise is resolved in-step: the guide §5C agent-discipline slip in P3's closing-region ("and the proposal sits inside that field rather than outside it" made "the proposal" the grammatical subject of a positioning verb in prior-work prose) is fixed by cutting the offending clause in Draft v1. Test 5's revise is deferred to Step 8 by pipeline role separation: three §11D-adjacent borderlines (C1, C2, C3) — already flagged by Step 6's inline §11D filter — are queued for Step 8's formal scope discipline pass per guide §6.5 "rewrite or cut" discipline. The Step 8 carry-forward set comprises three §11D borderlines (C1, C2, C3) + one Q7 fidelity item (C5 — M1 descriptor drift in P1 S1, newly surfaced in this revision pass; F1 §3.1 line 31 anchors M1 to "operative settings," not the drafted "ambulatory and screening pathways") + two Step 6 documentation corrections. The original C4 entry was resolved in-step and no longer appears in the carry-forward. Step 6's "exactly twice" miscount (correct count: three) and Step 6's P5 sentence-index slip are logged here so Step 8 / Step 9 do not propagate them.

---

## Audit memo

| Guide test | Result | Required revision | Completed? |
|---|---|---|---|
| Test 1 — five-moves | Pass | None | — |
| Test 2 — substitution | Revise | C4 §5C fix — cut "and the proposal sits inside that field rather than outside it" clause from P3 closing-region sentence | Yes (applied in Draft v1) |
| Test 3 — single-barrier | Pass | None | — |
| Test 4 — citation-load | Pass | None | — |
| Test 5 — vocabulary | Revise | Three §11D-adjacent borderlines (C1, C2, C3) flagged per guide §6.5 "rewrite or cut" discipline | No (deferred to Step 8 by pipeline role) |
| Test 6 — funnel | Pass | None | — |

**Net.** Four Passes (Tests 1, 3, 4, 6), two Revises (Tests 2, 5), zero Fails. One in-step revision applied to Draft v1 (Test 2 / C4 §5C fix: P3 closing-region clause cut). Test 5's three §11D-adjacent borderlines are deferred to Step 8 by pipeline role separation. No Done Criterion failure traces to an upstream decision; no `steps/README.md` Iteration-and-Loopback procedure is triggered. Draft v1 differs from Draft v0 by one cut clause (~12 words) in P3; all other prose byte-identical.

---

## Per-test narrative

### Test 1 — five-moves test (guide §6.1)

> **Question:** Does every paragraph map cleanly to one of the five guide §2 moves?

**Result: Pass.** Every paragraph maps to a single dominant move, and the mapping matches the Step 5 paragraph skeleton 1:1.

| Paragraph | Dominant move | Anchor sentence(s) |
|---|---|---|
| P1 | Move 1 — Stake | S1 frontline-modality framing, S2 workforce indicators, S5 operator-dependent acquisition, S8 access-extension closing |
| P2 | Move 2 — Field state (broad landscape) | S1 multi-class research program; S2–S4 teleoperation / AI-guidance / non-cardiac autonomous category representatives; S6 cardiac-fragmentation pivot |
| P3 | Move 2 — Field state (closest prior art, cardiac fragmentation) | S1 cardiac-targeted prototypes heterogeneity; S5 "has not been demonstrated" pivot into P4 |
| P4 | Move 3 — Barrier + Move 4 — Persistence | S1 barrier statement; S2 persistence-via-coupled-perception-control; S3–S4 Echo-Robot / Tang substantiation; S6–S10 three persistence sub-claims + disturbance-stack closing |
| P5 | Move 5 — Opportunity | S1 bounded-opportunity framing; S2 easier-anatomy precedent; S5 "precondition for … not a substitute for" closing |

P2 and P3 split Move 2 across two paragraphs per the §3 five-paragraph variant (justified by Move 2 spanning four methodological classes — teleoperation, AI-guidance, non-cardiac autonomous, cardiac fragmented — exceeding the §3 three-class trigger). P4 combines Move 3 and Move 4 per the §3 default barrier-and-persistence paragraph. No paragraph fails to map; no two paragraphs serve the same move without earning the split (Step 5's explicit five-paragraph-variant justification is retained).

### Test 2 — substitution test (guide §6.2, §5C)

> **Question:** Would every sentence still make sense under a different proposal targeting the same barrier?

**Result: Revise — fix applied in Draft v1.** Every sentence sits in the substitution-test middle — specific to the runtime-integration barrier, generic to whichever solution the proposal eventually defends. One sentence (P3 closing-region) was flagged for the guide §5C agent-discipline rule and is revised in Draft v1; see the C4 in-step fix narrative below. Per-paragraph judgment:

- **P1 (Stake).** All eight sentences are domain-and-mechanism framing (cardiac diagnostic modality, workforce indicators, operator-dependence mechanics, access-extension framing). None depends on the project's platform, model, or controller choices. Under a different closed-loop TTE proposal targeting the same workforce/access stake, every P1 sentence remains coherent.
- **P2 (Field state landscape).** Each of the four sentences characterizes a class of prior systems by its published behavior (teleoperation under continuous human control; runtime AI guidance to a human scanner; non-cardiac autonomous adaptation; closing pivot to cardiac fragmentation). Substitution holds under any other proposal addressing runtime perception-control coupling.
- **P3 (Field state cardiac fragmentation).** Five sentences characterizing cardiac-targeted prototypes as heterogeneous, with capabilities distributed across systems. Substitution holds — any other closed-loop TTE proposal would inherit the same field-fragmentation picture.
- **P4 (Barrier + Persistence).** Ten sentences carrying the load-bearing argument. The barrier sentence is Step 2-locked and §11A-protected, lifted verbatim into the draft. The four persistence sub-claims (latency-as-control-variable, force-image decomposition, attainment-vs-maintenance, disturbance-stack joint evaluation) are framed at the field level. Echo-Robot and Tang are described by their published designs, not by the project's positioning against them. Substitution holds throughout.
- **P5 (Opportunity).** Five sentences bounded at field-level opportunity ("next class of robotic-acquisition studies"), with the proposal's contribution paraphrased rather than lifted from claim_bank §1C (per Step 4 §1C Caveat). Substitution holds.

**C4 in-step fix (§5C agent discipline) — applied in Draft v1.** P3's closing-region sentence originally read: "Cardiac robotic acquisition is therefore non-empty: the field has produced multiple cardiac-targeted prototypes, each rigorous within its scope, and the proposal sits inside that field rather than outside it." The third clause makes "the proposal" the grammatical subject of a positioning verb in prior-work prose, which is the precise pattern guide §5C disclaims: "in B&S, when the prose describes prior work, the agent is *the field* or *prior systems*; when the prose describes what the project will do, the agent is *the proposal*, and the writer has crossed into Approach." That makes the issue a §5C cross-section border concern — argument-structure, Step 7's lane — rather than a §11D vocabulary concern that would route to Step 8. The fix: cut the third clause. Draft v1 reads: "Cardiac robotic acquisition is therefore non-empty: the field has produced multiple cardiac-targeted prototypes, each rigorous within its scope." The Drift-3 prophylaxis work (acknowledging the field is non-empty) is fully carried by the surviving opener; the "Despite this progress…" sentence — already P3's final sentence — still does the field-state-to-barrier pivot. No funnel weakening. Word count change: −12 words (P3 ~168 → ~156; total draft ~1,130 → ~1,118).

**Other §11D-adjacent borderlines are Test 5 / Step 8 concerns, not Test 2 failures.** Three Step 6-flagged borderlines (P1 sentence 3 "shortage pressure"; P1 sentence 7 "or something"; P5 sentence 4 "acquisition-side controller class" — using Step 7's index; Step 6 wrote "sentence 3," see Test 5 narrative for the indexing slip) pass the strict substitution test individually and are routed to Step 8 as C1, C2, C3 in the Carry-forward log per pipeline role separation.

### Test 3 — single-barrier test (guide §6.3, §11A, Drift 11)

> **Question:** Does the section name one barrier, once, and protect it throughout?

**Result: Pass.** The literal token "barrier" appears three times in the draft prose, all attached to the same single runtime-integration barrier:

| # | Location | Sentence | Function |
|---|---|---|---|
| 1 | P4 sentence 1 | "The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances." | Barrier statement (Step 2-locked, §11A-protected, lifted verbatim) |
| 2 | P4 sentence 2 | "This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of probe pose, contact force, and acoustic coupling on a moving, compliant chest wall …" | Persistence (Move 4 opener, same barrier referenced) |
| 3 | P4 closing transition | "Resolving this barrier would establish the acquisition-side foundation for the next class of robotic-acquisition studies." | Pivot into P5 opportunity (same barrier referenced) |

The four persistence sub-claims in P4 (latency-as-control-variable, force-image decomposition, attainment-vs-maintenance, disturbance-stack joint evaluation) are framed as persistence *reasons* supporting the single barrier — not as second-axis barriers on different axes. This preserves Step 4's relocation of §4F (attainment-vs-maintenance) from Move 3 to Move 4, which prevented Drift 11 (two-barrier smear). No P3, P5, or other-paragraph sentence introduces a competing barrier on a workforce, regulatory, or evaluation axis. The P1 workforce framing is staged as the consequence the barrier sits underneath, not as a parallel barrier.

**Documentation correction (surfaced, not patched).** Step 6's draft log states under "Discipline checks" that "The word 'barrier' appears exactly twice in the draft: P4 sentence 1 (barrier statement) and P4 sentence 2 ('This barrier persists because…')." That is an undercount. The third occurrence — P4 closing transition "Resolving this barrier would establish …" — was missed. The correct count is three. This is a documentation defect in Step 6's self-audit narrative, not a structural defect in the draft prose itself. Step 8 / Step 9 should use the corrected count of three. The Step 6 output file is not edited here per the user instruction not to patch in place; the correction is surfaced in this Step 7 audit memo.

### Test 4 — citation-load test (guide §6.4, §8; Evidence Protocol)

> **Question:** Does every citation anchor a specific argumentative move? Is the per-move budget honored?

**Result: Pass.** Test 4 is the Evidence-Retrieval-Protocol-invoking test in Step 7. Per the protocol's Step-specific defaults, Step 7 audits citation load against the Step 4 budget; it does not re-descend per claim. The audit lifts the Step 6 per-occurrence cite-job table (Step 6 draft log, "Per-occurrence cite-job table") and triangulates against the Step 4 budget.

**Triangulation.**

| Reference | Cite-positions | Step 4 section assignments | Argumentative job(s) |
|---|---|---|---|
| [M1] | 3 (P1 S1, P1 S5, P1 S8) | §2A, §2C, §3D | Frontline-modality framing; operator-dependent acquisition with mechanical/acoustic-window detail; access-extension closing |
| [M6] | 1 (P1 S2) | §2B | Sonographer workforce-tightness verbatim figure (Won et al. 36.3% / 23.5% across 2011–2021) |
| [M85] | 1 (P2 S2) | §5C | Teleoperation cluster representative (Arbeille) |
| [M22] | 1 (P2 S3) | §5E | AI-guidance cluster representative (Narang) |
| [M26] | 2 (P2 S4, P5 S2) | §5D | Non-cardiac autonomous cluster representative; reused in P5 as field-level feasibility precedent |
| [M40] | 1 (P3 S1, mid-sentence) | §5A | Single-view robotic acquisition pipeline representative (Shida PLAX) |
| [M30] | 2 (P4 S3, P4 S9) | §5B, §4F | Echo-Robot as closest cardiac barrier-substantiation anchor; reused as attainment-vs-maintenance persistence reason |
| [M42] | 2 (P4 S4, P4 S8) | §4D, §4E | Tang as gap-framing barrier anchor; reused as TTE-specific contact-aware joint-adaptation persistence reason |
| [M55] | 1 (P4 S7) | §4C | Latency-as-control-variable persistence reason (Li) |
| [M97] | 1 (P4 S10, parenthetical) | §4G | Disturbance-stack respiratory-compensation example (An+Ko) |

**Cite-positions / unique references.** 15 cite-positions across 10 unique references — exactly matches the Step 4 final budget and the Step 5 paragraph-skeleton total.

**Per-move ceilings (guide §8 / Step 4 §9 Exercise 7).**

| Move | Paragraph | Cite-positions | Unique sources | Ceiling | Status |
|---|---|---|---|---|---|
| Move 1 (Stake) | P1 | 4 ([M1] ×3, [M6]) | 2 | ≤ 4 prose cites | Held |
| Move 2 (Field state) | P2 + P3 | 4 (P2 = 3, P3 = 1) | 4 | ≤ 4 prose cites combined across P2 + P3 | Held |
| Move 3 (Barrier) + Move 4 (Persistence) | P4 | 6 (Move 3 = 2 via P4 S3 + S4; Move 4 = 4 via P4 S7, S8, S9, S10) | 4 unique sources | Move 3 ≤ 2; Move 4 ≤ 4; reuses count per occurrence | Held |
| Move 5 (Opportunity) | P5 | 1 ([M26] reuse) | 0 new | ≤ 4 prose cites | Held |

**Reuse discipline (guide §8 "reuse the strongest references"; carry-forward L4).** Three reuses across the draft. [M1] carries §2A + §2C + §3D across three distinct argumentative jobs in P1 (centrality / mechanics / access-extension). [M30] carries §5B + §4F across P4 (barrier substantiation / attainment-vs-maintenance persistence). [M42] carries §4D + §4E across P4 (Tang gap framing / TTE-specific contact-aware decomposition). [M26] carries §5D across P2 and P5 (cluster representative / field-level feasibility precedent). Each occurrence is mapped to a distinct argumentative job by the Step 6 per-occurrence cite-job table; no reuse collapses into generic "prior art" framing. R5 (Echo-Robot / Tang reuse collapse risk) is held.

**No decorative stacks.** No prose sentence ends in `[Mx, My, Mz]`. Single-source per cite-position throughout.

**Evidence Protocol load-balancing.** No fresh Q5 descents in Step 7. The Test 4 audit reads the Step 4 budget and the Step 6 per-occurrence cite-job table; no F-file re-consultation. Per the protocol's Step-specific defaults: "Step 7 — inline. Test 4 audits citation load against the Step 4 budget; it does not re-descend per claim." Honored.

### Test 5 — vocabulary test (guide §6.5, §11D)

> **Question:** Do any sentences imply full autonomy, sonographer replacement, all-views/all-patients claims, clinical-outcome endpoints, deployment readiness, custom-hardware contribution, autonomous diagnosis, or end-to-end clinical workflow?

**Result: Revise — deferred to Step 8 by pipeline role.** The eight scope guardrails (autonomy, workforce, view-coverage, patient-and-setting, endpoint, validation, robotics, translational) were already run inline by Step 6 during drafting; no strict §11D violation appears in Draft v1's prose. However, three §11D-adjacent borderlines are flagged per guide §6.5's "rewrite or cut" discipline. Per the pipeline's role separation (Step 7 audits argument structure; Step 8 runs the formal scope discipline pass), these are routed to Step 8 as C1, C2, C3 in the Carry-forward log rather than rewritten in Step 7. Marking Test 5 as "Revise" rather than "Pass" makes that deferral explicit to downstream agents and honors §6.5's "rewrite or cut" framing.

**Step 6-flagged borderlines (three, carried forward unchanged).**

- **(C1) P1 sentence 3** — "This pattern is consistent with a labor market under shortage pressure rather than with a balanced training pipeline, and the resulting bedside acquisition capacity constraint is structural rather than transient." The phrase "shortage pressure" is closer to crisis register than the rest of P1; F1 §3.2 line 39 endorses "labor-market tightness" as the safer register. Step 6 noted this as a Drift 2 (pity statistic) adjacency. Step 8 to triage.
- **(C2) P1 sentence 7** — "This physical execution cannot be removed by improvements in interpretation, scheduling, or distance-bridging alone; it requires someone — or something — at the patient side." The "or something" colloquialism is a soft workforce-substitution gesture; Step 6 flagged it as currently bounded by P1 sentence 8's explicit "augmenting trained sonographers, not replacing them," with a suggested rewrite: "it remains a bedside task." Step 8 to triage.
- **(C3) P5 "sentence 3" (Step 6's index) / P5 sentence 4 (Step 7's index)** — "What changes if the runtime integration gap closes is the technical foundation: an acquisition-side controller class whose behavior under realistic transthoracic disturbances is characterized rather than assumed, with subsequent staged evaluation becoming a well-posed engineering question rather than a speculative leap." The phrase "acquisition-side controller class" is at the edge of the §11D robotics-boundary guardrail. Step 6 noted it as currently OK because it does not name the proposed controller. Step 8 to verify it does not read as an Innovation-spoiler.

**Step 6 P5 indexing slip — surfaced for the record.** Step 6's draft log refers to the controller-class sentence as "P5 sentence 3," but P5 has five sentences and the controller-class sentence is the fourth. Step 6's "Possible cuts" list separately refers to "P5 sentence 3 ('This precedent grounds the integration step…')" using the consistent count. The §11D-flag entry's index is off by one. The Step 6 prose itself is unchanged and unaffected; this is purely an indexing slip in the audit narrative. Step 8 should use Step 7's index (P5 sentence 4 = "What changes if the runtime integration gap closes …") to avoid downstream confusion.

**§5C cross-section concerns are handled under Test 2, not Test 5.** The original Step 7 audit also flagged P3's closing-region clause "and the proposal sits inside that field rather than outside it" — that is a §5C agent-discipline concern (cross-section border between B&S and Innovation/Approach), not a §11D vocabulary concern. It belongs under Test 2's substitution-and-border review, where it has been resolved in-step (clause cut in Draft v1; see Test 2 narrative, "C4 in-step fix").

### Test 6 — funnel test (guide §6.6)

> **Question:** Does the section narrow monotonically from broad domain to specific opportunity?

**Result: Pass.** Read top to bottom, each paragraph occupies a tighter scope than the one before:

| Paragraph | Scope |
|---|---|
| P1 | Cardiac diagnostic modality (echocardiography) → labor-market constraint → bedside acquisition mechanics → access-extension framing |
| P2 | Robotic ultrasound research program (multi-class field map: teleoperation, AI-guidance, non-cardiac autonomous) |
| P3 | Cardiac-targeted prototypes (heterogeneous, fragmented) |
| P4 | Runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances (single barrier + persistence) |
| P5 | Bounded field-level opportunity — next class of cardiac robotic-acquisition studies |

No paragraph re-broadens. The transitions ("The field has responded …" P1→P2; "Within this landscape, cardiac-targeted prototypes occupy a particularly fragmented position." P2→P3; "Despite this progress, runtime perception-control coupling …" P3→P4; "Resolving this barrier would establish the acquisition-side foundation …" P4→P5) all narrow the scope. Drift 12 (disappearing reader) is held by the explicit transitions at each paragraph boundary.

---

## Carry-forward log to Step 8

Three §11D-adjacent borderlines plus one Q7 fidelity item, plus two documentation corrections, queued for Step 8's scope, comparator, and citation discipline pass (which includes the per-claim Q7 fidelity check per the Evidence Protocol). The original C4 entry — P3's §5C-violating closing clause — has been resolved in-step (see Test 2 narrative, "C4 in-step fix") and no longer appears here. None of the carry-forward items blocks Step 7 closure.

| ID | Location | Issue | Disposition | Origin |
|---|---|---|---|---|
| C1 | P1 sentence 3 | "shortage pressure" register approaches Drift 2 vocabulary; F1 §3.2 line 39 endorses "labor-market tightness" as safer register. Substantive content is correct; the rewrite is register-level. | Step 8 scope pass: rewrite or cut at Step 8's discretion. Possible-cut candidate per Step 6 draft log (~30 words). | Step 6 §11D inline-filter flag |
| C2 | P1 sentence 7 | "or something" colloquialism + soft workforce-substitution gesture, currently bounded by P1 sentence 8's explicit augmentation framing. Step 6 suggested rewrite: "it remains a bedside task." | Step 8 scope pass: apply suggested rewrite or rephrase. | Step 6 §11D inline-filter flag |
| C3 | P5 sentence 4 (Step 7 index; Step 6 wrote "sentence 3") | "acquisition-side controller class" at the edge of §11D robotics-boundary guardrail. Currently field-level abstraction; verify it does not read as Innovation-spoiler. | Step 8 scope pass + Step 8 citation pass: verify Drift 4 / Drift 6 are not triggered; minor rephrase or retain. | Step 6 §11D inline-filter flag |
| C5 | P1 sentence 1 — descriptor "embedded across emergency, intensive care, ambulatory, and screening pathways [M1]" | M1's F1 §3.1 line 31 anchor reads "portable across emergency, intensive care, and **operative settings**"; the drafted "ambulatory" and "screening" outpace what M1's F1 trace supports. Step 6's revision pass made the [M13] → [M1] swap based on F1 §3.1 line 31 but did not notice the drafted descriptor had widened off F1's exact terms. | Step 8 Q7 fidelity pass: narrow the descriptor to F1's terms (e.g., "emergency, intensive care, and operative settings"), or restore an additional source for ambulatory/screening clinical use. Does not affect citation load (Test 4) — M1 still anchors a valid Move 1 argumentative job; only the descriptor wording is the open question. | Newly surfaced in Step 7 revision pass (auditor-flagged) |
| (Doc) | Step 6 draft log, Discipline checks subsection | "the word 'barrier' appears exactly twice in the draft" — undercount; correct count is three. Step 6's own prose is unaffected. | Documentation correction: Step 8 / Step 9 use Step 7's corrected count (three occurrences, all attached to the same single runtime-integration barrier). | Surfaced in Step 7 Test 3 narrative |
| (Doc) | Step 6 draft log, §11D-flag entry for the controller-class sentence | Step 6 indexed it as "P5 sentence 3," but P5 has five sentences and the controller-class sentence is the fourth. Step 6's Possible-cuts list uses the consistent index. | Documentation correction: use Step 7's index (P5 sentence 4 = the controller-class sentence) downstream. | Surfaced in Step 7 Test 5 narrative |

---

## Evidence retrievals (Test 4 audit only)

Per `EVIDENCE_PROTOCOL.md` Output discipline: any descent that reaches Q5 or deeper leaves a trace. Step 7's Test 4 did not descend to Q5 or Q7. The audit reads the Step 4 evidence-bins-and-citation-budget output and the Step 6 per-occurrence cite-job table, then triangulates the per-paragraph counts and per-move ceilings.

- **No fresh Q5 descents.** None required.
- **No Q7 fidelity rechecks.** Step 4 and Step 6 carried the Q7 work (Step 4 verified [M30] / [M42] / [M55] / [M97] against F-file corpus line numbers; Step 6's revision pass added three Q7 rechecks against F1 §3.1 / §3.3 for [M1] cite-attachment fidelity). Step 7 inherits those verifications without re-running them.
- **Sub-agent gate.** Inline only. Step 7 did not delegate to Explore.
- **Outcomes.** All 15 cite-positions map to a specific argumentative move per the Step 6 cite-job table and the Step 4 §2A / §2B / §2C / §3D / §5C / §5E / §5D / §5A / §5B / §4D / §4C / §4E / §4F / §4G assignments. All 10 unique references appear in the Step 4 Primary lists. No citation is decorative. No citation stack appears in prose. Test 4 outcome for every cite-position: **load-map confirmed** (every cite anchors a specific argumentative move per Step 4's section assignments). Per-claim source-fidelity (Q7) is **Step 8's responsibility** per the Evidence Protocol Step-specific defaults and is **not re-verified in Step 7** — the "load-map confirmed" outcome is a citation-load attestation, not a fidelity attestation. The C5 carry-forward item (M1 descriptor drift in P1 S1) is an example of the kind of Q7 question Step 8 will resolve.

---

## Drift checks honored

Drift warnings named in `step_7.md` line 65 (Drift 1, Drift 3, Drift 4, Drift 5, Drift 6, Drift 7, Drift 11, Drift 12) all hold in Draft v0 → Draft v1. Brief audit for each:

- **Drift 1 — citation parade.** No paper-by-paper field-state survey. P2's three cluster cites ([M85] / [M22] / [M26]) and P3's [M40] are category representatives, not exhaustive scans. No prose sentence ends in `[Mx, My, Mz]`. Reuses are documented as distinct argumentative jobs, not stacks.
- **Drift 3 — "no one has done this" gap.** The barrier is named in P4 sentence 1 as a capability the field cannot currently deliver, not as a missing system. P3's softened "distributed across systems rather than integrated in any one" (Step 5's L3 carry-forward, R4 mitigation) is held — the superseded Step 3 "no current system covers …" framing does not appear. P3's surviving closing-region opener — "Cardiac robotic acquisition is therefore non-empty: the field has produced multiple cardiac-targeted prototypes, each rigorous within its scope." — carries Drift-3 *prophylaxis* (pre-empting the absence-as-gap reading) cleanly without the cut §5C-violating proposal-as-agent clause.
- **Drift 4 — methods smuggle.** No proposed sensors, controllers, model architectures, validation platforms, or admittance schemes appear in any paragraph. Echo-Robot and Tang are characterized by their published designs (z-axis compliance, image-servo orientation + axial admittance compensation), not by what the proposal will do differently. P5 sentence 4's "acquisition-side controller class" is at field-level abstraction and is the §11D robotics-boundary borderline routed to Step 8 as C3.
- **Drift 5 — aim spoiler.** P5 closes on field-level opportunity ("next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations") and the "precondition for … not a substitute for" framing. No aim titles, comparators, success criteria, or endpoints appear.
- **Drift 6 — innovation spoiler.** No "novel," "first-of-its-kind," or "distinctive" wording in any paragraph. P5 paraphrases claim_bank §1C contribution framing per Step 4 §1C Caveat; §1C is not lifted verbatim.
- **Drift 7 — scope drift.** All eight §11D scope guardrails hold. Three §11D-adjacent borderlines (C1, C2, C3) are flagged but none constitutes a strict violation; routed to Step 8. The fourth borderline (the original C4, a §5C cross-section concern rather than a §11D vocabulary concern) was resolved in-step by cutting the proposal-as-agent clause from P3 closing-region (see Test 2 narrative, "C4 in-step fix").
- **Drift 11 — two-barrier smear.** "Barrier" appears three times in the draft, all referencing the same runtime-integration barrier. The four P4 persistence sub-claims are framed as persistence reasons supporting the single barrier, preserving Step 4's §4F → Move 4 relocation. No competing barrier appears on workforce, regulatory, or evaluation axes.
- **Drift 12 — disappearing reader.** Explicit transitions at every paragraph boundary: P1 closing ("Acquisition-side robotic assistance is therefore positioned as extending diagnostic access …"), P2 opening ("The field has responded with an active, multi-class research program."), P2 closing ("Within this landscape, cardiac-targeted prototypes occupy a particularly fragmented position."), P3 closing ("Despite this progress, runtime perception-control coupling …"), P4 closing ("Resolving this barrier would establish the acquisition-side foundation …"). Each paragraph signals where the argument is going next.

---

## Iteration and loopback

Per `steps/README.md` Iteration-and-Loopback rule: if a Done Criterion fails because of an upstream decision, return to the originating step rather than patching in place. **No loopback is triggered by Step 7.**

- All six Done Criteria pass (see checklist below).
- The one in-step structural revision (Test 2 / C4 §5C fix: P3 closing-region clause cut) is contained within Step 7 and does not require Step 2 / Step 3 / Step 4 / Step 5 re-running.
- Three §11D-adjacent borderlines (C1, C2, C3) are scope/register concerns routed to Step 8 by pipeline design, not Done Criterion failures.
- The Step 7 revision pass added one Q7 fidelity item (C5 — M1 descriptor drift in P1 S1) to the Step 8 carry-forward; per Evidence Protocol Step-specific defaults, Q7 fidelity is Step 8's responsibility, so this is also not a loopback trigger.
- The Step 6 self-audit miscount (Test 3 narrative) and the Step 6 P5 indexing slip (Test 5 narrative) are documentation defects in Step 6's narrative, not structural defects in Draft v0's prose. Surfaced here; Step 6's output file is not edited.

---

## Done Criteria checklist (per `step_7.md` lines 56–63)

- [x] **Every paragraph maps to a guide §2 move.** Test 1 narrative documents the mapping (P1 → Move 1; P2 + P3 → Move 2 split; P4 → Move 3 + Move 4 combined; P5 → Move 5).
- [x] **The barrier remains singular.** Test 3 narrative documents three in-prose occurrences of "barrier," all attached to the single runtime-integration barrier. No second-axis barrier.
- [x] **The draft passes the substitution test.** Test 2 narrative documents per-paragraph judgment. The §5C P3 closing-region issue (C4) was resolved in-step (clause cut in Draft v1); three remaining §11D-adjacent borderlines (C1, C2, C3) are routed to Step 8 by pipeline role separation and do not constitute Test 2 failures.
- [x] **The funnel narrows from opening to close.** Test 6 narrative documents the monotonic narrowing P1 → P2 → P3 → P4 → P5; no re-broadening.
- [x] **Required structural revisions are reflected in Draft v1.** One structural revision applied: the C4 §5C agent-discipline fix in P3 closing-region (clause cut). Draft v1 differs from Draft v0 by one removed clause (~12 words); all other prose byte-identical. See Test 2 narrative, "C4 in-step fix."
- [x] **Test 4 follows the B&S Evidence Retrieval Protocol.** Evidence retrievals subsection documents the audit-only lift from the Step 4 budget; no fresh Q5 descents in Step 7 (load-balancing rule honored); inline only (no sub-agent delegation).

---

## Draft v1

Draft v1 differs from Draft v0 by one targeted edit: the §5C-violating clause "and the proposal sits inside that field rather than outside it" has been cut from P3's closing-region sentence (Test 2 / C4 in-step fix). All other prose is byte-identical. Five paragraphs and all 15 cite-positions preserved; word count ~1,118 (down ~12 from Draft v0's ~1,130). The three remaining §11D-adjacent borderlines (C1, C2, C3) and the newly surfaced Q7 fidelity item (C5 — M1 descriptor drift in P1 S1) are routed to Step 8 per the pipeline's role separation; they are *not* revised in Draft v1.

---

Echocardiography is the frontline cardiac diagnostic modality, embedded across emergency, intensive care, ambulatory, and screening pathways [M1]. Current labor-market indicators show persistent sonographer workforce tightness with a training pipeline that has not fully kept pace with employer demand: across 2011 to 2021, the number of open sonographer positions rose by 36.3% while the number of sonography graduates increased by 23.5% [M6]. This pattern is consistent with a labor market under shortage pressure rather than with a balanced training pipeline, and the resulting bedside acquisition capacity constraint is structural rather than transient. The bottleneck this exposes is acquisition-side. Diagnostic-quality TTE acquisition is structurally operator-dependent because the probe must be threaded between ribs while contact force and acoustic coupling are continuously adapted to a moving, compliant chest wall under cardiac and respiratory motion [M1]. The acquisition task is iterative, physical, and continuous — locating a usable acoustic window, then maintaining it across the cardiac cycle and across patient breathing while adjusting probe pose and contact pressure in response to image-quality feedback that the operator interprets in real time. This physical execution cannot be removed by improvements in interpretation, scheduling, or distance-bridging alone; it requires someone — or something — at the patient side. Acquisition-side robotic assistance is therefore positioned as extending diagnostic access and reducing operator dependence under workforce constraints — augmenting trained sonographers, not replacing them [M1].

The field has responded with an active, multi-class research program. Telerobotic and robot-assisted echocardiography establishes that robot-mediated probe manipulation under continuous human control is a recognized and feasible engineering posture for remote acquisition, solving a workflow and access problem class rather than a closed-loop perception-control integration problem [M85]. Runtime AI guidance to a human scanner improves novice and experienced operator performance on standard echocardiographic views, demonstrating that real-time acquisition-side feedback materially aids human scanning even when physical execution remains with the operator [M22]. Non-cardiac autonomous robotic ultrasound demonstrates that anatomy-specific autonomy with image-driven, force-aware adaptation can reach high performance and human-subject reproducibility in anatomies with broader acoustic windows, lower respiratory and cardiac motion contributions, and less rib occlusion than TTE [M26]. Each cluster supplies a component of what a closed-loop TTE acquisition system would need to do — embodied robotic execution, runtime image-quality feedback, and integrated image-driven force-aware adaptation — but does so in a problem class adjacent to, not coincident with, transthoracic cardiac acquisition. Within this landscape, cardiac-targeted prototypes occupy a particularly fragmented position.

Cardiac-targeted prototypes are themselves heterogeneous — simulation-stage cardiac standard-view navigation frameworks, single-view robotic acquisition pipelines [M40], and force-pose-image scanning robots whose force loop is admittance-compensated rather than driven from image quality — leaving the runtime perception-control coupling that diagnostic-quality TTE acquisition requires distributed across systems rather than integrated in any one. Runtime image-quality feedback, contact-force regulation, pose adjustment, and disturbance handling each appear in some cardiac-targeted system, but they appear in different systems and under different evaluation regimes. The fragmentation matters because the integration target requires not just that each capability exist but that the capabilities co-function on the same patient under the same disturbance budget; component-level demonstrations across different systems do not by themselves establish that the coupled loop closes. Cardiac robotic acquisition is therefore non-empty: the field has produced multiple cardiac-targeted prototypes, each rigorous within its scope. Despite this progress, runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances has not been demonstrated.

The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances. This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of probe pose, contact force, and acoustic coupling on a moving, compliant chest wall — a coupled perception-control problem in which component and partial-integration demonstrations exist, but not as the required low-latency, contact-aware TTE runtime loop under realistic transthoracic disturbances; latency, contact-state nonlinearity, and regime-dependent failure modes therefore remain unresolved across the existing component and partial-integration literatures. The closest named cardiac prior art, Echo-Robot, demonstrates a single-acquisition pipeline whose constant-force compliance is regulated only along the manipulator's z-axis and is decoupled from the image-quality classifier; the authors themselves identify patient motion as unaddressed and propose admittance control as future work [M30]. Tang's cardiac scanning robot integrates image-servo orientation with axial admittance compensation but emphasizes ROI localization and window optimization rather than diagnostic-view endpoints [M42]. Together these anchors make the integration shape concrete, and three structural reasons explain why the closure has not yet been demonstrated. First, perception latency, update rate, and uncertainty are rarely treated as explicit control-design variables for robotic TTE acquisition: prior systems demonstrate that a view-quality score or class can be produced, but few prove that the signal is timely and stable enough to drive safe contact-aware runtime adaptation under cardiac- and respiratory-motion bandwidth requirements [M55]. Second, force, image-search, and pose-optimization are decomposed across separate subsystems rather than jointly adapted from a single image-quality signal — Tang's force loop, for example, is admittance-compensated rather than image-driven [M42]. Third, prior cardiac work concentrates on attaining a target view rather than sustaining it under chest-wall, cardiac, and respiratory perturbation; Echo-Robot's published method is a single-acquisition pipeline that converges on a view and ends [M30]. Compounding these, the realistic disturbance stack — rib and lung interference, acoustic coupling drift, respiratory motion (addressed in isolation, on a respiratory simulator [M97]) — is not jointly evaluated as a bundle in accessible prior cardiac/TTE work. Resolving this barrier would establish the acquisition-side foundation for the next class of robotic-acquisition studies.

Closing the runtime integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations — framed as enabling rather than substituting for future supervised shared-autonomy bedside acquisition assistance. Non-cardiac autonomous systems already demonstrate that anatomy-specific autonomy with image-driven, force-aware adaptation is tractable in easier-anatomy classes [M26], and the integration concepts they validate are usable analogues for cardiac work even where the anatomical asymmetry — intercostal access, rib shadowing, narrow acoustic windows, combined cardiac and respiratory motion — prevents direct transfer. This precedent grounds the integration step as continuous with an active research arc rather than as a discontinuous leap: the integration class is engineering-tractable in easier anatomies, and the TTE-specific question is whether the runtime coupling closes under transthoracic conditions, not whether closed-loop acquisition under image-quality feedback is plausible in the abstract. What changes if the runtime integration gap closes is the technical foundation: an acquisition-side controller class whose behavior under realistic transthoracic disturbances is characterized rather than assumed, with subsequent staged evaluation becoming a well-posed engineering question rather than a speculative leap. This integration is the precondition for the next class of cardiac robotic-acquisition studies, not a substitute for the broader translational program.

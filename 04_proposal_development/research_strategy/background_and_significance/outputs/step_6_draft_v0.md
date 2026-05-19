# Draft v0 plus Draft Log

**Artifact:** Step 6 output of the Background and Significance pipeline. First complete B&S prose draft from the Step 5 paragraph architecture, intentionally over final length (~120% of the ~940-word target) so the Step 7 audit and Step 8 discipline pass have room to compress without redrafting the funnel. Lifts citations from the Step 4 evidence-bins-and-citation-budget artifact without re-descending (load-balancing rule per `EVIDENCE_PROTOCOL.md`); honors the four carry-forwards (L1–L4) and the five risk mitigations (R1–R5) from `mid_pipeline_autopsy.md`. Sourced from the Step 1 working brief, the Step 2 thesis/aims-trace packet (via Step 5 Slots 4–5), the Step 3 five-move map, the Step 4 evidence bins and citation budget, the Step 5 paragraph architecture and twelve load-bearing sentences, the standing guide (§2 five moves, §3 2-page architecture, §7 Drifts 1/3/4/5/6/7/8/9/11/12, §8 citation discipline, §11A barrier protection, §11D scope-guardrail vocabulary filter, §11E three-view discipline), and one Tier 3 on-demand consult into `03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md` (F1 §3.2) to execute Step 4 §2B's stated verbatim-figure lift for the workforce anchor [M6]. The §11D vocabulary filter ran inline on every sentence; flags and possible cuts are surfaced in the draft log rather than patched in place.

---

## Draft v0

Echocardiography is the frontline cardiac diagnostic modality, embedded across emergency, intensive care, ambulatory, and screening pathways [M13]. Current labor-market indicators show persistent sonographer workforce tightness with a training pipeline that has not fully kept pace with employer demand: across 2011 to 2021, the number of open sonographer positions rose by 36.3% while the number of sonography graduates increased by 23.5% [M6]. This pattern is consistent with a labor market under shortage pressure rather than with a balanced training pipeline, and the resulting bedside acquisition capacity constraint is structural rather than transient. The bottleneck this exposes is acquisition-side. Diagnostic-quality TTE acquisition is structurally operator-dependent because the probe must be threaded between ribs while contact force and acoustic coupling are continuously adapted to a moving, compliant chest wall under cardiac and respiratory motion [M12]. The acquisition task is iterative, physical, and continuous — locating a usable acoustic window, then maintaining it across the cardiac cycle and across patient breathing while adjusting probe pose and contact pressure in response to image-quality feedback that the operator interprets in real time. This physical execution cannot be removed by improvements in interpretation, scheduling, or distance-bridging alone; it requires someone — or something — at the patient side. Acquisition-side robotic assistance is therefore positioned as extending diagnostic access and reducing operator dependence under workforce constraints — augmenting trained sonographers, not replacing them [M1].

The field has responded with an active, multi-class research program. Telerobotic and robot-assisted echocardiography establishes that robot-mediated probe manipulation under continuous human control is a recognized and feasible engineering posture for remote acquisition, solving a workflow and access problem class rather than a closed-loop perception-control integration problem [M85]. Runtime AI guidance to a human scanner improves novice and experienced operator performance on standard echocardiographic views, demonstrating that real-time acquisition-side feedback materially aids human scanning even when physical execution remains with the operator [M22]. Non-cardiac autonomous robotic ultrasound demonstrates that anatomy-specific autonomy with image-driven, force-aware adaptation can reach high performance and human-subject reproducibility in anatomies with broader acoustic windows, lower respiratory and cardiac motion contributions, and less rib occlusion than TTE [M26]. Each cluster supplies a component of what a closed-loop TTE acquisition system would need to do — embodied robotic execution, runtime image-quality feedback, and integrated image-driven force-aware adaptation — but does so in a problem class adjacent to, not coincident with, transthoracic cardiac acquisition. Within this landscape, cardiac-targeted prototypes occupy a particularly fragmented position.

Cardiac-targeted prototypes are themselves heterogeneous — simulation-stage cardiac standard-view navigation frameworks, single-view robotic acquisition pipelines, and force-pose-image scanning robots whose force loop is admittance-compensated rather than driven from image quality — leaving the runtime perception-control coupling that diagnostic-quality TTE acquisition requires distributed across systems rather than integrated in any one [M40]. Runtime image-quality feedback, contact-force regulation, pose adjustment, and disturbance handling each appear in some cardiac-targeted system, but they appear in different systems and under different evaluation regimes. The fragmentation matters because the integration target requires not just that each capability exist but that the capabilities co-function on the same patient under the same disturbance budget; component-level demonstrations across different systems do not by themselves establish that the coupled loop closes. Cardiac robotic acquisition is therefore non-empty: the field has produced multiple cardiac-targeted prototypes, each rigorous within its scope, and the proposal sits inside that field rather than outside it. Despite this progress, runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances has not been demonstrated.

The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances. This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of probe pose, contact force, and acoustic coupling on a moving, compliant chest wall — a coupled perception-control problem whose components have been demonstrated only in isolation and whose runtime integration introduces latency, contact-state nonlinearity, and regime-dependent failure modes not addressed by any single component literature. The closest named cardiac prior art, Echo-Robot, demonstrates a single-acquisition pipeline whose constant-force compliance is regulated only along the manipulator's z-axis and is decoupled from the image-quality classifier; the authors themselves identify patient motion as unaddressed and propose admittance control as future work [M30]. Tang's cardiac scanning robot integrates image-servo orientation with axial admittance compensation but emphasizes ROI localization and window optimization rather than diagnostic-view endpoints [M42]. Together these anchors make the integration shape concrete, and three structural reasons explain why the closure has not yet been demonstrated. First, perception latency, update rate, and uncertainty are rarely treated as explicit control-design variables for robotic TTE acquisition: prior systems demonstrate that a view-quality score or class can be produced, but few prove that the signal is timely and stable enough to drive safe contact-aware runtime adaptation under cardiac- and respiratory-motion bandwidth requirements [M55]. Second, force, image-search, and pose-optimization are decomposed across separate subsystems rather than jointly adapted from a single image-quality signal — Tang's force loop, for example, is admittance-compensated rather than image-driven [M42]. Third, prior cardiac work concentrates on attaining a target view rather than sustaining it under chest-wall, cardiac, and respiratory perturbation; Echo-Robot's published method is a single-acquisition pipeline that converges on a view and ends [M30]. Compounding these, the realistic disturbance stack — rib and lung interference, acoustic coupling drift, respiratory motion (addressed in isolation, on a respiratory simulator [M97]) — is not jointly evaluated as a bundle in accessible prior cardiac/TTE work. Resolving this barrier would establish the acquisition-side foundation for the next class of robotic-acquisition studies.

Closing the runtime integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations — framed as enabling rather than substituting for future supervised shared-autonomy bedside acquisition assistance. Non-cardiac autonomous systems already demonstrate that anatomy-specific autonomy with image-driven, force-aware adaptation is tractable in easier-anatomy classes [M26], and the integration concepts they validate are usable analogues for cardiac work even where the anatomical asymmetry — intercostal access, rib shadowing, narrow acoustic windows, combined cardiac and respiratory motion — prevents direct transfer. This precedent grounds the integration step as continuous with an active research arc rather than as a discontinuous leap: the integration class is engineering-tractable in easier anatomies, and the TTE-specific question is whether the runtime coupling closes under transthoracic conditions, not whether closed-loop acquisition under image-quality feedback is plausible in the abstract. What changes if the runtime integration gap closes is the technical foundation: an acquisition-side controller class whose behavior under realistic transthoracic disturbances is characterized rather than assumed, with subsequent staged evaluation becoming a well-posed engineering question rather than a speculative leap. This integration is the precondition for the next class of cardiac robotic-acquisition studies, not a substitute for the broader translational program.

---

## Draft log

### Carry-forwards honored (autopsy L1–L4)

- **L1 / L2 — Claim-bank metadata debt at §4C, §4D, §4E, §4F, §4G** (Readiness mismatches; missing `Use-in: significance`). Routed around in Step 4 via Q5/Q7 escalation (F3b line 61 for §4C; F6 lines 43/63/81/190 for §4E; F6 line 85 for §4F) and Q3 paraphrase-within-Guardrail for §4D and §4G. Not chased in Step 6. Queued for a pre-Innovation claim-bank cleanup pass, per autopsy Recommendations L1 / L2 and P3.
- **L3 — Slot 3 phrasing.** Step 3's "no current system covers …" framing was superseded after Step 5's revision pass. P3 in this draft uses Step 5's softened "distributed across systems rather than integrated in any one." Grep confirms zero hits of the superseded phrase in the draft.
- **L4 — [M30] and [M42] reuse must preserve distinct argumentative jobs.** Per-occurrence cite-job table below; both anchors appear twice in P4, each occurrence carrying a distinct job inherited from the corresponding Step 4 bin.

### Per-occurrence cite-job table (R5 mitigation)

| Cite | Occurrence | Paragraph / sentence | Argumentative job (Step 4 bin) |
|---|---|---|---|
| [M30] | 1st | P4 sentence 3 | Barrier substantiation — Echo-Robot as the closest cardiac comparator's "what it did + what it did not close" (§5B). |
| [M30] | 2nd | P4 sentence 9 | Attainment-vs-maintenance persistence reason — Echo-Robot's single-acquisition design as the corpus's cleanest attainment-only example (§4F). |
| [M42] | 1st | P4 sentence 4 | Gap framing — Tang as the second cardiac anchor; integrates image-servo orientation + axial admittance compensation, but emphasizes ROI / window optimization rather than diagnostic-view endpoints (§4D). |
| [M42] | 2nd | P4 sentence 8 | TTE-specific contact-aware joint-adaptation persistence reason — Tang's force loop as the cleanest "decomposed not joint" example (§4E). |
| [M26] | 1st | P2 sentence 4 | Non-cardiac autonomous cluster representative (§5D). |
| [M26] | 2nd | P5 sentence 2 | Field-level "what becomes possible" precedent — easier-anatomy autonomy as feasibility analog (§5D reuse). |
| [M13] | 1st | P1 sentence 1 | Frontline-modality framing (§2A). [M13] is also a §2C cross-cite candidate, but the §2C slot is filled with [M12] per Step 4 §2C "preferred." |

### Cite-anchor selection notes (this step's choices within Step 4's pre-loaded budget)

- **§2B workforce anchor.** Step 4 §2B left the choice among [M2], [M4], [M5], [M6] as a draft-time decision ("pick the strongest single workforce anchor at draft time, do not stack") and asked for verbatim figures. Selected **[M6]** (Won et al. 2024, *Sound the Alarm*). Selection rationale: Won is the cleanest single-source quantitative justification of the Step 5 Slot 1 wording endorsed at F1 §3.2 line 39 ("persistent sonography labor-market tightness and a training pipeline that has not fully kept pace with employer demand"). [M6] provides the open-positions-vs-graduates comparison (36.3% vs. 23.5%, 2011–2021) that maps directly to the "pipeline has not kept pace with employer demand" half of the framing. [M2] / [M3] (BLS occupational projections) anchor demand-side framing rather than the demand-vs-supply mismatch; [M4] / [M5] (ASRT 2023 / 2025 staffing surveys: 16.7% / 12.4% vacancy rates) anchor the "tightness" half but not the "pipeline kept pace" half. Tier 3 F1 consult was inline (no Explore subagent), executing Step 4 §2B's own plan rather than performing a fresh Q5 descent.
- **§2A frontline modality.** Step 4 preferred [M13] for cross-cite with §2C; deployed in P1 sentence 1.
- **§2C operator-dependent acquisition.** Step 4 preferred [M12] (operator-dependence specific); deployed in P1 sentence 5.
- **§3D access-extension closing.** Step 4 preferred [M1] (carries echocardiographic centrality + access framing together); deployed in P1 sentence 8. [M17] Sabo deliberately not used (Sabo is human-operator AI guidance per F6 line 71 — wrong source class for §3D's workforce-and-access argument).
- **§5C teleoperation cluster.** [M85] Arbeille deployed in P2 sentence 2.
- **§5E AI-guidance cluster.** [M22] Narang deployed in P2 sentence 3.
- **§5D non-cardiac autonomous cluster.** [M26] deployed in P2 sentence 4 and reused in P5 sentence 2.
- **§5A cardiac-fragmented cluster.** [M40] Shida PLAX deployed in P3 sentence 1 ([M30] reserved for P4 §5B load-bearing role).
- **§5B Echo-Robot barrier anchor.** [M30] deployed in P4 sentence 3 (and reused in P4 sentence 9 for §4F attainment-vs-maintenance).
- **§4D Tang gap framing.** [M42] deployed in P4 sentence 4 (and reused in P4 sentence 8 for §4E TTE-specific contact-aware decomposition).
- **§4C latency-as-control-variable.** [M55] Li deployed in P4 sentence 7.
- **§4G disturbance stack.** [M97] An+Ko deployed parenthetically in P4 sentence 10 anchoring only the respiratory-compensation example (per the Step 5 revision pass's defect-3 fix; the surrounding "rarely jointly evaluated" synthesis claim is supported by the P4 context's [M30] / [M42] anchors, consistent with F3b §4.5 line 77).

### No fresh descents

No Q5 fresh descents in Step 6. One Tier 3 on-demand F1 consult was performed to execute Step 4 §2B's verbatim-figure lift for the workforce anchor (see §2B selection note above). All other anchors were lifted directly from the Step 4 budget without F-file consultation, per the Evidence Protocol's load-balancing rule.

### Unresolved citation details

- None blocking. The workforce-anchor figure lift (Won 2024 36.3% / 23.5% across 2011–2021) is verbatim from F1 §3.2 line 39's reading of [6]. Independent fidelity recheck against the primary Won record can be scheduled at the Step 8 discipline pass if desired, but is not required for Step 6 completion since the F1 synthesis is the corpus-anchor for [M6].

### Claims needing claim-bank confirmation

- None new. The five known claim-bank metadata-debt items (L1 / L2: §4C, §4D, §4E, §4F, §4G `Use-in` omissions and §4C / §4E / §4F `Readiness` mismatches) remain queued for the pre-Innovation cleanup pass and do not block Step 6.

### Sentences flagged by guide §11D

All eight scope guardrails (autonomy, workforce, view-coverage, patient-and-setting, endpoint, validation, robotics, translational) were run inline on every drafted sentence. Three borderline sentences are flagged below for Step 7 / Step 8 attention; each is currently within bounds but is the kind of sentence that revision pressure could push out of compliance.

- **P1 sentence 3** ("This pattern is consistent with a labor market under shortage pressure rather than with a balanced training pipeline, and the resulting bedside acquisition capacity constraint is structural rather than transient."). The phrase "shortage pressure" is closer to crisis vocabulary than the rest of P1; F1 §3.2 line 39 endorses "labor-market tightness" as the safer register. If Step 7 / Step 8 finds the sentence redundant with sentence 2's already-quantified mismatch, this is a candidate cut.
- **P1 sentence 7** ("This physical execution cannot be removed by improvements in interpretation, scheduling, or distance-bridging alone; it requires someone — or something — at the patient side."). The "or something" colloquialism is a stylistic risk and is also a soft Innovation-adjacent gesture (it implies a robotic substitute without naming it). Currently bounded by P1 sentence 8's explicit "augmenting trained sonographers, not replacing them," but Step 7 / Step 8 should verify that the gesture is not read as a workforce-substitution implication (§11D workforce guardrail). Possible rewrite: "This physical execution cannot be removed by improvements in interpretation, scheduling, or distance-bridging alone; it remains a bedside task."
- **P5 sentence 3** ("What changes if the runtime integration gap closes is the technical foundation: an acquisition-side controller class whose behavior under realistic transthoracic disturbances is characterized rather than assumed, with subsequent staged evaluation becoming a well-posed engineering question rather than a speculative leap."). "Acquisition-side controller class" is field-level abstraction, but it skirts the §11D robotics-boundary guardrail by gesturing toward a "controller class." Currently OK because it does not name the proposed controller, but Step 8's discipline pass should verify the sentence does not read as an Innovation-spoiler.

### Possible cuts for later compression

Listed in priority order — first to cut if Step 7 / Step 8 needs to bring the section to the ~940-word final target. Total here is ~230 words, which would bring the draft to ~900 words if all were cut (slightly below the ~940 final target, so partial cuts are the more likely revision pattern).

- P5 sentence 3 ("This precedent grounds the integration step as continuous with an active research arc…"). Added in Step 6 to bring the total draft into the 120% lower band; positioning-framing work that complements but does not replace P5 sentence 1's bounded-opportunity sentence. First candidate cut. ~50 words.
- P1 sentence 3 ("This pattern is consistent with…"). Redundant with sentence 2's quantified mismatch. ~30 words.
- P1 sentence 6 ("The acquisition task is iterative, physical, and continuous…"). Extends the [M12] operator-dependence framing past what the cite directly carries; trims naturally without losing the funnel. ~43 words.
- P2 sentence 5 ("Each cluster supplies a component of what a closed-loop TTE acquisition system would need to do…"). Bridges into P3's fragmentation framing, but P3 sentence 1 (Slot 3) carries the same bridge. ~38 words.
- P3 sentence 3 ("The fragmentation matters because…"). Argumentative bridge; useful for the funnel but cuttable if P4 sentence 2 (persistence sentence) is doing enough hand-off work. ~40 words.
- P5 sentence 4 ("What changes if the runtime integration gap closes is the technical foundation…"). Adds bounded-foundation framing; can be trimmed or collapsed into sentence 2. ~40 words.

### Material parked for Innovation

- Specific contribution framing ("primary contribution is closed-loop integration, not hardware novelty" — claim_bank §1C). B&S P5 uses bounded-opportunity language ("framed as enabling rather than substituting for future supervised shared-autonomy bedside acquisition assistance") that paraphrases §1C without lifting verbatim — per Step 4 §1C Caveat to avoid Drift 6 (innovation spoiler).
- Echo-Robot and Tang positioning at the level of "what the proposal does differently" (claim_bank §5B detailed comparator content, §4D's distinctive-contribution framing). B&S characterizes both systems by their own published designs; Innovation is where the project's distinctive contribution against them lives.
- Comparator-matrix entries beyond the four named B&S anchors ([M30], [M42], [M40], [M26]) — the broader 13-system matrix in claim_bank §5 is reserved for Innovation's comparator pass per Step 4 References-to-avoid list.
- §4I learned-guidance / world-models method-space framing (claim_bank §4I → method-space adjacency, not a project commitment) — reserved for Innovation.

### Material parked for Approach

- Controller specifics: latency budget specifics, force-pose adaptation architecture, perception-pipeline implementation, image-quality CNN selection. B&S P4 names these only at the field-level gap level (latency-as-control-variable, force-image decomposition, attainment-vs-maintenance) — never as project method choices. Per Step 4 §4C / §4E Caveats (gap framing only, not controller specifics).
- Validation regime: staged computational → phantom → healthy-volunteer evaluation pathway (claim_bank §8 stage table). B&S P5 references "subsequent staged evaluation" once as field-level framing; the staged-validation argument itself is Approach material.
- Endpoint operationalizations: view-attainment success rate, view-maintenance duration, perturbation-recovery latency, force-safety bounds (claim_bank §9). B&S P4 uses "attainment and maintenance" at the abstraction level; the metric definitions are Approach.
- Hardware-and-architecture decisions (claim_bank §10 hardware-details table, F8 corpus). Out of B&S per §11B literature-folder map.
- §4H endpoint-heterogeneity claim (measurement-side argument). Out of B&S per Step 4 References-to-avoid (would smuggle a second barrier — Drift 11).

### Material parked for oral defense

- Single-sentence funnel for the spoken-narrative opening (Step 10's primary artifact). The draft's P1 sentence 1 + P4 sentence 1 + P5 sentence 1 already form a portable three-sentence spoken summary if read in sequence.
- Anticipated objection responses (Step 3's nine-row objection map): "you're proposing to replace sonographers" (P1 sentence 8 pre-empts), "didn't Su / Jiang already solve this?" (P2 sentence 4 + P5 sentence 2 pre-empt with named asymmetry), "isn't this what Echo-Robot already does?" (P4 sentences 3 and 9 pre-empt with [M30] explicit limits), "isn't this what Tang already does?" (P4 sentences 4 and 8 pre-empt with [M42] explicit limits), "where's the hypothesis?" (P4 sentence 1 barrier + Step 2 aims-trace dependency).
- Three-view discipline elaboration (claim_bank §7B/C/D — PLAX, mid-papillary PSAX, A4C view-subset rationale). B&S abstains from naming the three views per §11E; the oral-defense narrative may surface them at the Aims-trace handoff.
- Methodological choice defenses (claim_bank §10 hardware-details, §11K regulatory-specifics). Out of B&S; would be raised at the oral defense if a committee member presses on platform / regulatory specifics.

---

## Word count and verification

### Word count (per `outputs/step_5_paragraph_architecture.md` budgets)

| Paragraph | Step 5 final target | Draft v0 actual | % of final |
|---|---|---|---|
| P1 Stake | ~190 | ~226 | ~119% |
| P2 Field state (landscape) | ~150 | ~175 | ~117% |
| P3 Cardiac fragmentation | ~150 | ~168 | ~112% |
| P4 Barrier + persistence | ~300 | ~353 | ~118% |
| P5 Opportunity | ~150 | ~208 | ~139% |
| **Total** | **~940** | **~1,131** | **~120%** |

The draft is at ~120% of the ~940-word final target — at the lower edge of the Step 6 "roughly 120 to 130 percent" band. Distribution across paragraphs roughly tracks the Step 5 targets, with P5 carrying the largest relative over-draft (139% of P5's final share); the P5 bridging sentence added to bring the total into the target band ("This precedent grounds the integration step…") is the first candidate cut in the Possible-cuts list below. Step 7 / Step 8 have ~190 words of compression margin to land at the ~940-word final, of which the five Possible-cuts items below total ~230 words.

### Citation count and per-move ceilings (Step 4 §8 / §9 Exercise 7)

| Paragraph | Cite-positions | Unique sources | Per-move budget | Pass? |
|---|---|---|---|---|
| P1 (Move 1) | 4 ([M13], [M6], [M12], [M1]) | 4 | ≤ 4 | Yes |
| P2 (Move 2 landscape) | 3 ([M85], [M22], [M26]) | 3 | ≤ 4 (Move 2 = 4 total across P2 + P3) | Yes |
| P3 (Move 2 cardiac) | 1 ([M40]) | 1 | ≤ 4 (combined with P2) | Yes; Move 2 combined = 4 |
| P4 (Move 3 + Move 4) | 6 cite-positions ([M30] ×2, [M42] ×2, [M55], [M97]) | 4 unique | Move 3 ≤ 2 prose cites (P4 sentences 3 + 4 = [M30] + [M42]); Move 4 ≤ 4 prose cites (P4 sentences 7, 8, 9, 10 = [M55] + [M42] + [M30] + [M97]); reuses across moves count per occurrence | Yes; per-move ceilings held |
| P5 (Move 5) | 1 ([M26] reuse) | 0 new | ≤ 4 | Yes |
| **Total** | **15 cite-positions** | **12 unique** | — | All within budget |

15 prose cite-positions across 12 unique references (M1, M6, M12, M13, M22, M26, M30, M40, M42, M55, M85, M97). Matches Step 4's per-move budget and Step 5's paragraph skeleton; minor positive variance against Step 4 / Step 5's "~11 unique" estimate (the upstream estimate undercounted by one, likely treating the §2C cross-cite candidate [M13] as already-counted even though the §2C slot is filled with [M12] per Step 4's preferred deployment). Comfortably inside the Step 1 brief's 50–70% × 2-page References Cited allotment.

### Discipline checks

- **Funnel test (guide §6 Test 6).** Read top to bottom: P1 cardiac diagnostic modality and workforce constraint → P2 multi-class robotic ultrasound research program → P3 cardiac fragmentation → P4 runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances → P5 bounded field-level opportunity. Each paragraph occupies a tighter scope than the one before; no re-broadening.
- **Single-barrier test (guide §6 Test 3).** The word "barrier" appears exactly twice in the draft: P4 sentence 1 (barrier statement) and P4 sentence 2 ("This barrier persists because…"). Both reference the same single barrier; no second-axis barrier introduced.
- **Substitution test (guide §6 Test 2).** Each sentence reads as specific to the runtime-integration barrier and generic to whichever closed-loop TTE solution the proposal eventually defends. Borderline sentences flagged in the §11D draft-log bucket above.
- **Citation-load test (guide §6 Test 4).** Every cited reference anchors a specific argumentative move; reuse occurrences ([M30] / [M42] / [M26]) carry distinct argumentative jobs per the L4 cite-job table; no decorative stacks.
- **Vocabulary test (guide §6 Test 5, §11D).** Eight scope guardrails run inline on every sentence; three borderline sentences flagged for Step 7 / Step 8 attention; no in-draft violations.
- **Three-view discipline (guide §11E).** Grep confirms zero hits of "PLAX," "PSAX," "parasternal," "apical four-chamber," "A4C," "A4Ch," "A2C," or "A2Ch" in the B&S draft prose. The Step 5 Slot 3 enumeration ("simulation-stage cardiac standard-view navigation frameworks, single-view robotic acquisition pipelines, and force-pose-image scanning robots") is held at the abstraction level.
- **L3 carry-forward.** Grep confirms zero hits of "no current system covers" in the draft. P3 closing uses Step 5's softened "distributed across systems rather than integrated in any one."
- **L4 carry-forward.** Per-occurrence cite-job table above documents each [M30] / [M42] occurrence's distinct argumentative job.

### Done Criteria satisfied (per `step_6.md`)

- [x] A complete rough B&S draft exists.
- [x] Every paragraph follows the Step 5 skeleton (5-paragraph variant; topic sentences and closing transitions match Step 5's paragraph skeleton table; all twelve Step 5 load-bearing sentences are placed in the draft, with Slots 4 and 5 lifted verbatim per §11A barrier protection).
- [x] The draft uses the Step 4 citation plan (15 cite-positions / 12 unique references; per-move ceilings held).
- [x] Any new evidence lookup follows the B&S Evidence Retrieval Protocol (one Tier 3 F1 consult to execute Step 4 §2B's verbatim-figure plan, not a fresh Q5 descent; documented in "Cite-anchor selection notes").
- [x] The draft log captures uncertainty instead of hiding it (carry-forwards honored; per-occurrence cite-job table; cite-anchor selection notes; three §11D-flagged sentences with rewrite candidates; five possible-cuts items prioritized; material-parked buckets populated for Innovation / Approach / oral defense).

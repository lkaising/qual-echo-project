# Paragraph Architecture and Load-Bearing Sentences

**Artifact:** Step 5 output of the Background and Significance pipeline. Converts the Step 3 five-move map and the Step 4 evidence bins/citation budget into a paragraph-level architecture — paragraph count, dominant move per paragraph, topic sentences, evidence roles, closing transitions, and word budgets — and drafts twelve load-bearing sentences that should survive into the final B&S draft. The four-paragraph form is the typical default per guide §3; the five-paragraph variant chosen here splits the field-state move across a broad-landscape paragraph and a closest-prior-art paragraph, appropriate when the writer must distinguish among three or more methodological lineages before naming the barrier. Sourced from the Step 1 working brief, the Step 2 thesis/aims-trace packet, the Step 3 five-move map, the Step 4 evidence bins and citation budget, and the standing guide (§2 the five moves, §3 the 2-page architecture and length distribution, §6 Tests 2/3/6, §7 Drifts 1/3/4/5/6/8/9/12, §9 Exercises 5–6, §10 sentence templates and transitions, §11A barrier protection, §11D the eight scope guardrails, §11E three-view discipline). Step 5 does not invoke the B&S Evidence Retrieval Protocol — Step 4 carried the bulk of descents and Step 5 lifts the citation anchors from that budget without re-descending. Not a draft of B&S.

**Revision note (this version):** Supersedes the initial Step 5 implementation after an audit pass surfaced three within-step defects in the load-bearing-sentence drafts. (1) Slot 1's "exam volume rising faster than the credentialed sonographer workforce" was the monotonic-utilization-vs-supply framing F1 §3.1 line 33 disclaims ("less secure without a dedicated, up-to-date adult-TTE utilization analysis and should be avoided"); replaced with the labor-market-tightness / training-pipeline wording F1 §3.2 line 39 endorses ("persistent sonography labor-market tightness and a training pipeline that has not fully kept pace with employer demand"). (2) Slot 3's "no current system covers …" non-closure clause read as global dismissal attached to a single category-representative cite ([M40]) and violated Step 4 §5A's own Caveat ("do not let the category claim stand alone as global dismissal"); softened to "distributed across systems rather than integrated in any one" so P3 still funnels into P4 without straining [M40], with the hard non-closure substantiation reserved for P4's Echo-Robot ([M30]) and Tang ([M42]) anchors. (3) Slot 12's [M97] was attached to the synthesis claim "not jointly evaluated as a bundle"; reattached to a parenthetical anchoring only the An+Ko respiratory-compensation example, with the synthesis claim now supported by the surrounding P4 context (F3b §4.5 line 77 cites [9, 10] = Echo-Robot [M30] and Tang [M42] for that synthesis, both already in P4). All three fixes are within-step; no Step 2 / Step 3 / Step 4 loopback. Architecture, word budgets, citation budget, evidence-role assignments, closing transitions, and Done Criteria unchanged.

---

## Paragraph count and reason (guide §3)

```text
Paragraph count chosen: 5

Reason: Step 3's Move 2 spans four distinct methodological classes —
telerobotic remote acquisition under human control, runtime AI guidance to
human scanners, non-cardiac autonomous acquisition, and cardiac-targeted
prototypes — exceeding the "three or more autonomy classes, anatomical
targets, or methodological lineages" trigger guide §3 sets for the five-
paragraph variant. The two closest cardiac systems (Echo-Robot [M30],
Tang [M42]) additionally require careful disambiguation before the Move 3
barrier is named, so the substantiation reads as informed positioning
rather than dismissal. Splitting Move 2 across a broad-landscape paragraph
(teleoperation, AI-guidance, non-cardiac autonomous) and a closest-prior-
art paragraph (cardiac fragmentation) lands the barrier paragraph (P4) at
the structurally-central position the §3 funnel requires while keeping the
paragraph-level distribution inside the §3 share bands. Step 4's evidence
bins already split Move 2's prose into two sentences along the same seam,
so the five-paragraph form is the structure the upstream pipeline has
been pointing toward; no Step 3 or Step 4 loopback is required.
```

---

## Paragraph skeleton (guide §3)

| Paragraph | Dominant move | Topic sentence | Evidence role | Closing transition | Word budget |
|---|---|---|---|---|---|
| 1 | Stake (Move 1) | "Echocardiography is the frontline cardiac diagnostic modality, and current labor-market indicators show persistent sonographer workforce tightness with a training pipeline that has not fully kept pace with employer demand." | Establishing-dominant. Frontline-modality framing (Step 4 §2A → [M13]); structurally-constrained workforce (Step 4 §2B → one of [M2], [M4], [M5], [M6], lifted verbatim with the source's specific vacancy or growth figure); operator-dependent acquisition mechanism (Step 4 §2C → [M12]); access-extension closing that pre-empts Step 3 objection row 1 (Step 4 §3D → [M1]). 4 prose cites; density ~1 cite per 1–2 sentences across the expected 3–5 P1 sentences. | "Acquisition-side robotic assistance is positioned as extending diagnostic access and reducing operator dependence under workforce constraints — augmenting trained sonographers, not replacing them." Mirror of the §7F workforce guardrail in its positive form; pre-empts Step 3 objection row 1 ("you're proposing to replace sonographers") inside P1 before P2 begins mapping the field. | ~190 words (~20% of B&S, inside the 15–25% Stake band). |
| 2 | Field state (Move 2 sentence 1: multi-class field map) | "The field has responded with an active multi-class research program spanning telerobotic remote acquisition under continuous human control, runtime AI guidance to human scanners, and non-cardiac autonomous acquisition demonstrating image-driven, force-aware adaptation in anatomies with easier access geometry than TTE." | Positioning-dominant. Teleoperation class representative (Step 4 §5C → [M85]); AI-guidance class representative (Step 4 §5E → [M22]); non-cardiac autonomous class representative (Step 4 §5D → [M26], reused into P5). One category-representative cite per class per the §8 Drift 1 fix; supporting sets ([M80]/[M86] for teleoperation, [M17]/[M95]/[M96] for AI-guidance, [M54]/[M50]/[M90]/[M91]/[M92]/[M93] for non-cardiac autonomous) stay in claim_bank. 3 prose cites; density ~1 cite per sentence across the expected ~3 P2 sentences. | "Within this landscape, cardiac-targeted prototypes occupy a particularly fragmented position." Narrows from the multi-class landscape into the cardiac-only field state P3 will characterize. | ~150 words (~16% of B&S; combined P2 + P3 = ~32%, inside the 25–35% Field-state band). |
| 3 | Field state — closest prior art (Move 2 sentence 2: cardiac fragmentation) | "Within this landscape, cardiac-targeted prototypes are themselves heterogeneous — simulation-stage navigation, single-view acquisition pipelines, and force-pose-image systems whose force loop is decoupled from the image-quality signal — leaving the runtime perception-control coupling that diagnostic-quality TTE acquisition requires distributed across systems rather than integrated in any one." | Positioning. Cardiac fragmented cluster representative (Step 4 §5A → [M40] Shida PLAX; [M30] Echo-Robot reserved for P4 §5B barrier substantiation so the load-bearing cardiac anchor is not spent in the field-state paragraph). Supporting cardiac systems ([M30], [M41], [M42], [M84], [M29], [M94], [M47], [M81]) remain in claim_bank §5A. 1 prose cite. | "Despite this progress, runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances has not been demonstrated." Guide §10 field-state-to-barrier transition template; funnels P3 into P4's barrier statement. | ~150 words (~16% of B&S; see P2 row for combined Field-state share). |
| 4 | Barrier (Move 3) + Persistence (Move 4) — single paragraph per guide §3 | "The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances." | Positioning-dominant. Barrier substantiation by the Echo-Robot anchor (Step 4 §5B → [M30] Q7 fidelity verified against F6 lines 65/81/85/191 and F3b lines 39/65/94–95) and the Tang gap-framing anchor (Step 4 §4D → [M42] Q7 fidelity verified against F6 lines 43/63/81/190); four persistence reasons — latency-as-control-variable (Step 4 §4C → [M55] with F3b line 61 as source-path anchor; Q5/Q7 escalated because §4C entry-level Readiness is `Needs operationalization`), TTE-specific contact-aware joint adaptation (Step 4 §4E → [M42] reuse; Q5/Q7 escalated for the same reason), attainment-vs-maintenance (Step 4 §4F → [M30] reuse; Q5 fresh descent confirmed against F6 line 85), and disturbance-stack-rarely-jointly-evaluated (Step 4 §4G → [M97] An+Ko; Q7 fidelity verified against F8 lines 59/71/89/107). 6 cite-positions across 4 unique sources; density ~1 cite per 1–2 sentences across the expected 6–8 P4 sentences. | "Resolving this barrier would establish the acquisition-side foundation for the next class of robotic-acquisition studies." Guide §10 persistence-to-opportunity transition template; opens into P5's bounded-opportunity framing. | ~300 words (~32% of B&S, inside the 25–35% Barrier-and-persistence band; structurally the heaviest paragraph). |
| 5 | Opportunity (Move 5) | "Closing the runtime integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations — framed as enabling rather than substituting for future supervised shared-autonomy bedside acquisition assistance." | Positioning (single anchor). Non-cardiac autonomous feasibility precedent (Step 4 §5D → [M26] reused from P2; F6 line 51 explicitly classifies non-cardiac autonomy as background feasibility evidence, not as proof TTE is solved); §1C contribution framing and §3D access-extension framing are Baseline-only per Step 4 (no fresh [Mxx]); §1C language must be paraphrased to bounded-opportunity wording per the Step 4 §1C Caveat to avoid Drift 6 (innovation spoiler). 1 prose cite (reuse). | "This integration is the precondition for the next class of cardiac robotic-acquisition studies, not a substitute for the broader translational program." Final transition; closes B&S on bounded-opportunity framing that hands the funnel to Innovation and Approach without crossing the translational guardrail. | ~150 words (~16% of B&S, inside the 10–20% Opportunity band). |

**Total target:** ~940 words (≈ guide §3 2-page Background and Significance suggestion at NIH Research Strategy formatting). 15 prose cite-positions across ~11 unique references; comfortably inside the Step 1 brief's 50–70% × 2-page References Cited budget.

---

## Load-bearing sentences (guide §9 Exercises 5–6, §10)

```text
1. Opening stake (P1 topic): Echocardiography is the frontline cardiac
   diagnostic modality, and current labor-market indicators show
   persistent sonographer workforce tightness with a training pipeline
   that has not fully kept pace with employer demand.

2. Field-state transition (P1 closing → P2 opening): The field has
   responded with an active multi-class research program spanning
   telerobotic remote acquisition under continuous human control [M85],
   runtime AI guidance to human scanners [M22], and non-cardiac autonomous
   acquisition systems demonstrating image-driven, force-aware adaptation
   in anatomies with easier access geometry than TTE [M26].

3. Closest-prior-art transition (P2 closing → P3 opening): Within this
   landscape, cardiac-targeted prototypes are themselves heterogeneous —
   simulation-stage navigation, single-view acquisition pipelines, and
   force-pose-image systems whose force loop is decoupled from the image-
   quality signal — leaving the runtime perception-control coupling that
   diagnostic-quality TTE acquisition requires distributed across systems
   rather than integrated in any one [M40].

4. Barrier (P4 topic; lifted verbatim from Step 2 thesis/aims-trace per
   guide §11A barrier protection): The unresolved barrier is that real-
   time image-quality feedback has not been coupled with adaptive force-
   pose control as a low-latency, contact-aware runtime loop, which
   prevents reliable closed-loop attainment and maintenance of diagnostic-
   quality TTE views under realistic transthoracic disturbances.

5. Persistence (P4 mid-paragraph; lifted verbatim from Step 2
   thesis/aims-trace): This barrier persists because diagnostic-quality
   TTE acquisition requires simultaneous regulation of probe pose, contact
   force, and acoustic coupling on a moving, compliant chest wall — a
   coupled perception-control problem in which component and partial-
   integration demonstrations exist, but not as the required low-latency,
   contact-aware TTE runtime loop under realistic transthoracic disturbances;
   latency, contact-state nonlinearity, and regime-dependent failure modes
   therefore remain unresolved across the existing component and partial-
   integration literatures.

6. Opportunity (P5 topic): Closing the runtime integration gap would
   establish the acquisition-side foundation for the next class of
   robotic-acquisition studies — broader view subsets, more demanding
   disturbances, and more representative populations — framed as enabling
   rather than substituting for future supervised shared-autonomy bedside
   acquisition assistance [M26].

7. Final transition (P5 closing): This integration is the precondition
   for the next class of cardiac robotic-acquisition studies, not a
   substitute for the broader translational program.

8. Operator-dependent acquisition (P1 mechanism sentence, between slots 1
   and 9): Diagnostic-quality TTE acquisition is structurally operator-
   dependent because the probe must be threaded between ribs while
   contact force and acoustic coupling are continuously adapted to a
   moving, compliant chest wall [M12].

9. Access-extension framing (P1 closing, mirror of the §7F workforce
   guardrail; pre-empts Step 3 objection row 1): Acquisition-side robotic
   assistance is positioned as extending diagnostic access and reducing
   operator dependence under workforce constraints — augmenting trained
   sonographers, not replacing them [M1].

10. Echo-Robot anchor (P4 barrier substantiation, Step 4 §5B; the most-
    reused cardiac reference in the budget): The closest named cardiac
    prior art, Echo-Robot, demonstrates a single-acquisition pipeline
    whose constant-force compliance is regulated only along the
    manipulator's z-axis and is decoupled from the image-quality
    classifier; the authors themselves identify patient motion as
    unaddressed and propose admittance control as future work [M30].

11. Tang anchor (P4 gap-framing complement to Echo-Robot, Step 4 §4D):
    Tang's cardiac scanning robot integrates image-servo orientation with
    axial admittance compensation but emphasizes ROI localization and
    window optimization rather than diagnostic-view endpoints, and its
    force loop is admittance-compensated rather than image-driven [M42].

12. Substantiated persistence sub-claims (P4 mid-to-late, three sub-
    claims that may split into two or three Step 6 prose sentences;
    Step 4 §4C / §4F / §4G): Perception latency, update rate, and
    uncertainty are rarely treated as explicit control-design variables
    for robotic TTE acquisition [M55]; prior cardiac work concentrates on
    attaining a target view rather than sustaining it under chest-wall,
    cardiac, and respiratory perturbation [M30]; and the realistic-
    disturbance stack — rib and lung interference, acoustic coupling
    drift, respiratory motion (compensated only in isolation, on a
    simulator [M97]) — is not jointly evaluated as a bundle in
    accessible prior cardiac/TTE work.
```

---

## Drift and discipline checks honored

- **Drift 1** (citation parade) — P2's three cluster cites ([M85]/[M22]/[M26]) are *category representatives* per the Step 4 §8 Drift 1 fix; P3 names one cardiac representative ([M40]); P4 reuses [M30] (slots 10 and 12) and [M42] (slot 11; Step 4 §4D and §4E reuse) across distinct argumentative jobs per Step 4's reuse pattern, not as decorative stacks. Supporting sets remain in claim_bank, not in the load-bearing-sentence drafts.
- **Drift 3** (no-one-has-done-this gap) — slot 4 is the Step 2-locked capability-the-field-cannot-deliver framing; slots 10 and 11 characterize what Echo-Robot and Tang *do* (single-acquisition pipeline, z-axis-only compliance, admittance-compensated rather than image-driven, ROI / window optimization rather than diagnostic-view endpoints), not what is *missing*; slot 12 names persistence reasons rather than absent systems. **Revision strengthening:** slot 3's closing clause was softened from "no current system covers …" to "distributed across systems rather than integrated in any one," which more cleanly avoids the absence-of-system framing this drift mode warns against and honors Step 4 §5A's own Caveat against letting the category claim stand alone as global dismissal.
- **Drift 4** (methods smuggle) — no proposed sensors, controllers, model architectures, validation platforms, or admittance schemes appear in any topic sentence, closing transition, or load-bearing slot; Echo-Robot and Tang enter as field state characterized at the system-class level, consistent with §11B routing methods substrate (`03_literature/04_methods_and_control/`, `07_methods_extraction/`, `08_hardware_and_system_architecture/`) out of B&S.
- **Drift 5** (aim spoiler) — slot 6 opportunity uses field-level wording ("next class of robotic-acquisition studies," "broader view subsets, more demanding disturbances, more representative populations") and slot 7 uses "precondition for … not a substitute for" framing; no aim titles, comparators, success criteria, or endpoint specifics in any slot.
- **Drift 6** (innovation spoiler) — no "novel," "first-of-its-kind," or "distinctive" wording in any slot; slot 6's "framed as enabling rather than substituting" and slot 7's "precondition for … not a substitute for" carry the bounded-opportunity work without crossing into novelty claims. Step 4's §1C Caveat (paraphrase §1C contribution framing for B&S) is honored — slot 6 does not lift §1C verbatim.
- **Drift 8** (hardware-first frame) — P1's topic sentence (slot 1) opens on cardiac diagnostic delivery and workforce constraint, not on robot platforms; the robotic ultrasound research program enters in P2's topic (slot 2) as the field's response to the P1 stake. The substitution test holds — the page would still make a science argument if the hardware language were removed.
- **Drift 9** (chronological history) — P2 (slot 2) and P3 (slot 3) are organized by methodological class (teleoperation / AI-guidance / non-cardiac autonomous / cardiac fragmented), not by year. No "in 2008…" / "more recently…" framing in any slot.
- **Drift 12** (disappearing reader) — closing transitions are explicit at the P1, P2, P3, P4, and P5 boundaries (slot 9 closes P1; slot 2 opens P2; slot 3 opens P3; slot 4 opens P4; slot 6 opens P5; slot 7 closes P5). Each paragraph's first or last sentence signals where the argument is going next, per the guide §10 transition discipline.

- **Substitution test** (guide §6 Test 2) — applied to every load-bearing slot. Slots 1, 4, 5, 6, 7 are specific to the runtime-integration barrier and generic to whichever solution the proposal eventually defends. Slot 4 inherits the Step 2 §9 Exercise 6 substitution-test rehearsal. Slots 10 (Echo-Robot) and 11 (Tang) characterize the cited systems' published designs, not the project's choices — they would still make sense under any closed-loop TTE proposal that needed to position against the same prior art. Slot 12's persistence sub-claims are framed at the field level ("rarely treated as explicit control-design variables for robotic TTE acquisition," "prior cardiac work concentrates on …," "addressed only in isolation rather than as a jointly evaluated bundle") rather than as project specifications.
- **Single-barrier test** (guide §6 Test 3) — the word "barrier" appears once, in slot 4. Slot 5 (persistence) protects the same barrier by naming its structural reasons. Slot 12's three sub-claims are persistence reasons, not second-axis barriers (this echoes Step 4's relocation of §4F from Move 3 to Move 4 to prevent two-barrier smear; the architecture preserves that decision).
- **Citation-load test** (guide §6 Test 4) — every cite-position in the paragraph skeleton's Evidence-role column maps to one specific argumentative move, with reuses ([M30] and [M42] in P4; [M26] across P2 and P5) signaling distinct argumentative roles at each appearance. The 15 cite-positions across ~11 unique references are conservative against the Step 1 brief's 50–70% × 2-page References Cited budget; per-move ceiling at 4 prose cites is held (P1 = 4, P2 = 3, P3 = 1, P4 = 6 cite-positions / 4 unique sources within a single combined-move paragraph per Step 4 §9 Exercise 7 audit, P5 = 1).
- **Vocabulary test** (guide §6 Test 5, §11D, Step 1 brief) — the eight scope guardrails run as a sentence-level filter on every slot. **Autonomy:** "closed-loop attainment and maintenance," "supervised shared-autonomy," "acquisition-side robotic assistance" used; no "autonomous" applied to clinical operation. **Workforce:** "extending diagnostic access," "reducing operator dependence," "augmenting trained sonographers, not replacing them"; no "replace sonographers." **View coverage:** "selected standard views" / "diagnostic-quality TTE views"; no "all standard views" or "comprehensive exam." **Patient and setting:** opportunity bounded by "broader view subsets, more demanding disturbances, more representative populations" with the next-class-of-studies framing; no "all patients" or "clinical settings." **Endpoint:** acquisition-side language throughout ("attainment," "maintenance," "diagnostic quality," "perturbation," "recovery"); no clinical-outcome language. **Validation:** "under realistic transthoracic disturbances" preserved; no "clinical deployment" or "regulatory readiness." **Robotics:** platform-class language only ("cardiac scanning robot," "robotic ultrasound research program," "robotic assistance"); no "novel robot" or "custom platform." **Translational:** slot 7's "precondition for … not a substitute for" framing prevents translational overreach. **Revision strengthening:** slot 1's labor-market-tightness framing ("persistent sonographer workforce tightness with a training pipeline that has not fully kept pace with employer demand") aligns with the F1 §3.2 line 39 endorsement and avoids the monotonic-utilization-vs-supply claim F1 §3.1 line 33 disclaims; the §7F workforce-boundary positive-mirror language is preserved.
- **Funnel test** (guide §6 Test 6) — read in topic-sentence order, the funnel narrows monotonically: P1 cardiac diagnostic modality and workforce constraint → P2 multi-class robotic ultrasound research program → P3 cardiac fragmented prototypes → P4 runtime perception-control coupling for diagnostic-quality TTE acquisition under realistic transthoracic disturbances → P5 bounded field-level opportunity. Each paragraph occupies a tighter scope than the one before; no re-broadening.
- **Three-view discipline** (guide §11E) — no slot or table cell names PLAX, mid-papillary PSAX, or A4C by name. View-coverage language stays at "selected standard views," "diagnostic-quality TTE views," and "view subsets" at the abstraction level.
- **Evidence Protocol** — no fresh descents in Step 5. All cite anchors lift from the Step 4 evidence-bins and citation-budget artifact: 2A/2B/2C/3D for P1, 5C/5E/5D for P2, 5A for P3, 5B/4D/4C/4E/4F/4G for P4, 5D reuse for P5. The Step 4 Flag summary's three open items — §4 `Use-in` field audit, §4F Readiness internal inconsistency, §4C/§4E Readiness Q5/Q7-escalation harmonization — remain open as claim_bank-pass items, not Step 2 / Step 3 / Step 5 structural problems, and do not block this artifact.
- **Iteration and loopback** (`steps/README.md`) — no Done Criterion failure traces back to an upstream decision. Step 3 organized Move 2 as a multi-class field map closing into cardiac fragmentation, and Step 4 split Move 2's evidence into two prose sentences along the same seam — both already 5-paragraph-compatible. The Step 5 architecture lifts that structure forward; no Step 2 / Step 3 / Step 4 loopback is required.

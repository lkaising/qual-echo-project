# Spoken-Narrative Card, Objection-Anticipation List, and Handoff Note

**Artifact:** Step 10 output of the Background and Significance pipeline. Terminal artifact: extracts a 2–3 minute spoken version of the B&S funnel for the oral defense's opening, converts the Step 3 objection/defense map into a committee-question rehearsal list, and writes a handoff note that routes B&S byproducts into Innovation, Approach, and oral-defense prep. Sourced from `00_admin/committee_rubric.md`, the standing guide at `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` (§2 five moves, §3 paragraph allocation, §6 discipline tests, §7 drift modes, §11A barrier protection, §11D scope-guardrail filter, §11E three-view discipline, §12 final-checklist sub-checklists), the Step 2 thesis-and-aims-trace packet (barrier and persistence sentences; aims-trace links), the Step 3 five-move map plus anchored objection/defense map (likely-concern rows and required anchors), and the Step 9 near-final draft (compressed prose source; "Material parked" routing notes). B&S Evidence Retrieval Protocol posture: **not invoked** — Step 10 is compression and handoff, not evidence retrieval (only Steps 3, 4, 6, 7, 8 invoke the protocol per `steps/README.md`). No new B&S claims; no fresh `master_sources.md` or F-file descents. Not a redraft of B&S; this artifact assumes the Step 9 written draft is the proposal-bound prose.

**Summary verdict.** Three terminal artifacts produced. Section A (spoken-narrative card) is ~408 words across five funnel-ordered paragraphs (Stake → Field state → Barrier → Persistence → Opportunity); spoken length is ~2:43 at ~150 wpm, within the 2–3 minute Done-Criterion window. The Step 2 / Step 9 barrier sentence is lifted verbatim into Move 3; all five characteristic terms ("real-time image-quality feedback," "adaptive force-pose control," "low-latency, contact-aware runtime loop," "diagnostic-quality TTE views," "realistic transthoracic disturbances") appear unchanged. Section B (objection-anticipation list) converts the Step 3 nine-row objection/defense map into a nine-row committee-question table with the "Required anchor" column preserved verbatim; questions are reordered by rubric-criticality and likelihood of opening committee Q&A. Section C (handoff note) fills the `step_10.md` four-bucket template with concrete items routed to their primary destinations, traceable to Step 7/8/9 parked material and B&S byproducts; the final line states the B&S step pipeline exits at Step 10. Five Done Criteria pass; Drift 3/4/5/6/7/8/11/12 inherited clean from Step 9; no loopback triggered.

---

## Section A — Spoken-narrative card

**Use.** Delivered at the opening of the oral defense as a continuous 2–3 minute spoken segment. The move labels below are rehearsal scaffolding and would not be spoken aloud; the five paragraphs read together as one funnel narrative.

**Pace check.** Word count ~408; at a ~150 words-per-minute spoken pace, the segment runs ~2:43. The barrier-paragraph sentence (Move 3) is dense and should be delivered at a slightly slower pace; the surrounding moves carry the average.

**Barrier-language fidelity.** The Step 2 / Step 9 barrier sentence is lifted into Move 3 unchanged. Five characteristic terms must remain verbatim across drafts: *real-time image-quality feedback*, *adaptive force-pose control*, *low-latency, contact-aware runtime loop*, *diagnostic-quality TTE views*, *realistic transthoracic disturbances*. The candidate should be able to recite Move 3's first sentence from memory.

### Move 1 — Stake

Echocardiography is the frontline cardiac diagnostic modality across emergency, intensive care, and operative settings, but the sonographer training pipeline has not kept pace with employer demand, with new openings outpacing new graduates over the past decade. The bottleneck is not interpretation but acquisition itself: diagnostic-quality transthoracic echo is operator-dependent because the probe must be threaded between ribs while contact force and acoustic coupling are continuously adapted to a moving, compliant chest wall. This is what acquisition-side robotic assistance is positioned to address: extending diagnostic access and reducing operator dependence, not substituting for trained sonographers.

### Move 2 — Field state

The field has responded with an active, multi-class research program: telerobotic and robot-assisted echocardiography for remote acquisition, AI guidance that improves novice scanning, non-cardiac autonomous robotic ultrasound in easier anatomies, and cardiac-targeted prototypes. The cardiac literature in particular remains fragmented — simulation-stage navigation frameworks, single-view acquisition pipelines, and force-pose-image scanning robots whose force loop is admittance-compensated rather than image-driven — each rigorous within its scope but distributed across systems rather than integrated in any one.

### Move 3 — Barrier

The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances. This is the runtime-integration gap the field has not yet closed.

### Move 4 — Persistence

This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of pose, contact force, and acoustic coupling on a moving, compliant chest wall — a coupled problem in which component and partial-integration demonstrations exist, but not as the required low-latency, contact-aware TTE runtime loop. Three structural reasons remain: perception latency and uncertainty are rarely treated as control-design variables; force, image-search, and pose-optimization are decomposed across subsystems rather than jointly adapted from a single image-quality signal; and prior cardiac work concentrates on attaining a target view rather than sustaining it. The realistic disturbance stack — rib interference, coupling drift, respiratory motion — has components addressed in isolation but is not jointly evaluated as a coordinated bundle under transthoracic conditions.

### Move 5 — Opportunity

Closing this runtime-integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations. Non-cardiac autonomous robotic ultrasound already demonstrates that image-driven, force-aware adaptation is tractable in easier anatomies; the cardiac question is whether the runtime coupling closes under transthoracic conditions. This integration is the precondition for the next class of studies, not a substitute for the broader translational program.

---

## Section B — Objection-anticipation list

**Use.** Rehearsal scaffolding for committee Q&A after the opening 2–3 minute narrative. Each row converts a likely concern from the Step 3 objection/defense map into a committee-question phrasing, preserves the Step 3 "Required anchor" column verbatim, and supplies a bounded one-sentence answer drawn from the Step 3 defense posture (no new claims). Order is rubric-criticality and Q&A-likelihood, not Step 3's original sequence: hypothesis/build framing first (most rubric-determining), then robotics-necessity, then scope, then literature.

**Discipline.** No row adds B&S content. Each answer is short enough to read aloud in 10–15 seconds. The "Anchor or claim handle" column references claim-bank sections and Step 3 internal cross-references (e.g., `§5A`, `§11.B 11B`); the candidate should hold these as memorized pointers, not read them aloud.

| # | Likely committee question | Required anchor | Bounded answer | Anchor or claim handle |
|---|---|---|---|---|
| 1 | Where is the hypothesis? This reads like a build proposal. | Hypothesis-based scientific design rubric; Drift 12; framing principle 12C | The barrier names the unresolved field-level capability the central hypothesis predicts will be closed; the funnel makes the hypothesis the natural next move. | §1A; §6E; §12C; Step 2 aims-trace |
| 2 | Is the contribution just building a new robot? | Robotics guardrail (7I); forbidden phrasings 11C, 11G; Drift 8 (contribution side) | The platform is selected at the class level and treated matter-of-factly; the scientific contribution is the closed-loop perception-control integration. | §1C; §11.A 7I; §11.B 11C, 11G |
| 3 | Why not just wait for better image-quality models or faster robotic hardware? | Hypothesis-based scientific design rubric; Drift 11 (mirror form) | Move 4 names integration mechanics — latency, contact-state nonlinearity, regime-dependent failure modes — as the unresolved problem; existing component and partial-integration demonstrations do not constitute the required TTE runtime loop. | Move 4 tail clause; §4B; §6E; §5A |
| 4 | Why does this require robotics — couldn't AI guidance for a human scanner do the same thing? | Robotics guardrail (7I); Feasibility & logic of approach rubric; Drift 8 (counterfactual side) | TTE acquisition is a physical-interaction problem; software-only systems cannot manipulate the probe, and AI-guided feedback improves human scanning without being embodied robotic acquisition. | §3A; §1C; §5E; §11.B 11C, 11G |
| 5 | Doesn't this amount to replacing sonographers? | Workforce guardrail (7F); forbidden phrasing 11B; Drift 7 | The project extends diagnostic access and reduces acquisition-side operator dependence under documented workforce constraint; it does not claim sonographer replacement. | §2B; §2D; §3D; §11.B 11B |
| 6 | Doesn't this imply fully autonomous clinical operation? | Autonomy guardrail (7E); forbidden phrasing 11A; Drift 7 | The autonomy class is bounded — closed perception-control loop under human oversight or supervisory input — not unsupervised clinical functioning. | §11.A 7E; §11.B 11A; Move 5 framing |
| 7 | Where are the clinical outcome endpoints? | Endpoint guardrail (7G); translational guardrail (7J); forbidden phrasing 11D; Drift 7 | The project evaluates acquisition-side engineering endpoints — view quality, time-to-view, success rate, robustness, force metrics — not downstream clinical outcomes. | §11.A 7G, 7J; §11.B 11D; Move 5 closing clause |
| 8 | How will this generalize to other views, sicker patients, harder anatomies? | Patient/setting guardrail (7H); view-coverage boundary; Drift 7 | Claims apply only to populations and conditions tested at each validation stage; no coverage is asserted beyond tested views, populations, or conditions. | §11.A 7H; §11.B 11E |
| 9 | Have you missed system X? Why these comparators? | Thoroughness of literature review rubric; Drift 1 (parade-inverse) | Comparator coverage is structured by class — cardiac fragmented; non-cardiac autonomous; teleoperation; AI-guided human; perception-substrate — with Echo-Robot as the named cardiac anchor showing what closest prior art did and did not close. | §5A; §5B; §5C; §5D; §5E |

---

## Section C — Handoff note

**Use.** Routes B&S byproducts and parked material to their next destinations. Each item is routed to its primary destination among Innovation, Approach, and oral-defense prep. Some items have secondary deployments where the same content is legitimately useful in more than one downstream subsection (e.g., the five-class field-positioning structure is primarily Innovation framing, with a secondary use as Section B Row 9's bounded defense answer). "Do not carry forward" captures pipeline scaffolding that no proposal-bound subsection should inherit.

```text
Carry into Innovation:
- Per-system comparator attributes (Echo-Robot [M30], Tang [M42]) — what each closest cardiac prior art did and did not close; Innovation deploys these as the distinctiveness argument against the closest comparators.
- Five-class "Hasn't this been done?" structured answer (cardiac fragmented; non-cardiac autonomous; teleoperation; AI-guided human; perception-substrate) — Innovation's field-positioning frame and the source of its "what is distinctive about this proposal" articulation.
- Method-space adjacency notes parked in Step 7 and Step 8 — Innovation locates the proposed approach against the adjacent method literature without smuggling Approach methods into Innovation.
- F6 comparator synthesis (`03_literature/06_competitors_and_prior_systems/`) — primary Innovation feed; B&S used it selectively in Move 2, Innovation carries it as its main substrate.

Carry into Approach:
- Matched-endpoint baseline structure (open-loop, force-only, pose-only baselines) — Approach's comparator design.
- Endpoint-heterogeneity discussion parked in Step 7 and Step 8 — Approach's endpoint-design rationale (why acquisition-side endpoints, not clinical outcomes).
- Staged validation regime (computational → phantom → exploratory healthy-volunteer) — Approach's validation plan structure; substrate from `03_literature/05_validation_models/`.
- Hardware, architecture, and methods substrate (`03_literature/04_methods_and_control/`, `03_literature/07_methods_extraction/`, `03_literature/08_hardware_and_system_architecture/`) — Approach hardware and controller sections; routed out of B&S per guide §11B.
- Three-view enumeration (PLAX, mid-papillary PSAX, A4C) — held back from B&S per guide §11E; carries into Approach and the Aims page where view-level specifics belong.

Carry into oral-defense prep:
- Section A above (spoken-narrative card) — first 2–3 minutes of the oral defense; rehearse as continuous spoken prose, not as five labeled segments.
- Section B above (objection-anticipation list) — rehearsal scaffolding for committee Q&A; the candidate should be fluent in the bounded answer for each of the nine rows.
- The Step 2 barrier sentence verbatim — load-bearing sentence the candidate must be able to recite without paraphrase under questioning; reused unchanged in Section A Move 3.
- The Step 2 aims-trace logic (Aim 1 precondition / Aim 2 primary prediction / Aim 3 secondary prediction) — backbone of the post-narrative "how the Aims test this" follow-up; lets the candidate pivot from B&S to Aims structure on demand.
- The §11D guardrail vocabulary — internalized as a sentence-level self-check during Q&A; if a phrasing under pressure would cross a guardrail, the candidate substitutes the bounded equivalent.

Do not carry forward:
- B&S paragraph architecture (Step 5), compression logs (Step 9), §12 sub-checklist runs (Step 9), Drift audits (Steps 3, 7, 9), evidence-protocol descents (Steps 3, 4, 6, 7, 8) — internal pipeline scaffolding, not proposal content.
- Step 6 / Step 7 / Step 8 / Step 9 audit memos and discipline passes — internal QA traces; the cleaned prose in Step 9's near-final draft is what the proposal carries forward.
- The B&S step pipeline's task cards (`steps/step_1.md` through `steps/step_10.md`) and procedural files (`AGENT_BOOTSTRAP.md`, `README.md`, `EVIDENCE_PROTOCOL.md`) — operationalize the standing guide, not the proposal.
- The `outputs/` step artifacts themselves (Steps 1–10) — superseded as proposal-bound material by the Step 9 near-final draft and this Step 10 handoff card; retained as a working record only.

Pipeline exit statement:
The Background and Significance step pipeline exits at Step 10. No further B&S-step-folder work is scheduled in this drafting cycle. Subsequent B&S edits, if any, are made directly to the Step 9 near-final draft as proposal-bound prose; they are not new step outputs.
```

---

## Done Criteria pass

- [x] **The spoken narrative can be delivered in 2 to 3 minutes.** Section A is ~408 words across five funnel-ordered paragraphs; at ~150 words per minute, the spoken length is ~2:43 — well inside the 2–3 minute window with margin for the slower-paced Move 3 barrier sentence.
- [x] **The spoken version preserves the same barrier as the written draft.** Section A Move 3's first sentence is lifted from the Step 2 packet (line 13) and the Step 9 near-final draft (P4 S1) unchanged. The five characteristic terms ("real-time image-quality feedback," "adaptive force-pose control," "low-latency, contact-aware runtime loop," "diagnostic-quality TTE views," "realistic transthoracic disturbances") appear verbatim.
- [x] **Likely questions are anchored to scope, rubric, or guide §7 drift modes.** Every row in Section B carries Step 3's "Required anchor" column verbatim. Scope guardrails cited: 7E (autonomy), 7F (workforce), 7G (endpoint), 7H (patient/setting), 7I (robotics), 7J (translational), plus the view-coverage boundary. Rubric criteria cited: Hypothesis-based scientific design (rows 1, 3); Feasibility & logic of approach (row 4); Thoroughness of literature review (row 9). Named drift modes cited: Drift 1 (row 9), Drift 7 (rows 5, 6, 7, 8), Drift 8 (rows 2, 4), Drift 11 (row 3), Drift 12 (row 1).
- [x] **The handoff note clearly separates Innovation, Approach, and oral-defense prep.** Section C uses the four-bucket template from `step_10.md` lines 51–57. Each item is routed to its primary destination — Innovation receives comparator attributes and field-positioning material; Approach receives baselines, endpoints, validation regime, and methods substrate; oral-defense prep receives the spoken card, objection list, barrier sentence, aims-trace logic, and guardrail vocabulary. Secondary deployments are acknowledged where they exist. "Do not carry forward" captures pipeline scaffolding that no proposal-bound subsection should inherit.
- [x] **The final line states that the B&S step pipeline exits at Step 10.** Section C's "Pipeline exit statement" line states it explicitly: "The Background and Significance step pipeline exits at Step 10. No further B&S-step-folder work is scheduled in this drafting cycle."

---

## Drift inheritance

Drift 3 (no-one-has-done-this gap), Drift 4 (methods smuggle), Drift 5 (aim spoiler), Drift 6 (innovation spoiler), Drift 7 (scope drift), Drift 8 (hardware-first frame), Drift 11 (two-barrier smear), and Drift 12 (disappearing reader) inherited clean from Step 9 and held in all three Step 10 sections.

- **Drift 3.** Section A Move 3 names the barrier as a capability the field cannot currently deliver, not as a missing system. Section A Move 4's "component and partial-integration demonstrations exist" prophylaxis preserves the Step 9 corrected framing.
- **Drift 4.** No proposed sensors, controllers, model architectures, or platforms appear in Section A; comparator characterizations in Section B and Section C reference Echo-Robot and Tang at category level, not architecture level.
- **Drift 5.** Section A Move 5 closes at the level of field-level opportunity; no aim titles, comparators, success criteria, or endpoints appear as B&S-style claims in Sections A or B. Section C does name comparator attributes and acquisition-side endpoints, but only as routing destinations for Innovation and Approach — the structural opposite of Drift 5, which moves that material out of B&S rather than smuggling it in.
- **Drift 6.** No "novel," "first-of-its-kind," or "distinctive" wording in any Step 10 section. Section C's *Carry into Innovation* bucket names "distinctiveness argument" as an Innovation deliverable, not a B&S claim.
- **Drift 7.** All eight §11D scope guardrails hold across Sections A, B, and C. Section A Move 1 uses access-extension framing ("extending diagnostic access and reducing operator dependence, not substituting for trained sonographers"); no autonomy, replacement, all-views/all-patients, clinical-outcome, deployment-readiness, custom-hardware, or end-to-end-clinical-workflow language admitted.
- **Drift 8.** Section A's stake opens on the clinical-diagnostic task, not the robot; the robot arrives in Move 1's closing sentence as the logical instrument, not the topic. Section B rows 2 and 4 hold the robotics-necessity floor and the no-hardware-novelty ceiling visibly together.
- **Drift 11.** "Barrier" appears once in Section A Move 3 (the barrier statement) and twice in Section A Move 4 (the persistence opener — "this barrier persists" — and the closing reference). All three reference the single runtime-integration barrier. Section A Move 1's workforce constraint is staged as the consequence the barrier sits underneath, not as a parallel barrier.
- **Drift 12.** Section A's five paragraphs read top to bottom as one continuous funnel; explicit move transitions at each boundary. Section B's questions are committee-natural phrasings, not internal note-taking. Section C's buckets are clearly labeled and self-explanatory to a reader who has not seen Steps 1–9.

Substitution test (guide §6 Test 2) holds across Section A: every sentence is specific to the runtime-integration barrier and generic to whichever solution the proposal eventually defends. Three-view discipline (guide §11E) holds: no PLAX, mid-papillary PSAX, or A4C enumeration in Sections A or B; three-view enumeration is explicitly routed to Approach via Section C.

---

## Iteration and loopback

Per `steps/README.md` Iteration-and-Loopback rule: if a Done Criterion fails because of an upstream decision, return to the originating step rather than patching in place. **No loopback triggered by Step 10.**

- All five Done Criteria pass without amendment to an upstream step.
- The Step 9 near-final draft (with its targeted loopback-lite correction already propagated through Steps 2, 3, 5, 6, 7, 8, 9) is the basis for Step 10's compression; no further upstream amendment is required.
- The compression from ~1,073 words (Step 9 written draft) to ~408 words (Section A spoken card) is a surface-level operation — cutting, paraphrasing, and re-ordering for spoken pace — and does not touch the barrier sentence, the aims trace, the citation budget, or the paragraph architecture.
- Section B preserves Step 3's anchors verbatim; no Step 3 amendment required.
- Section C routes parked material identified during Steps 7–9 to its declared destinations; no upstream artifact is modified.

The B&S step pipeline exits at Step 10.

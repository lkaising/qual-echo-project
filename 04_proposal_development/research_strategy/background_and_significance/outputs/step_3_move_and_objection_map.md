# Five-Move Map and Anchored Objection/Defense Map

**Artifact:** Step 3 output of the Background and Significance pipeline. Converts the Step 2 locked thesis into the B&S argumentative sequence and pre-empts predictable committee concerns. Two tables: a five-move map (guide §2 + §9 Exercise 5) and a nine-row anchored objection/defense map where each row attaches to at least one scope guardrail (`01_project_baseline/scope_and_non_goals.md`), rubric criterion (`00_admin/committee_rubric.md`), or named drift mode (guide §7). Defense posture is bounded — deploys existing claim handles only, no new B&S claims. Sourced from Step 1 working brief, Step 2 thesis and aims-trace packet, `04_proposal_development/claim_bank.md`, `01_project_baseline/scope_and_non_goals.md`, `00_admin/committee_rubric.md`, and the standing guide (§2, §6, §7, §9 Exercise 5, §11A, §11D). B&S Evidence Retrieval Protocol posture: inline-only — substantive claim-bank handles are Ready-now or Guardrail entries; remaining handles are §12 framing principles (Baseline-anchored), Step 2 artifact references, or within-document cross-references. No fresh descents into `master_sources.md` or F-files occurred. Not a draft of B&S.

---

## Five-move map (guide §2, §9 Exercise 5)

| Move | Project-specific sentence(s) |
|---|---|
| **Stake** | Echocardiography is a frontline cardiac diagnostic modality whose acquisition capacity has fallen structurally behind a sonographer workforce that has not kept pace with exam-volume growth. The constraint is acquisition-side: diagnostic-quality TTE remains highly operator-dependent because the probe must be threaded between ribs while contact force and acoustic coupling are continuously adapted to a moving chest wall. |
| **Field state** | The field has responded with an active, multi-class research program — telerobotic remote acquisition, AI-guided feedback to human scanners, non-cardiac autonomous acquisition, and cardiac-targeted prototypes covering simulation-stage navigation, single-view acquisition pipelines, and force-pose-image systems whose force loop is decoupled from the image-quality signal. The cardiac literature in particular remains fragmented: each cluster covers parts of the integration target rather than the runtime perception-control coupling that diagnostic-quality TTE acquisition requires. |
| **Barrier** | The unresolved barrier is that real-time image-quality feedback has not been coupled with adaptive force-pose control as a low-latency, contact-aware runtime loop, which prevents reliable closed-loop attainment and maintenance of diagnostic-quality TTE views under realistic transthoracic disturbances. |
| **Persistence** | This barrier persists because diagnostic-quality TTE acquisition requires simultaneous regulation of pose, contact force, and acoustic coupling on a moving, compliant chest wall — a coupled perception-control problem in which component and partial-integration demonstrations exist, but not as the required low-latency, contact-aware TTE runtime loop under realistic transthoracic disturbances; latency, contact-state nonlinearity, and regime-dependent failure modes therefore remain unresolved across the existing component and partial-integration literatures — not because better image-quality models or faster robotic hardware are still missing. |
| **Opportunity** | Closing the runtime integration gap would establish the acquisition-side foundation for the next class of robotic-acquisition studies — broader view subsets, more demanding disturbances, and more representative populations — framed as enabling rather than substituting for future supervised shared-autonomy bedside acquisition assistance. |

---

## Anchored objection/defense map

| Likely concern | Required anchor | Defense posture | Evidence or claim handle |
|---|---|---|---|
| "You're proposing to replace sonographers." | Workforce guardrail (7F); forbidden phrasing 11B; Drift 7 | The project extends diagnostic access and reduces acquisition-side operator dependence under documented workforce constraint; it does not claim sonographer replacement. | §2B; §2D; §3D; §11.B 11B |
| "Why does this require robotics — couldn't AI guidance for a human scanner do the same thing?" | Robotics guardrail (7I); Feasibility & logic of approach rubric; Drift 8 (counterfactual side) | TTE acquisition is a physical-interaction problem; software-only systems cannot manipulate the probe. AI-guided feedback improves human scanning but is not embodied robotic acquisition. | §3A; §1C; §5E; §11.B 11C, 11G |
| "Is the contribution just building a new robot?" | Robotics guardrail (7I); forbidden phrasings 11C, 11G; Drift 8 (contribution side) | The platform is selected at the class level and treated matter-of-factly; the scientific contribution is the closed-loop perception-control integration. | §1C; §11.A 7I; §11.B 11C, 11G |
| "This implies fully autonomous clinical operation." | Autonomy guardrail (7E); forbidden phrasing 11A; Drift 7 | The autonomy class is bounded — closed perception-control loop under human oversight or supervisory input. Not unsupervised clinical functioning. | §11.A 7E; §11.B 11A; Move 5 framing |
| "Why not just wait for better image-quality models or faster robotic hardware?" | Hypothesis-based scientific design rubric; Drift 11 (mirror form) | Move 4 names integration mechanics — latency, contact-state nonlinearity, regime-dependent failure modes — as the unresolved problem, while acknowledging component and partial-integration demonstrations that do not yet constitute the required TTE runtime loop. | Move 4 tail clause; §4B; §6E; §5A |
| "How will this generalize to other views, sicker patients, harder anatomies?" | Patient/setting guardrail (7H); view-coverage boundary; Drift 7 | Claims apply only to populations and conditions tested at each validation stage; no coverage is asserted beyond tested views, populations, or conditions. | §11.A 7H; §11.B 11E |
| "Where are the clinical outcome endpoints?" | Endpoint guardrail (7G); translational guardrail (7J); forbidden phrasing 11D; Drift 7 | The project evaluates acquisition-side engineering endpoints — view quality, time-to-view, success rate, robustness, force metrics — not downstream clinical outcomes. | §11.A 7G, 7J; §11.B 11D; Move 5 closing clause |
| "Where is the hypothesis? This reads like a build proposal." | Hypothesis-based scientific design rubric; Drift 12; framing principle 12C | Move 3 names the unresolved capability the central hypothesis predicts will be closed; the funnel makes the hypothesis the natural next move. | §1A; §6E; §12C; Step 2 aims-trace |
| "Have you missed system X? Why these comparators?" | Thoroughness of literature review rubric; Drift 1 (parade-inverse) | Comparator coverage is structured by class — cardiac fragmented; non-cardiac autonomous; teleoperation; AI-guided human; perception-substrate — with Echo-Robot as the named cardiac anchor showing what closest prior art did and did not close. | §5A; §5B; §5C; §5D; §5E |

---

## Drift and discipline checks honored

- **Drift 1** (citation parade) — Move 2 organizes by category, not by paper or author; Row 9 uses comparator-class language with one named anchor, not a stack.
- **Drift 3** (no-one-has-done-this gap) — Move 3 inherits Step 2's barrier statement (capability-the-field-cannot-deliver framing, not "no system combines X"); Move 2 describes what each cluster covers, not what is missing.
- **Drift 4** (methods smuggle) — no §10A–10E controller/architecture handles and no §4I method-space handles enter the move map; Row 3's defense stays at platform class.
- **Drift 6** (innovation spoiler) — Move 5 uses "enabling rather than substituting" framing only; no "first / novel / distinctive" in any row.
- **Drift 7** (scope drift) — seven of nine objection rows have a scope guardrail (7E/7F/7G/7H/7I/7J + view-coverage) as primary anchor; the eight scope guardrails from guide §11D are honored throughout.
- **Drift 8** (hardware-first frame) — Rows 2 and 3 hold the robotics-necessity floor and the no-hardware-novelty ceiling visibly together; Move 2 opens on field state, not platforms.
- **Drift 10** (generic robotics opening) — Move 1's second sentence closes on operator-dependent acquisition; Move 2 enters as the field's response to that stake, not as "advances in robotics make it possible to…"
- **Drift 11** (two-barrier smear) — the word "barrier" is reserved for Move 3; Move 1 uses "constraint" and "bottleneck"; Row 5 makes the single-barrier discipline load-bearing.
- **Drift 12** (disappearing reader) — Move 2's second sentence and Move 5's compressed sentence are explicit transitions; Row 8 anchors funnel-to-hypothesis readability.
- **Substitution test** (guide §6 Test 2) — every sentence is specific to the runtime-integration barrier and generic to whichever fix the proposal eventually defends.
- **Single-barrier test** (guide §6 Test 3) — one barrier, named once in Move 3 and protected throughout.
- **Vocabulary test** (guide §6 Test 5, Step 1 working brief, §11D) — no autonomy / replacement / all-views / clinical-outcome / deployment-readiness / custom-hardware / end-to-end-clinical-workflow language admitted; the eight scope guardrails pass as a sentence-level filter.
- **Evidence Protocol** — inline-only descent posture per `EVIDENCE_PROTOCOL.md`. Substantive claim-bank handles are Ready-now or Guardrail entries; remaining handles (§12 framing principles, Step 2 artifact references, internal move-map cross-references) are navigation pointers, not source-level claims. No fresh `master_sources.md` or F-file descents.

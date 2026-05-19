# B&S Working Brief

**Artifact:** Step 1 output of the Background and Significance pipeline. One-page reference card recording the formal limits, section role, citation budget, and scope guardrails that bound every later step. Sourced from `00_admin/`, `01_project_baseline/scope_and_non_goals.md`, and the standing guide. Not a draft of B&S.

---

**B&S target:**
- ~2 pages within the Research Strategy (suggested, not hard cap; guide §3, `rutgers_qual_rules.md`).

**Research Strategy limit:**
- 9 pages max — hard cap covering Background and Significance + Innovation + Approach (`rutgers_qual_rules.md`, `deadlines_and_constraints.md`).

**References Cited limit:**
- 2 pages max — hard cap on the full Bibliography and References Cited for the whole Research Strategy (`rutgers_qual_rules.md`, `deadlines_and_constraints.md`).

**Section job:**
- B&S is a **funnel argument** for why the proposed work needs to exist: problem → consequence → field state → barrier → persistence reason → opportunity → relevance to the rest of the proposal (guide §1's seven recall items).
- It is **not** a literature review, a project description, a methods defense, an Innovation preview, or an Aims rerun (guide §1, §4, §13).
- It must earn the right to propose; it does not propose, design, defend methods, or claim novelty.

**Neighbor-section boundaries:**
- *vs. Specific Aims:* B&S is the backward-looking diagnosis of *why*; Aims is the forward-looking pledge of *what*. B&S substantiates the Aims — never retells aim titles, comparators, success criteria, or endpoints (guide §5A).
- *vs. Innovation:* B&S establishes that **the field has a gap**. It does not claim the proposed approach is novel, distinctive, or first-of-its-kind — Innovation owns that move (guide §5B).
- *vs. Approach:* B&S may describe prior methods only **as field state at the category level**. It does not introduce the proposed sensors, controllers, models, platforms, comparators, endpoints, controls, fallbacks, or validation logic (guide §5C).
- Self-check: every B&S sentence must pass the **substitution test** — specific to the *barrier*, generic to the *solution* (guide §5, §6 Test 2).

**Citation-budget implication:**
- B&S typically consumes **50–70% of the 2-page References Cited allotment** (guide §3, §8).
- Density highest in Move 2 (field state) and Move 3 (barrier): roughly **1 citation per 1–3 sentences**; lighter in Moves 1 and 5.
- Distinguish *establishing* from *positioning* citations; no decorative stacks; reuse the strongest references across moves (guide §8). Per-move counts tracked in Step 4.

**Scope guardrail reminders:**
- Eight guardrails from guide §11D (canonical statements in `scope_and_non_goals.md`). Every later step runs each B&S sentence through this vocabulary filter:
  1. **Autonomy** — no "autonomous / automated / unsupervised" clinical-operation language; use "closed-loop acquisition," "shared autonomy."
  2. **Workforce** — no "replace sonographers" or "address the sonographer shortage"; use "extend access," "reduce operator dependence."
  3. **View coverage** — no "all standard views" or "comprehensive exam"; use "a defined subset of standard TTE views."
  4. **Patient and setting** — no "all patients / all populations / clinical settings"; bound claims to populations and conditions tested.
  5. **Endpoint** — acquisition-side metrics only (attainment, maintenance, recovery, force-safety); never clinical outcomes.
  6. **Validation** — staged computational → phantom → healthy-volunteer evaluation; never "clinical deployment" or "regulatory readiness."
  7. **Robotics** — closed-loop integration is the contribution; no "novel robot" or "custom platform" framing.
  8. **Translational** — no "deployment-ready," "clinical workflow," or "regulatory pathway" claims.
- Project-specific corollary (guide §11A, §11E): the barrier is **runtime integration of real-time image-quality feedback with adaptive force-pose control for diagnostic-quality TTE acquisition under realistic disturbances** — not workforce shortage, not view-adequacy classification, not robot mechanical novelty. Three-view discipline (PLAX, mid-pap PSAX, A4C) stays out of B&S prose.

**Guide references:**
- §1 — what B&S is for (the seven recall items, the funnel definition).
- §3 — 2-page architecture, paragraph allocation, length distribution, citation density, figure discipline.
- §4 — what B&S communicates as a signal vs. what it does not do.
- §5 — border discussions with Specific Aims (A), Innovation (B), Approach (C); the substitution test.
- §11D — eight scope guardrails operationalized as a sentence-level vocabulary filter.
- §12 — final pre-submission checklist (argument, field framing, border discipline, scope discipline, project fit, readability).
- Drift modes to recall when later steps audit drafts (guide §7): Drift 2 (pity statistic), 4 (methods smuggle), 5 (aim spoiler), 6 (innovation spoiler), 7 (scope drift), 8 (hardware-first frame), 10 (generic robotics opening), 11 (two-barrier smear).

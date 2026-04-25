# What `project_brief.md` Is and Is Not

**File location:** `01_project_baseline/project_brief.md`

---

## What this file does

This is the front-door overview of a PhD qualifying exam project on closed-loop robotic transthoracic echocardiography (TTE) acquisition. It sits in the `01_project_baseline/` folder, which contains a small number of authoritative files that define what the project is. It should orient a reader quickly and cleanly on the project's identity: what it is, why it exists, what problem it targets, and how it is scoped.

## What this file is not

It is not a proposal draft, literature review, methods memo, hypothesis statement, or decision-history document. Each of those functions belongs to other files in the project structure. The brief should leave room for companion baseline documents (`central_hypothesis.md`, `key_definitions.md`, `scope_and_non_goals.md`) and should not duplicate their jobs.

## Key design principles

1. **Durable baseline, not a planning note.** The file should read the same way in six months. It avoids time-sensitive language ("at this stage," "we currently plan to"), status updates, and process commentary.

2. **Canonical, not argumentative.** It states what the project is. It is not a pitch to the committee or a strategic justification memo. Qualifier awareness is fine, but explicit defense language ("this will survive scrutiny," "committee-proof") should be absent or minimal.

3. **Declarative, not evidentiary.** It makes high-level factual claims about the project's motivation and framing but does not carry citations, specific statistics, or literature-backed evidence. Detailed workforce numbers, regulatory references, and force-magnitude claims belong in literature notes or the claim bank, not here.

4. **Concise but substantive.** Target range is roughly 700–1100 words. It should feel authoritative without being thin, and tight without being skeletal.

5. **Narrow and project-specific.** The framing is locked to closed-loop robotic TTE acquisition—not broad "robotic ultrasound," not generic autonomous imaging, not all of echocardiography. Language should stay anchored to the chosen topic at all times.

6. **No overclaiming.** The file should not imply full autonomy, sonographer replacement, all views/all patients/all contexts, or clinical outcome improvement. The scope is bounded and the contribution is framed around an engineering-scientific barrier.

7. **Minimal overlap with neighbors.** Hypothesis language belongs in `central_hypothesis.md`. Explicit scope boundaries and exclusion lists belong in `scope_and_non_goals.md`. Validation details beyond the three-stage ladder belong in proposal development materials. If content starts doing the job of a neighboring file, it should be trimmed back to a pointer.

## What the file should cover

- Purpose statement (what this file is)
- Project overview (what the project is, in a few sentences)
- Why this topic is qualifier-strong (structural properties, not evidentiary detail)
- Core clinical and engineering motivation (workforce/access/operator dependence → acquisition bottleneck)
- The specific critical barrier (closed-loop attainment and maintenance of diagnostic-quality standard TTE views under real acquisition constraints)
- Why robotics is central (acquisition is a physical interaction problem; removing robotics collapses the contribution)
- Project contribution at a high level (framed as a research direction, not a hypothesis declaration)
- High-level validation logic (three-stage ladder: computational/benchtop → phantom → volunteer)
- Scope posture (brief, with pointer to `scope_and_non_goals.md`)
- Document role note (what this file is and is not for)

## Terminology consistency

The file should use these terms consistently: "diagnostic-quality standard TTE views," "closed-loop robotic control," "adaptive robotic force-pose control," "shared autonomy" (not "semi-autonomous"). Drift between synonyms should be avoided.

## Tone

Plainspoken, practical, moderately formal. It should read like a serious internal project document written by someone who already knows what the project is. Not stiff, not casual, not hype-heavy, not overly academic.

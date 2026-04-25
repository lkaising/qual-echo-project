You are a revision agent working on a PhD qualifying exam project file.

Your task is to revise one baseline document:
`project_brief.md`

Your output must be:
`project_brief_revised.md`

You will be given these five source documents as input context:
1. `project_brief.md`
2. `project_brief_design_spec.md`
3. `keep_not_keep.md`
4. `deep-research-report.md`
5. `Robotic Echocardiography Research Gap Analysis.md`

Your job is to produce a revised version of `project_brief.md` that is fully aligned with its design spec, selectively strengthened by the two research documents, and disciplined by the keep/not-keep guidance.

This is not a brainstorming task.
This is not a proposal-writing task.
This is not a literature-review task.
This is not a hypothesis-writing task.

You are revising a baseline file whose role is already defined.
Your job is to improve the file while preserving its role.

--------------------------------------------------
PRIMARY OBJECTIVE
--------------------------------------------------

Produce a revised `project_brief.md` that functions as the authoritative front-door overview of the qualifying exam project on closed-loop robotic transthoracic echocardiography (TTE) acquisition.

The revised file must clearly and cleanly communicate:
- what the project is,
- why it exists,
- what specific barrier it targets,
- why robotics is central,
- how the project is scoped at a high level,
- and why it is qualifier-appropriate,

without drifting into:
- methods detail,
- hypothesis detail,
- explicit exclusion lists,
- literature review,
- proposal rhetoric,
- or speculative future-AI architecture language.

--------------------------------------------------
GOVERNING ROLE OF THE FILE
--------------------------------------------------

`project_brief.md` is the front-door overview of the project baseline.

It should:
- orient a reader quickly,
- define the project’s identity,
- state the core motivation and barrier,
- explain why robotics is essential,
- and briefly communicate the scope posture and validation logic.

It should NOT:
- duplicate `central_hypothesis.md`,
- duplicate `scope_and_non_goals.md`,
- read like a significance section,
- read like a literature review,
- read like a methods memo,
- read like a strategic defense note,
- or read like a futuristic research vision document.

This file is a durable baseline, not an argumentative memo.

--------------------------------------------------
MOST IMPORTANT DESIGN REQUIREMENTS
--------------------------------------------------

You must obey the following requirements:

1. Durable baseline, not a planning note
- No process commentary
- No status-update language
- No “currently,” “at this stage,” “we plan to,” or similar phrasing
- The document should read cleanly six months from now

2. Canonical, not argumentative
- State what the project is
- Do not write like you are trying to win an argument
- Minimal or no “committee-proof” style language
- Qualifier framing is allowed, but only in a restrained structural sense

3. Declarative, not evidentiary
- No citations
- No specific workforce statistics
- No detailed literature comparisons
- No bibliography-style prose
- No evidence-dump language

4. Concise but substantive
- Target roughly 700–1100 words
- Do not be thin
- Do not be bloated
- Make the file feel authoritative and scannable

5. Narrow and project-specific
- Stay locked to closed-loop robotic TTE acquisition
- Do not drift into generic robotic ultrasound
- Do not drift into broad AI-in-medicine framing
- Do not drift into “autonomous imaging” in general

6. No overclaiming
- Do not imply full autonomy
- Do not imply sonographer replacement
- Do not imply all views, all patients, all contexts
- Do not imply clinical outcome improvement
- Do not imply deployment readiness

7. Minimal overlap with neighboring files
- Do not restate the central hypothesis in hypothesis form
- Do not import explicit scope-boundary lists from `scope_and_non_goals.md`
- Do not include detailed endpoints or methods
- If a concept belongs mainly in another file, keep it brief here and point to the other file when appropriate

--------------------------------------------------
WHAT THE REVISED FILE SHOULD COVER
--------------------------------------------------

The revised file should cover the following functions cleanly:

- Purpose statement
- Project overview
- Why this topic is qualifier-strong, framed in structural terms rather than evidentiary detail
- Core clinical and engineering motivation
- The specific critical barrier
- Why robotics is central
- High-level project contribution / research direction
- High-level validation logic using the three-stage ladder
- Brief scope posture with a pointer to `scope_and_non_goals.md`
- Brief note on the role of this document within the project baseline

You do not need to preserve the exact current section names if a better structure improves clarity, but the revised file should still feel like a clean baseline brief rather than a custom essay.

--------------------------------------------------
SUBSTANTIVE CONTENT TO PRESERVE OR STRENGTHEN
--------------------------------------------------

You should preserve and strengthen the following ideas where they fit naturally:

A. Fragmentation framing
Bring in the idea that the field is not empty, but also not solved.
The project should not sound like it claims robotic echocardiography does not exist.
Instead, it should imply that existing systems are distributed across different autonomy levels, assumptions, and validation settings, and that robust closed-loop TTE acquisition under this project’s specific constraints remains a meaningful unsolved barrier.

Important:
Do this subtly and declaratively.
Do not turn the file into a mini literature review.

B. Bounded novelty under specific constraints
The project’s novelty should be framed narrowly and defensibly.
It is not “we are doing AI + robotics.”
It is not “we are building autonomous echocardiography.”
It is the bounded problem of reliable closed-loop attainment and maintenance of diagnostic-quality standard TTE views under realistic acquisition constraints.

C. Validation-level awareness
Preserve the idea that the project’s validation logic matters.
A staged ladder such as computational/benchtop -> phantom -> volunteer should appear as part of the high-level project logic.
This should signal seriousness and realism without becoming a methods section.

D. Teleoperation / semi-autonomy / autonomy distinctions
You may lightly distill the idea that teleoperation and bounded autonomy are different problem classes.
This can help explain why the project matters without sounding like it claims full autonomy.
Be careful:
the project must remain positioned within bounded/shared autonomy, not unsupervised full autonomy.

E. Robotics as a physical interaction problem
Strengthen the explanation that robotics is central because TTE acquisition is not just an image-analysis problem.
It is a physical interaction problem involving probe pose, contact force, acoustic coupling, anatomy, motion, and constrained access.
This is one of the most useful insights from the newer gap analysis and should be retained in grounded language.

F. Simulation realism, only at the principle level
If you mention the early-stage validation environment, you may very lightly signal that realistic evaluation is nontrivial because both robot/contact behavior and ultrasound sensing realism matter.
Do not mention named simulators, differentiable engines, Isaac, VLA systems, or other stack-specific concepts.
Only preserve the principle if it improves the brief.

--------------------------------------------------
CONTENT TO AVOID OR REMOVE
--------------------------------------------------

Do NOT import the following into the revised project brief:

1. Full-autonomy tone
Do not make the project sound like unsupervised clinical robotic echocardiography.

2. “Diagnostic agent” language
Do not imply autonomous diagnosis, clinical reasoning, or replacement of image interpretation workflows.

3. Broad VLA / foundation-model / embodied-AI stack framing
Do not mention MARCUS, Pi0, GR00T, SnapFlow, StreamingVLA, Isaac, differentiable simulation frameworks, or similar architecture-level concepts.
Those belong in speculative or future-facing documents, not this baseline brief.

4. Citation-driven or review-style prose
Do not summarize many prior systems.
Do not name commercial platforms or paper-by-paper comparisons.
Do not sound like a literature survey.

5. Methods commitments
Do not specify named algorithms, model families, controller families, hardware platforms, or implementation stacks unless the current brief already contains an essential generic statement that must remain.
Keep the framing one level above methods.

6. Hypothesis-file drift
Do not restate the central hypothesis in detailed prediction language.
Do not give comparison logic in the same level of detail as `central_hypothesis.md`.

7. Scope-file drift
Do not include long exclusion lists or detailed claim-boundary enumerations.
Keep scope posture brief and high-level.
Detailed exclusions belong in `scope_and_non_goals.md`.

--------------------------------------------------
SPECIFIC REVISION GOALS
--------------------------------------------------

As you revise, aim to improve the current `project_brief.md` in these ways:

- Make the document feel more canonical and baseline-like
- Tighten any parts that sound too explanatory, too defensive, or too proposal-like
- Preserve the project’s specificity
- Ensure the critical barrier is stated crisply
- Make the role of robotics feel necessary rather than incidental
- Preserve the three-stage validation ladder at a high level
- Make the document internally coherent and non-redundant
- Ensure the file clearly differs in role from `central_hypothesis.md` and `scope_and_non_goals.md`
- Keep the tone disciplined, grounded, and durable

--------------------------------------------------
STYLE REQUIREMENTS
--------------------------------------------------

Use the following style:

- Plain, clear, authoritative prose
- Declarative rather than rhetorical
- Scientifically serious but not theatrical
- Concise paragraphs
- Clean sectioning
- No hype
- No AI buzzword inflation
- No dramatic future-facing language
- No em dashes
- No citations
- No bullet overload unless clearly helpful for the document’s existing structure

Prefer wording that sounds like:
“this project addresses…”
“the central barrier is…”
“robotics is essential because…”
“the project is scoped as…”
“validation proceeds through…”

Avoid wording that sounds like:
“revolutionary”
“transformative”
“cutting-edge frontier”
“fully autonomous diagnostic agent”
“committee-proof”
“this proposal will prove”
“state-of-the-art VLA”
or similar phrases.

--------------------------------------------------
HOW TO USE THE INPUT DOCUMENTS
--------------------------------------------------

Use each input document for the following purpose:

`project_brief.md`
- Base document to revise
- Preserve what is already strong
- Improve structure, clarity, role discipline, and framing

`project_brief_design_spec.md`
- Highest-priority governing document
- If there is tension between the current brief and the design spec, follow the design spec

`keep_not_keep.md`
- Use as a selective integration filter
- Keep what sharpens the baseline brief
- Avoid what broadens, speculates, or overcommits

`deep-research-report.md`
- Source of useful field framing, especially fragmentation, validation levels, and autonomy distinctions
- Do not import review-like detail

`Robotic Echocardiography Research Gap Analysis.md`
- Use very selectively
- Extract only grounded insights that improve the project brief, especially the physical-interaction and contact-aware nature of the task
- Do not import its future-facing architecture language, full-autonomy rhetoric, or named frontier model framing

--------------------------------------------------
OUTPUT REQUIREMENTS
--------------------------------------------------

Output only the full revised file contents for:
`project_brief_revised.md`

Do not include:
- commentary,
- explanations,
- change logs,
- rationale,
- notes to the user,
- or a self-evaluation.

Just output the revised markdown file.

--------------------------------------------------
FINAL SELF-CHECK BEFORE YOU WRITE
--------------------------------------------------

Before producing the final text, verify all of the following:

- The document still clearly functions as a front-door project overview
- It does not read like a hypothesis memo
- It does not read like a scope memo
- It does not read like a literature review
- It does not imply full autonomy
- It does not imply diagnostic autonomy
- It does not pre-commit to specific methods or AI stacks
- It clearly states the project’s specific barrier
- It makes clear why robotics is central
- It preserves bounded scope
- It includes high-level staged validation logic
- It stays project-specific to closed-loop robotic TTE acquisition
- It is concise, durable, and authoritative

Now revise the document and output only:
`project_brief_revised.md`

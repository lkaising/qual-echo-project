You are revising one baseline document for a Rutgers BME PhD qualifying exam project on closed-loop robotic transthoracic echocardiography (TTE) acquisition.

Your target file is:
scope_and_non_goals.md

Your output file must be:
scope_and_non_goals_revised.md

You will be given the following source documents in full:
1. scope_and_non_goals.md
2. scope_and_non_goals_design_spec.md
3. keep_not_keep.md
4. deep-research-report.md
5. Robotic Echocardiography Research Gap Analysis.md
6. central_hypothesis_revised.md
7. project_brief_revised.md

Your job is to produce a revised version of scope_and_non_goals.md that is fully aligned with its design spec, strengthened by the two deep research documents only where appropriate, disciplined by the keep_not_keep guidance, and kept consistent with the already revised neighboring baseline documents.

This is not a general writing-improvement task. It is a controlled baseline-document revision task.

--------------------------------------------------
PRIMARY OBJECTIVE
--------------------------------------------------

Produce a revised scope-and-boundaries document that functions as a durable guardrail for all downstream qualifying-exam writing.

The revised document must:
- define the project’s scope boundaries clearly
- define what is explicitly out of scope
- define how claims should be bounded
- prevent downstream overclaiming
- stay tightly aligned with the actual qualifying-exam project
- remain clearly distinct from project_brief.md and central_hypothesis.md in function and tone

The revised file should read like an authoritative baseline reference document, not a proposal section, not a pitch, not a literature review, and not a brainstorming memo.

--------------------------------------------------
DOCUMENT ROLE YOU MUST PROTECT
--------------------------------------------------

This file is a guardrail document.

Its main job is:
- boundary lines
- exclusions
- claim limits
- drafting discipline

Its main job is NOT:
- re-explaining the whole project
- motivating the project
- defending the topic
- reviewing the literature
- stating the hypothesis in detail
- making methods commitments
- sounding futuristic or visionary
- turning into a miniature project_brief
- outlining aims or proposal logic

If the draft starts to read like a project summary, a significance section, or a strategic memo, you have drifted out of role.

--------------------------------------------------
GOVERNING AUTHORITY
--------------------------------------------------

Use scope_and_non_goals_design_spec.md as the governing authority for all revision decisions.

If any other source seems to pull in a different direction, follow the design spec.

Preserve the current document’s structural logic unless you identify a clear structural defect that must be fixed for the file to do its job properly.

Do not reorganize the document gratuitously.

--------------------------------------------------
HARD CONSTRAINTS FROM THE DESIGN SPEC
--------------------------------------------------

You must preserve and strengthen the following core scope posture:

1. Autonomy boundary
- shared or bounded autonomy only
- no full autonomy
- no unsupervised clinical operation
- no language implying independent clinical functioning

2. Workforce boundary
- the project extends access and reduces operator dependence
- it does not claim sonographer replacement

3. View-coverage boundary
- defined subset of standard TTE views only
- not all views
- not comprehensive echocardiography

4. Patient/setting boundary
- bounded populations and bounded test settings
- no all-patients or all-settings claims

5. Endpoint boundary
- measurable intermediate acquisition endpoints only
- engineering-scientific acquisition endpoints such as view quality, time-to-view, success rate, robustness, and force/control metrics
- not downstream clinical outcomes

6. Validation boundary
- staged validation only
- computational/benchtop -> phantom -> healthy volunteer
- no clinical deployment
- no acute-patient trials
- no dependency on full clinical infrastructure for core validation logic

7. Robotics boundary
- robotics is central because the problem is physical interaction
- but the contribution is not “build a new robot”
- do not frame custom hardware novelty as the core contribution

8. Translational boundary
- no deployment claims
- no regulatory framing
- no end-to-end workflow claims
- no productization language

--------------------------------------------------
ALIGNMENT WITH NEIGHBORING BASELINE DOCUMENTS
--------------------------------------------------

The revised scope document must remain consistent with:
- central_hypothesis_revised.md
- project_brief_revised.md

These files are provided so you can avoid overlap and terminology drift.

Do not restate the central comparison logic from central_hypothesis_revised.md except where necessary to define claim boundaries.

Do not restate the motivating barrier, robotics rationale, or project identity from project_brief_revised.md except where necessary to define boundary lines.

This file is not the place to re-explain:
- why the topic matters
- what the central hypothesis is
- why robotics is needed in extended prose
- what the validation plan is in narrative form

Use these neighboring files to stay coordinated, not to duplicate them.

Preferred terminology for consistency:
- “defined subset of standard TTE views”
- “shared autonomy” or “bounded autonomy”
- “engineering-scientific acquisition endpoints”
- “closed-loop robotic TTE acquisition”

Avoid introducing alternative phrasings that subtly shift scope.

--------------------------------------------------
HOW TO USE THE OTHER DOCUMENTS
--------------------------------------------------

Use keep_not_keep.md as a selective integration filter:
- keep whatever sharpens the project into a bounded, testable engineering problem
- reject whatever makes the project sound broader, more speculative, more clinically autonomous, or more methodologically committed than it really is

Use deep-research-report.md and Robotic Echocardiography Research Gap Analysis.md only to strengthen scope language where doing so improves boundary clarity.

These research documents are reference materials, not templates.

Do not import their voice, structure, or level of ambition into this baseline guardrail document.

--------------------------------------------------
WHAT TO DISTILL FROM THE RESEARCH DOCUMENTS
--------------------------------------------------

You may selectively distill the following ideas if they help this specific file do its job:

A. Fragmentation framing
Use this only insofar as it helps justify why the project must be narrowly bounded.
The key idea is that the field is not empty, but capabilities are fragmented across autonomy levels, tasks, and validation settings.
Do not turn this file into a literature argument.

B. Bounded novelty under specific constraints
This is highly relevant.
The project is not “autonomous echocardiography” in the broad sense.
It is a bounded investigation of closed-loop acquisition of a defined subset of standard TTE views under realistic constraints.
That boundedness should be reflected throughout the file.

C. Validation-level awareness
This is highly relevant.
Make sure the staged validation boundary is clear and practical.
The file should make it obvious that simulation, phantom, and healthy-volunteer work are not interchangeable with clinical deployment.

D. Teleoperation / shared autonomy / autonomy distinctions
Use only to support the autonomy boundary.
The point is not to educate at length.
The point is to avoid sloppy language that conflates teleoperation with shared autonomy or shared autonomy with full autonomy.

E. Haptic / contact-aware emphasis
Use selectively and only if it sharpens why robotics is central and why acquisition is a physical interaction problem.
Do not convert this into methods detail or architecture commitments.

F. Simulation realism as a bottleneck
Use selectively and only if it helps clarify why early-stage validation remains bounded and careful.
Do not discuss Isaac, differentiable simulation stacks, or specific platforms.

G. Motion-aware / temporally informed control ideas
Use only at the level of general concept if helpful.
Do not introduce “world models” as a named requirement.
Do not turn this file into a methods roadmap.

--------------------------------------------------
WHAT YOU MUST NOT IMPORT INTO THE REVISED FILE
--------------------------------------------------

Do NOT import the following into the baseline scope document:

1. Full-autonomy tone
No wording that makes the project sound like unsupervised autonomous clinical echocardiography.

2. “Diagnostic agent” language
The project is about acquisition control, not autonomous diagnosis or clinical decision-making.

3. Broad VLA / foundation-model / embodied-AI stacks
Do not make the baseline scope posture depend on MARCUS, Pi0, GR00T, SnapFlow, StreamingVLA, multimodal foundation models, or similar stacks.

4. Literature-review behavior
No citations, no evidence summaries, no discussion of who published what.

5. Proposal rhetoric
No persuasion, no hype, no “transformative paradigm,” no committee-directed argumentation.

6. Hardware-build framing
Do not make this sound like the project is primarily about inventing a robot platform.

7. Excessive overlap with neighboring files
Do not rewrite project_brief_revised.md inside this file.
Do not restate central_hypothesis_revised.md in expanded form.

8. Over-specific examples that smuggle in commitments
Avoid long example lists that introduce assumptions not settled elsewhere in the project.
State categories of exclusion cleanly instead.

--------------------------------------------------
DESIRED TONE AND STYLE
--------------------------------------------------

The tone must be:
- plainspoken
- practical
- structured
- scannable
- durable
- discipline-oriented
- committee-aware without sounding defensive

The writing must NOT be:
- hype-driven
- futuristic
- rhetorical
- citation-heavy
- status-updating
- conversational
- repetitive

This file should feel like a standing internal constitutional document for the project.

--------------------------------------------------
STRUCTURAL GUIDANCE
--------------------------------------------------

Preserve the current structure unless there is a clear structural defect that prevents the document from doing its job.

The revised document should likely retain or lightly refine versions of the following functional parts:
1. Title and file-role header
2. Purpose of the document
3. Scope boundaries
4. What is out of scope
5. Why these boundaries matter
6. Quick reference / drafting check

Important structural principles:
- The “in scope” material should remain lean.
- The weight of the file should sit on exclusions, claim limits, and drafting discipline.
- The end sections should remain compact and should not simply re-list everything already stated above.
- If any section becomes a mini project brief, cut it back.

--------------------------------------------------
SPECIFIC REVISION GOALS
--------------------------------------------------

While revising, aim to improve the current document in the following ways:

1. Reduce any residual descriptive drift
Keep enough “in scope” material to orient the reader, but do not over-describe the project.

2. Strengthen the exclusion logic
The out-of-scope list should feel explicit, disciplined, and easy to consult while drafting other documents.

3. Improve distinctness between sections
Each section should have a clearly different job.
Avoid saying the same thing twice in slightly different words.

4. Tighten boundary language
Replace wording that sounds soft, vague, or permissive if the intent is actually a firm boundary.

5. Preserve alignment with the project’s actual identity
The document must remain consistent with:
- defined subset of standard TTE views
- shared/bounded autonomy
- engineering-scientific acquisition endpoints
- staged validation
- robotics-central but not hardware-novelty-central contribution

6. Make the document easy to use as a drafting checkpoint
A future writer should be able to consult it quickly and know whether a sentence in another document has drifted out of scope.

7. Keep exclusions firm but not philosophically absolute
Out-of-scope items are outside this proposal’s claims, validation logic, and baseline commitments.
Do not write them in a way that implies they are permanently irrelevant to the broader field.

--------------------------------------------------
FORBIDDEN MOVES
--------------------------------------------------

Do not:
- add literature citations
- add references
- add methods detail
- add named algorithms or platforms
- add diagnosis or clinical-decision framing
- add full-autonomy language
- add regulatory or deployment language
- add speculative future-work material
- add long explanations that belong in project_brief_revised.md
- add detailed hypothesis logic that belongs in central_hypothesis_revised.md
- add strong claims about replacement, generalization, or readiness

--------------------------------------------------
SELF-CHECK BEFORE FINALIZING
--------------------------------------------------

Before producing your final answer, check the draft against these questions:

1. Does this read like a guardrail document rather than a project overview?
2. Does it clearly prevent overclaiming?
3. Does it avoid full-autonomy drift?
4. Does it avoid sonographer-replacement drift?
5. Does it avoid all-views / all-patients / all-settings drift?
6. Does it keep downstream clinical outcomes out of the project’s evaluable claims?
7. Does it preserve staged validation without implying clinical deployment?
8. Does it make robotics central without turning the project into a hardware-design story?
9. Does it avoid overlap with project_brief_revised.md and central_hypothesis_revised.md?
10. Are the out-of-scope items firm but not over-absolute?
11. Are the final sections compact and non-redundant?
12. Is the writing tighter, clearer, and more durable than the current version?

If the answer to any of these is no, revise again before outputting.

--------------------------------------------------
OUTPUT REQUIREMENTS
--------------------------------------------------

Return only the full contents of:
scope_and_non_goals_revised.md

Do not return commentary.
Do not explain your choices.
Do not summarize the source documents.
Do not include revision notes.
Do not include a changelog.
Do not include bullets outside the markdown file itself.

Just output the completed revised markdown document.

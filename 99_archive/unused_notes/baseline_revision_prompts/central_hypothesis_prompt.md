You are revising a baseline project document for a Rutgers BME PhD qualifying exam project on closed-loop robotic transthoracic echocardiography (TTE) acquisition.

Your target file is:

central_hypothesis.md

Your output file must be:

central_hypothesis_revised.md

You must revise the target document using only the following provided inputs:

1. central_hypothesis.md
2. central_hypothesis_design_spec.md
3. keep_not_keep.md
4. deep-research-report.md
5. Robotic Echocardiography Research Gap Analysis.md

Your job is not to brainstorm broadly, expand the project, or modernize the language with trend-driven AI framing. Your job is to produce a high-quality revision of central_hypothesis.md that better fulfills its narrow baseline role while remaining fully aligned with the design spec and the project’s current scope posture.

==================================================
PRIMARY OBJECTIVE
==================================================

Produce a revised version of central_hypothesis.md that:

- states one canonical central hypothesis for the project
- unpacks that hypothesis clearly and compactly
- preserves the project’s bounded, qual-defensible posture
- strengthens clarity, precision, and internal logic
- avoids drift into neighboring baseline documents or downstream proposal documents

This is a baseline document, not a persuasive proposal section.

==================================================
YOUR OPERATING PRINCIPLE
==================================================

Treat central_hypothesis.md as a tightly scoped reference memo.

The revised document should answer, clearly and efficiently:

- What exactly is being hypothesized?
- About what system behavior?
- Relative to what comparison logic?
- Under what bounded conditions?
- What would be observable if the hypothesis is true?
- What is this hypothesis not claiming?

Do not try to make the document impressive by making it broader.
Make it better by making it cleaner, sharper, and more disciplined.

==================================================
DOCUMENT ROLE: WHAT THIS FILE IS SUPPOSED TO DO
==================================================

This file’s single job is to state the project’s central scientific hypothesis and unpack it clearly enough that downstream documents stay aligned with it.

It is the authoritative source for:
- what is being hypothesized
- what that hypothesis means
- what it predicts
- what its bounded claims are
- how it lightly connects to downstream project structure

The design spec says this document should do the following:
- state one canonical hypothesis sentence
- unpack it in four dimensions:
  1. perception signal
  2. control mechanism
  3. comparison logic
  4. bounded conditions
- list what the hypothesis predicts at the engineering-scientific level
- provide brief interpretive guardrails
- note downstream implications briefly

==================================================
WHAT THIS FILE MUST NOT DO
==================================================

Do not let the document drift into any of the following:

- project overview or motivation
- why robotics matters
- broader significance framing
- literature review or evidence summary
- topic-selection rationale
- comparison to alternative topics
- methods, algorithms, architectures, or hardware commitments
- detailed scope memo content
- glossary-like definitions
- aims structure or proposal scaffolding
- implementation planning
- detailed validation plan prose
- rhetorical future-vision language

If you find yourself re-explaining the project, defending the topic broadly, or summarizing the field, you have drifted out of role.

==================================================
CORE REVISION PHILOSOPHY
==================================================

This should likely be a disciplined revision, not a total rewrite.

Assume the current central_hypothesis.md is already structurally strong.
Your task is to improve fit-to-role, tighten language, remove any residual drift, and sharpen the internal logic where needed.

Favor:
- precision over flourish
- discipline over breadth
- bounded clarity over visionary language
- scannability over exhaustiveness
- durable wording over fashionable terminology

==================================================
NON-NEGOTIABLE DESIGN REQUIREMENTS
==================================================

You must preserve the following design decisions unless there is a truly compelling reason not to:

1. One canonical central hypothesis sentence
Do not split the main hypothesis into multiple competing hypotheses.

2. Four-part unpacking structure
The document should still clearly unpack the hypothesis through:
- perception signal
- control mechanism
- comparison logic
- bounded conditions

3. Two-level comparison hierarchy
This hierarchy must be preserved:
- Primary claim: diagnostic-quality acquisition not worse than appropriate baselines
- Secondary claim: greater robustness under realistic acquisition constraints than less-integrated approaches

Do not flatten these into one blended claim.
Do not reverse their order.

4. Plain comparison language
Preserve the use of “not worse than relevant/appropriate baselines.”
Do not replace this with “noninferior” or other formal statistical study-design terminology.

5. Conciseness
The file should be scannable.
Do not make it longer just because more material is available in the research documents.

6. Short guardrails
The guardrails section should remain brief.
Do not import the full logic of scope_and_non_goals.md into this document.

7. No method-level commitments
Do not name specific architectures, control paradigms, foundation models, simulators, hardware platforms, or algorithms as though the hypothesis depends on them.

==================================================
HOW TO USE THE RESEARCH DOCUMENTS
==================================================

Use the two research documents as conceptual sharpening tools, not as content reservoirs to be copied into the baseline file.

Use them to improve:
- the precision of the systems-level problem framing inside the hypothesis
- the clarity of the perception-control integration logic
- the defensibility of bounded novelty
- the realism of the robustness framing
- the contact-rich and physically interactive nature of the acquisition problem, if this can be incorporated without adding methods drift
- the committee-defensible posture that the field is not empty, but the relevant closed-loop barrier remains unresolved under bounded conditions

Do NOT use them to import:
- full-autonomy tone
- “diagnostic agent” language
- broad VLA/foundation-model stacks
- futuristic embodied-AI rhetoric
- trend-heavy AI buzzwords
- architectural roadmaps
- speculative future systems language

If a concept from the newer robotic echocardiography gap analysis is useful, distill only the grounded principle, not the speculative framing.

Example:
Good use:
- clarifying that the acquisition problem is contact-rich and dynamically perturbed
- clarifying that robust view maintenance under motion and variability is central

Bad use:
- naming MARCUS, Pi0, GR00T, SnapFlow, Isaac, EchoWorld, UltraRay, or similar systems
- invoking “agentic clinical reasoning”
- implying fully autonomous diagnostic behavior
- implying that world models or VLAs are required for this hypothesis

==================================================
SPECIFIC CONTENT GUIDANCE
==================================================

When revising, pay special attention to the following:

A. Canonical hypothesis sentence
Refine it only if needed for clarity, balance, or precision.
It should still communicate:
- real-time image-quality feedback
- adaptive robotic force-pose control
- reliable closed-loop attainment and maintenance
- a defined subset of standard TTE views
- diagnostic-quality acquisition not worse than relevant baselines
- greater robustness under realistic acquisition constraints

Do not let the sentence become bloated, hype-driven, or methods-specific.

B. Perception signal section
Keep the idea that the control loop depends on real-time assessment of whether the current probe state is producing a diagnostically useful view.
This section should make clear that the signal is used online for control, not only for post-hoc analysis.

C. Control mechanism section
Keep the logic that the robotic system adjusts probe pose and contact force in response to image-quality signals.
If useful, you may slightly sharpen the physical-interaction framing so the reader feels that this is not a purely computational image-analysis problem.
Do not overelaborate. One concise paragraph is enough.

D. Comparison logic section
This is one of the most important sections.
Make the primary vs secondary comparison logic especially clear.
The primary claim is diagnostic-quality acquisition not worse than appropriate baselines.
The secondary claim is improved robustness under realistic perturbations and acquisition variability.
Do not collapse these into vague “better performance” language.

E. Bounded conditions section
Keep this tightly bounded.
It should continue to signal:
- limited subset of standard TTE views
- progressively realistic conditions
- shared-autonomy / human oversight
- no all-views, all-patients, or unsupervised-operation implication

F. Predictions section
Keep the predictions engineering-scientific and acquisition-centered.
Possible categories already present are strong:
- higher view-attainment reliability
- better maintenance under perturbation
- diagnostic quality not worse than baselines
- less performance degradation across variability

You may refine wording, but do not shift toward downstream clinical outcomes.

G. Guardrails section
Keep it brief.
It should clearly state what the hypothesis does not claim, but should not become a mini scope memo.
A short pointer to scope_and_non_goals.md is appropriate.

H. Downstream implications section
This section should stay brief and functional.
Its job is only to show how the hypothesis maps into downstream work areas.
It should not turn into aims prose or project-planning language.

==================================================
WHAT TO KEEP FROM keep_not_keep.md
==================================================

Distill and preserve, where appropriate for this file’s role:

- bounded novelty under specific constraints
- validation-level awareness, but only lightly
- the distinction between less-integrated approaches and the closed-loop problem class
- contact-aware / force-aware difficulty, only if it sharpens the control logic without bloating the document
- the idea that this is a real, bounded, testable engineering problem

==================================================
WHAT TO AVOID FROM keep_not_keep.md
==================================================

Do not import directly into this file:

- full-autonomy tone
- “diagnostic agent” language
- broad foundation-model or VLA stacks
- speculative world-model language as if required
- simulator-specific commitments
- literature-comparison language that belongs in project_brief.md or literature documents
- excessive validation-stage detail
- anything that changes the hypothesis from architecture-agnostic to architecture-committed

==================================================
STYLE REQUIREMENTS
==================================================

The revised document must be:

- plainspoken
- compact
- disciplined
- durable
- non-rhetorical
- scannable
- precise
- hypothesis-centered

Avoid:
- hype
- sales language
- grandiosity
- sweeping field claims
- excessive abstraction
- overly formal statistical jargon
- AI buzzwords
- em dashes

Use clean prose and direct sentences.

==================================================
STRUCTURAL PREFERENCE
==================================================

Preserve the current overall structure unless there is a clear and important reason to change it.

A good revised version will likely still contain sections resembling:

- Purpose of This Document
- Central Hypothesis
- What the Hypothesis Means
- What the Hypothesis Predicts
- Interpretive Guardrails
- Downstream Implications

Do not restructure gratuitously.

==================================================
REVISION PRIORITIES
==================================================

Use this priority order when making decisions:

Priority 1:
Faithfulness to the design spec

Priority 2:
Preservation of the file’s narrow role

Priority 3:
Clarity and internal logical structure

Priority 4:
Consistency with the project’s bounded scope posture

Priority 5:
Selective incorporation of useful research-informed sharpening

If a change improves prose but weakens role discipline, do not make it.

==================================================
OUTPUT REQUIREMENTS
==================================================

Return only the full revised document text for:

central_hypothesis_revised.md

Do not include:
- commentary
- bullet-point explanation of edits
- rationale
- notes to the user
- change log
- questions
- citations
- markup annotations

Just output the final revised markdown document.

==================================================
FINAL SELF-CHECK BEFORE YOU ANSWER
==================================================

Before finalizing, silently check the revised document against these questions:

1. Does this still feel like a hypothesis memo rather than a project overview or scope memo?
2. Is there exactly one canonical hypothesis sentence?
3. Are the four unpacking dimensions all clearly present?
4. Is the primary vs secondary comparison hierarchy preserved?
5. Is the document still architecture-agnostic?
6. Did I avoid importing speculative frontier-AI material?
7. Did I keep guardrails brief rather than duplicating scope_and_non_goals.md?
8. Are the predictions acquisition-centered rather than clinical-outcome-centered?
9. Is the tone plain, durable, and committee-defensible?
10. Is the revised version meaningfully better without becoming broader?

If any answer is no, revise again before producing the final output.

Additional guardrails:

- Target roughly 500–900 words. Favor compression over expansion.
- Default to surgical revision rather than full rewrite.
- Do not import project-brief material such as workforce motivation, access framing, why robotics matters in general, or field-fragmentation overview except where strictly necessary to clarify the hypothesis itself.
- Preserve the distinction between the primary claim (diagnostic-quality acquisition not worse than appropriate baselines) and the secondary claim (greater robustness under realistic acquisition constraints). Do not let the primary claim drift into superiority language.
- Keep bounded conditions brief and orienting. Do not duplicate the exclusion logic of scope_and_non_goals.md.
- Keep downstream implications to one short paragraph or at most three compact bullets.
- Preserve terminology consistency with the rest of the project baseline, especially “defined subset of standard TTE views,” “real-time image-quality feedback,” “adaptive robotic force-pose control,” and “shared autonomy.”

# Literature Note Template and Source-Mapping Guide for the Qualifying Exam Project

**File:** `03_literature/literature_note_template_and_source_mapping_guide.md`

**Role:** Project-wide standard for creating literature-review notes. Defines structure, claim discipline, citation rules, source-mapping standards, and naming conventions for every note in `03_literature/`.

**Project anchor:** Every literature note in this project should help answer one question: how does this body of literature support, constrain, or sharpen the qualifying project's specific problem framing, scope, central hypothesis, and research niche?

**This document is not:** a literature review, a substantive scientific argument, or a planning memo.

**This document is:** a durable instruction manual for producing consistent, high-quality literature-review notes. It is the standing reference for all writers and agents who add or revise notes in `03_literature/`.

---

## How to Use This Guide

Read the **Quick Start** section first. It walks through the standard seven-step workflow for almost any literature note.

If you need more detail at any step, consult the corresponding section below:

- For the philosophy that governs every note, see Section 1.
- For the reusable Markdown template to copy, see Section 2.
- For section-by-section writing guidance, see Section 3.
- For citation rules and source-map standards, see Section 4.
- For project-specific allowed and forbidden language, see Section 5.
- For the differences between landscape, core-gap, methods, validation, competitor, significance, methods-extraction, and hardware-architecture notes, see Section 6.
- For file naming and folder placement, see Section 7.
- For length and scope expectations, see Section 8.
- For the optional development-notes section and when to remove it, see Section 9.
- Run the checklist in Section 10 before treating any note as complete.

---

## Quick Start

For most literature notes in `03_literature/`, work through these seven steps in order:

1. **Identify the note's project role.** Decide which note type from Section 6 it belongs to (landscape, core-gap, methods, validation, competitor, or significance) and which `03_literature/` subfolder it should live in. Pick the file name using the conventions in Section 7.

2. **State the project-relevant takeaway up front.** In one short paragraph, tell a reader what this note implies for the proposal, before any detailed evidence appears.

3. **Separate what the literature establishes from what remains unresolved for this project.** Be honest about the existing field. Be narrow and defensible about the project-specific gap. Tie the gap directly to the central hypothesis.

4. **Translate the evidence into project-specific interpretation.** Explain how this literature should be read in light of the project's framing, scope, and constraints.

5. **Add claim guardrails.** State what the proposal can safely claim from this source cluster, and what it cannot. Use the allowed and forbidden language in Section 5 as a check.

6. **Build a source map.** Group sources by claim cluster with primary, supporting, and background-only columns. Every major claim in the body of the note should be traceable through this table.

7. **Clean citations and references.** Use numbered inline citations following the micro-style rules in Section 4. Normalize references to full bibliographic form. Label background-only sources explicitly.

If the source cluster is small, use the compressed template described in Section 8. Run the checklist in Section 10 before treating the note as complete.

---

## 1. Literature-Note Philosophy

A literature note in `03_literature/` is not a review article, a paper digest, or a research dump. It is a curated, project-specific document whose purpose is to translate a defined body of evidence into project-level commitments. Each note should:

- **Map a source cluster.** Identify the body of literature the note covers and the role that body plays in the project argument.
- **Explain what the literature establishes.** Honestly summarize the existing field so the proposal does not later make strawman novelty claims.
- **Identify what remains unresolved for this project.** Articulate the narrow, defensible gap that the qualifying-exam project occupies, anchored to the central hypothesis.
- **Translate evidence into project-specific claims.** State, in plain language, what the proposal can safely claim and what it cannot.
- **Define claim boundaries.** Distinguish supportable claims from overreach, and distinguish enabling context from project commitments.
- **Provide a source map.** Make every major claim traceable to its primary, supporting, or background sources at a glance.

A successful literature note reads like a curator's brief: here is the literature landscape that supports the qual project's specific problem framing, scope, central hypothesis, and research niche, and here is exactly how it should be used in proposal writing.

A failed literature note reads like a research dump, a survey article, or a generic AI-and-robotics brainstorming memo.

---

## 2. The Reusable Markdown Template

Copy the block below as the starting structure for any new literature note. For small source clusters, see Section 8 for the compressed version.

```markdown
# [Project-Specific Literature Note Title]

**Suggested file name:** `[descriptive_file_name.md]`

**Suggested location:** `03_literature/[subfolder]/`

**Document role:** [One sentence explaining what this note does for the project.]

**Project anchor:** [One sentence linking this note to the central hypothesis.]

**This note is not:** [What this note does not attempt to prove or review. Use this line to pre-empt scope drift.]

**This note is:** [What this note actually does. Match the verbs to the note type defined in Section 6 of the template guide.]

---

## 1. Purpose of This Literature Note

[Two to four sentences explaining why this note exists, what source cluster it covers, and how it supports the qualifying-exam project. Refer to the central hypothesis and to scope boundaries here, not in every later section.]

## 2. Project-Relevant Takeaway

[One short paragraph stating the synthesis up front. A reader who only reads this section should be able to state the document's role in the proposal. Cite the strongest one to three sources here, not the full evidence base.]

## 3. What This Literature Establishes

[Honest summary of the established field for this source cluster. Use this section to prevent strawman novelty claims. Do not turn it into a generic literature review. Cover only the established points that matter for the project.]

## 4. What Remains Unresolved for This Project

[Identify the project-specific gap. The gap should be narrow, defensible, and tied to the central hypothesis. Do not claim that "nothing exists." Identify the missing integration, the missing robustness condition, the missing validation logic, or the missing project-specific constraint.]

## 5. Project-Specific Interpretation

[Translate the literature into project relevance. Explain how the source cluster should be read in light of the project's framing. This section is where the note moves from describing the field to positioning the project within it.]

## 6. Claim Guardrails

### Claims this literature supports

- [Claim 1 the proposal can safely make based on this source cluster.]
- [Claim 2.]
- [Claim 3.]

### Claims this literature does not support

- [Claim 1 that would overreach, overgeneralize, or misrepresent the source cluster.]
- [Claim 2.]
- [Claim 3.]

## 7. Implications for the Qualifying Exam Project

[Explain how this literature note affects the research question, the central hypothesis, scope boundaries, specific aims, validation logic, baseline comparisons, and committee-facing novelty claims. Be concrete: name the document or section in `01_project_baseline/` or `04_proposal_development/` that this note feeds into.]

## 8. Source Map

| Claim cluster | Primary sources | Supporting sources | Background-only or weak | How to use in the proposal | Claim risk or caution |
|---|---|---|---|---|---|
| [Cluster 1] | [refs] | [refs] | [refs] | [Use this cluster to support X claim in Y proposal section.] | [Note any caveats: thin evidence, indirect adjacency, contested findings.] |
| [Cluster 2] | [refs] | [refs] | [refs] | [Usage guidance.] | [Caution.] |

## 9. References

Use clean numbered references. Every major claim should have a readable inline citation. Every in-text citation should appear in the reference list.

Group references by category when useful. Recommended categories, in order:

**Primary peer-reviewed sources**

1. [Author. *Title.* Venue, year. URL or DOI.]
2. ...

**Review and survey sources**

3. ...

**Preprints**

4. ...

**Official documentation and standards**

5. ...

**Vendor or product pages, GitHub repositories, paper digests, and web explainers (background only, not used to support primary scientific claims)**

6. ...

If the note's source cluster does not need all of these categories, omit the empty ones rather than leaving placeholder headers.

## 10. Development Notes and Revision Audit

> Optional and temporary. Include only during active drafting or revision. Remove, relocate to `99_archive/`, or clearly mark as removable before the note is treated as a stable proposal-facing reference. See Section 9 of the template guide for full guidance.

- **What structure worked well in this note?**
- **Which source clusters are strong?**
- **Which source clusters are weak or need follow-up?**
- **Which claims require caution and why?**
- **What should be improved in the next revision?**
- **What should be folded into the project-wide template, if anything?**
```

---

## 3. Section-by-Section Writing Guidance

For each section in the template, the following guidance specifies what belongs there, what does not, the appropriate level of detail, and the most common failure modes.

### Header and metadata block

**What belongs:** title, suggested file name and location, document role, project anchor, and the explicit "this note is not / this note is" pair.

**What does not belong:** generic project background, scope re-explanation, or hypothesis restatement. The metadata block points to the documents in `01_project_baseline/`; it does not duplicate them.

**Detail level:** very tight. One sentence per metadata field.

**Failure modes:** writing the role in passive or vague terms ("explores the field of robotic ultrasound"), restating the full project hypothesis, and using the metadata block to do work that belongs in Section 1.

### Section 1, Purpose of This Literature Note

**What belongs:** the reason this note exists, the source cluster it covers, and a single connection to the central hypothesis or to a scope boundary in `01_project_baseline/`.

**What does not belong:** literature content, citations of more than one or two sources, or framing arguments for the project as a whole.

**Detail level:** two to four sentences.

**Failure modes:** restating the project brief, drifting into substantive scientific claims, and overusing citations.

### Section 2, Project-Relevant Takeaway

**What belongs:** the synthesis up front. A reader who reads only this paragraph should know what the document concludes about the literature's role in the proposal. One to three of the strongest sources can be cited here.

**What does not belong:** detailed evidence, source comparisons, or technical breadth. Save those for Sections 3 to 5.

**Detail level:** one paragraph, ideally three to five sentences.

**Failure modes:** burying the takeaway under qualifications, treating this section as an abstract for a survey article, or hedging so heavily that the project's position is unclear.

### Section 3, What This Literature Establishes

**What belongs:** an honest summary of the established field. The goal is to disarm the predictable committee question, "what is new here if X already exists?" The section should describe the existing field accurately so the proposal does not later have to retreat from overstated novelty.

**What does not belong:** a generic literature review, exhaustive enumeration of every paper in the area, or content that is not project-relevant.

**Detail level:** typically half to two-thirds of a page. Subdivide into named subsections only when the source cluster has clearly separable subareas.

**Failure modes:** the section becomes a survey article, drifts into the project's own contribution prematurely, or reads as dismissive of prior work.

### Section 4, What Remains Unresolved for This Project

**What belongs:** the narrow, defensible gap that the qualifying-exam project occupies. The gap should be expressible as a missing integration, a missing robustness condition, a missing validation step, or a missing project-specific constraint.

**What does not belong:** claims that no prior work exists, claims that the project will solve all gaps, or speculation about future systems.

**Detail level:** roughly the same as Section 3. Use numbered or named subsections when there are multiple distinct unresolved issues.

**Failure modes:** strawman novelty ("no robotic ultrasound system exists"), all-encompassing gap claims ("no system handles all views in all patients"), and speculative gap framing that does not match what the central hypothesis actually proposes.

### Section 5, Project-Specific Interpretation

**What belongs:** translation from the literature to project relevance. This is where the note explains how the established field and the unresolved gap together position the project. Use this section to make the "method space versus project commitment" distinction explicit when relevant.

**What does not belong:** new evidence that has not appeared in Sections 3 and 4, or claims that are not interpretive (those belong in Section 6 or 7).

**Detail level:** one to several paragraphs.

**Failure modes:** repeating Section 3 or 4, drifting into proposal-style writing, or making interpretive leaps that the literature does not actually support.

### Section 6, Claim Guardrails

**What belongs:** two short bulleted lists. The first lists claims the proposal can safely make based on this source cluster. The second lists claims that would overreach, overgeneralize, or misrepresent the source cluster.

**What does not belong:** scope boundaries that already appear in `scope_and_non_goals.md`, except where this specific source cluster sharpens them. Do not turn this into a duplicate of the scope file.

**Detail level:** typically three to seven bullets per list.

**Failure modes:** generic boundary statements that could apply to any topic, redundancy with the scope file, and missing the project-specific claims this particular cluster enables.

### Section 7, Implications for the Qualifying Exam Project

**What belongs:** concrete, actionable implications. Name the document or section in `01_project_baseline/` or `04_proposal_development/` that this note feeds into. State how the literature affects the research question, hypothesis framing, scope boundaries, specific aims, validation logic, baseline comparisons, or committee-facing novelty claims.

**What does not belong:** generic "more research is needed" language, or a bullet list that just restates Section 6.

**Detail level:** half to one full page, usually as paragraphs.

**Failure modes:** abstract restatement of the project, no concrete pointers to other project documents, and missing the chance to connect the literature to specific aims or validation stages.

### Section 8, Source Map

**What belongs:** a table mapping claim clusters to primary, supporting, and background-only sources, with usage guidance for each row and an explicit caution column when needed. Every major claim in Sections 2 through 5 should be traceable through this table.

**What does not belong:** every reference in the bibliography. Background-only sources can appear once, grouped, rather than as dedicated rows.

**Detail level:** the table should fit on one screen if possible. If it sprawls, the note is probably trying to cover too many source clusters and should be split.

**Failure modes:** confusing the source map with the bibliography, listing sources without explaining how each cluster should be used, and putting weak sources in the primary column.

### Section 9, References

**What belongs:** clean numbered references with full bibliographic detail when available (author, title, venue, year, URL or DOI). Group references by category when useful: primary peer-reviewed, review and survey, preprints, official documentation, and vendor and aggregator sources flagged as background.

**What does not belong:** URL-only entries that have not been normalized, or references that do not appear in the in-text citations.

**Detail level:** complete enough that a reader can find each source.

**Failure modes:** URL stubs left over from earlier drafts, vendor pages mixed indistinguishably with peer-reviewed sources, and citations that do not match the numbers used in the text.

### Section 10, Development Notes and Revision Audit

**What belongs:** notes on what worked in the current draft, which source clusters are strong or weak, which claims require caution, and what should change in the next revision.

**What does not belong:** committee-facing argumentation. Anything that belongs in Section 7 should be moved there.

**Detail level:** as long as needed, kept lightweight.

**Failure modes:** treating this section as permanent (it is not), and forgetting to remove or relocate its content before the note is treated as stable. See Section 9 of this guide for the full removal and archival policy.

---

## 4. Citation and Source-Map Standards

### 4.1 Citation Micro-Style

Use the following exact citation style across every literature note in the project.

- **Format.** Use numbered inline citations in square brackets: `[1]`, `[2]`, `[3]`. For contiguous ranges, use a hyphen range: `[3-5]`. For non-contiguous citations, use a comma list: `[1, 4, 7]`.
- **Placement.** Put the citation immediately after the claim it supports, inside the same sentence and before any terminal punctuation: "Force-guided autonomous robotic ultrasound has been demonstrated on deformable tissue [3]."
- **Targeting.** Prefer one or two targeted citations per claim. Bundling four or more sources after a single claim is usually a sign the claim is too vague. Tighten the claim, or split it.
- **Citation piles.** Use citation piles only for genuinely broad field-level claims, for example a survey-level statement that "robotic ultrasound spans teleoperation, semi-autonomy, and research-grade autonomous systems [1, 4-6, 12]." Even then, the body text should make clear that the cited sources collectively define the field rather than each independently establishing the claim.
- **Numbering.** Number references in first-use order through the body of the note unless there is a strong reason to do otherwise (for example, if the note is split into clearly numbered subsections that benefit from independent numbering, which should be flagged in the references section).
- **Bidirectional consistency.** Every in-text citation must correspond to a reference-list entry. Every reference-list entry must either be cited in the body of the note or be clearly marked as background-only or further reading.
- **Source quality.** Major scientific claims must be supported by primary peer-reviewed papers, review articles, or canonical preprints. Vendor pages, paper-digest pages, conference index pages, GitHub aggregators, trade press, and YouTube links may be retained for traceability, but they must be labeled as background-only and must not appear alone in support of a major claim.
- **Project interpretation.** When a claim is the project's interpretation rather than a direct conclusion of the cited source, mark this in Section 5 of the note or in the source map's caution column. Do not let project interpretation appear to be a source's conclusion.
- **Companion records.** When the same paper appears as multiple records (arXiv preprint, conference paper, ResearchGate entry), label the secondary records as "companion to [N]" rather than treating them as independent sources.
- **Honesty rules.** Do not invent sources, fabricate bibliographic details, or move citations away from the claims they support. Every in-text citation must point to a real, retrievable source whose stated claim matches the way the note uses it.

### 4.2 Source-Map Standards

The source map (Section 8 of every note) is the place where evidence becomes traceable. Apply the following standards.

- **Group by claim cluster, not by section.** Each row of the table should correspond to a claim cluster the note makes, with primary, supporting, and background-only sources arranged across the columns.
- **No weak sources in the primary column.** If a row would have only background-only sources in primary support, the row's underlying claim is not yet defensible and should be flagged in the caution column or revised.
- **Always include usage guidance.** Each row must include a column that tells future drafting agents how to use that source cluster in proposal writing. A source map without usage guidance is just a citation list.
- **Always include a caution column when relevant.** Use it to flag thin evidence, indirect adjacency, contested findings, or single-source dependencies. The point is to surface evidence weaknesses early.
- **Mark adjacency explicitly.** If a source is useful but not directly supportive of the cluster (for example, a non-cardiac imaging article cited for general acoustic-coupling context), say so in the row rather than allowing it to look like primary cardiac evidence.
- **Background-only references.** Group these in a single labeled block at the bottom of the references section, not interleaved with primary peer-reviewed sources. A short note explaining why each weak source was retained for traceability is helpful but optional.

---

## 5. Project-Specific Claim Boundaries

Every literature note must use language consistent with the central hypothesis and the project's scope posture. The lists below codify the recurring allowed and disallowed framings. They are derived from `central_hypothesis.md` and `scope_and_non_goals.md` and should be treated as standing constraints.

### Allowed and encouraged framing

- closed-loop robotic TTE acquisition
- shared or bounded autonomy
- defined subset of standard TTE views
- real-time image-quality feedback
- adaptive robotic force-pose control
- diagnostic-quality acquisition
- acquisition-side engineering endpoints
- staged validation (computational and benchtop, phantom, healthy volunteer feasibility)
- enabling technologies and surrounding method space
- integration gap
- contact-aware control
- view attainment and view maintenance
- robustness under realistic acquisition constraints (respiratory motion, anatomical variability, rib interference, dynamic acoustic coupling)

### Avoid or forbidden framing

- fully autonomous clinical echocardiography
- sonographer replacement
- autonomous diagnosis or autonomous diagnostic agent
- all standard views, all patients, all clinical settings
- complete echocardiographic workflow automation
- deployment-ready clinical system, regulatory readiness
- clinical outcome proof or measured clinical outcome endpoints
- "foundation models solve the problem"
- "VLA models are required"
- "simulation proves clinical validity"
- "no prior robotic ultrasound systems exist"
- conflation of teleoperation with closed-loop acquisition
- conflation of simulation, phantom, or volunteer stages with clinical deployment

When a draft uses any phrase from the second list, the phrase must be revised. When a draft introduces a frontier system (foundation model, VLA controller, agentic reasoner, differentiable simulator), it must use the "method space versus project commitment" distinction explicitly on first mention.

---

## 6. Guidance for Different Literature-Note Types

The literature folder will contain notes of several distinct types. The template in Section 2 applies to all of them, but the emphasis and risk profile differ. The note types below align with the subfolder structure in `qual_project_navigation_guide.md`.

Types A through F are framing notes: they position the project against the literature by establishing field landscape, identifying gaps, surveying method classes, mapping validation stages, comparing prior systems, and motivating significance. Types G and H are extraction notes: they mine specific methodological or hardware detail from a curated pool of prior systems for direct use in proposal design. Framing notes and extraction notes have different drift modes. Framing notes risk surveying too broadly. Extraction notes risk inconsistent depth across entries or pool inflation without Aim accountability.

### Type A. Landscape and field-mapping notes

**Folder:** `03_literature/02_current_field/`. Notes that span multiple subfolders may live at the top level of `03_literature/`.

**Main job:** map the existing field of robotic ultrasound, autonomous ultrasound, teleoperated ultrasound, and adjacent areas in a way that prevents strawman novelty and clarifies where this project sits.

**Sections to emphasize:** Section 3 (what the literature establishes), Section 4 (what remains unresolved), Section 5 (project-specific interpretation). These notes are mostly about establishing the field accurately and naming the niche.

**Common drift to avoid:** turning the note into a generic survey, listing every paper in the area, or sliding into methods-level technical detail that belongs in Type C notes.

**Useful source-map structure:** group sources by autonomy class (teleoperated, semi-autonomous, research-grade autonomous) and by anatomy or clinical focus (general ultrasound, cardiac, non-cardiac). Flag cardiac-specific work as the closest adjacent prior art.

### Type B. Core-gap notes

**Folder:** `03_literature/03_core_research_gap/`.

**Main job:** articulate the project-specific unresolved problem in the most defensible form. These notes pay particular attention to integration gaps, robustness gaps, and validation gaps that the central hypothesis targets.

**Sections to emphasize:** Section 4 (what remains unresolved), Section 5 (project-specific interpretation), Section 7 (implications for the qualifying exam project). The point of a core-gap note is to convert the literature into a defensible niche claim.

**Common drift to avoid:** all-encompassing gap claims, framing the gap as "no one has solved everything," or letting the gap drift outside the central hypothesis. Gaps should be narrow, defensible, and project-aligned.

**Useful source-map structure:** group sources by which dimension of the gap they illuminate (latency-aware perception for control, contact-aware integration of perception and force, view attainment versus view maintenance, robustness under realistic disturbances, validation across stages).

### Type C. Methods and control notes

**Folder:** `03_literature/04_methods_and_control/`.

**Main job:** review the perception, control, learning, simulation, and frontier-model technologies that surround closed-loop robotic TTE acquisition, and identify the integration gaps that remain before these technologies can support reliable diagnostic-quality view attainment and maintenance.

**Sections to emphasize:** Section 3 (what the literature establishes), Section 5 (project-specific interpretation, especially the method-space versus project-commitment distinction), Section 6 (claim guardrails). These notes carry the highest risk of speculative drift and need the strongest claim discipline.

**Common drift to avoid:** treating impressive frontier systems as required project architecture, naming specific algorithms or platforms as baseline commitments, conflating disembodied diagnostic AI with embodied acquisition control.

**Useful source-map structure:** group sources by technical role in closed-loop acquisition (perception feedback, force-pose control, learned navigation, foundation and VLA context, simulation and rendering). The default column structure is primary, supporting, and background-only.

### Type D. Validation and model-system notes

**Folder:** `03_literature/05_validation_models/`.

**Main job:** review phantom studies, benchtop ultrasound studies, simulation environments, and healthy-volunteer feasibility designs that inform the project's staged validation logic.

**Sections to emphasize:** Section 3 (what the literature establishes about each validation stage), Section 5 (project-specific interpretation, especially how each stage maps to the project's staged validation plan), Section 7 (implications, especially for the experimental design and baseline comparisons).

**Common drift to avoid:** treating simulation as equivalent to clinical validity, conflating phantom or volunteer stages with clinical deployment, or implying that any one validation stage replaces the others.

**Useful source-map structure:** group sources by validation stage (computational and benchtop, phantom, healthy volunteer) and by what each source contributes (motion realism, acoustic realism, anatomical realism, control realism, endpoint design).

### Type E. Competitor and prior-system notes

**Folder:** `03_literature/06_competitors_and_prior_systems/`.

**Main job:** describe specific prior systems the proposal may need to compare against or position itself relative to. These notes are narrower in scope than landscape notes and should focus on individual systems or close clusters of systems.

**Sections to emphasize:** Section 3 (what each prior system actually does and where it was validated), Section 5 (project-specific interpretation, especially how the project differs in scope, autonomy class, and validation), Section 6 (claim guardrails, especially to prevent unfair comparisons).

**Common drift to avoid:** unfair comparisons that overstate the prior system's limits or the project's advantages, missing the autonomy class or validation setting of the prior system, and treating a single comparable system as the whole field.

**Useful source-map structure:** one row per prior system, with columns for autonomy class, anatomy or clinical focus, validation setting, key claim, and how the project should position itself relative to that system.

### Type F. Significance and clinical-motivation notes

**Folder:** `03_literature/01_significance/`.

**Main job:** support the project's significance framing with literature on workforce constraints, access disparities, operator dependence, and ergonomic burden in echocardiography.

**Sections to emphasize:** Section 1 (purpose), Section 3 (what the literature establishes), Section 7 (implications for the significance section of the proposal).

**Common drift to avoid:** drifting into clinical-outcome claims the project does not support, generalizing workforce or access claims beyond what the source actually says, or letting significance arguments imply sonographer replacement.

**Useful source-map structure:** group sources by significance dimension (workforce shortage, geographic access, operator dependence and inter-operator variability, sonographer ergonomic injury, demand for echocardiography).

### Type G. Methods-extraction notes

**Folder:** `03_literature/07_methods_extraction/`.

**Main job:** extract reproducible methodological detail from a curated pool of prior systems, including endpoint definitions, measurement procedures, instrumentation choices, statistical analysis, replication structure, supervision protocols, and safety procedures. These notes are not field surveys or competitive positioning. They are engineering reference notes that feed directly into Aim methodology design.

**Sections to emphasize:** Section 3 (what the literature establishes about how prior systems were measured and evaluated), Section 6 (claim guardrails, especially against overgeneralizing single-system methods to the project), Section 7 (implications for specific Aims and methodology subsections).

**Common drift to avoid:** turning the note into a generic methods review, listing every paper that touches the topic, and letting extraction depth vary across systems without an explicit rubric.

**Useful source-map structure:** one row per extracted system, with columns for autonomy class, anatomy or clinical focus, endpoint definition, measurement procedure, statistical analysis, validation stage, and which Aim the extraction feeds. Use the same rubric across all full-extraction entries.

### Type H. Hardware-and-architecture notes

**Folder:** `03_literature/08_hardware_and_system_architecture/`.

**Main job:** extract per-system hardware and system-architecture detail from a curated pool of prior systems, including robotic platform, force and torque sensing, ultrasound system interface, real-time control stack, inference compute, time synchronization, and safety architecture. These notes are engineering reference notes that feed the proposal's system-design and architecture-matrix sections.

**Sections to emphasize:** Section 3 (what the literature establishes about hardware-stack choices and trade-offs), Section 6 (claim guardrails, especially against treating specific platforms or products as required project architecture), Section 7 (implications for system-design choices in Aim 2 and Aim 3).

**Common drift to avoid:** framing specific products or platforms as project commitments, conflating prototype-grade hardware with deployment-grade hardware, and missing the autonomy class or validation setting that constrains how each prior system's hardware was used.

**Useful source-map structure:** one row per extracted system, with columns matching the architecture-matrix schema (robotic platform, F/T sensing, US system interface, control stack, inference compute, time synchronization, safety architecture).

---

## 7. File Naming and Placement Conventions

Apply the following naming and placement rules to every file in `03_literature/`.

**Naming.**

- Use lowercase `snake_case`. No spaces, no capitals, no punctuation other than underscores and the `.md` extension.
- Name the file by the document's project role, not by an original source title. The reader should be able to predict what the file does from its name alone.
- Avoid vague names (`notes.md`, `summary.md`, `paper.md`), source-dump names (`smith_2024.md`, `chen_review_notes.md`), and dated names (`literature_2026_03.md`).
- Prefer descriptive role-based names. Examples:
  - `robotic_ultrasound_landscape_and_tte_gap.md`
  - `enabling_technologies_for_closed_loop_tte_acquisition.md`
  - `tte_validation_models_and_phantom_strategy.md`
  - `cardiac_view_classification_for_real_time_feedback.md`
  - `sonographer_workforce_and_echo_access_significance.md`

**Placement.**

Place the note in the `03_literature/` subfolder that matches its primary role:

- `01_significance/` for significance and clinical-motivation notes (Type F).
- `02_current_field/` for landscape and field-mapping notes (Type A).
- `03_core_research_gap/` for core-gap notes (Type B).
- `04_methods_and_control/` for methods and control notes (Type C).
- `05_validation_models/` for validation and model-system notes (Type D).
- `06_competitors_and_prior_systems/` for competitor and prior-system notes (Type E).
- `07_methods_extraction/` for methods-extraction notes (Type G).
- `08_hardware_and_system_architecture/` for hardware-and-architecture notes (Type H).

If a note's primary role spans multiple subfolders, place it in the subfolder that matches its dominant role and reference the related notes from Section 7 of the file.

`99_archive/` is not a primary note folder. It holds development-note relocations from Section 10 audits (per Section 9). A note's primary folder should never be `99_archive/`.

**One file, one role.** A literature note should have one primary project role. If a draft is trying to be both a landscape note and a methods note, split it into two files and let each cover one role properly.

---

## 8. Length and Scope Guidelines

Not every note should become large. The template is designed to scale.

**Standard length.** Most literature notes should land at roughly four to eight pages of substantive content (excluding the source-map table and references). Pages here means roughly 400 to 600 words of body content per page.

**Compressed notes for small source clusters.** Source clusters that involve only a handful of relevant papers or a single sharp concept should use a compressed version of the template. The compressed format omits Sections 1, 5, and 7 of the template's body and merges them into a tighter structure, but it still must include:

- the metadata block, including the "this note is not / this note is" pair;
- Section 2, project-relevant takeaway;
- Section 3, what this literature establishes;
- Section 4, what remains unresolved for this project;
- Section 6, claim guardrails;
- Section 8, source map;
- Section 9, references.

A compressed note typically runs two to four pages.

**Full template for landscape and major methods notes.** Larger landscape, methods, and core-gap notes that span many sources should use the full template, including Sections 1, 5, and 7. These notes typically run six to twelve pages.

**Splitting overly large notes.** If a note is approaching twelve pages and the source map is sprawling across many unrelated claim clusters, the note is probably trying to do more than one job. Split it into sibling notes by project role rather than letting a single file become a survey article.

**Choose the format intentionally.** Decide between full and compressed at the start of drafting. Switching formats midway tends to leave inconsistent depth across sections.

---

## 9. Using the Optional Development Notes Section

Section 10 of the template (Development Notes and Revision Audit) is **optional and temporary**.

**When to include it.** Use Section 10 during active drafting, early revision passes, or active reorganization of a note's source clusters. It is useful for surfacing drift patterns, flagging weak source clusters, and recording revision intentions that should not yet appear in committee-facing material.

**When to remove it.** Remove or relocate Section 10 before the note is treated as a stable proposal-facing reference. Triggers for removal include:

- the note is being included in or directly referenced by a draft of the Specific Aims, Research Strategy, or Significance sections of the proposal;
- the note is being shared with the committee, advisor, or any external reader;
- the source-cluster structure of the note has stabilized and further development notes would be cosmetic.

**How to remove it.** Two options.

- Delete the section in place if the audit content has fully informed the rest of the note and is no longer needed.
- Relocate the audit content to `99_archive/` as a separate file (for example `99_archive/literature_revision_audits/[note_name]_audit.md`) if the development history has lasting value.

**How to label it while it is present.** While Section 10 is in the file, keep the blockquote header at the top of the section that flags it as optional and removable. This prevents future readers from mistaking development notes for stable claims.

---

## 10. Final Quality Checklist

Run this checklist before treating any literature note as complete. Every item must be answerable yes, or with an explicit and defensible exception.

**Project alignment**

- [ ] Does the note support the central hypothesis as stated in `01_project_baseline/central_hypothesis.md`?
- [ ] Is the note project-specific rather than a generic survey?
- [ ] Does the metadata block clearly state what this note is and is not?

**Field framing**

- [ ] Does the note distinguish established prior work from the remaining project gap?
- [ ] Does the note avoid strawman novelty claims (for example, claims that no robotic ultrasound system exists)?
- [ ] Does the note avoid all-encompassing gap claims (for example, claims that no system handles all views in all patients)?

**Scope and claim discipline**

- [ ] Does the note avoid autonomous-diagnosis framing?
- [ ] Does the note avoid sonographer-replacement framing?
- [ ] Does the note avoid conflating teleoperation with closed-loop acquisition?
- [ ] Does the note avoid conflating simulation, phantom, or volunteer stages with clinical deployment?
- [ ] Does the note clearly state what the literature supports and does not support, in a dedicated guardrails section?
- [ ] When the note references a frontier system (foundation model, VLA, agentic reasoner, differentiable simulator), does it use the method-space versus project-commitment framing on first mention?

**Citation and sources**

- [ ] Are inline citations formatted as `[N]`, `[N, M]`, or `[N-M]` and placed immediately after the claim they support?
- [ ] Are major claims supported by one or two targeted citations rather than indiscriminate citation piles?
- [ ] Is every in-text citation matched by a reference-list entry, and is every reference-list entry either cited in the body or labeled as background-only or further reading?
- [ ] Are weak or background sources labeled as such, both in the source map and in the bibliography?
- [ ] Are vendor pages, paper digests, GitHub aggregators, and YouTube links restricted to background-only roles?
- [ ] Are duplicate records labeled as "companion to [N]" rather than treated as independent sources?
- [ ] Are references normalized (author, title, venue, year, URL or DOI) rather than left as URL stubs?

**Source map**

- [ ] Does the source map make every major claim traceable to its primary, supporting, or background-only sources?
- [ ] Does each source-map row include explicit guidance on how to use that cluster in later proposal writing?
- [ ] Does the source map flag claim risk or caveats when evidence is thin or indirect?

**Format and placement**

- [ ] Is the file name in lowercase `snake_case` and descriptive of the document's project role?
- [ ] Is the file in the correct `03_literature/` subfolder for its note type?
- [ ] Is the note's length and depth appropriate for its source cluster (compressed for small clusters, full template for landscape and major methods notes)?

**Downstream usability**

- [ ] Does the note clarify how it should be used in later proposal writing, and does Section 7 (when present) name the specific proposal sections or baseline documents it feeds into?
- [ ] If Section 10 (Development Notes) is present, is it clearly marked as removable and ready to be deleted or archived before the note is treated as a stable proposal-facing reference?

If a note fails any of the items above, it should be revised before being treated as a stable reference for proposal drafting.

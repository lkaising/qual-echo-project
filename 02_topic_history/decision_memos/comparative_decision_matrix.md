# Comparative Decision Matrix

**File:** `02_topic_history/decision_memos/comparative_decision_matrix.md`

**Role:** Decision-history reference. Structured side-by-side comparison of the three finalist qualifying exam topics. Companion to `topic_selection_rationale.md` (which gives the prose narrative); this file shows the framework compactly.

---

## Purpose

This memo preserves the comparative evaluation behind the qualifying exam topic selection in matrix form—auditable and scannable without reading longer narrative materials. The authoritative description of the selected project lives in `01_project_baseline/`.

---

## The Three Finalists

| # | Topic Direction | Label |
|---|---|---|
| 1 | Closed-loop robotic acquisition of diagnostic-quality transthoracic echocardiography views | **Echo** |
| 2 | Shared-autonomy airway management / robotic endotracheal intubation (emergent settings) | **Airway** |
| 3 | Robotic-assisted bronchoscopy for peripheral lung lesions (tool-in-lesion confirmation) | **Bronchoscopy** |

**Selected topic:** Echo.

---

## How to Read the Matrix

Scores use a 1–5 qualitative scale reflecting qualifier-specific defensibility—not clinical importance in the abstract.

- **5** = strongest for qualifier fit
- **4** = strong
- **3** = workable with notable risk
- **2** = high risk
- **1** = weak for qualifier fit

---

## Comparative Decision Matrix

| Criterion | Echo | Airway | Bronchoscopy |
|---|:---:|:---:|:---:|
| **Motivation strength** | 5 | 4 | 5 |
| **Novelty relative to field maturity** | 4 | 4 | 3 |
| **Why-robotics centrality** | 5 | 3 | 4 |
| **Core research gap strength** | 5 | 3 | 4 |
| **Hypothesis potential** | 5 | 3 | 4 |
| **Feasibility / logic of approach** | 5 | 3 | 4 |
| **Literature depth** | 5 | 4 | 5 |
| **Distinctness from venipuncture** | 5 | 5 | 5 |
| **Committee / approval risk** | Low | High | Moderate |
| **Overall qualifier fit** | **5** | **3** | **4** |

---

## Criterion Notes

**Motivation strength.** Echo and Bronchoscopy both rest on concrete, quantified motivations (workforce mismatch; cancer diagnostic burden). Airway is clinically serious but more dependent on scenario-specific framing to land with a committee that may view existing tools as adequate.

**Novelty relative to field maturity.** Robust closed-loop TTE view acquisition remains broadly unresolved, keeping Echo clearly in research territory. Airway has real innovation space but must navigate the perception that robotic intubation has been attempted without clinical adoption. Bronchoscopy is commercially active, making it harder to position an independent qualifier contribution.

**Why-robotics centrality.** Echo is a physical interaction problem—removing robotics collapses the study entirely. Airway faces a harder "why not better training or videolaryngoscopy?" challenge. Bronchoscopy has a natural robotics role but shares the stage with existing commercial platforms.

**Core research gap strength.** The echo gap (closed-loop view attainment under motion, variability, rib interference, dynamic coupling) is specific and clearly unresolved. The airway gap (tube delivery/verification under degraded conditions) is real but easier to question as incremental. The bronchoscopy gap (CT-to-body divergence) is well defined but being actively pursued in commercially active spaces.

**Hypothesis potential.** Echo converts most cleanly into a testable hypothesis with direct measurable endpoints. Airway can be hypothesis-driven if tightly scoped but is more prone to device-building drift. Bronchoscopy risks reading as yield optimization on a proprietary platform rather than independent inquiry.

**Feasibility / logic of approach.** Echo has the cleanest staged validation path (computational/benchtop → phantom → healthy volunteer) with no dependence on clinical trials, proprietary platforms, or animal models. Airway validation is well established (manikins, cadavers) but carries higher complexity in defining a narrowly controlled evaluation pathway without drifting toward clinically confounded scenarios. Bronchoscopy is feasible but harder to defend as standalone given platform dependencies.

**Literature depth.** Echo and Bronchoscopy both have deep, well-organized literature bases. Airway literature is robust on the clinical side but thinner on robotics-specific evidence.

**Distinctness from venipuncture.** All three are clearly distinct from the dissertation direction in vascular access. This criterion did not materially differentiate among the finalists.

**Committee / approval risk.** The most differentiating criterion. Echo carries the lowest risk: motivation is hard to challenge, robotics is structurally necessary, and the validation logic is straightforward. Airway carries the highest risk: vulnerability to "why robotics?" and "is this device-building?" challenges. Bronchoscopy falls in between—strong motivation provides protection, but commercial maturity and platform-dependence concerns create real vulnerability.

---

## Bottom Line

Echo was selected as the strongest overall qualifier fit—the only finalist that scored consistently high across motivation, hypothesis structure, robotics justification, feasibility, and approval risk simultaneously. Airway and Bronchoscopy are scientifically legitimate but carry harder-to-manage qualifier-specific risks (device-building perception and commercial-maturity concerns, respectively).

The winning version was a bounded, hypothesis-first framing—not "autonomous echocardiography" broadly. That narrowing was itself part of what made the topic defensible. See `01_project_baseline/` for the authoritative project description.

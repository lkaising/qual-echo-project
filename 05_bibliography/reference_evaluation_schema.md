# Project Reference Evaluation Schema

**File:** `05_bibliography/reference_evaluation_schema.md`

**Role:** Locked schema for assigning one project role and three numeric evaluation scores to every source in `master_sources.md`.

**Primary input:** `05_bibliography/master_sources.md`

**Output artifact:** `05_bibliography/reference_evaluations.md`

---

## 1. Purpose

This schema defines a simple, repeatable method for evaluating references in the qualifying-exam project citation corpus. It supports later ranking by consistent rules rather than intuition. It does not itself rank sources and does not create labels such as "anchor," "core," or "background."

The locked model is:

```text
one role + relevance + reuse + source_strength = total score out of 15
```

---

## 2. Locked Output Schema

| Column | Type | Required? | Description |
|---|---|---:|---|
| `M#` | string | Yes | Stable master number, e.g. `M30` |
| `citekey` | string | Yes | Citation key from `master_sources.md` |
| `short_title` | string | Yes | Brief readable title |
| `role` | enum | Yes | One of the five locked role categories |
| `relevance` | integer | Yes | 1-5 score |
| `reuse` | integer | Yes | 1-5 score |
| `source_strength` | integer | Yes | 1-5 score |
| `total` | integer | Yes | Sum of relevance + reuse + source strength |
| `notes` | string | Optional | Short explanation or caution |

Each source receives exactly one role. Secondary roles are not allowed.

---

## 3. Locked Role Categories

| Role | Use for | Main question answered |
|---|---|---|
| Direct project anchor | Robotic TTE, robotic echocardiography, semi-autonomous cardiac ultrasound, cardiac view acquisition, robotic echo pilot systems, direct comparator systems | Who has done something closest to my project? |
| Supporting technical method | Robotic ultrasound force control, visual servoing, image-feedback control, RL probe navigation, autonomous ultrasound in other anatomies, echo image-quality scoring, AI acquisition guidance | What methods support closed-loop robotic acquisition? |
| Validation / phantom / simulation | Ultrasound simulation, B-mode simulation, anthropomorphic phantoms, cardiac or thorax phantoms, respiratory/cardiac motion models, probe-force measurement, staged validation sources | How should this system be tested and validated? |
| Clinical / significance | TTE standards, standard view criteria, echo lab quality guidance, workforce shortage, burnout, work-related MSK disorders, access gaps, operator dependence, telehealth motivation | Why does this matter, and what counts as clinically meaningful? |
| Field landscape / background | Robotic ultrasound reviews, autonomous robotic ultrasound surveys, teleultrasound reviews, general robot learning papers, VLA/foundation-model background, vendor tools, general AI/robotics context | What broader field or technology context does this sit inside? |

---

## 4. Scoring Rules

### Relevance

Relevance measures how directly and necessarily a source supports the qualifying-exam project within its assigned role.

| Score | Rule |
|---:|---|
| 5 | Essential or near-essential for a major proposal claim, gap, method, comparator, validation plan, or clinical rationale |
| 4 | Strongly supports its assigned role and is likely useful in the final proposal or oral defense |
| 3 | Useful, but mainly supports a specific subsection, background point, or secondary claim |
| 2 | Loosely useful for its assigned role or mainly contextual |
| 1 | Weakly connected to the project even within its assigned role |

### Reuse

Reuse measures how much the project already depends on the source internally. It is based only on `Cited in` and tier metadata from `master_sources.md`, not external citation counts.

| Score | Rule |
|---:|---|
| 5 | Used across many project sections and repeatedly carries primary weight |
| 4 | Used across several sections, often as primary support |
| 3 | Used in multiple sections, or used once in a very important project section |
| 2 | Used once but still meaningful |
| 1 | Used once as background or low-centrality support |

### Source Strength

Source strength measures external defensibility: source type, venue quality, evidence maturity, methodological detail, and whether the citation is safe to rely on for proposal claims.

| Score | Rule |
|---:|---|
| 5 | Highly defensible source: major peer-reviewed journal/conference, official guideline, strong visibility, or high-value review |
| 4 | Solid peer-reviewed source with usable methodological or evidentiary detail |
| 3 | Acceptable source, but narrower, newer, lower-visibility, or less methodologically rich |
| 2 | Preprint, abstract-adjacent, limited-detail source, or source requiring caution |
| 1 | Vendor/web/background-only source, withdrawn source, or weakly defensible citation |

### Total

```text
total = relevance + reuse + source_strength
```

Allowed total range: 3-15.

---

## 5. Validation Rules

- Every scored source must include `M#`, `citekey`, `short_title`, `role`, `relevance`, `reuse`, `source_strength`, and `total`.
- Role values must match the locked enum exactly.
- Each score must be an integer from 1 to 5.
- No decimals, zeros, or blank score fields are allowed after scoring begins.
- `total` must equal `relevance + reuse + source_strength`.
- Notes must be short and practical.
- The evaluation table should stay in master-number order until a separate ranking pass is explicitly requested.

---

## 6. Machine-Readable Schema

```json
{
  "record_type": "reference_evaluation",
  "required_fields": [
    "master_number",
    "citekey",
    "short_title",
    "role",
    "relevance",
    "reuse",
    "source_strength",
    "total"
  ],
  "fields": {
    "master_number": {
      "type": "string",
      "pattern": "^M[0-9]{1,2}$"
    },
    "citekey": {
      "type": "string"
    },
    "short_title": {
      "type": "string"
    },
    "role": {
      "type": "string",
      "enum": [
        "Direct project anchor",
        "Supporting technical method",
        "Validation / phantom / simulation",
        "Clinical / significance",
        "Field landscape / background"
      ]
    },
    "relevance": {
      "type": "integer",
      "minimum": 1,
      "maximum": 5
    },
    "reuse": {
      "type": "integer",
      "minimum": 1,
      "maximum": 5
    },
    "source_strength": {
      "type": "integer",
      "minimum": 1,
      "maximum": 5
    },
    "total": {
      "type": "integer",
      "minimum": 3,
      "maximum": 15
    },
    "notes": {
      "type": "string",
      "required": false
    }
  },
  "computed_fields": {
    "total": "relevance + reuse + source_strength"
  }
}
```


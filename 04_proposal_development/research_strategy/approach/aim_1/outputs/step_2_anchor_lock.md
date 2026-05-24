# Step 2 — Aim 1 Canonical Anchor Lock

**Purpose:** Lock the verbatim sentences that anchor Aim 1 across Steps 3–9. Reproduce character-for-character; do not paraphrase (`standing_docs/pipeline_design.md` §5 risk lesson 4).

---

## Canonical anchor (verbatim)

> Aim 1 tests the prediction that the deep-learning view-adequacy model's runtime output has a definable latency-and-stability operating envelope — sensor-to-formed-signal latency, signal stability, and graded confidence decline during controlled loss of acoustic coupling — qualifying it as the image-quality control input for Aims 2 and 3. The prediction fails if the runtime adequacy signal is no more control-relevant than simpler non-integrated signal baselines, such as a binary contact gate or offline-classifier-only output. The runtime signal is carried unchanged into Aims 2 and 3, with the envelope inherited as a precondition subject to per-stage re-confirmation, per the Aim 1 → Aim 2 dependency contract specified in Step 9.

---

## Anchor components

- **Prediction:** the deep-learning view-adequacy model's runtime output has a definable latency-and-stability operating envelope qualifying it as the image-quality control input for Aims 2 and 3.
- **Primary endpoint(s):** sensor-to-formed-signal latency; signal stability; graded confidence decline during controlled loss of acoustic coupling.
- **Falsifying comparator:** the runtime adequacy signal is no more control-relevant than simpler non-integrated signal baselines, such as a binary contact gate or offline-classifier-only output (signal-level falsifier; attainment-level comparators belong to Aim 2).
- **Aim 1 → Aim 2 dependency contract (reference to Step 9 interface spec):** the runtime signal is carried unchanged into Aims 2 and 3 with the envelope inherited as a precondition subject to per-stage re-confirmation, per the `LOCKED INTERFACE` signal-continuity through-line in `standing_docs/testing_workstream_design.md` §A.1, the §D3 re-confirmation gate, and the same-Stage-2-onward-platform commitment; full enumeration of the cross-aim interface is Step 9's job.

---

## Verification

- Endpoint wording matches `standing_docs/understanding_the_approach_section.md` §14 (latency / stability / graded-confidence pattern in §14.C and §14.G): yes
- Endpoint wording matches `standing_docs/testing_workstream_design.md` §B Aim 1 PRIMARY rows ("sensor-to-formed-signal latency," "signal stability," "graded confidence decline during controlled loss of acoustic coupling"): yes
- Language is "operating envelope," not "operating point": yes
- No acquisition-side → clinical-outcome drift (no diagnostic-accuracy, patient-outcome, or clinical-decision-confidence language): yes
- Scope-guardrail vocabulary check (Test 6 — no autonomy, sonographer-replacement, all-views, clinical-outcome, deployment, custom-hardware, or end-to-end clinical-workflow language): yes

Additional traces:

- Test 3 (hypothesis-to-endpoint traceability): the Specific Aims rationale / enabling prediction in `04_proposal_development/specific_aims/specific_aims.md` — "this work tests whether runtime coupling makes image quality a control-relevant signal rather than only a post hoc measure" — is what Aim 1 operationalizes through the latency-and-stability operating envelope. (The phrase sits in the Specific Aims rationale sentence, not in one of the two formal central-hypothesis outcome predictions, which are Aim 2/3-level claims.) Each primary endpoint then operationalizes one envelope dimension: sensor-to-formed-signal latency → bounded-latency dimension; signal stability → stability dimension; graded confidence decline during controlled loss of acoustic coupling → graded-coupling-loss dimension. The trace runs in one direction without intermediate logic.
- Latency-leg discipline (`standing_docs/testing_workstream_design.md` §D1 item 2): the anchor uses "sensor-to-formed-signal latency" — the Aim 1 leg — and does not import the full sensor-to-actuator latency, which is Aim 2's extension.
- Coupling-loss framing (`standing_docs/testing_workstream_design.md` Fork C, `LOCKED`): the anchor names *graded* confidence decline, not a binary contact gate; the binary contact gate appears only on the falsifier side.
- Signal-vs-envelope discipline (`standing_docs/testing_workstream_design.md` §A.1 + §D3): the anchor names the runtime signal as the invariant carried unchanged across stages; the operating envelope is inherited as a precondition subject to per-stage re-confirmation, not as a transferred result. Aim 2 must not assume the Aim 1 envelope transfers to a rib-shadowed phantom without re-checking (§D3 re-confirmation gate).

---

## Drift and discipline references

- Drift modes to police downstream: `standing_docs/understanding_the_approach_section.md` §10 Drift 5 (endpoint overclaim), Drift 6 (closed-loop → autonomy scope creep), Drift 9 (latency-as-throughput conflation).
- Discipline tests this anchor must continue to satisfy: `standing_docs/understanding_the_approach_section.md` §11 Test 3 (hypothesis-to-endpoint traceability) and Test 6 (scope-guardrail vocabulary).

---

## Reproduction discipline (downstream)

Steps 3–9 reproduce the canonical anchor block above character-for-character. If any downstream step needs to refine the wording, that is an upstream-shape failure routed back to Step 2 under `README.md`'s Iteration and Loopback rule; do not patch the anchor in place at a later step.

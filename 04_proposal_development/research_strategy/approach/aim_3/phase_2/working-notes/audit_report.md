# Aim 3 Phase 2 — Within-Phase Audit Report

**Overall verdict: clean (minor anchor-pointer imprecisions only; nothing blocks lock).**

Citations resolved through `master_sources.md` per the per-file local-number mechanic; every `[Mxx]` was checked against its named Lit-anchor section, not against the file's unrelated local number.

---

## Check 1 — Citation support

No fidelity issues. Every fragment's `[Mxx]` resolves through master sources to its named F-file and the cited work supports the one-line Claim in the named section. Spot-confirmed resolutions and the supporting sections:

- Move 1 rationale fragments: [M30]=Echo-Robot (F6 [6]) — F6 §3.5/§4.2 confirm the single-acquisition / attainment-vs-maintenance gap. [M84]=Shida2025 (F6 [4]) — F6 §4.3 confirms single-disturbance treatment. [M49]=Qin (F5 [2]) — F5 §2/§4.1/§5 confirm staged chain.
- Move 2: [M78]=Bolwin (F5 [12]) — F5 §3.5 + §8 motion-phantom row. [M97]=An&Ko (F7 [6]/F8 [4]) — F7 §3.4 / F8 §3.5 respiratory rig. [M45]=Robinson BSE (F5 [22]) — F5 §3.7/§7 prospective view-specific adequacy. [M82]=Ulrich (F5 [21]) — F5 §3.7/§8 force-envelope row.
- Moves 3–5: [M55]/[M42]/[M54]/[M28]/[M26]/[M27]/[M80] all resolve correctly to their cited sections (verified F5 §3.5–§3.7/§7, F7 §3.3–§3.6/§3.8/§3.9/§4).

Three Cite-handle-vs-Lit-anchor mismatches that are NOT support failures (the section pointers substantively support the claim and the handle is a real source for the mitigation it carries), flagged only as anchor-precision nits — see Required Revisions:
- **"Stage 4 runs all four inherited comparator arms…"** (M2.4): Cite is [M56]=Han (F4 [1], not in F5/F6), but the Lit anchor lists F6 §3.3/§5 and F5 §5. Those sections genuinely support the four-arm / primary-contrast claim; [M56] supports the "dual view-confidence/force objective" framing in F4. Acceptable, but the [M56] handle anchors F4, not the F5/F6 sections listed beside it.
- **"FM-1 (bounded methodological)…"** (M4.1): Cite is [M45] (F5 [22]/F3a [7], not in F7), Lit anchor leads with "F7 §4." F7 §4 does support "maintenance/recovery weakly operationalized; project must commit definitions," and [M45] is the BSE anchor living in F5 §4.3 — both halves are real, but [M45] is not an F7 source.
- **"FM-3 (aim-invalidating, with fallback)…"** (M4.3): Cite is [M97] (F7 [6]/F8 [4], not in F5), Lit anchor is only "F5 §3.4/§3.5." F5 §3.4 supports the "no high-fidelity multi-window+rib+motion phantom" half; the "[M97] axial rig is the buildable floor" half rests on An&Ko, which is established in F7 §3.4 / F8 §3.5 (correctly used in M2.2) but not pointed to here.

## Check 2 — Over-reach / under-use

No issues. Every Claim is at or below what the source + lit anchor support, and caveats bound the generous edges:

- Maintenance/recovery/degradation fragments carry the "project-introduced, no consensus cardiac precedent" caveat (matches F7 §4).
- [M78] (Bolwin) carried as adjacent tomographic-imaging precedent, "substrate built rather than adopted" (matches F5 §8 row).
- [M97] (An&Ko) bounded as axial-only, force-stability not image-quality-maintenance, "precedents the mechanism, not the endpoints."
- Non-cardiac diversity ([M26] Jiang) explicitly framed as a protocol requirement, "not an inherited result." Adjacent autonomy ([M54] Su, etc.) used as derivation/method analogue, not TTE evidence.

## Check 3 — Minimum sufficiency

No issues. All Phase 1 load-bearing claims have exactly one carrying fragment, and there are no decorative/source-dump fragments:

- Five endpoints (maintenance, recovery, force-safety, degradation, consistency): M3.1–M3.5.
- Four comparator arms named verbatim + 2-arm volunteer subset: M2.4, M2.5.
- FM-1..FM-4 and inherited FM-A1 contingency: M4.1, M4.2, M4.3, M4.4 (FM-A1 absorbed in M4.4 cross-aim flag).
- Inheritance interfaces (Aim 1 runtime signal + operating range; Aim 2 comparator identities, latency leg, force-control characterization): M2.7, M2.4 flag, M3.3 flag.
- Phantom-to-volunteer force sequencing: M2.8. Falsification logic: M4.5. Circularity/survivorship guards: M2.6, M3.1, M3.2.
- Three anchor-sentence referents present: Prediction (maintain longer / recover faster / degrade less / within force-safety) in M3.1+M3.4; Falsifier (pose-only matches) in M4.4/M4.5; Through-line (Aim 1 signal → Aim 2 driver → Aim 3 harder capability) in M1.1 + M2.7.
- Rigor quartet: trial counts/diversity (M5.1), effect-size/CI/nested (M5.2), small-n limits (M5.3), acquisition discipline/safety protocol (M5.4).

Not bloated; each fragment is load-bearing.

## Check 4 — No quiet Phase 1 reopen

No issues. Endpoint definitions, comparator framing, failure-mode labels, and force-envelope posture all match Phase 1 with no silent drift:

- Maintenance duration, perturbation recovery time, and the four-moment force-safety quantities are stated verbatim per Phase 1 §2.2–§2.4.
- Force-safety posture stated as constraint-satisfaction + descriptive cross-arm and explicitly "never as non-inferior within margin" (Phase 1 §2.4/§2.8). Non-inferiority language appears only in the two guard clauses (lines 61, 103).
- Comparator identities (open-loop / force-only / pose-only-with-image / integrated) match Phase 1 §1.4 word-for-word; pose-only-with-image framed as fair strong ablation, not strawman.
- FM-1..FM-4 labels match Phase 1 §3.6; FM-2 rendered as a clause-level pointer, not a co-equal mode.
- PLAX+A4C view-subset narrowing kept as "inherited pass-through, not re-originated here" (Phase 1 §3.7).
- The only evidence-bounded framing choices (Bolwin adjacency, An&Ko axial-only) are surfaced in the fragments themselves, as allowed.

## Check 5 — Citation resolution / format

No issues. All 22 distinct handles ([M17, M26, M27, M28, M30, M40, M42, M45, M47, M49, M51, M54, M55, M56, M57, M78, M80, M81, M82, M84, M97, M99]) are `[Mxx]` form and exist in master_sources. No non-`[Mxx]` reference (the `testing_workstream_design.md` / `understanding_the_approach_section.md` / claim-bank pointers are file/section references, not citations).

[M100]/[M101]/[M102] handling is correct: none appears in the deliverable. Diagnostic-quality is anchored via [M45] (BSE) in F5 §3.7/§7, and force-safety via [M82]/[M54]/[M97] in F5/F7/F8 — the deliverable does not lean on the three non-F-file standards for any fact, and claims no F-file anchor for them.

## Check 6 — Cross-aim / interface flags + terminal-aim discipline

No issues. Cross-aim flags are set on exactly the fragments that create a commitment Phase 6 must record: platform/matched-safety-floor precondition (M2.4, line 56), runtime-signal + latency-leg + dual-host continuity and gate cascade (M2.7, line 75), force-safety-envelope derivation sequence (M2.8, line 82). FM-2 (M4.2) and FM-4 (M4.4) carry the inherited-fallback and FM-A1 flags. No fragment invents an Aim-4-style forward handoff; Aim 3 is treated as terminal. The degradation labeling note (M3.4, line 112) is explicitly tagged "(not a downstream handoff)."

## Additional spot-checks

- **(a) Degradation anchored to 6C/9E, not 6D:** PASS. M3.4 cross-aim flag states the endpoint's home is "the dynamic-disturbance-severity prediction plus the maintenance/recovery definitions (claim bank 6C, 9E), not static cross-condition variability (claim bank 6D); the 6D tag … is not propagated here." Matches Phase 1 §2.5 and the "Owed to later phases" labeling-cleanup note. The 6D tag is not propagated.
- **(b) [M78] (Bolwin) used fairly as adjacent cardio-respiratory motion-phantom precedent with caveat:** PASS. Caveat names the tomographic-imaging context and "built rather than adopted; most maintenance evidence generated by the project" (matches F5 §8 motion-phantom row).
- **(c) Maintenance/recovery marked project-introduced with no consensus cardiac precedent (per F7 §4):** PASS. M3.1, M3.2, and M4.1 all carry this.

---

## Required revisions (prioritized)

None are blocking; all are optional anchor-pointer tightening for Phase 3 composition.

1. **"FM-3 (aim-invalidating, with fallback)…"** (M4.3): add F7 §3.4 / F8 §3.5 to the Lit anchor so the "[M97] axial respiratory rig is the buildable floor" half points to where An&Ko actually lives; keep F5 §3.4/§3.5 for the "no high-fidelity multi-window phantom" half.
2. **"Stage 4 runs all four inherited comparator arms…"** (M2.4): note that [M56] anchors F4 (its review framing), while F5 §5 / F6 §3.3/§5 are the section anchors for the four-arm / primary-contrast claim — the current line places [M56] beside F5/F6 sections it does not appear in.
3. **"FM-1 (bounded methodological)…"** (M4.1): [M45] is an F5/F3a source, not F7; the F7 §4 pointer supports "project must commit definitions" but the BSE-anchor citation itself belongs to F5 §3.7/§7/§4.3.
4. **"FM-2 (inherited-precondition pointer)…"** (M4.2): the "F5 §A.1" label is really `testing_workstream_design.md` §A.1 (F5 has no §A.1); relabel to avoid implying an F5 section.
5. **"Phantom trial counts are in the dozens…"** (M5.1): the exact "Jiang 122 volunteers, BMI 16.5–30.8" figures trace to F8 §3.9; the cited F7 §3.3 gives "tens of unseen volunteers." Add F8 §3.9 for the precise cohort numbers.

---

## Resolution (post-audit, primary agent)

All five anchor-pointer revisions applied to `structured_fragments.md`; Claims, Cites, and Caveats unchanged.

1. FM-3 Lit anchor — added `F7 §3.4 and F8 §3.5 ([M97] axial respiratory rig as the buildable floor)` alongside the retained F5 §3.4/§3.5 and Fork A/§D2.
2. Stage-4 four-arm Lit anchor — reordered to lead with `F4 §3.3 ([M56] frames control as joint pose-force regulation, defining what each ablation removes)`, then F5 §5 and F6 §3.3/§5 as the comparator-set support.
3. FM-1 Lit anchor — added `F5 §3.7 and §7 ([M45] external BSE/ASE view-adequacy reference)` to the retained F7 §4 / F5 §4.3.
4. FM-2 Lit anchor — relabelled to `testing_workstream_design.md §A.1` (removed the implied F5 §A.1); F7 §3.2 retained for [M55].
5. M5.1 trial-counts Lit anchor — added `F8 §3.9 ([M26] 122-volunteer diverse cohort, both sexes, BMI 16.5–30.8)` alongside F7 §3.3.

Deliverable is fidelity-clean and minimum-sufficient as revised; ready for user review and lock.

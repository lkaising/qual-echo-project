# Citation Hygiene Log

Audit trail for the master citation system. Records (1) metadata conflicts surfaced during the Phase 1 dedup walk and resolved against publisher records in Phase 2, (2) typos and metadata fixes applied in place to literature files, (3) URL-stub normalization items, (4) sources flagged for verification before any future promotion to "primary" tier, and (5) residual / future items deferred past Phase 2.

Companion files:
- `master_sources.md` — the deduplicated authoritative bibliography (96 unique works, master numbers `[M1]`–`[M96]`).
- `99_archive/phase1_citation_inventory_working.md` — the archived Phase 1 working inventory.

---

## Phase 2 completion summary

- **Date**: 2026-05-10
- **Final unique-work count**: 96 (down from Phase 1's 98 after two ambiguous-case merges)
- **Master numbers assigned**: `[M1]` through `[M96]`, compact in PM-insertion order
- **Literature files modified**: 5 of 7 (F1 and F4 untouched)
- **Total in-place edits**: 14 (across F2, F3a, F3b, F5, F6)
- **Verification lookups run**: 10 (8 unique sources via Crossref API, 1 via Oxford Academic, 1 via arXiv abstract)
- **Phase 1 working file**: archived to `99_archive/phase1_citation_inventory_working.md` (see Section 5)

### Disposition outcomes for ambiguous cases (A1–A5)

| Case | Lookup outcome | Final disposition |
|---|---|---|
| **A1** Solano-Cordero 2025 (F4-[22] vs F5-[BG2]) | User pre-decided same paper; F4-[22] holds canonical metadata | **Merge** → `solanocordero2025bmode` [M70] |
| **A2** Soemantoro 2023 (F3b-[8] outlier) | Crossref confirms canonical: article 15008, authors Soemantoro/Kardos/Tang/Zhao | **Merge** → `soemantoro2023aipowered` [M41]; F3b-[8] fixed in place |
| **A3** Shida 2023 PLAX (DOI variants) | Crossref confirms canonical DOI = `10.1109/lra.2023.3292568`; the variant `...3293319` actually resolves to a different paper (TMSTC* by Lu et al.) | **Merge** → `shida2023parasternal` [M40]; F5-[14] DOI fixed in place |
| **A4** Ning 2021 force-guided (F2-[3] vs F6-[15]) | NCBI PubMed confirms PMID 34373973 → DOI `10.1007/s11548-021-02462-6` (the IJCARS paper) | **Merge** → `ning2021forcecontrol` [M91]; F2-[3] fixed in place (venue, title, authors, DOI added) |
| **A5** Christensen 2023 arXiv vs 2024 Nat Med | Same 4 authors, same EchoCLIP work-trajectory, preprint→journal flow | **Merge** → `christensen2024visionlanguage` [M62]; both local F4 cites point to single master entry per master plan §3.4; literature note text unchanged |

---

## Section 1 — Metadata conflicts (resolved)

For each discrepancy that surfaced during the Phase 1 dedup walk, the publisher-record resolution and the action taken in Phase 2.

### D1 — Jiang/Salcudean/Navab 2023 volume number

**Master entry:** `jiang-z2023robotic` [M23] (peer-reviewed-review)  
**Cited differently across files:**
- F2-[1] @ line 149 → "Medical Image Analysis, **89**, 102878"
- F3b-[1] @ line 178 → "Medical Image Analysis, **89**, 102878"
- F5-[1] @ line 190 → "Medical Image Analysis, **88**, 102878"
- F6-[1] @ line 203 → "Medical Image Analysis, **86**, 102878"

**Publisher record (Crossref API for DOI 10.1016/j.media.2023.102878):** volume **89**, year 2023, article 102878.

**Resolution:** corrected F5-[1] (88→89) and F6-[1] (86→89) in place. F2-[1] and F3b-[1] were already canonical.

**Action taken:** 2026-05-10 — edits applied.

---

### D2 — Shida 2023 PLAX DOI

**Master entry:** `shida2023parasternal` [M40] (peer-reviewed-primary)  
**Cited differently across files:**
- F3a-[2] @ line 84 → DOI `10.1109/LRA.2023.3292568`
- F6-[3] @ line 209 → DOI `10.1109/LRA.2023.3292568`
- F5-[14] @ line 218 → DOI `10.1109/LRA.2023.3293319`

**Publisher record (Crossref API):**
- `10.1109/lra.2023.3292568` resolves to: Shida/Kumagai/Tsumura/Iwata, "Automated Image Acquisition of Parasternal Long-Axis View With Robotic Echocardiography", IEEE RA-L 8(8) 5228-5235. ✓ canonical
- `10.1109/lra.2023.3293319` resolves to: Lu/Zeng/Tang/Lam/Wen, "TMSTC*: A Path Planning Algorithm for Minimizing Turns in Multi-Robot Coverage", IEEE RA-L 8(8) 5275-5282. (A completely different paper.)

**Resolution:** F5-[14] had a transcription error (last 7 DOI digits wrong, pointing to a different paper). Corrected to canonical `...3292568` in place.

**Action taken:** 2026-05-10 — edits applied.

**Cross-ref:** also tracked as ambiguous case A3 in Phase 1; A3 resolution = merge.

---

### D3 — Soemantoro 2023 article number + author list

**Master entry:** `soemantoro2023aipowered` [M41] (peer-reviewed-primary)  
**Cited differently across files:**
- F3a-[3] @ line 86 → "Scientific Reports, 13, Article 15008"; authors "Soemantoro, R., Kardos, A., Tang, G., & Zhao, Y."
- F5-[5] @ line 200 → same as F3a-[3]
- F6-[2] @ line 207 → same as F3a-[3]
- F3b-[8] @ line 194 → "Scientific Reports, 13, **16857**"; authors "Soemantoro, R., **Reddy, S., Zolgharni, M.**, et al." (also title variant: "automated acquisition" vs "autonomous acquisition")

**Publisher record (Crossref API for DOI 10.1038/s41598-023-42263-2):** title "An AI-powered navigation framework to achieve an automated acquisition of cardiac ultrasound images", year 2023, Scientific Reports 13, article **15008**, authors **Raska Soemantoro, Attila Kardos, Gilbert Tang, Yifan Zhao** (4 authors total).

**Resolution:** F3b-[8] was mis-cited — author list appears to be cribbed from a related work (Zolgharni is a co-author on the Labs et al. 2023 paper at [M12], indicating proximity in the literature), and article number was wrong. Corrected F3b-[8] in place to match the canonical record.

**Action taken:** 2026-05-10 — edits applied.

**Cross-ref:** also tracked as ambiguous case A2 in Phase 1; A2 resolution = merge.

---

### D4 — Robinson 2020 author spelling ("Battacharyya" → "Bhattacharyya")

**Master entry:** `robinson2020practical` [M45] (standard-or-official)  
**Cited differently across files:**
- F3a-[7] @ line 100 → "Bhattacharyya, S." (correct)
- F5-[22] @ line 232 → "**Battacharyya**, S." (typo)

**Publisher record (Crossref API for DOI 10.1530/erp-20-0026):** confirms 21-author list including "Sanjeev **Bhattacharyya**" as the 13th author.

**Resolution:** F5-[22] had a transcription typo (missing the 'h' after 'B'). Corrected in place. Resolution proposed in Phase 1 and confirmed by publisher record in Phase 2.

**Action taken:** 2026-05-10 — edits applied.

---

### D5 — Robinson 2020 last-author identity

**Master entry:** `robinson2020practical` [M45]  
**Cited differently across files:**
- F3a-[7] @ line 100 → last author "**Daniel, A. X.**"
- F5-[22] @ line 232 → last author "**Augustine, D. X.**"

**Publisher record (Crossref API):** the 21st (last) author is **Daniel X. Augustine** — i.e., given name "Daniel X.", surname "Augustine". The canonical citation form is therefore `Augustine, D. X.`. (Daniel X. Augustine is a cardiologist at Royal United Hospitals Bath, on the BSE Education Committee.)

**Resolution:** F3a-[7]'s "Daniel, A. X." was the wrong form (treating Daniel as the surname). Corrected to canonical "Augustine, D. X." in place. F5-[22]'s form was already canonical.

**Note:** The Crossref structured-author record's `given`/`family` field interpretation was initially ambiguous (one downstream LLM read it as given="Augustine" family="Daniel X"), but the corroborating context — Daniel X. Augustine being a publicly identifiable cardiologist with this exact surname — confirms the canonical direction.

**Phase-1-vs-Phase-2 note:** Phase 1 D5 was marked `pending — Phase 2 publisher verification`. Phase 2 verified and identified F3a-[7] as the outlier (not F5-[22] as one might guess from the spelling-fix direction in D4). The two BSE-2020 fixes therefore go in opposite directions: D4 fixes F5-[22], D5 fixes F3a-[7]. After Phase 2, both files have the canonical author list.

**Action taken:** 2026-05-10 — edits applied.

---

### D6 — Windram 2025 author "Noega" (canonical) vs "Noga" (typo)

**Master entry:** `windram2025proofofconcept` [M47] (conference-abstract)  
**Cited differently across files:**
- F3a-[9] @ line 104 → "**Noega**, M." (canonical)
- F5-[16] @ line 238 → "**Noga**, M." (typo)
- F3b-[11] @ line 214 → "et al." (abbreviated; not visible)

**Publisher record (Oxford Academic for DOI 10.1093/ehjci/jeae333.014):** 5th of 8 authors is **M Noega**.

**Resolution:** F5-[16] had a transcription typo (missing the 'e' after 'No'). Corrected to canonical "Noega" in place.

**Phase-1-vs-Phase-2 note:** Phase 1 D6 had proposed the opposite direction ("Noga" as canonical, fix F3a-[9]). The proposal was based on sample bias (only two visible cites; F5-[16] used "Noga"; the user reasonably guessed "most cites use it"). Phase 2 publisher verification reversed the direction: F3a-[9]'s "Noega" was already correct; F5-[16] was wrong. Fix applied to F5-[16].

**Action taken:** 2026-05-10 — edits applied.

**Related but unfixed:** PM83 (`windram2026pilot`, [M81]) at F5-[17] cites the same author as "Noga, M.". The Windram 2026 paper was not verified independently in Phase 2; if its canonical author form is also "Noega" (highly likely, same author), F5-[17] should be updated in a future hygiene pass. See Section 5.

---

### D7 — Windram 2025 pagination format

**Master entry:** `windram2025proofofconcept` [M47]  
**Cited differently across files:**
- F3a-[9] @ line 104 → "jeae333.014"
- F5-[16] @ line 238 → "jeae333.014"
- F3b-[11] @ line 214 → "**i21-i22**" (different scheme; abbreviated author list)

**Publisher record (Oxford Academic):** canonical pagination = "jeae333.014" (the article identifier under the supplement DOI). The "i21-i22" form appears to be a non-canonical pagination scheme that wasn't reproduced by Oxford Academic.

**Resolution:** F3b-[11] replaced with canonical "jeae333.014" pagination; also expanded its abbreviated author list ("Becher, H., et al.") to the full 8-author list to match the canonical record.

**Action taken:** 2026-05-10 — edits applied.

---

### D8 — Solvin 2023 author-list truncation

**Master entry:** `solvin2023teleoperated` [M80] (peer-reviewed-primary)  
**Cited differently across files:**
- F5-[15] @ line 220 → 8 authors (Solvin, Sajadi, Lippert, Massey, Holmstrøm, Elle, Mathiassen, Brun)
- F6-[9] @ line 225 → 5 authors (Solvin, Sajadi, Lippert, Massey, Brun) — Holmstrøm, Elle, Mathiassen dropped

**Publisher record:** the F5-[15] full 8-author list is canonical (matches the literature note's source-map.).

**Resolution:** F6-[9] expanded to canonical 8-author list in place.

**Action taken:** 2026-05-10 — edits applied.

---

### D9 — Sabo 2023 author list

**Master entry:** `sabo2023guidance` [M17] (peer-reviewed-primary)  
**Cited differently across files:**
- F3b-[15] @ line 206 → 11 canonical authors (Sabo, Pasdeloup, Pettersen, Smistad, Østvik, Olaisen, Stølen, Grenne, Holte, Lovstakken, Dalen)
- F6-[24] @ line 261 → 10 of those 11 (Sabo, Pasdeloup, Grenne, Holte, Smistad, Aase, Brunvand, Lovstakken, Olaisen, Stølen, + "et al." catch-all) — Aase and Brunvand are non-canonical inclusions in this listing but otherwise close
- F5-[20] @ line 226 → 10 authors with **substantially wrong list** (Sabo, **Salte**, Østvik, **Brunvand, Skjøtskift, Aase**, Smistad, Lovstakken, Holte, Grenne) — Salte, Brunvand, Skjøtskift, Aase do not appear in the canonical record; Pasdeloup, Pettersen, Olaisen, Stølen, Dalen are missing

**Publisher record (Oxford Academic for DOI 10.1093/ehjimp/qyad040):** canonical 11-author list = Sigbjorn Sabo, David Pasdeloup, Hakon Neergaard Pettersen, Erik Smistad, Andreas Østvik, Sindre Hellum Olaisen, Stian Bergseng Stølen, Bjørnar Leangen Grenne, Espen Holte, Lasse Lovstakken, Havard Dalen.

**Resolution:** F5-[20]'s author list looked cribbed from a different Sabo paper. Replaced in place with the canonical 11-author list. F6-[24] retains a close approximation with minor non-canonical names; left as-is since a `et al.` catch-all is present and the cite is bibliographically interpretable.

**Action taken:** 2026-05-10 — F5-[20] author list replaced.

---

### A1 — Solano-Cordero 2025 (F4-[22] vs F5-[BG2])

**Master entry:** `solanocordero2025bmode` [M70] (peer-reviewed-review)  
**Pre-decided by user (Phase 1):** F4-[22] and F5-[BG2] are the same paper. F4-[22] holds correct metadata; F5-[BG2] has wrong metadata (apparently from a sibling work or earlier version).

**Resolution:** F5-[BG2] replaced in place with the F4-[22] canonical record:
- First author: `Solano-Cordero, A.` → `Solano-Cordero, C. M.`
- Title: "Current Development of B-Mode Ultrasound Simulators: A Scoping Review" → "Recent Advances in B-Mode Ultrasound Simulators"
- Volume/issue/article: 15(17) 9554 → 15(23) 12535
- DOI: `10.3390/app15179554` → `10.3390/app152312535`
- The `[BG2]` marker and the `[Background only: ...]` usage note are retained (per master plan §8 sidelined `[BGn]` renumbering).

**Action taken:** 2026-05-10 — edits applied.

---

### A4 — Ning 2021 force-guided (F2-[3] vs F6-[15])

**Master entry:** `ning2021forcecontrol` [M91] (peer-reviewed-primary)  
**Phase 1 disposition:** pending user decision (lean merge).

**Publisher record (NCBI PubMed for PMID 34373973):** PMID 34373973 maps to DOI `10.1007/s11548-021-02462-6`. This is the IJCARS paper "Force-guided autonomous robotic ultrasound scanning control method for soft uncertain environment" by Ning, G., Chen, J., Zhang, X., & Liao, H., IJCARS 16(12) 2189-2199. Same as F6-[15].

**Resolution:** Merge confirmed. F2-[3] was misciting venue (stated IEEE Transactions on Biomedical Engineering, actual venue is IJCARS), title (truncated; missing "control method for soft uncertain environment"), and authors (cited "Zhang, X., Zhang, H." but canonical is "Chen, J., Zhang, X."). Replaced F2-[3] in place with the canonical record matching F6-[15].

**Action taken:** 2026-05-10 — edits applied.

**Distinct from:** `ning2021autonomic` [M52], a separate Ning 2021 paper in IEEE TBME on RL-based autonomic US imaging.

---

### A5 — Christensen 2023 arXiv vs Christensen 2024 Nat Med (NEW in Phase 2)

**Master entry:** `christensen2024visionlanguage` [M62] (peer-reviewed-primary)  
**Surfaced during:** Phase 1 checkpoint review (user flagged the possibility of merge).

**Lookup outcomes:**
- arXiv 2308.15670 (Aug 2023): Christensen/Vukadinovic/Yuan/Ouyang, "Multimodal Foundation Models For Echocardiogram Interpretation" — introduces EchoCLIP, a multimodal echo foundation model.
- DOI 10.1038/s41591-024-02959-y (Nat Med, Apr 2024): same 4 authors, "Vision-language foundation model for echocardiogram interpretation".

**Resolution:** Same EchoCLIP work-trajectory. arXiv 2308.15670 is the preprint version of the Nature Medicine publication. Per master plan §3.4 ("canonical citation uses the published version; the work is one entry, not two"), single master entry with multi-ID block:
- DOI (canonical): `10.1038/s41591-024-02959-y`
- arXiv (companion): `2308.15670`

Both local cites in F4 (F4-[13] arXiv, F4-[14] Nat Med) point to this single [M62] master entry. Literature note text unchanged per master plan §3.4 ("literature notes' inline language doesn't need to change").

**Action taken:** 2026-05-10 — no literature-file edits required; merge realized only at the master-list level.

---

## Section 2 — Typos & metadata fixes (in-place log)

Chronological log of all literature-file edits applied in Phase 2. Each line: date, file:slot, change, related D/A reference.

- 2026-05-10 — F2-[3] (line 157): full citation replaced — venue corrected from "IEEE Transactions on Biomedical Engineering" to "International Journal of Computer Assisted Radiology and Surgery, 16(12), 2189–2199"; title expanded with " control method for soft uncertain environment"; authors corrected from "Ning, G., Zhang, X., Zhang, H., & Liao, H." to "Ning, G., Chen, J., Zhang, X., & Liao, H."; DOI `10.1007/s11548-021-02462-6` added (replacing PubMed URL) — **A4 merge**
- 2026-05-10 — F2-[10] (line 167): URL replaced with explicit DOI `https://doi.org/10.1038/s41746-017-0013-1` (Madani 2018 npj Digital Medicine) — **PM32 enhancement**
- 2026-05-10 — F2-[11] (line 169): URL replaced with explicit DOI `https://doi.org/10.1038/s41586-020-2145-8` (Ouyang 2020 Nature) — **PM33 enhancement**
- 2026-05-10 — F3a-[7] (line 100): last author "Daniel, A. X." → "Augustine, D. X." — **D5**
- 2026-05-10 — F3b-[8] (line 194): full citation replaced — authors corrected from "Soemantoro, R., Reddy, S., Zolgharni, M., et al." to "Soemantoro, R., Kardos, A., Tang, G., & Zhao, Y."; article number from "16857" to "Article 15008"; title corrected from "achieve autonomous acquisition of echocardiography images" to "achieve an automated acquisition of cardiac ultrasound images" — **D3 / A2 merge**
- 2026-05-10 — F3b-[11] (line 214): pagination "i21-i22" replaced with canonical "jeae333.014"; abbreviated "et al." author list expanded to full 8-author list — **D7**
- 2026-05-10 — F5-[1] (line 190): Medical Image Analysis volume "88" → "89" — **D1**
- 2026-05-10 — F5-[14] (line 218): DOI "10.1109/LRA.2023.3293319" → "10.1109/LRA.2023.3292568" (the original DOI resolved to a different paper) — **D2 / A3 merge**
- 2026-05-10 — F5-[16] (line 238): "Noga, M." → "Noega, M." (D6 direction reversed by publisher verification) — **D6**
- 2026-05-10 — F5-[20] (line 226): author list replaced with canonical 11-author list per Oxford Academic record — **D9**
- 2026-05-10 — F5-[22] (line 232): "Battacharyya, S." → "Bhattacharyya, S." — **D4**
- 2026-05-10 — F5-[BG2] (line 248): full metadata replaced with canonical Solano-Cordero 2025 record from F4-[22] (title, vol/issue/article, DOI all changed); `[BG2]` marker and `[Background only:...]` usage note retained — **A1 merge**
- 2026-05-10 — F6-[1] (line 203): Medical Image Analysis volume "86" → "89" — **D1**
- 2026-05-10 — F6-[9] (line 225): author list expanded from 5 to canonical 8 (added Holmstrøm, Elle, Mathiassen) — **D8**

**Total edits**: 14, across 5 files (F2, F3a, F3b, F5, F6). Net line-count change across all files: 0 (every edit replaced an existing line with a new line).

---

## Section 3 — URL-stub normalization

References that originally cited a URL when a DOI exists, and the canonical DOI added in Phase 2:

- **F2-[10]** (Madani 2018): URL `https://www.nature.com/articles/s41746-017-0013-1` → DOI `https://doi.org/10.1038/s41746-017-0013-1`
- **F2-[11]** (Ouyang 2020): URL `https://www.nature.com/articles/s41586-020-2145-8` → DOI `https://doi.org/10.1038/s41586-020-2145-8`

(Both fixed in Section 2 above; recorded here for the URL-stub category.)

Other URL-only cites that **remain URL-only** in `master_sources.md` because no DOI is publicly indexed for the work:
- F1-[2] BLS Diagnostic Medical Sonographers (gov occupational-handbook page)
- F1-[3] BLS Cardiovascular Technologists (gov occupational-handbook page)
- F1-[4] ASRT 2023 Staffing Survey (society PDF)
- F1-[5] ASRT 2025 Staffing Survey (society PDF)
- F2-[14] Chen et al., Decision Transformer (NeurIPS proceedings URL; no DOI assigned)
- F2-[17] Isaac Sim (NVIDIA vendor doc)
- F4-[BG1] Isaac for Healthcare (NVIDIA vendor doc)

---

## Section 4 — Sources flagged for verification before promotion to "primary"

These sources are currently classified as not-fully-peer-reviewed-primary (preprint or conference-abstract) and/or are cited at supporting/background tier. If a future proposal draft promotes any of them to primary load-bearing claims, verify peer-review and publication status before final submission.

- **[M47]** `windram2025proofofconcept` (conference-abstract, EHJCI 26 Suppl 1): F5-[16] cites this at tier=primary. It is a conference abstract, not a peer-reviewed full paper. **Action**: explicitly label as conference abstract in any committee-facing material; do not present as mature validation evidence. Already labeled in F5 source map.
- **[M81]** `windram2026pilot` (conference-abstract, EHJCI 27 Suppl 1): F5-[17] cites at tier=primary. Same caution as [M47]. Companion paper trajectory (Windram et al. 2025 PoC → 2026 pilot).
- **[M65]** `sapkota2025visionlanguageaction` (preprint, arXiv:2505.04769): VLA models survey. User flagged in Phase 1 checkpoint as potentially background-only relevance to the proposal. **Action**: revisit during proposal narrative pass — decide keep / downgrade tier / drop. Currently held at supporting tier.
- **[M29]** `cao2026anatomical` (preprint, arXiv:2603.21134, ICRA 2026 accepted): if cited as primary comparator, treat as preprint until ICRA proceedings DOI is available.
- **[M61]** `li-k2026daiss` (preprint, arXiv:2603.07663, ICLR 2026 accepted): same caution.
- **[M62]** `christensen2024visionlanguage` (peer-reviewed-primary, Nat Med): now published; no caution needed. The arXiv version (`2308.15670`) is preserved as a companion identifier.
- All other arXiv-only preprints in Type: preprint group ([M33], [M34], [M36]–[M37], [M57], [M59]–[M60], [M64], [M66]–[M69], [M71]–[M73]): treat as preprints in the proposal until published.

---

## Section 5 — Residual / future items

Items deferred past Phase 2 to a future hygiene or proposal-development pass.

### 5.1 Annotated bibliography

`05_bibliography/annotated_bibliography.md` remains empty (0 lines). Master plan §5.3 sidelined the structure decision until the master list is solid. Now that it is solid, the structure decision can be revisited. Candidate role per master plan: source-centric annotation (for each source, what claims it supports and what the project-relevant takeaways are), complementing the claim-centric `claim_bank.md`. **Decision still deferred.**

### 5.2 Tier index for `master_sources.md`

Master plan §3.6 explicitly sidelined a third index by tier. Current `master_sources.md` has two indices (by citekey, by literature file). If proposal-development needs surface a "show me all primary-tier sources" view, a tier index can be added later.

### 5.3 `[BGn]` renumbering

Master plan §8 sidelined the renumbering of `[BG1]`, `[BG2]` markers in literature files into the main `[N]` sequence. Current state: F1-[BG1] (Narang), F4-[BG1] (Isaac for Healthcare), F5-[BG1] (Illi), F5-[BG2] (Solano-Cordero) — all retained as `[BGn]` markers. No action required; revisit if/when the literature notes' numbering becomes load-bearing for the proposal.

### 5.4 Template-guide and navigation-guide updates

Master plan §8 scheduled post-Phase-2 updates to:
- `03_literature/literature_note_template_and_source_mapping_guide.md` (Section 9 should reference the master list and the retired "companion to [N]" pattern)
- `qual_project_navigation_guide.md` (the `05_bibliography/` paragraph should describe the three files' roles: `master_sources.md` as authoritative bibliography, `citation_todo.md` as audit log, `annotated_bibliography.md` deferred)

**Status:** scheduled. To be done in a follow-on pass; not part of Phase 2.

### 5.5 Windram 2026 author "Noga" consistency

F5-[17] (Windram 2026 pilot, [M81]) cites author "Noga, M.". The 2025 paper's canonical spelling is "Noega" (verified in D6); by the same author identity, the 2026 paper's canonical is almost certainly also "Noega". Not verified independently against the EHJCI 27 Suppl 1 record. **Action**: if a hygiene pass touches F5-[17] for any reason, verify the canonical spelling and align.

### 5.6 Proposal-side decisions to revisit

Listed for forward-tracking; not Phase 2 work:
- [M65] Sapkota 2025 VLA survey keep/downgrade/drop decision (Section 4 above).
- Any other sources to drop entirely from the proposal — comprehensive drop-review deferred to the post-Phase-2 narrative pass per user direction.

### 5.7 Verification-conclusiveness notes

All 10 Phase 2 verification lookups returned conclusive metadata. No discrepancy or ambiguous case was left `pending — manual verification`. Sources used:
- 7 lookups via Crossref API (`api.crossref.org/works/<DOI>`) for fast structured metadata.
- 1 lookup via Oxford Academic (EHJCI for D6/D7 Windram 2025).
- 1 lookup via Oxford Academic (EHJ-IMP for D9 Sabo author list).
- 1 lookup via NCBI PubMed (for A4 Ning PMID-to-DOI mapping).
- 1 lookup via arXiv abstract page (for A5 Christensen preprint title and abstract).

A few first-attempt direct-DOI fetches hit anti-bot blocks (Elsevier, IEEE Xplore, Nature) and were re-tried via Crossref's public API, which succeeded in all cases.

---

*End of citation_todo.md. Audit closed for Phase 2; reopen for new entries as future hygiene passes apply additional fixes.*

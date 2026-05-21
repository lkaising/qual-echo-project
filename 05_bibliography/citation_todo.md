# Citation TODO

Active citation cleanup and proposal-facing citation decisions only.

The authoritative bibliography is `master_sources.md`.
Completed Phase 2 audit details should be archived in:
`99_archive/phase2_citation_hygiene_log.md`.

## High priority

> TODO: Add reference [6] from `specific_aims.md` to `master_sources.md` and `annotated_bibliography.md` as [M100].

## Optional / low priority

- [x] Decide whether `annotated_bibliography.md` is needed — **resolved 2026-05-18:** sidelined for this proposal cycle. The literature-integrated `claim_bank.md` + `master_sources.md` together cover the claim-indexed lookup function the annotated bibliography was originally meant to serve. Forward references to `annotated_bibliography.md` removed from `claim_bank.md`.
- [ ] Add accessed dates for URL-only government, society, and vendor sources if required by final citation style.

## Proposal-draft citation checks

- [ ] Before final submission, check whether preprints `[M29]` Cao 2026 and `[M61]` Li-K 2026 have published proceedings DOIs (ICRA 2026 and ICLR 2026 respectively) and update `master_sources.md` if so. Until then, both remain `type: preprint` per the existing master-entry notes.
- [ ] **Prose check during proposal drafting:** `[M47]` Windram 2025 and `[M81]` Windram 2026 are typed `conference-abstract` in `master_sources.md`, but `F5 [16]`/`F5 [17]` cite them at `tier: primary`. When proposal sections quote or build on these two abstracts, verify the surrounding prose frames them as proof-of-concept / pilot evidence, not as mature validation.

**Standing policy:** treat arXiv-only sources as preprints unless their publication status changes. Already enforced by `type: preprint` in `master_sources.md`; reaffirm at every metadata audit.

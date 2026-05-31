# Design-Lock Table
### Authoritative Record of Locked Core Design Choices for the Closed-Loop Robotic TTE Acquisition Proposal

## Purpose

This is the single authoritative table required by item 1 of the *Proposal Finalization Specification*. It locks every core design choice before prose editing begins, so downstream items inherit fixed values rather than provisional ones. Until a row is locked here, the corresponding choice in the proposal reads as provisional.

## How to Use This Table

This artifact has two roles: a working ledger now and a final deliverable at the end. Fill one row each time its decision is locked, and leave the rest marked `Pending`. Finalize the table last, once every dependent item is committed, so no decision is held un-recorded.

The four columns are fixed by specification item 1 and are not extended:
- **Item.** The core design choice, with the governing specification item in parentheses.
- **Locked choice.** The committed value or rule.
- **Justification.** The brief reason the choice is defensible.
- **Location in proposal.** Where the choice is stated in `proposal_working_draft.md`.

Locked values are mirrored into the proposal prose; this table is the source of record if the two ever drift.

---

## Locked Core Design Choices

| Item | Locked choice | Justification | Location in proposal |
|---|---|---|---|
| Model (item 3) | Pending | Pending | Pending |
| Dataset (item 23) | Pending | Pending | Pending |
| Controller (item 5) | Pending | Pending | Pending |
| Robot platform (item 11) | Pending | Pending | Pending |
| Phantom (item 12) | Pending | Pending | Pending |
| Target views (item 8) | Pending | Pending | Pending |
| Thresholds (items 4, 14) | Pending | Pending | Pending |
| Trial counts (item 7) | Pending | Pending | Pending |
| Statistical margins (items 26, 27) | Pending | Pending | Pending |
| Safety limits (item 13) | Pending | Pending | Pending |
| Volunteer scope (item 31) | Pending | Pending | Pending |

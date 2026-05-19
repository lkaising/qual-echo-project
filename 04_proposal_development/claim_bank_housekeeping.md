# Claim Bank — Housekeeping Plan

**File:** `04_proposal_development/claim_bank_housekeeping.md`

**Status:** Active working doc for the post-rewrite housekeeping pass. Retire to `99_archive/superseded_versions/` once cleanup completes — but only after the user gates the archive step (see §3 Step 5).

**Role:** Single entry point for the next-pass agent assigned the cleanup work that follows the claim-bank rewrite. The rewrite (Steps 3–5 of `claim_bank_handoff.md`) is complete; this pass repairs cross-references, validates downstream consistency, and stages the working artifacts for the user's archive decision.

**This document is not:** the claim bank itself, a content-drafting pass, a literature-review extension, an audit re-run, or a revision of the rewritten claim_bank.md's claim content.

**This document is:** a self-contained punch list of cleanup tasks that do not touch the integrity of the rewritten claim_bank.md but tidy up the surrounding artifacts. Each step is independently runnable.

---

## ⚠️ Git policy for this pass — read first

**DO NOT run `git commit`, `git push`, `git add`, or any other git command that changes repository or remote state. This applies to every step in this document, with no exceptions.**

- Read-only git commands are allowed: `git status`, `git log`, `git diff`, `git show`. Use these freely to orient yourself.
- All file edits made during this pass must be left **uncommitted in the working tree** for the user to review and commit themselves.
- If a step below contains a `git add` / `git commit` / `git push` command in a code block, **ignore that command** — those code blocks are illustrative of what the user may later run, not instructions for you. The text and policy in this §⚠️ section override any contradictory wording elsewhere in this doc.
- If you believe a commit is genuinely needed to make progress (e.g., to unblock a later step), **stop and ask the user** rather than committing on your own.
- The final report (Step 6) describes the diff the user will see; you do not stage, commit, or push any of it.

Rationale: the user wants to review every edit from this pass in a single working-tree diff before deciding how to chunk commits and when to push.

---

## 1. State at handoff

The claim-bank rebuild is complete:

| Artifact | State |
|---|---|
| `04_proposal_development/claim_bank.md` | **Rewritten and current** (2026-05-18). 49 active claim entries across §1–§10, five inline supporting tables, §11 guardrail registers, §12 framing principles, and a populated maturity-status summary. Replaces the May-3 stale version. |
| `04_proposal_development/claim_bank_understanding_report.md` | Working artifact. Used as primary scaffold during the rewrite. Per the original handoff, intended for archive. **User will gate the archive — do not move.** |
| `04_proposal_development/claim_bank_handoff.md` | Working artifact. Routed the rewrite pass. Intended for archive. **User-gated.** |
| `04_proposal_development/claim_bank_audit_master.md` | Already removed in commit `5873582` before the rewrite session began. Nothing to archive. |

Git state at the start of this housekeeping pass: working tree clean; the rewrite was committed in chunks (recent commits include the integration-gap section, validation-strategy + endpoints, cross-claims + hypothesis-aligned predictions). Confirm with `git status` and `git log --oneline -8` before starting. (These are read-only commands and are fine to run.)

The rewritten `claim_bank.md` is the canonical source going forward. The understanding report and handoff are working-doc precursors; their content is fully absorbed.

---

## 2. What you are doing

This pass tidies the surrounding artifacts after the rewrite. Specifically:

- Repair broken file paths inside `claim_bank.md` (the §12 framing principles reference `committee_rubric.md` and `rutgers_qual_rules.md` with the wrong directory).
- Update downstream files that describe `claim_bank.md` as a pre-literature-review snapshot — that description is now stale.
- Spot-verify that no `[Mxx]` referenced in `claim_bank.md` is missing from `master_sources.md`, and that the understanding-report's unattached-sources list (its §11.3) is still accurate.
- Document — but do not execute — the archive plan for the working docs.

This pass does **not**:

- Modify any claim content, claim ID, evidence cluster, lit anchor, or cross-claim reference in `claim_bank.md`. Those are the rewrite's outputs and should not be touched.
- Re-run the audit. The audit-integrated assignments are in place.
- Add new claims, sources, or literature notes.
- Draft proposal sections (Specific Aims, Significance, Innovation, Approach).
- **Make any git commits.** All edits stay in the working tree, uncommitted, for the user to review.
- **Push to remote.** No `git push` under any circumstances.
- Archive any files. The user has explicitly reserved that step.

---

## 3. Step-by-step

### Step 1 — Repair broken file paths inside `claim_bank.md`

**Problem:** §12 framing principles and its preamble reference `committee_rubric.md` and `rutgers_qual_rules.md` with either no directory prefix or the wrong prefix (`04_proposal_development/`). Both files actually live in `00_admin/`.

**Verify the bug:**

```bash
grep -n "committee_rubric\|rutgers_qual_rules" 04_proposal_development/claim_bank.md
ls 00_admin/committee_rubric.md 00_admin/rutgers_qual_rules.md
ls 04_proposal_development/committee_rubric.md 2>&1   # expected: no such file
```

You should see five-to-six lines in `claim_bank.md` that need correction (the §12 preamble line plus 12A, 12B, 12C, 12D, 12E lit anchors). The bare-filename pattern is `\`committee_rubric.md\`` and `\`rutgers_qual_rules.md\``.

**Fix:** Replace every reference with the full path:

- `\`committee_rubric.md\`` → `\`00_admin/committee_rubric.md\``
- `\`rutgers_qual_rules.md\`` → `\`00_admin/rutgers_qual_rules.md\``
- `\`04_proposal_development/committee_rubric.md\`` → `\`00_admin/committee_rubric.md\`` (one instance in the §12 preamble)

**Scope discipline:** This is the only path-repair edit allowed in `claim_bank.md`. Do not change any other content in the file — no rewording, no cross-claim renumbering, no evidence pruning. **Leave the edit uncommitted.**

**Other paths to spot-verify (read-only):**

```bash
# Each should print the file's first line; none should error.
head -1 01_project_baseline/project_brief.md
head -1 01_project_baseline/central_hypothesis.md
head -1 01_project_baseline/scope_and_non_goals.md
head -1 05_bibliography/master_sources.md
head -1 05_bibliography/annotated_bibliography.md
head -1 03_literature/01_significance/sonographer_workforce_and_echo_access_significance.md
head -1 03_literature/06_competitors_and_prior_systems/prior_systems_and_comparator_positioning_for_closed_loop_tte.md
```

If any error, flag in your report — do not invent a fix.

---

### Step 2 — Update stale "pre-literature-review snapshot" descriptions in downstream files

**Problem:** At least one downstream file describes `claim_bank.md` as a pre-literature-review snapshot. That description was accurate for the May-3 version; it is no longer accurate now that the rewritten `claim_bank.md` is fully literature-integrated.

**Verify the bug:**

```bash
grep -rn "claim_bank" 04_proposal_development/research_strategy 04_proposal_development/specific_aims 04_proposal_development/outlines qual_project_navigation_guide.md 2>/dev/null
```

Known instance: `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` lines ~9 and ~486 — describes `claim_bank.md` as "a pre-literature-review snapshot," "earlier inventory that has not been updated since the literature reviews were completed," "treat as a partial historical record," and instructs readers to defer to the F-files where they diverge.

**Fix:**

The new `claim_bank.md` is the literature-integrated synthesis. Update both passages so they describe the claim bank as the integrated synthesis it now is. Suggested rephrasings:

- Line ~9: "The canonical claim sources are `04_proposal_development/claim_bank.md` (the literature-integrated claim catalog, rewritten 2026-05-18) and the literature-review synthesis files in `03_literature/`. The canonical scope authority is `01_project_baseline/scope_and_non_goals.md`."

- Line ~486 table row for `claim_bank.md`: "**Literature-integrated claim catalog.** Source-attached, claim-indexed catalog (rewritten 2026-05-18) covering significance, integration-gap, comparator-positioning, hypothesis-aligned, view-subset, validation-strategy, measurement-endpoint, hardware-bracket, guardrail, and framing claims. Use as the primary lift-source for B&S drafting. Where the claim bank and an F-file synthesis diverge on a detail, the F-file `[Mxx]` evidence is the authoritative trace (the claim bank is the inverse index)."

**Scope discipline:** Update only the descriptions of `claim_bank.md`. Do not rewrite the surrounding guide content. **Leave the edit uncommitted.**

**Also check:**

```bash
grep -l "pre-literature" 04_proposal_development/ -r 2>/dev/null
grep -l "historical record" 04_proposal_development/ -r 2>/dev/null
```

If you find other instances with the same stale framing, apply the same correction pattern.

---

### Step 3 — Verify bibliography integration is still clean

**Problem:** The compression that produced the new `claim_bank.md` reorganized which `[Mxx]` sources land where. Verify (a) no `[Mxx]` referenced in `claim_bank.md` is missing from `master_sources.md`, and (b) the understanding-report's §11.3 unattached-sources list still matches reality.

**Verification:**

```bash
# All [Mxx] handles cited anywhere in the new claim_bank.md
grep -oE '\[M[0-9]+\]' 04_proposal_development/claim_bank.md | sort -u > /tmp/claim_bank_mxx.txt
wc -l /tmp/claim_bank_mxx.txt   # expect a count consistent with the inventory

# All [Mxx] handles defined in master_sources.md
grep -oE '\[M[0-9]+\]' 05_bibliography/master_sources.md | sort -u > /tmp/master_mxx.txt

# Find [Mxx] cited in claim_bank.md but not defined in master_sources.md (should be empty)
comm -23 /tmp/claim_bank_mxx.txt /tmp/master_mxx.txt

# Find [Mxx] defined in master_sources.md but not cited anywhere in claim_bank.md
# (this is the current unattached-sources list — expected to match understanding-report §11.3)
comm -13 /tmp/claim_bank_mxx.txt /tmp/master_mxx.txt
```

**Expected unattached list (per understanding-report §11.3, integration-pass-corrected):**

- `[M32]` `ouyang2020videobased` (F2 background — disembodied AI)
- `[M34]`, `[M35]`, `[M36]`, `[M37]`, `[M38]` (Muratore, Chen, Chi, Brohan, Isaac Sim — F2/F4 background)
- `[M57]`, `[M62]`, `[M63]`, `[M64]`, `[M65]`, `[M66]`, `[M67]`, `[M68]` (foundation-model + VLA cluster — F4 background)
- `[M69]` `li-j2023style` (Sim2Real for TEE — F4 background; potentially attachable to 8A simulation stage)
- `[M73]` `urrea2026sparse` (sparse probe optimization — F4/F5 background)
- `[M74]` `nvidia-isaachealthcare` (vendor doc — F4 background)

**Resolution:**

- If the actual unattached list **matches** the expected list above, report this — no action needed.
- If the actual list **adds** new unattached `[Mxx]`s beyond the expected, flag each one. New orphans suggest a compression-step loss that should be investigated, not silently accepted.
- If the actual list **drops** some expected unattached `[Mxx]`s (i.e., they're now cited in `claim_bank.md`), report which — this is a positive change that means the rewrite attached previously-background sources.
- If the comm -23 line produces any output (i.e., `[Mxx]` cited in `claim_bank.md` but undefined in `master_sources.md`), that is a real bug. Stop and flag.

**Scope discipline:** This step is a verification + reporting step, not a content-modification step. Do not add or remove `[Mxx]` citations in `claim_bank.md` based on what this check finds — if a real bug surfaces, flag it for the user to resolve.

---

### Step 4 — Final verification of the cleaned `claim_bank.md`

After Step 1's path-repair edits, re-verify the integrity of the file:

```bash
# Count entries (should still be 49)
grep -cE '^### [0-9]+[A-Z]\.' 04_proposal_development/claim_bank.md

# Count tables (should be 5: comparator matrix, stage table, hardware-details, scope-boundary register, forbidden-phrasings)
grep -cE '^### (Comparator matrix|Stage table|Hardware-details|§11)' 04_proposal_development/claim_bank.md

# Spot-check that the maturity summary table still has 49 rows
awk '/^## Maturity/,0' 04_proposal_development/claim_bank.md | grep -cE '^\| [0-9]+[A-Z] '

# Confirm no stale "scaffold only" placeholders survived
grep -n "Scaffold only\|to be filled in subsequent chunks\|to be expanded during content drafting\|to be synthesized" 04_proposal_development/claim_bank.md
```

Expected: 49 entries, 5 supporting tables, 49 maturity rows, zero scaffold placeholders. Report any deviation.

---

### Step 5 — Stage archive plan (user-gated; do NOT execute)

The user has explicitly reserved the archive decision. Document the recommended archive, but **do not move any files** yourself.

**Recommended archive (for the user's review):**

- `04_proposal_development/claim_bank_understanding_report.md` → `99_archive/superseded_versions/` — fully absorbed into the rewritten `claim_bank.md`.
- `04_proposal_development/claim_bank_handoff.md` → `99_archive/superseded_versions/` — the rewrite it directed is complete.
- `04_proposal_development/claim_bank_housekeeping.md` (this file) → `99_archive/superseded_versions/` — once Steps 1–4 complete and the user has confirmed.

**Not archiving:**

- `claim_bank_audit_master.md` — already removed in commit `5873582`. Nothing to do.
- `claim_bank.md` — current canonical artifact. Stays in `04_proposal_development/`.

**Commands the user may later run themselves (do NOT execute these in this pass):**

```bash
# For the USER to run — not the agent. The agent never runs git add/commit/push.
mv 04_proposal_development/claim_bank_understanding_report.md 99_archive/superseded_versions/
mv 04_proposal_development/claim_bank_handoff.md 99_archive/superseded_versions/
mv 04_proposal_development/claim_bank_housekeeping.md 99_archive/superseded_versions/
git add 99_archive/superseded_versions/ 04_proposal_development/
git commit -m "Archive claim-bank working docs after rewrite completes"
```

The block above is reference material describing what the user will do once they gate the archive. **The agent must not run any of it during this pass**, not even the `mv` commands — file moves are part of the archive action the user has reserved.

**If the user wants to defer or archive selectively:** wait for explicit instruction. Do not assume.

---

### Step 6 — Final report (no commits)

**No commits in this pass.** All edits from Steps 1 and 2 (and any from Step 3 if a real bug surfaced and the user explicitly authorized a fix) remain **uncommitted in the working tree**. The user will review the full diff and decide commit boundaries themselves.

Before writing your report, sanity-check the working-tree state with read-only commands only:

```bash
git status            # show files modified by this pass
git diff --stat       # one-line summary of changes
git diff              # full diff for the user to review
```

Suggested commit boundaries the user may want to use (informational only — do not run these yourself):

- `Fix claim_bank.md file paths for committee_rubric and rutgers_qual_rules`
- `Update background_and_significance guide to reflect rewritten claim bank`
- (If applicable from Step 3) `Resolve [bibliography integration anomaly description]`

**Final report to the user (concise — under 250 words):**

1. Path-repair edits applied (Step 1) — list of lines changed.
2. Downstream-description edits applied (Step 2) — files and line ranges.
3. Bibliography verification result (Step 3) — match / drift / bug.
4. Final integrity check result (Step 4) — counts.
5. Archive plan staged (Step 5) — waiting for user gate.
6. Working-tree state — confirm nothing has been committed or pushed, and list the files now showing as modified in `git status`.
7. Anything unexpected — flag and stop rather than improvise.

---

## 4. Files to read

### Primary working artifact for this pass
- `04_proposal_development/claim_bank.md` — the current canonical claim bank. Read in full to understand the structure. Do not edit content beyond Step 1's path-repairs.

### Background context (read as needed)
- `04_proposal_development/claim_bank_handoff.md` — original handoff that routed the rewrite. Explains the 12-section structure, the schema, the lit-anchor rule, and the supporting-table conventions.
- `04_proposal_development/claim_bank_understanding_report.md` — provides §11.3 unattached-sources list used in Step 3.

### Cross-reference targets
- `00_admin/committee_rubric.md` — referenced from §12 (path-correction target).
- `00_admin/rutgers_qual_rules.md` — referenced from §12 (path-correction target).
- `01_project_baseline/project_brief.md`, `central_hypothesis.md`, `scope_and_non_goals.md` — referenced from §1, §6, §7, §11.A.
- `05_bibliography/master_sources.md` — referenced via every `[Mxx]` handle.
- `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` — known stale-description site (Step 2 target).

### Conventions reference
- `qual_project_navigation_guide.md` — folder-logic spine for the project.

---

## 5. Out of scope for this pass

- **Claim content changes.** No rewording of claim prose, no edits to evidence clusters, no adjustments to lit anchors, no cross-claim renumbering, no priority or readiness updates. The rewrite is final; this pass touches paths and stale descriptions only.
- **Adding new claims, sources, or literature notes.** Bibliography is closed at 99 sources for this proposal cycle.
- **Re-running the audit.** Audit findings are integrated into the rewritten `claim_bank.md`.
- **Archive execution.** User-gated. Document, do not move.
- **Any git state-changing operation.** No `git add`, no `git commit`, no `git push`, no `git stash`, no `git reset`, no branch creation, no tag creation — nothing that mutates the repository or remote. Read-only commands (`git status`, `git log`, `git diff`, `git show`) are fine. All edits from this pass are left uncommitted for the user to review.
- **Downstream content drafting.** Specific Aims, Significance, Innovation, and Approach drafting are downstream activities that consume the claim bank — they do not modify it and are not part of this pass.
- **Modifying `00_admin/`, `01_project_baseline/`, `03_literature/`, or `05_bibliography/` files.** These are upstream of the claim bank and stable. The only files this pass edits are: (a) `04_proposal_development/claim_bank.md` (path repairs only) and (b) `04_proposal_development/research_strategy/background_and_significance/understanding_background_and_significance.md` (stale-description repair only).

---

## 6. Conventions glossary

Same as `claim_bank_handoff.md` §5. The most relevant for this pass:

- **`[Mxx]`** — Master citation handle, defined in `05_bibliography/master_sources.md` §2. Used throughout `claim_bank.md` as evidence.
- **F1–F8** — Literature-file shortcodes. Definitions in `master_sources.md` §1.
- **Lit anchor** — The F-file(s) whose narrative supports a given claim. Strict rule: list every F-file containing a citation supporting *this claim* (not every F-file the cited sources happen to appear in).

---

## 7. Quick start (TL;DR)

If you're starting fresh:

1. Read this doc — **including the §⚠️ Git policy section.** No commits, no pushes, in any step.
2. Read `04_proposal_development/claim_bank.md` end-to-end (~2300 lines).
3. Run Step 1 (path repairs in `claim_bank.md`). Leave uncommitted.
4. Run Step 2 (stale-description repair in `understanding_background_and_significance.md`). Leave uncommitted.
5. Run Step 3 (bibliography verification).
6. Run Step 4 (final integrity check).
7. Run Step 5 (stage archive plan — do not execute, do not `mv`, do not commit).
8. Run Step 6 (final report — confirm working tree is dirty but uncommitted).

Total estimated effort: one short session. The bulk of the cognitive work is in Step 2's rephrasing — the rest is mechanical.

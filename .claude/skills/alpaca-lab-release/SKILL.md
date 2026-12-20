---
name: alpaca-lab-release
description: Run the approved Alpaca Lab release procedure with existing QA and catalog controls; resume from verified evidence without duplicate writes.
version: "0.1"
---
# Alpaca Lab Release Skill v0.1 — pilot
This is an agent procedure, not an autonomous CI deployment program. Read Obsidian Layer 1 release reform Ver1.0 (2026-11-30), release standard v2, CLAUDE.md and SECURITY.md before execution. Preserve G0–G6 and independent review. No implicit permission to bypass security or publish.

## Procedure
1. Identify game_id, title, target version, source, target commit, approval scope and recovery point. Resolve GitHub repo and Sheets exact URL via Drive search; read lab headers and matching game_id. Check duplicates and existing PRs. No writes on failed preflight. If Contents returns empty for large HTML, retrieve its blob SHA and fetch blob; verify nonempty complete content before editing.
2. Reuse starter-kit/QA_CHECKLIST.md and qa/audit-layout.mjs. Start with 390×560, 390×650, 390×760 and 1280×800. Assert required selectors exist, actual touch targets >=44×44, visible bounds and no obstruction. For 3D also assess visible scene, target hit testing and representative/worst-case screens. 55% visible area is a pilot target, not a substitute for usability. Run syntax, dependencies, state/save regression and independent security/content review. Missing evidence = pending, not pass.
3. Use separate branch and isolated preview; independent URL/save key, no debug exposure or personal data. Noindex is not access control. Do not publish preview until applicable security gates pass. Human checks actual iPhone browser, sound, touch, all phases and grants release approval for exact candidate. A previous version's approval does not validate a new candidate.
4. Once gates pass and scope is approved, merge the exact reviewed head (verify expected SHA). Verify Pages workflow success and public URL before catalog visibility. Keep previous version and save key. Existing releases update only changed metadata; new games upsert by unique game_id. Never append blindly. Sheets lab is catalog state authority; fallback HTML is generated/updated only when necessary, never an independent source of truth. Use exact Drive search URL if raw ID returns 404. Read back values and check actual catalog after remote load. Do not change sharing permissions.
5. Verify game, list, deployed commit, and actual device checks. Record source/commit/PR/Pages evidence, QA failures and exceptions, catalog row, timings and human interventions in Layer 1 via explicit authorized record request. If partial failure, record successful effects and resume at failed step; do not repeat writes. Preserve existing game and rollback by reviewed revert if necessary.
## Practical notes (shizuku-no-tabi release, 2026-12-20)
- Before the PR: the game's index.html needs `<link rel="stylesheet" href="../lab-common/lab-common.css?v=...">` (version as in tools/lab_static_check.mjs) or the static check fails. Merge origin/main first; confirm the diff touches only the game folder.
- Sandbox limits: GraphQL is blocked, so `gh pr create` fails; use `gh api repos/<o>/<r>/pulls -f title=... -f head=... -f base=main`. `git push --force-with-lease` is refused; branch from the remote head and push fast-forward. The public site is not reachable by curl; verify the public URL with WebFetch.
- Wait until both PR checks (static structure, browser) succeed, merge with `gh api .../pulls/N/merge -X PUT -f sha=<reviewed head> -f merge_method=merge`, then confirm the `pages build and deployment` run on the merge commit.
- Catalog: Sheets `lab` tab columns are game_id, title, status, visible, sort_order, updated_at, href, thumb, meta, description, tags, tag_texts, feedback_url. Rows below the last entry are pre-filled with visible=FALSE: write the new row into the first empty row with update_values (never append), sort_order = last + 10, status 開発中, then read the range back. The catalog card cannot be checked from the sandbox; ask the user to look at the list page.
- Ruby `漢字《かな》`: put a space or non-kana before the kanji run, or the preceding kana is swallowed into the base. Reading screens need a visible, non-aria-hidden "つづき" cue for lab_mobile_qa.
- After release, record the result in the game's HANDOFF.md/WORKLOG.md via a small docs PR.

## Stop conditions
Missing required evidence, critical/high risk, unavailable required reviewer or actual device, tool/permission failure, ambiguous target, changed scope. Continue independent safe work; report exact blocker and next action. Never claim background progress.
## Pilot metrics
Count redundant instructions/approvals/writes, avoidable stops, UI defects, measured time from final device approval to verified release. Goals 1 publish instruction, 0 redundant actions, <=10 min typical (unproven). No new database/service.

# PR Journey: #556 — cue-parser: refuse cues when no author association is given

**Repository:** Eaprime1/custos  
**prima-clock:** 202612130244  
**Branch:** `fix/cue-parser-owner-fails-closed` → `main`  
**Author:** @Eaprime1  
**State:** FINALIZED  

## Intent

Make the cue parser's owner check fail closed when a caller passes no author association.

## What Arrived

Before: `parseComment(body, {})` (or any call without `association`) skipped the owner check, so every cue was read, whoever wrote the comment. After: such a call is skipped as `not owner` and returns no cues.

One line in `.github/scripts/cue-parser.js` (`notOwner` no longer exempts `undefined`). Two rows in `tools/test_cue_parser.js` change with it: "no association given" now expects `skipped: 'not owner'`, and "custom name list" passes `association: 'OWNER'`.

How: the only live caller, `probatio-label.js`, already passes the association and `probatio-label.yml` checks OWNER in its `if:`, so nothing in custos changes behaviour today. The fix protects any new caller (lexicon, maw's planned cue gate) that forgets to pass the author.

Tests on this branch: `tools/test_cue_parser.sh` 80 of 80, `test_probatio_label.js` 15 of 15, `test_footer_guards.sh` 16 of 16, `test_file_review.js` 30 of 30, `test_final_oversight.js` 60 of 60, `test_stamp_on_submit.js` 22 of 22, `test_observation_log.sh` 29 of 29, `test_seal_observation.sh` 9 of 9.

## Resonance

*fail closed*

## The Arc

| Event | prima-clock | Actor |
|---|---|---|
| Opened | 202612120942 | @Eaprime1 |
| Finalized | 202612130244 | @Eaprime1 |

## CI Record

| Check | Result |
|---|---|
| claude-review | ⏭ |
| final-oversight | ⏭ |
| claude-review | ⏭ |
| final-oversight | ⏭ |
| Codacy Static Code Analysis | ✅ |
| DeepSource: Lua | ⏭ |
| DeepSource: Apex | ⏭ |
| DeepSource: Dart | ⏭ |
| DeepSource: Erlang | ⏭ |
| DeepSource: Helm | ⏭ |
| DeepSource: Perl | ⏭ |
| final-oversight | ⏭ |
| DeepSource: VB.NET | ⏭ |
| DeepSource: PowerShell | ⏭ |
| DeepSource: Objective-C | ⏭ |
| DeepSource: Groovy | ⏭ |
| DeepSource: Elixir | ⏭ |
| custos-speaks | ✅ |
| label | ✅ |
| dependency-review | ✅ |
| scan | ✅ |
| scan | ✅ |
| validate | ✅ |
| tests | ✅ |
| GitGuardian Security Checks | ✅ |

## DeepSource Record

**Passed:** 0  
**Failed:** 0  
**Skipped:** DeepSource: Lua, DeepSource: Apex, DeepSource: Dart, DeepSource: Erlang, DeepSource: Helm, DeepSource: Perl, DeepSource: VB.NET, DeepSource: PowerShell, DeepSource: Objective-C, DeepSource: Groovy, DeepSource: Elixir

## Review Scores

| Dimension | Score | Note |
|---|---|---|
| Correctness | 5/5 | 25 CI check(s) — all passed |
| Consistency | 5/5 | Template complete · ethics 5/5 |
| Scope | 5/5 | 3 file(s) changed |
| Verification | 5/5 | 25 check run(s) completed |
| **Valuation** | **High** | 20/20 |

## Ethics Check

- ✅ Entity agency respected (human, AI, concept — all contributors credited)
- ✅ Free to fork, remix, echo — no hidden ownership
- ✅ `bash tools/scan_lexeme.sh` run — distressed lexemes addressed or intentional (none found in the two files)
- ✅ No unintended harm surface in tools or scripts
- ✅ Shell inputs validated where applicable (no shell changes)

## What Door Does This Open?

Should `latin-cue-record.yml` read only the owner's caret cues too, as the docs' "owner comment" suggests?

## Witnesses

- @Eaprime1 · 202612130244 · sealed at finalize

---
**prima-clock:** 202612130244  
**witnessed:** true — 1 witness, sealed 202612130244 by @Eaprime1  
*🌿 Custos — the shepherd closes the fold · ∰🌿*
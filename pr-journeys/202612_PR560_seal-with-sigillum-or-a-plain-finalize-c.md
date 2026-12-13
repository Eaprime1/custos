# PR Journey: #560 — Seal with ^^^sigillum or a plain finalize; cue record logs only ^^^ cues

**Repository:** Eaprime1/custos  
**prima-clock:** 202612130610  
**Branch:** `claude/sigillum-seals` → `main`  
**Author:** @Eaprime1  
**State:** FINALIZED  

## Intent

Drop the @ from sealing, as the owner asked on 202612130512 UTC: `^^^sigillum` seals, and the manual backup is a plain `finalize` on its own line. Also stop the cue record from logging the bare word "probatio" anywhere in a comment.

## What Arrived

Before: the seal only read `@claude finalize` or `@claude … ultima probatio`. `^^^sigillum` was read by the cue parser but sealed nothing. The cue record logged any comment that contained a Latin word, so "the probatio process did not trigger the seal" on #557 was logged as a Probatio call.

After:
- **`.github/scripts/seal-cue.js` (new):** decides which comment seals.
  - `^^^sigillum` (as the cue parser reads it: exactly three carets, start of a line, modifiers and at most one seat name after it) seals. Owner only.
  - `finalize` alone on its own line seals. Owner only. This is the manual backup, with no @.
  - The older `@claude finalize` and `@claude … ultima probatio` still seal for now (owner, member or collaborator), unchanged. They stay until the owner says to remove them.
  - None of them seal from a comment with the Claude Code footer, or from inside code, a fence or a > quote.
- **`finalize-pr.yml`:** the gate step runs `seal-cue.js`, checked out from the default branch (scripts folder only, never the PR). Every gate after it is unchanged, including the observation with `status: complete`. The "not yet sealed" note now names `^^^sigillum` and plain `finalize`.
- **`.github/scripts/cue-record-calls.js` (new) and `latin-cue-record.yml`:** the cue record logs only real `^^^` cues, through the cue parser. A Latin word anywhere else is not logged, and neither is the older `@claude` form. The Prima Recensio row on ready for review is unchanged.
- **Docs:** `CLAUDE.md` seal section and test counts, `.claude/manual-finalize.md` (level 1 is now the plain word), `docs/latin-lexemes.txt`, `docs/latin-workflow-glossary.md`, `docs/latin-workflow-v2.md` and the latin-workflow skill.
- **Tests:** new `tools/test_seal_cue.js` (53 rows: the three seal forms and the record's calls), five new rows in `tools/test_footer_guards.sh`, both wired into `seal-path-tests.yml`.

## Resonance

*unclasped*

## The Arc

| Event | prima-clock | Actor |
|---|---|---|
| Opened | 202612130519 | @Eaprime1 |
| Finalized | 202612130610 | @Eaprime1 |

## CI Record

| Check | Result |
|---|---|
| Codacy Static Code Analysis | ✅ |
| DeepSource: Lua | ⏭ |
| DeepSource: Apex | ⏭ |
| DeepSource: Dart | ⏭ |
| DeepSource: Erlang | ⏭ |
| DeepSource: Helm | ⏭ |
| DeepSource: Perl | ⏭ |
| DeepSource: VB.NET | ⏭ |
| DeepSource: PowerShell | ⏭ |
| DeepSource: Objective-C | ⏭ |
| DeepSource: Groovy | ⏭ |
| DeepSource: Elixir | ⏭ |
| scan | ✅ |
| custos-speaks | ✅ |
| label | ✅ |
| scan | ✅ |
| dependency-review | ✅ |
| tests | ✅ |
| validate | ✅ |
| injection-check | ✅ |
| GitGuardian Security Checks | ✅ |

## DeepSource Record

**Passed:** 0  
**Failed:** 0  
**Skipped:** DeepSource: Lua, DeepSource: Apex, DeepSource: Dart, DeepSource: Erlang, DeepSource: Helm, DeepSource: Perl, DeepSource: VB.NET, DeepSource: PowerShell, DeepSource: Objective-C, DeepSource: Groovy, DeepSource: Elixir

## Review Scores

| Dimension | Score | Note |
|---|---|---|
| Correctness | 5/5 | 21 CI check(s) — all passed |
| Consistency | 5/5 | Template complete · ethics 5/5 |
| Scope | 4/5 | 14 file(s) changed |
| Verification | 5/5 | 21 check run(s) completed |
| **Valuation** | **High** | 19/20 |

## Ethics Check

- ✅ Entity agency respected (human, AI, concept — all contributors credited)
- ✅ Free to fork, remix, echo — no hidden ownership
- ✅ `bash tools/scan_lexeme.sh` run — distressed lexemes addressed or intentional
- ✅ No unintended harm surface in tools or scripts
- ✅ Shell inputs validated where applicable

## What Door Does This Open?

When should the older `@claude finalize` be removed for good, leaving `^^^sigillum` and plain `finalize` as the only seals?

## Witnesses

- @Eaprime1 · 202612130610 · sealed at finalize

---
**prima-clock:** 202612130610  
**witnessed:** true — 1 witness, sealed 202612130610 by @Eaprime1  
*🌿 Custos — the shepherd closes the fold · ∰🌿*
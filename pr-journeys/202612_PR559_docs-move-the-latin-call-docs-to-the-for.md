# PR Journey: #559 — docs: move the Latin call docs to the ^^^ form

**Repository:** Eaprime1/custos  
**prima-clock:** 202612130514  
**Branch:** `claude/docs-triple-caret` → `main`  
**Author:** @Eaprime1  
**State:** FINALIZED  

## Intent

Bring the custos Latin docs in line with the `^^^` call form merged in #557, changing only what describes live behaviour.

## What Arrived

- `docs/latin-lexemes.txt` (quick reference): new HOW TO CALL and COMMON CALLS in the `^^^` form, `ultima` as the final pass, `sigillum` under OWNER ONLY (seal still manual), and the custos verbs shown as the `@claude` form their workflows actually read.
- `docs/latin-workflow-v2.md`: a v2.4 section and a header line; the single-caret sections stay as the record, marked superseded.
- `docs/latin-workflow-glossary.md`, `docs/latin-workflow-conversation-seed.md`, `docs/file-review.md`, `.claude/skills/latin-workflow/SKILL.md`: their live-behaviour lines now use `^^^`.

## Resonance

*aligned*

## The Arc

| Event | prima-clock | Actor |
|---|---|---|
| Opened | 202612130431 | @Eaprime1 |
| Finalized | 202612130514 | @Eaprime1 |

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
| custos-speaks | ✅ |
| final-oversight | ⏭ |
| label | ✅ |
| scan | ✅ |
| validate | ✅ |
| scan | ✅ |
| dependency-review | ✅ |
| GitGuardian Security Checks | ✅ |

## DeepSource Record

**Passed:** 0  
**Failed:** 0  
**Skipped:** DeepSource: Lua, DeepSource: Apex, DeepSource: Dart, DeepSource: Erlang, DeepSource: Helm, DeepSource: Perl, DeepSource: VB.NET, DeepSource: PowerShell, DeepSource: Objective-C, DeepSource: Groovy, DeepSource: Elixir

## Review Scores

| Dimension | Score | Note |
|---|---|---|
| Correctness | 5/5 | 20 CI check(s) — all passed |
| Consistency | 5/5 | Template complete · ethics 5/5 |
| Scope | 4/5 | 7 file(s) changed |
| Verification | 5/5 | 20 check run(s) completed |
| **Valuation** | **High** | 19/20 |

## Ethics Check

- ✅ Entity agency respected (human, AI, concept — all contributors credited)
- ✅ Free to fork, remix, echo — no hidden ownership
- ✅ `bash tools/scan_lexeme.sh` run — distressed lexemes addressed or intentional
- ✅ No unintended harm surface in tools or scripts
- ✅ Shell inputs validated where applicable

## What Door Does This Open?

Which words should become the next `^^^` triggers (for example `emenda`), and should `cuncti` survive as a name?

## Witnesses

- @Eaprime1 · 202612130514 · sealed at finalize

---
**prima-clock:** 202612130514  
**witnessed:** true — 1 witness, sealed 202612130514 by @Eaprime1  
*🌿 Custos — the shepherd closes the fold · ∰🌿*
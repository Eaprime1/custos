# PR Journey: #558 — finalize-pr: do not wait on final-oversight at the seal gate

**Repository:** Eaprime1/custos  
**prima-clock:** 202612130515  
**Branch:** `claude/seal-ignores-final-oversight` → `main`  
**Author:** @Eaprime1  
**State:** FINALIZED  

## Intent

Stop the seal from waiting on Final Oversight, so a PR can be sealed again after a commit follows its first seal.

## What Arrived

`finalize-pr.yml` leaves the `final-oversight` check out of the checks its gate counts, the same way it already leaves out its own finalize and readiness checks. On #557 the two waited on each other: the seal adds `shepherds-arch`, which starts Final Oversight, and Final Oversight fails until a seal covers the head. After one late commit, `@claude finalize` was refused twice for "Failing CI: final-oversight".

## Resonance

*unstuck*

## The Arc

| Event | prima-clock | Actor |
|---|---|---|
| Opened | 202612130429 | @Eaprime1 |
| Finalized | 202612130515 | @Eaprime1 |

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
| injection-check | ✅ |
| tests | ✅ |
| dependency-review | ✅ |
| scan | ✅ |
| validate | ✅ |
| scan | ✅ |
| GitGuardian Security Checks | ✅ |

## DeepSource Record

**Passed:** 0  
**Failed:** 0  
**Skipped:** DeepSource: Lua, DeepSource: Apex, DeepSource: Dart, DeepSource: Erlang, DeepSource: Helm, DeepSource: Perl, DeepSource: VB.NET, DeepSource: PowerShell, DeepSource: Objective-C, DeepSource: Groovy, DeepSource: Elixir

## Review Scores

| Dimension | Score | Note |
|---|---|---|
| Correctness | 5/5 | 22 CI check(s) — all passed |
| Consistency | 5/5 | Template complete · ethics 5/5 |
| Scope | 5/5 | 4 file(s) changed |
| Verification | 5/5 | 22 check run(s) completed |
| **Valuation** | **High** | 20/20 |

## Ethics Check

- ✅ Entity agency respected (human, AI, concept — all contributors credited)
- ✅ Free to fork, remix, echo — no hidden ownership
- ✅ `bash tools/scan_lexeme.sh` run — distressed lexemes addressed or intentional
- ✅ No unintended harm surface in tools or scripts
- ✅ Shell inputs validated where applicable

## What Door Does This Open?

Should Final Oversight's "seal covers this head" item also accept a re-seal that follows a records-only commit, or is a re-seal always the answer?

## Witnesses

- @Eaprime1 · 202612130515 · sealed at finalize

---
**prima-clock:** 202612130515  
**witnessed:** true — 1 witness, sealed 202612130515 by @Eaprime1  
*🌿 Custos — the shepherd closes the fold · ∰🌿*
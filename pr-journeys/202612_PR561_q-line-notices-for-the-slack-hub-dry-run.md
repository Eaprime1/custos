# PR Journey: #561 — Q-line notices for the Slack hub (dry run until a webhook is set)

**Repository:** Eaprime1/custos  
**prima-clock:** 202612210937  
**Branch:** `q-line-notice` → `main`  
**Author:** @Eaprime1  
**State:** FINALIZED  

## Intent

Let custos post Q-line notices to #custos in Slack, as the owner chose on 2026-12-19 (repo-first pre-processing, keep the Q-line and placet set).

## What Arrived

Before: there was no way for custos to tell the Slack hub anything; Slack's free plan has no Workflow Builder, so nothing could pre-process a notice inside Slack.

After: a manual (and reusable) workflow, **Custos — Q-line notice**, stamps, numbers and fingerprints a notice and posts it to #custos. Until the repo secret `SLACK_CUSTOS_WEBHOOK` exists, every run is a dry run that writes the notice to the job summary and posts nothing.

How: `tools/q_line.sh` builds the four lines (Q-line, BLUF, REF with SHA-256 for repo files, ASK), escapes Slack mrkdwn, validates every field, refuses any webhook that isn't a Slack incoming-webhook address and never prints it. `tools/test_q_line.sh` has 24 checks and posts nothing. `docs/slack-q-line.md` holds the format, the placet reaction set and the owner's setup steps. `CLAUDE.md` gains two lines naming the tool and its test.

## Resonance

*quiet wire*

## The Arc

| Event | prima-clock | Actor |
|---|---|---|
| Opened | 202612191145 | @Eaprime1 |
| Finalized | 202612210937 | @Eaprime1 |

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
| validate | ✅ |
| dependency-review | ✅ |
| label | ✅ |
| scan | ✅ |
| injection-check | ✅ |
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
| Scope | 4/5 | 6 file(s) changed |
| Verification | 5/5 | 20 check run(s) completed |
| **Valuation** | **High** | 19/20 |

## Ethics Check

- ✅ Entity agency respected (human, AI, concept — all contributors credited)
- ✅ Free to fork, remix, echo — no hidden ownership
- ✅ `bash tools/scan_lexeme.sh` run — distressed lexemes addressed or intentional (clean on the new doc)
- ✅ No unintended harm surface in tools or scripts (no posting without the secret; webhook address never echoed; no `${{ }}` inside `run:`, checked with `tools/check_workflow_injection.py`)
- ✅ Shell inputs validated where applicable

## What Door Does This Open?

Which existing workflows (turn close, Codacy digest, the 75-day sweep) should call this one first?

## Witnesses

- @Eaprime1 · 202612210937 · sealed at finalize

---
**prima-clock:** 202612210937  
**witnessed:** true — 1 witness, sealed 202612210937 by @Eaprime1  
*🌿 Custos — the shepherd closes the fold · ∰🌿*
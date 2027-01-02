# Catena Recensionis: the three-gate review chain (pilot)

**Prima-clock:** 202612311140 (UTC)
**Suit:** ♣️ Club, 1/3 plank. Pilot, dry run until the owner turns it live. Label names are proposals for the lexicon to confirm.
**Built in:** `.github/workflows/review-chain.yml`, `.github/scripts/review-chain.js`, `tools/test_review_chain.js`

## The three gates

| Gate | Name | Asked by | Runs | Result on this head |
|---|---|---|---|---|
| 1 | Recensio | label `recensio` (owner or a navigo) | the paid Claude review; when Claude is out, a substitute navigo | `recensio-facta`, `recensio-emenda`, or `recensio-vicaria` |
| 2 | Judicium Nostrum (Alpha) | label `judicium-nostrum` (the navigo after its own review, or the owner) | the project's own review, as *cuncti*, only when gate 1 passed on this head, checks are green and no thread is open | `alpha` |
| 3 | Omega | label `omega`, owner only | records the owner's sign-off; anyone else's `omega` is taken off | `omega`; the merge stays the owner's |

Every result is bound to one head commit. Any push takes the result labels off, because a review covered the earlier head. The chain keeps one comment on the PR (headed *Catena Recensionis*) with a table of the gates and short notes.

The chain never merges, seals, approves or edits a PR. `^^^probatio`, `^^^sigillum` and the seal path in `finalize-pr.yml` are unchanged.

## Where it sits on the road of a PR

1. Contributor work and `recensio` / `ultima recensio` (unchanged, see `latin-workflow-v2.md`).
2. **Gate 1** when the work is ready for a paid look.
3. Fixes, threads resolved, checks green.
4. **Gate 2**: the navigo asks for the project's review once everything before it is done. Alpha hands the PR to the owner.
5. **Gate 3**: the owner's Omega, then `^^^sigillum` and the merge as today.

## Substitute navigo (gate 1 fallback)

When the Claude review does not finish (usage out, token expired, or the PR changes this workflow), the chain:

1. asks Copilot for a review through GitHub's API, if `COPILOT_REVIEW_TOKEN` exists;
2. otherwise notes that a navigo can review: `@codex review` (ChatGPT Codex), or Gemini Code Assist.

A submitted review from a listed substitute (`REVIEW_CHAIN_SUBSTITUTES`, default the Copilot, Codex and Gemini reviewer bots) on the current head sets `recensio-vicaria`. The bot login names are best known, not all verified.

## Turning it live

| Kind | Name | Needed for |
|---|---|---|
| Variable | `REVIEW_CHAIN_LIVE` = `true` | any paid call; without it the chain runs dry |
| Secret | `CLAUDE_CODE_OAUTH_TOKEN` | gates 1 and 2 (already used by `claude-code-review.yml`) |
| Secret, optional | `COPILOT_REVIEW_TOKEN` | Copilot fallback: fine-grained token, pull requests: write |
| Variable, optional | `REVIEW_CHAIN_ALPHA_ACTORS` | who besides the owner may ask for gate 2 (default `claude[bot]`) |
| Variable, optional | `REVIEW_CHAIN_SUBSTITUTES` | which review authors count as a substitute gate 1 |

## Known limits

- Rules come from the base branch copy of the script. A PR can still change the workflow file itself, which is why Omega stays a person's act.
- Labels set by the workflow's own token start no new runs, so gate 2 never starts by itself: someone asks for it.
- The ask labels (`recensio`, `judicium-nostrum`, `omega`) must exist before they can be picked in GitHub's label menu. The chain creates all seven on the first push to any PR once the workflow is on main; in custos the labels file does the same.
- A substitute's change request counts as `recensio-emenda`, not a pass. Only one gate-1 result label stands at a time, a failing gate 1 withdraws Alpha, and a later project review that does not pass takes `alpha` off. A substitute's review never overwrites Claude's own gate-1 verdict on the same head, unless it is a change request.
- Every run reconciles the result labels against the PR's current head, fetched when it saves the record: a label from an older head comes off, and a label the record backs for the current head stays. A label counts as backed only when the record holds the matching result on that head, not just the head. Every job that writes shares one queue per PR (`queue: max`), so writes run one at a time and no pending request is dropped. A result whose head moved while the review ran is not applied, and `omega` given on a head that has since moved comes off.
- A substitute's pass counts only on a head where gate 1 was asked (the `recensio` label). An unasked change request still counts, because it is the stricter result.
- Gate 2 looks again at checks (check runs and commit statuses), threads and draft state after the project review and before it sets `alpha`. If anything changed, Alpha is withheld. A requested re-review that does not finish takes an earlier `alpha` off.
- While the chain is dry, a substitute's review is noted but sets no label.
- A PR that changes `review-chain.yml` itself skips the paid step at both gates (OIDC blocks it). On such a PR, the project review is the owner's by hand.
- Fork PRs are out of scope: every job skips them, because their token is read-only. An `omega` on a fork PR is not checked, though the merge stays the owner's either way.
- The Claude steps time out before their jobs do, so a long review still ends in a recorded result or a fallback.
- A pass never overwrites a change request on the same head, whoever made it. Only a new head or a fresh Claude review clears it.
- The substitute verdict is read from every review on the current head through the API, not from one event, so a review whose event GitHub dropped from the queue still counts. The cleanup reloads the record just before it saves.
- The pilot does not yet make `alpha` or `omega` a required check, and `finalize-pr.yml` does not read them. That is a later step for the owner to rule on.

---
∰ 20261231114000000 · navigo claude · Catena Recensionis pilot

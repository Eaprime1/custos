# Catena Recensionis — going live in custos

The review chain (custos PR 572) runs dry until the owner turns it on. This page is the custos checklist.
Merge PR 572 first; this go-live branch only adds the switch and this page.

## What the owner does

1. Merge PR 572, so the chain's rules run from main.
2. Check that `CLAUDE_CODE_OAUTH_TOKEN` is current. It worked on 2027-01-02, when the older review ran on PR 572.
3. Set the repository variable `REVIEW_CHAIN_LIVE` to `true` (Settings, Secrets and variables, Actions, Variables).
4. Optional: add `COPILOT_REVIEW_TOKEN` (fine-grained, pull requests: write) for the Copilot fallback.

## What changes when the variable flips

- `claude-code-review.yml` stops running. Ask for the paid review with the `recensio` label instead of `ai-review`.
- Gate 1 and gate 2 call Claude. Gate 3 (`omega`) stays the owner's label.
- The seal path is unchanged: `^^^sigillum`, then the Final Oversight run the owner approves, then the merge.

## To go back

Set `REVIEW_CHAIN_LIVE` to anything else. The chain runs dry again and the older review returns.

---
∰ 20270102112901000 · navigo claude · Catena Recensionis go-live

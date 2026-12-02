---
id: missions/002-post-a-bounty
title: "Post a Sparstone Trial 🃏"
arc: missions
sequence: 2
xp: 150
difficulty: novice
estimated_time: "30m"
requires:
  - missions/001-first-commission
unlocks:
  - missions/003-ai-commissioning
tags:
  - workflow
  - github
  - sparstone-trial
  - open-source
---

## Lore

A Sparstone Trial is different from a mission. A mission says: do this, here is how you will know it is done. A Sparstone Trial says: here is the problem. The Shepherd does not prescribe the path.

The Wanderers live for Sparstone Trials. They arrive without being called, move through the Field, and leave work behind. A Shepherd who knows how to post a good Sparstone Trial can attract the best of them.

The challenge is in the framing. Too tight and the Wanderers will not come — there is no room for craft. Too loose and nothing useful will land. The Shepherd learns this by doing.

## Objective

Post a Sparstone Trial that a contributor you have never met could pick up and complete without a single question.

## Tasks

1. Identify a problem in custos that does not have a known solution — something that needs figuring out, not just executing.
2. Go to GitHub Issues and choose the **Sparstone Trial** template.
3. Write the challenge clearly. Define what success looks like without prescribing how to get there.
4. Add any constraints (what the solution must not do).
5. Fill in the Reward: name the Sparstone (or badge) the first completer earns and the XP rungs everyone who completes it earns. Never a cash amount.
6. Publish the Sparstone Trial.
7. Leave it open. Observe who arrives and how.

## Completion Check

```bash
# Verify a Sparstone Trial issue exists in the open state,
# via the GitHub API, falling back to gh only if curl finds nothing
# Query GitHub API for open issues with the sparstone-trial label (with gh fallback)
if command -v curl >/dev/null 2>&1 && curl -s "https://api.github.com/repos/eaprime1/custos/issues?state=open&labels=sparstone-trial" | grep -q '"name": "sparstone-trial"'; then
  echo "complete"
elif command -v gh >/dev/null 2>&1 && gh issue list --state open --label "sparstone-trial" --limit 1 2>/dev/null | grep -q .; then
  echo "complete"
else
  exit 1
fi
```

## Reward

You have learned the difference between a mission and a Sparstone Trial. The Field now has both doors open. Wanderers can arrive.

## Hints

<details>
<summary>Hint 1</summary>
The best Sparstone Trials come from frustrations. What is something in custos that you wish worked differently but you do not know the best way to fix?
</details>

<details>
<summary>Hint 2</summary>
"What success looks like" is the hardest field to fill. If you can describe done without describing how, you have a real Sparstone Trial.
</details>

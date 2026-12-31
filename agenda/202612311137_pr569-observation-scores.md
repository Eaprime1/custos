# PR 569 observation: the missing Scores

Prima-clock: 202612311137

```text
What:            Final Oversight on #569 found one red line: the observation has no "## Scores" section
Master:          turns/observations/202612311008_pr569_observation.md (on main since e772322)
Lane:            completion
Next step:       owner picks who adds the Scores (observer in a small follow-up PR, or the owner)
Owner:           Eric (the call); the observer (the scores)
Review trigger:  before the first per-repo Repo Standard PR opens
```

## What happened, in order (UTC, 31 Dec 2026)

- 11:16 `^^^sigillum` sealed #569 (head 7610953).
- 11:17:11 the owner approved the waiting Final Oversight run (run 52954855829).
- 11:17:21 #569 merged as e772322, before the oversight report was written.
- 11:20:30 Final Oversight posted its report: five checks green, one red
  ("Observation complete: missing section ## Scores; no score (0 to 3) for M1 to M8"),
  and the advisory note that 4 of 127 path-like names in CLAUDE.md are not in the tree.

The merge came before the report. The thread that merged it recorded the slip in its own
notes; this file records it in the repo. The road in `docs/final-oversight.md` is
seal, then the owner approves the oversight run, then its comment is green, then merge.

## Draft scores, for the observer (Claude's draft, not the observation)

The rubric is `turns/observations/RUBRIC.md`. Oversight scores M1, M3, M4, M5 and M7 itself;
M2, M6 and M8 come from the authors' files. I only filled what I could count tonight.

| # | Measure | Draft | Count behind it |
|---|---|---|---|
| M1 | Checkable | not scored | no sample of claims was re-checked in this pass |
| M2 | Independent | not scored | from the authors' files |
| M3 | Scope held | 3 | 16 files changed, all in the standard and its records (templates 7, docs 3, tools 2, STATE.md, driftwood, pr-journeys, turns): 0 of 16 outside |
| M4 | Live proof | not scored | `certified_ready.sh` ran on custos; it has not yet run in a second repo |
| M5 | Seal order | 1 | order broken (merge 11:17:21, report 11:20:30), now recorded here |
| M6 | Repair rate | not scored | from the authors' files |
| M7 | Drift | 1 | `bash tools/stale_claims.sh` on custos: 4 in CLAUDE.md, 0 in README.md (tool run on one repo) |
| M8 | Surprise | not scored | from the authors' files |

The lowest scores are the work for the next run: M5 (seal order) and M7 (drift).
One of the four stale names, `footer-witness.yml`, lives in hodie, not custos.

## Idea that comes out of it (Claude's)

A guard so a merge cannot run before the oversight report is green: the merge step reads the
`custos-final-oversight` comment for the current head and stops if any line is red or the
comment is missing. That turns tonight's slip into a rule the workflow keeps, not one a navigo
has to remember. It touches watched workflow paths, so it waits for the owner's word.

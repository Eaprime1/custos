# Repo Standard

Prima-clock: 202612270936 · owner's ask, 20261227 overnight batch · status: draft until sealed

One standard every Eaprime1 repo carries, so a mass update can run with as
few owner steps as possible while keeping the normal road. Templates live in
`templates/repo-standard/`; the check is `tools/certified_ready.sh`; today's
survey is in `docs/repo-survey/`.

## 1. Files every repo carries

| File | Why | Template |
|---|---|---|
| `README.md` | what the repo is | (exists almost everywhere) |
| `LICENSE.md` | free to fork, with terms | repo-specific, owner's choice |
| `SECURITY.md` | how to report privately, what we do | `SECURITY.md` |
| `.gitignore` | keeps local and secret files out | per language |
| `.github/CODEOWNERS` | `* @eaprime1`, so a PR opened by anyone else asks the owner to review | one line |
| `.github/PULL_REQUEST_TEMPLATE.md` | Intent / What Arrived / Resonance + the Latin footer | custos template + `PR-FOOTER.md` |
| `.github/dependabot.yml` | keeps SHA pins current, one grouped PR a week | `dependabot.yml` |
| `STATE.md` | this repo's own State of the Project | `STATE.md` |
| `driftwood/README.md` | standard landing place for anything out of scope | `driftwood/README.md` |

custos holds the rollup: `docs/state-of-the-project.md`, one line per repo,
built from each repo's `STATE.md`.

## 2. Security standard

The Nov 10-20 leak was found by an outsider, not by us. Everything here aims
at catching that kind of thing ourselves, and at keeping any one leak small.

**In the files (navigo does these in each repo's PR):**

1. A `permissions:` block on every workflow (top or job level), as narrow as it can be.
2. Every action pinned to a full commit SHA, Dependabot updating the pins.
3. No secret in `echo`/`printf`/`cat`, no `set -x`, no step debug, in a job that holds secrets.
4. No `pull_request_target` job that checks out PR code while secrets are present.
5. Untrusted `${{ github.* }}` text goes through `env:`, never straight into `run:` (`tools/check_workflow_injection.py`).
6. Remove starter workflows that reference services the repo doesn't use (their secrets don't exist and they only add noise).
7. One secret name for Claude: `CLAUDE_CODE_OAUTH_TOKEN`. Repos using `CLAUDE_OAUTH_KEY_PRIMA` switch over.
8. `bash tools/certified_ready.sh` shows no secrets and no workflow warnings.

**In GitHub settings (owner's yes, owner's clicks or one script he runs):**

9. Secret scanning and push protection on (free on public repos).
10. Private vulnerability reporting on, so `SECURITY.md`'s link works.
11. Actions limited to GitHub-made, verified, and SHA-pinned actions.
12. A monthly look at installed GitHub Apps and their repo access (the leak came through an app).

**Tokens:** see part 5.

## 3. The PR road (usual way, not a rule)

Every PR description ends with the footer in `templates/repo-standard/PR-FOOTER.md`:
the road and the bare meaning of each word (`sigillum - seal`). Nobody has to
look a word up mid-review.

1. Navigo opens a **draft** PR with a `REVIEW.md`-style file review in the description.
2. Navigo moves it to **ready for review** when checks pass, and assigns the owner. (Navigo PRs open under the owner's account, and GitHub never asks an author to review their own PR, so CODEOWNERS can't list him on these; the assignment does.)
3. Navigo comments that it is ready to merge.
4. Owner reads what the file review points at, and replies `^^^sigillum` (the seal).
5. Navigo merges.

GitHub's "Viewed" box is the owner's own reading aid; it isn't a review and
nobody else can tick it for him. The seal comment is the record.

### File review (on every PR)

Written by the navigo, per `templates/repo-standard/REVIEW.md`, in four parts:
what's worth the owner's eyes; what each `.sh` / `.yml` actually does, in one
sentence; what is tracking only and reads as expected; decisions waiting.

## 4. Branches: legacy review before delete (what lexicon did)

Before any branch goes, the repo gets a legacy review (lexicon PR 12 is the
model): every PR and branch, whether its content is already on main, ideas or
missed steps worth keeping, and a safe-to-delete list. It lands as a PR using
`templates/repo-standard/LEGACY-REVIEW.md`. After the seal and merge, the
owner deletes the listed branches (the GitHub proxy here can't), or runs one
generated `git push --delete` line per repo.

This sits alongside `docs/stale-branch-closure.md`: the legacy review is the
bulk, one-PR-per-repo form; closure notes stay for a single branch.

## 5. Claude tokens, one per repo

Ten repos run Claude in their workflows. Each gets its own token
(`claude setup-token`, run by the owner), stored only as that repo's
`CLAUDE_CODE_OAUTH_TOKEN` secret.

- If one leaks, revoke one; the other nine keep working.
- A private ledger (never in a repo) records repo, date made, and date to replace.
- Repos with no Claude workflow get no token.
- Per-token usage numbers: not confirmed that Anthropic shows these per OAuth
  token. Separate Console API keys can be told apart in the Console. Treat
  metrics as a hope until checked.

## 6. Certified ready

A repo, project or export folder is **certified ready** when
`bash tools/certified_ready.sh <repo>` reports nothing missing, no workflow
warnings and no secrets, and its legacy review is merged.

For conversations, projects and Drive exports, the same tool with
`--content <folder>` scans any folder of exported text for secret patterns.
It prints the file, line and kind, never the value.

## 7. Forks

Forks get nothing added: added files make syncing with upstream harder. A
fork we keep gets one line in `docs/repo-survey/` saying why. A fork we drop
gets an add-back note there first (name, what it was, upstream, dates), then
the owner deletes it.

## 8. Driftwood

Every repo has `driftwood/`. Anything out of scope lands there, one file per
piece. A routine reads every repo's driftwood and carries pieces home. Woodstock (what
someone brings back from going out past the scope, such as fetching an image and
returning with a story arc) lands in the same place, marked `woodstock` in its
file name. The name `myrtlewood` (the myrtle drift) is the owner's call.

---

**The road** (usual way, not a rule)

`prima` orient, no changes → `recensio` review and fix → `probatio` check before the seal → `sigillum` seal → merge

- **prima** - orient, no changes
- **recensio** - review and fix
- **probatio** - check before the seal (owner calls it)
- **emenda** - repair what was flagged
- **judicium** - stop for a decision
- **ultima** - final pass, no new scope
- **sigillum** - seal (owner only)

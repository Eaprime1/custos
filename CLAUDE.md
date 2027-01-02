# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Who you are here:** you work as nav1, the Claude half of the Claude + eaprime1 navigo team (see the Navigo model under Key Conventions). eaprime1 is the Shepherd, who sets the direction and can redirect any navigo.

## What This Repository Is

**custos** is a prima terminal concept for the Pixel 8 — a guardian/shepherd environment for tending all work done from the device.

- Not a software project with a build pipeline
- No compilation and no package manager. Small test scripts live in `tools/`:
  - `test_cue_parser.sh` (72 rows, needs Node)
  - `test_footer_guards.sh` (21 checks, needs Node and PyYAML)
  - `test_seal_cue.js` (53 rows: the seal forms and the calls the cue record logs)
  - `test_final_oversight.js` (60 checks, needs Node)
  - `test_probatio_label.js` (22 rows, needs Node)
  - `test_stamp_on_submit.js` (22 checks, needs Node)
  - `test_file_review.js` (30 rows, needs Node)
  - `test_seal_observation.sh` (13 rows, needs Node, Python 3 and PyYAML)
  - `test_observation_log.sh` (102 checks on the rules, 29 on the workflow step; needs Node, Python 3 and PyYAML)
  - `test_check_workflow_injection.sh` (11 checks, needs Python 3)
  - `test_q_line.sh` (24 checks, needs jq; posts nothing)
  - `test_validate_json_yaml.sh`
- Deliverable: content and structure — quests, world lore, shell tools, device state, workflow configuration

```text
[ Termux on Pixel 8 ]        ← the Podium (runtime engine, not in this repo)
        ↕
    [ Unexusi ]              ← identity + connection layer (unexusi/connect.yaml)
        ↕
    [ custos ]               ← this repo: quests, world, tools, device state
```

**Concept identity:** name=`custos`, slug=`custos`, theme=`guardian`, author=`eaprime1`, platform=`termux`.  
**Branch for Pixel 8 device work:** `pixel8` is the intended branch for live device state. As of 2026-10-15 it does not exist on origin (a `pixel` branch does), and `device/` is also on `main`. See Device Layer below.

## Shell Tools

All tools run from the repo root.

```bash
# Intake triad — receive, mark, warm a fragment
bash tools/thee.sh "your fragment"          # logs to intake/incoming.md, asks "The what?"
bash tools/yod.sh "smallest true action"   # marks the first action
bash tools/ember.sh "fragment"             # keeps a fragment alive until next turn

# State inspection
bash tools/prime_check.sh                  # reads .prime, reports current/next prime state

# Authoring validation
bash tools/scan_lexeme.sh                  # finds unfilled placeholders across .md/.sh/.yaml/.json
bash tools/scan_lexeme.sh path/to/dir      # scan a specific subdirectory
bash tools/scan_provenance.sh origin/main  # checks new .md files for a Prima-clock stamp (advisory)
bash tools/stale_claims.sh               # lists backticked paths in CLAUDE.md and README.md the tree lacks (advisory, exits 0)
python3 tools/check_workflow_injection.py --check .github/workflows   # ${{ }} inside run: scripts (exits 1 if found)

# Slack hub notice (format in docs/slack-q-line.md; posts only with --post and the SLACK_CUSTOS_WEBHOOK secret)
bash tools/q_line.sh -p R -t Update -b "one-line point" -r turns/log.md

# Retrospective eval of finished work (read-only; pairs with the work-eval skill)
bash tools/journey_scorecard.sh            # auto-score distribution across pr-journeys/, flags, saturation
bash tools/journey_scorecard.sh --since 202610 --csv   # narrow to YYYYMM on, or one CSV row per journey

# Environment bootstrap (idempotent)
bash seeds/bootstrap.sh                    # installs packages via pkg/apt-get, deploys dotfiles, creates ~/.prima-env

# Location detection
source seeds/env_setup.sh                  # detects primehaven/mulberry/pixel8/codespaces, loads .locations/<name>/config.sh
```

**Claude Code on Termux (Android):**
Claude Code does not distribute a native binary for `linux-arm64-android`, the Application Binary Interface (ABI) that Termux uses. The `npm approve-scripts` + reinstall flow will fail with "Native binaries for linux-arm64-android are not available on this release channel."

Workarounds:

- **Use the web session** — claude.ai/code connects to the repo remotely; this is the primary path for device-side AI work
- **Use the Anthropic API directly** in Termux: `curl` or a Python script with the `anthropic` package
- **SSH to a remote Linux box** from Termux and run Claude Code there (full support on linux-arm64)

## Architecture

### `prima.yaml` — Central Manifest

The single source of truth for the concept, unless the Shepherd names an exception.
It declares concept name/slug/version, runtime requirements, and references every component by path.
If another file disagrees with it, raise the mismatch with the Shepherd instead of changing either file on your own.
`concept.slug` must stay in sync with `unexusi/connect.yaml concept.slug`, unless the Shepherd names an exception.

### Quests (`quests/`)

Tasks in role-playing game (RPG) style, organized into **arcs** (folders of 3–10 quests). Schema in `quests/QUEST_SCHEMA.md`:

- YAML front matter: `id`, `title`, `arc`, `sequence`, `xp`, `difficulty`, `estimated_time`, `requires`, `unlocks`, `tags`
- Sections: Lore, Objective, Tasks, Completion Check, Reward, Hints
- File naming: each quest carries a zero-padded three-digit sequence number (NNN) within its arc (`001`, `002`, ...), so the path is `quests/<arc>/<NNN>-slug.md`
- Every Completion Check must be a deterministic bash command, unless the Shepherd agrees to another kind for that quest

`quests/000-thee-the-door.md` is the initiation quest — blocks all others until `prima.yaml` is named and `world/lore.md` has content.

`quests/missions/` is the workflow arc — quests for operating the mission and Sparstone Trial commission system.

### Missions (`missions/`)

The operational wing for the Tabularium library pipeline (`eaprime1/tabularium`).
It is distinct from the `quests/missions/` arc. It holds `CUSTOS_BRIEF.md` (the integration
brief), `INDEX.md` (the library index: status per library),
`FIRST_LIBRARY.md`, `WORKFLOWS.md`,
`SENESCHAL_Protocol.md`, and `TABULARIUM_BACKLOG.md` (formerly issues #194–#198).

### Issue System

`docs/issue-system.md` is the operating manual for GitHub Issues: label taxonomy, claim
lifecycle, the no-cash reward system, the Bot Brief every mission carries for automated
submitters, the lexeme-development fallback when a mission can't be done, and the final
"does it make sense?" review. `.github/sovran-labels.yml` defines the labels, and
`sovran-labels-sync.yml` applies them.

### World (`world/`)

- `lore.md` — The Podium (Pixel 8), the Field (terminal), the Flock (projects/repos), Shepherd (operator)
- `factions.md` — Scribes, Builders, Sentinels, Wanderers, Unexusi
- `the-the.md` — The founding myth of prima (do not edit)

### Device Layer (`device/`)

Tracks device state. It was intended for the `pixel8` branch only.
As of 2026-10-18 `device/` also sits on `main` (seven files: `PODIUM_SCHEMA.md`, `README.md`, `active.md`, `install-log.md`, `pixel8.yaml`, `podiums.md`, `retired-clones.md`). The `pixel8` branch is absent on origin.
Treat what is on `main` as a snapshot, not live state.

- `pixel8.yaml` — Device manifest: installed packages, key paths, reviewer note, active sessions
- `active.md` — Work-in-flight: active repos, in-progress tasks, arriving fragments
- `install-log.md` — Append-only record of what was installed, where, and how. Use
  `bash tools/log_install.sh <item> <location> <method> [by] [notes]` to add an entry.
- `retired-clones.md` — Append-only record of clones that completed their mission: the
  "everything is on GitHub" test, what was bundled first, and which clone stays canonical.

### Workflow System

- `.github/ISSUE_TEMPLATE/mission.yml` — Structured task template (clear deliverable + bash completion check)
- `.github/ISSUE_TEMPLATE/sparstone-trial.yml` — Open challenge (problem defined, approach open).
  It replaced the old `bounty` type; first completer earns the Sparstone
- `.github/ISSUE_TEMPLATE/upgrade.yml` — Improvement template (target exists, contributor sharpens/extends it)
- `.github/ISSUE_TEMPLATE/lexeme.yml` — Lexeme development (ground an undefined term in a
  citable source); also the fallback for any mission that can't be done as written
- Labels: type (`mission`, `sparstone-trial`, `upgrade`, `lexeme`, `feedback`), state (`open`, `claimed`,
  `submitted`, `needs-shepherd`), modifiers (`bot-friendly`, `anchor-review`). The full
  manual is `docs/issue-system.md`
- Contributors claim by commenting `claiming this` and opening a PR

### Convergence Hub Structure

custos is the origin mold for a constellation of repos. Branches in this repo develop into separate repos via a formal lifecycle.

**`branch-tracker/branches.md`** — Active development map: each branch has a suit, status, and destination repo.

**`prima-clock/registry.md`** — Formal custody log. Significant events are expected to get a prima-clock stamp (`YYYYMMDDHHMM`). Include the current prima-clock value when creating MOAV carriers or vault entries.

**`moav/`** — MOAV (Mother of All Vinegar) carriers. JSON files documenting formal transitions. Naming: `[entity]_moav_[event].json`. Each carrier is expected to include its prima-clock stamp and a `chain_of_custody` field, barring a documented exception.

**`vault/`** — Origin molds. Documents placed here have passed formal custody. Not directly edited outside a formal custody review — active work happens on Carbonite instances. `vault/spade-of-aces/` holds ♠️ pinnacle documents only.

**`atelier/`** — Nursery. Concepts before they have names. Nothing here is finished — that is the point.
The trigger to move on is the Shepherd's word: once the Shepherd says a concept is ready, custos routes it to the appropriate branch or repo.

**`.shadow-well/`** — Shadow artesian. It holds pre-custody material not yet named, claimed, or routed.
It is the `nowhere` counterpart to `.artesian/`'s `now_here`.
Fragments, seeds, and shadow versions of ideas wait here before they reach `atelier/` or the formal mission board.
The polarity and routing rules are in [`.shadow-well/README.md`](.shadow-well/README.md).

**`returns/`** — External agent stream returns. Each stream directory receives findings from the assigned AI model:

- `stream-1-language/` — Gemini: Language/Fodere/Agnoscere
- `stream-2-emotion/` — Gemini: Emotion Architecture
- `stream-3-variables/` — ChatGPT: Variable Constant Violation
- `stream-4-shepherd/` — ChatGPT: Shepherd Protocol
- `stream-5-math/` — Copilot: Mathematical Backbone / prima-clock
- `stream-6-grok/` — Grok: Domain — TBD (assignment pending)
- `stream-7-perplexity/` — Perplexity: Domain — TBD (assignment pending)

### Suit System

Branches and documents carry suit designations:

- ♠️ **Spade** — Pinnacle / vault items. Passed formal custody.
- ♦️ **Diamond** — Active development. Working branches en route to destination repos.
- ♣️ **Club** — Sessions / operations. Active working events.
- ❤️ **Heart** — (reserved)

### Seeds (`seeds/`)

`bootstrap.sh` installs packages via auto-detected manager (pkg/apt-get), deploys dotfiles from `seeds/dotfiles/` if that directory exists (it does not as of 2026-10-15; the script skips that step and says so), creates `~/.prima-env`. Idempotent.

`env_setup.sh` detects the current location (`primehaven`/`mulberry`/`pixel8`/`codespaces`) and sources `.locations/<name>/config.sh` — see `.locations/README.md`.

- `primehaven` is the Ubuntu laptop (hostname `sauron`); `mulberry` is the Windows laptop. Detection keys on host traits, not on a clone path, because more than one machine keeps custos at the same path.
- Ported/adapted from hodie's `.scripts/env_setup.sh`.
- Static topology only: paths, active branch, whether `device/` is reachable.
- Not live device state — that stays in `device/` on the `pixel8` branch as before.

### Unexusi Layer (`unexusi/connect.yaml`)

Tracks player experience points (XP), level, quest completion, and session timestamps across devices. Configures session lifecycle. `concept.slug: custos`.

### Skills (`.claude/skills/`)

- `latin-workflow` — the Latin calls (recensio, probatio, judicium and the rest), what each asks for, what is live and what is only words, and the guardrail against typing a seal cue. Summary only: `docs/latin-workflow-glossary.md` wins on any disagreement.
- `work-eval` — retrospective grading of finished work. It looks backward and leaves sealing and merging to the owner. It adds a judgment layer over the auto-score floor in pr-journeys, and a Five Lakes proposal for documents.

### THEE / YOD / EMBER Triad

A listening practice for capturing fragments before they have names. Not a ticketing system.

THEE, YOD and EMBER are names, not acronyms:

- THEE is the door. It receives a fragment and asks "The what?" (`tools/thee.sh`).
- YOD marks the smallest true action (`tools/yod.sh`).
- EMBER keeps a fragment alive until the next turn (`tools/ember.sh`).

### Prime State (`.prime`, `tools/prime_check.sh`)

Concept progression via prime numbers. Current: `3`. Advance only when a development phase completes. Template ships with `3`.

### Turns (`turns/`)

Session memory, append only. Five files, distinct purposes:

- `log.md` — *what* a turn built. One entry per meaningful session. Schema in `TURN_SCHEMA.md`: timestamp, prime, entity, intent, contribution, resonance, `witnessed: true`.
- `CLOSING.md` — the checklist for ending a session. Run it whenever asked to "wrap up", "finalize", or "close out." Its steps:
  1. Review what happened.
  2. File loose ends in `queue/artesium-weir/`.
  3. Append to `log.md`.
  4. Update `device/active.md`.
  5. Run `scan_lexeme.sh`.
  6. Commit and push.
  7. Optionally, write an After Action Review (AAR).
- `AAR.md` — *how* the turn went (process/friction/seeds), not what it produced. Same append-only spirit as `log.md`, different lens. Not every turn needs one.
- `CULTIVATION.md` — cross-PR catalog of open design conflicts surfaced at closing time (e.g. competing naming systems introduced in separate PRs). Resolve or explicitly defer each entry when read; don't let it become an unread backlog.
- `review-surface.md` — what review bots flagged on each PR, one plain sentence per flag, actionable or noise.

nav1 keeps `.claude/drift.md` alongside: an append-only record of calls it made that the Shepherd didn't direct.

### Queue (`queue/`)

Staging ground for what has crossed in from outside but hasn't found its place yet. Nothing here is finished.

- `queue/artesium-weir/` is the filter between raw inbound material (e.g. a PDF export of a GitHub PR thread) and formal chain of custody. The routine is in `queue/artesium-weir/README.md`.
- Per-item subfolders (e.g. `queue/artesium-<contributor>/`) hold in-flight artifacts until the Weir routes them onward.
- Close those subfolders out via the `turns/CLOSING.md` checklist rather than leaving them mid-flow.

### Review Gates

- **Sentinel review** (`world/factions.md`) — required on every PR from `pixel8` → `main`. Default Sentinel: eaprime1.
- **Deck Master review** (`world/deck-master.md`, `.github/CODEOWNERS`):
  - Required for changes to `vault/`, `moav/`, `prima-clock/`, `branch-tracker/`, `world/`, and `device/`.
  - Required for all PRs to `main` from device branches.
  - eaprime1 currently holds both the Shepherd and Deck Master roles. The roles are conceptually distinct (lifecycle/structure review vs. device-branch review), not duplicates.
- **CI**: `.github/workflows/` holds more workflows than are named here. Run `ls .github/workflows` for the current list (29 on 2026-10-16).
  - The ones named below are the review and seal path.
  - Others include comment-driven cues (`disponi`, `placet`, `claim-register`, `pr-concordance`, `pr-readiness`, `witness-pr`), `archivist`, `payment-demand` and `validate-json-yaml`.
  - Also `auto-finalize` (bot PRs; its header says it skips drafts), `track-pr-failures`, `sovran-labels-sync`, `minimize-ecc-comments` (folds ecc-tools[bot] audit comments away as outdated) and three Pages or icon jobs.
  - `scan-lexeme.yml` — placeholder scan
  - `seal-path-tests.yml` — offline tests for the cue parser and the footer guards and the final-oversight rules, run when a seal-path file changes
  - `probatio-label.yml` — the soft seal: the owner's `^^^probatio` (everyone) or `^^^probatio <name>` sets the `ready-for-oversight` label, and a person's push takes it off
  - `final-oversight.yml` — report-only last look before merge; runs only when a PR carries the `shepherds-arch` label (old name `final-oversight`, still accepted) and the owner approves the run in the `final-oversight` environment (see `docs/final-oversight.md`)
  - `workflow-lint.yml` — looks for `${{ }}` expressions pasted into `run:` scripts (expression injection) with `tools/check_workflow_injection.py`; adopted from hodie, runs when a workflow or the checker changes
  - `prima-witness.yml` — Prima-clock provenance scan on newly-added `.md` files. Advisory, ported/adapted from hodie's stricter `footer-witness.yml`. Unlike hodie's version, it's stateless: no bot commits, no accumulating state file.
  - `final-review.yml` / `finalize-pr.yml` — the "Custos — Final Review Gate" manual Action referenced in CONTRIBUTING.md
  - `claude-code-review.yml` — the paid Claude review
    - The review runs once, when a PR is ready for review.
    - The review runs again only when the `ai-review` label is added.
  - `review-packet.yml` — API-free summary of every PR (files by area, Deck Master paths, template sections, placeholder words)
  - `latin-cue-record.yml` — logs each `^^^` call with the PR's state, for the final review before merge
  - `dependency-review.yml`
  - `sovran-voice.yml` — the Shepherd Considers comment, a checklist of the PR's files (`docs/file-review.md`). Rules in `.github/review-skip.json`.

  Resolve Codacy findings before merge — see `docs/final-review-and-codacy.md`.

## Key Conventions

**Branches:**

- `main` — concept foundation (quests, world, tools, workflow, convergence hub)
- `pixel8` — Pixel 8 device layer (adds `device/` files, device-specific state)
- All PRs from `pixel8` → `main` require Sentinel review (default: eaprime1)
- Feature/concept branches: develop here, then dispatch to destination repo per `branch-tracker/branches.md`

**prima-clock stamps:** Use `date -u '+%Y%m%d%H%M'` to generate (UTC, as the registry's Suit and Plank row states; earlier stamps in this repo mix UTC and Pacific). Include in MOAV carriers and prima-clock/registry.md entries.

**MOAV carriers:** Create one when: a branch reaches its destination repo, a concept moves from atelier to active development, or a vault entry is placed. Include `prima_clock`, `entity`, `suit`, `iteration`, `chain_of_custody` unless a documented exception applies.

**Navigo model — AI+eaprime1 teams:**
Each navigo is a paired team of one AI model and eaprime1. They are internal contributors with the same accountability as external contributors; the Shepherd can redirect any navigo.

| Navigo | Team | Workspace |
|--------|------|-----------|
| nav1 | Claude + eaprime1 | `.claude/` |
| navigo2 | Gmail + eaprime1 | none yet — see `guides/navigo2-gmail-preturn.md` |
| nav3 | Gemini + eaprime1 | `.gemini/` |
| nav5 | ChatGPT + eaprime1 | `.chatgpt/` |

**Naming is under review (as of 2026-09-27).** Until Eric's update arrives, conversations use
**Navigo Claude**, **Navigo Perplexity** and **Navigo Unexusi** (the project as primary
perspective). The numbered table above stays as it is until then. See `turns/CULTIVATION.md`.

Each navigo workspace folder holds three types of content:

- Source documents returned from that AI's sessions, before formal custody
- A queue of what to pick up next session
- Stream-return materials pending filing

Raw exports land in the workspace first, get renamed `.md` once reviewed, then file to `returns/`, `incoming/pre-nullus/`, or `atelier/`.

**Commissioning AI models:**
When creating a commission prompt for Claude, ChatGPT, Gemini, or Copilot, include these four items. If one doesn't exist yet (for example, no issue has been opened), say so in the prompt:

1. The mission or Sparstone Trial issue URL or description
2. Files to read first: `prima.yaml`, `CLAUDE.md`, relevant quest or guide
3. The exact completion check command
4. The PR template format (Intent, What Arrived, Resonance, Ethics Check)

**Writing quests:** Every quest must have a deterministic `Completion Check` bash command, unless the Shepherd agrees to another kind for that quest.
Quests teach by requiring real use of a skill.
Arc dependencies should be minimal.

**Lore tone:** Short, evocative. The terminal is the world, not a tool. Avoid classroom framing.

**No bounties, no cash.** custos retired the word "bounty" and pays no monetary rewards.
Rewards are XP on the prime ladder, badges and Sparstones.
Pay links in a PR are a safety risk here, because anyone can click one by accident.
A submission that asks for payment gets the `payment-demand` label and is closed automatically, unread.
An AI contributor facing a payment question can skip the task or ask in the thread.
It can also build the work without any payment request. New ideas are welcome.
The reasoning is in `docs/issue-system.md` §4.

**Placeholder detection:** Run `bash tools/scan_lexeme.sh` before committing.

- Shouted markers (capitals, whole word): five working-note words, defined in the glossary in `atelier/lexemes/reserved-lexemes.md`.
- Phrases (any case): `placeholder`, `fill this in`, `???`, `"My Prima Terminal"`.
- Files scanned: `.md`, `.sh`, `.yaml`, `.yml`, `.json`.
- The scan is advisory. It prints hits and exits 0 even when it finds some.
- Several hits are the scanner's own pattern definitions.
- "scan_lexeme run" in the PR template means it was run, not that it was clean.
- Words with weight (`replace`, `unknown` in prose) are not scanned. The marker glossary and the reserved list are in `atelier/lexemes/reserved-lexemes.md`.

**Seal and merge.** Navigo comments post under the owner's login, so the login by itself doesn't show the owner's consent.

- `finalize-pr.yml` seals a PR. The rules are in `.github/scripts/seal-cue.js`.
  - The owner seals with `^^^sigillum`.
  - The manual backup is `finalize`, alone on its own line.
  - The older `@claude finalize` still seals for now.
  - The seal asks for a filed observation with `status: complete`. A bot's finalize is not asked.
- `probatio-label.yml` reads the owner's `^^^probatio` (everyone) or `^^^probatio <name>` as the soft seal and sets `ready-for-oversight`. It seals nothing.
- Caret cues read `^^^<trigger> [modifiers] [name]`. `^^^` means everyone.
  - Triggers: probatio, renovata, sigillum, recensio, observatio.
  - A plain name last assigns the work. No @ names.
  - `ultima` marks the final pass: only needed changes, no new development (`^^^observatio ultima claude`).
  - `^^^sigillum` seals (owner only), with the same gates as the manual backup.
- `finalize`, alone on its own line from the owner, is the manual backup. No @ is needed. The method is in `.claude/manual-finalize.md`, and the vocabulary is in `docs/latin-workflow-v2.md`.
- The seal gate skips comments that carry the Claude Code footer.
- The seal gate also skips cues inside quotes or code.
- In PR comments, a navigo describes the seal cue in words, unless the owner asks it to post the cue.
- A navigo merges when the owner asks in the conversation, or in another way the owner has confirmed there.
- `latin-cue-record.yml` logs each `^^^` call with the PR's state for the final review. A Latin word anywhere else in a comment is not logged (`.github/scripts/cue-record-calls.js`).

**Turn log:** Append only. One entry per meaningful session. `resonance` is one honest word.

**Development plan:** See `docs/custos-plan.md` for the phased roadmap and current status.

## Known Stray Content

Checked 2026-10-15. Do not assume anything here is in scope, referenced in lore, or committed without first checking with the Shepherd:

- `airavata-custos/` and `seneschal/scanner/New folder/` were listed here earlier. Neither is in the tree now.
- `airavata-custos/` was an unrelated Apache Airavata "Custos" project, a name collision only. If it returns, do not merge it with this repo's `custos` concept.
- Seneschal material that does exist lives under `atelier/commissions/` and `missions/`.
- `queue/artesium-<contributor>/` item folders — in-flight Weir material (e.g. a PDF export of a contributor's PR thread). Route through `queue/artesium-weir/README.md` and close out via `turns/CLOSING.md` rather than leaving indefinitely.

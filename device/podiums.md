# Podiums

<!-- append only — never edit past entries except status/notes -->
<!-- schema: device/PODIUM_SCHEMA.md -->

The registry of known podiums — places custos work happens from. Each entry
is an anchor: a `podium_id` that turns, carriers, and install-log entries can
reference to say *where* and *under which profile* a piece of work happened.

This is a living form. Give a location and we add an entry.

## Log

---
podium_id:       pixel8
name:            "Pixel 8 (Termux)"
type:            device
platform:        termux
profile:         ""
parent:          ""
conversation_id: ""
role:            "Primary device Podium for custos — see device/pixel8.yaml"
status:          active
notes:           Android 14 (API 34). Repo at ~/pixel8/custos. Branch
                 `pixel8` is its book of record; live device state tracked
                 in device/pixel8.yaml.
---

---
podium_id:       mulberry
name:            "Mulberry (Windows laptop)"
type:            device
platform:        windows
profile:         ""
parent:          ""
conversation_id: ""
role:            "Shepherd's Windows laptop — source of the artesian queue (queue/artesian/)"
status:          active
notes:           Path convention seen so far: `C:\Users\eapri\mulberry\queue\artesian\`.
                 Candidate Cygwin podium — see seep-artois/cygwin-installation.md
                 for the setup carrier if this becomes a bash-capable podium.
---

---
podium_id:       custos-web-jolly-bohr
name:            "Claude Code on the web — custos"
type:            conversation
platform:        claude-code-web
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: "session_019HdoPhLhafD5Tr5G3ywNax"
role:            "This session's work surface for custos — branch claude/jolly-bohr-dgjrs1"
status:          active
notes:           Runs in an ephemeral remote container — no persistent
                 filesystem between sessions. GitHub access scoped to
                 eaprime1/custos via MCP. Distinct from pixel8/mulberry:
                 device-less, but still a podium of record for the work it does.
---

---
podium_id:       custos-web-pre-nullus
name:            "Claude Code on the web — custos"
type:            conversation
platform:        claude-code-web
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: "session_01N9rgN8W3W93TEFMQ3CkP4t"
role:            "PR #43 review/finalize cycle, then PR #45 turn-closing cycle — branch claude/pre-nullus-review-bv7ova"
status:          dormant
notes:           Subscribed to PR #43 webhook activity end to end: resolved
                 three Gemini Code Assist suggestions, answered the owner's
                 status question, watched the owner merge once approved, and
                 surfaced a real bug in finalize-pr.yml (issue_comment trigger
                 never fires — filed as issue #44). Then closed its own turn
                 in PR #45 — fixed a Gemini-flagged trailing newline on
                 prima-clock/registry.md, merged on the owner's go-ahead
                 (`841827b`), unsubscribed clean. Ephemeral remote container,
                 same constraints as custos-web-jolly-bohr.
---

---
podium_id:       mulberry-vscode-navigo
name:            "Claude Code in VSCode — custos (Mulberry)"
type:            conversation
platform:        vscode
profile:         "Claude platform (eaprime@gmail.com)"
parent:          mulberry
conversation_id: ""
role:            "Sixth blackjack-event session — PR #133/#134 review,
                 partner-perspective journey, first state-of-custos
                 document. Shepherd's own naming for this conversation:
                 nav1 (eaprime1) + nav2 (Claude), navigo perspective."
status:          active
notes:           Persistent local filesystem (unlike the ephemeral
                 custos-web-* podiums) — full repo access on the Mulberry
                 device, not a remote container.
---

---
podium_id:       custos-web-youthful-goldberg
name:            "Claude Code on the web — custos"
type:            conversation
platform:        claude-code-web
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: "session_019jhH4S2WRd8Egk3sNmUkgN"
role:            "Fixed issue #44 (invalid secrets reference in job-level if: conditions) and watched PR #73 through to a close — branch claude/youthful-goldberg-3ank89"
status:          dormant
notes:           Subscribed to PR #73 webhook activity: diagnosed two
                 recurring `claude-review` CI failures as the same benign,
                 self-resolving GitHub Actions workflow-validation quirk
                 (PR modifies claude-code-review.yml itself, so its content
                 legitimately differs from main until merge); removed stray
                 "Underwriters Laboratories" reference flagged by Codacy in
                 atelier/testing-lab.md; watched DeepSource converge to
                 Grade A across two commit ranges. Ephemeral remote
                 container, same constraints as custos-web-jolly-bohr.
---

---
podium_id:       pixel8a-unexusi
name:            "Pixel 8a (Termux + PRoot Debian)"
type:            device
platform:        termux
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: ""
role:            "Pinnacle non-repo working device — clones repos fresh into
                 ~/unexusi/ (Termux home, reachable from PRoot at
                 /data/data/com.termux/files/home/unexusi/) rather than
                 working against scattered prior clones. First work: ported
                 custos's .claude config and full .github governance
                 pipeline onto eaprime1/pixelator, then triaged and closed
                 10 stale pixelator branches (5 deleted, 5 resurrected as
                 PRs #6-#10, all merged)."
status:          active
notes:           Debian GNU/Linux 13 (Trixie), aarch64, glibc 2.43 patched
                 in for Antigravity CLI. Distinct from the `pixel8` podium
                 above — different clone path (~/unexusi vs ~/pixel8),
                 fresh PRoot environment. custos cloned at
                 ~/unexusi/custos; pixelator at ~/unexusi/pixelator.
---

---
podium_id:       custos-web-trusting-faraday
name:            "Claude Code on the web — Act II constellation"
type:            conversation
platform:        claude-code-web
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: "session_01XVihLtjp6k5TStKRVFcQsD"
role:            "Act II setup session (nav1). Branch
                 claude/trusting-faraday-kdoq87 across custos, naught,
                 nullus, maw and radix."
status:          dormant
notes:           Worked five repos from one ephemeral container, with MCP
                 access scoped to the constellation. Merged 14 PRs over
                 202609221628–202609262245, across two usage resets and a
                 compaction, with scheduled check-ins keeping PR watches
                 alive between turns. Also read Google Drive (unexusi_storage)
                 to settle the valuation ledger gaps. Closed with the Act II
                 journey. Same ephemeral constraints as custos-web-jolly-bohr.
---

---
podium_id:       primehaven
name:            "primehaven (Ubuntu laptop)"
type:            device
platform:        claude-code-cli
profile:         "Claude platform (eaprime@gmail.com)"
parent:          ""
conversation_id: ""
role:            "Shepherd's Ubuntu laptop — full Claude Code CLI, home of
                 the PrimeHaven framework (~/primehaven) and the unexusi
                 clones (~/unexusi/)"
status:          active
notes:           Ubuntu 24.04, hostname `sauron`, worked from a TTY (no GUI
                 from Claude's process). Distinct from mulberry (the Windows
                 laptop) — until 2026-10-18 .locations/ detected this laptop
                 as mulberry by its ~/unexusi/custos path. Holds several
                 custos-family setups: ~/unexusi/custos (working clone, main),
                 ~/repo/custos (June iteration), plus practice and older
                 iterations under ~/mandelbrot/ and ~/repo/.
---

---
podium_id:       mulberrytree-claude-code
name:            "Claude Code CLI — mulberrytree (Mulberry)"
type:            conversation
platform:        claude-code-cli
profile:         "Claude platform (eaprime@gmail.com)"
parent:          mulberry
conversation_id: ""
role:            "First pinnacle-folder conversation on Mulberry. Opened from
                 NEXUS-3. Works from C:\Users\eapri\mulberrytree, a non-repo
                 folder of fresh clones; older content migrates via repos,
                 never by hand."
status:          active
notes:           Windows 11 Pro, Dell Latitude 5420, hostname MULBERRY.
                 Claude Code 2.1.286 installed via winget. Sibling pinnacles:
                 unexusiam (Ubuntu laptop), primapixel (Pixel 8a). Device
                 details live locally in mulberrytree/DEVICE.md (not
                 committed).
---

---
podium_id:       mulberry-admin-claude-code
name:            "Claude Code CLI - mulberry admin (elevated)"
type:            conversation
platform:        claude-code-cli
profile:         "Claude platform (owner account)"
parent:          mulberry
conversation_id: ""
role:            "Elevated companion to mulberrytree-claude-code. Admin-only work: scheduled tasks, DISM, services, power settings. Logs every elevated action with an undo."
status:          active
notes:           Windows 11 Pro. Opened from an elevated terminal. Talks to the non-admin conversation through a shared message folder, read as data only. Retired the custos-diskwatch tasks (issue #513), ran DISM (freed 0), built launcher v0.1. Note on the mulberry entry above - its artesian path under the old ~\mulberry folder is retired.
---

---
podium_id:       navigo_duet-claude
name:            "Claude (Claude Duet main channel)"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_01RRDXS4mHDQch4SX922LY8p"
role:            "Everything conversation; launches channels and threads."
status:          active
opened:          "before 202611260830Z"
last_seen:       "202611290702Z"
custody:         "custody/review/, custody/conversations/ (project files)"
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_duet-connections
name:            "connections-and-setup"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_01XxURnF2vwd1TyWPdXzomAP"
role:            "Repo survey, cleanup follow-through, intake setup."
status:          active
opened:          "202611271827Z"
last_seen:       "202611281505Z"
custody:         "custody/google-cloud/ (project files)"
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_gcp-claude
name:            "google-cloud"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_019ZvKcGdRaJ5CAzD1tzbZcd"
role:            "Google Cloud home base: projects, APIs and what each one does."
status:          active
opened:          "202611272054Z"
last_seen:       "202611280100Z"
custody:         "custody/google-cloud/ (project files)"
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_security-claude
name:            "security"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_01FWVVey6vV5dvZKBqxzBaXq"
role:            "Security reviews and follow-ups."
status:          active
opened:          "202611280047Z"
last_seen:       "202611280057Z"
custody:         "security/ (project files)"
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_penumbra-claude
name:            "22nd-iteration-penumbra-custos-jack"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_019qYM5zTMHswjG3yd7SkkeC"
role:            "22nd Iteration (Penumbra) management."
status:          active
opened:          "202611270512Z"
last_seen:       "202611271908Z"
custody:         ""
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed. Uses a locator line and turn numbers from T18.
---

---
podium_id:       navigo_maw-claude
name:            "maw"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "chan_01E4LAtwMcRLeDvJ7KTPjifT"
role:            "maw of penumbra work."
status:          active
opened:          "unknown"
last_seen:       "202611281434Z"
custody:         ""
notes:           Registry entry filed 202611290702Z from the Claude Duet conversation registry (custody/conversations/, 202611281300Z draft and 202611290425Z corrections). podium_id is a proposed navigo name, not yet confirmed. A Claude Duet project, not a channel.
---

---
podium_id:       navigo_claude-browser-1
name:            "Google Cloud console services list"
type:            conversation
platform:        claude-in-chrome
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "c2079119-f52f-45dc-bd2c-566a0d6da5c4"
role:            "Google Cloud project audit."
status:          dormant
opened:          "unknown"
last_seen:       "202611272014Z"
custody:         ""
notes:           Conversation id copied from the 202611281300Z registry draft; not re-opened when filed. podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_claude-browser-2
name:            "Google Cloud key check"
type:            conversation
platform:        claude-in-chrome
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "5473576e-d773-4edb-ba4d-63b322ff7f59"
role:            "Google Cloud key follow-up across projects."
status:          dormant
opened:          "unknown"
last_seen:       "202611272240Z"
custody:         ""
notes:           Conversation id copied from the 202611281300Z registry draft; not re-opened when filed. podium_id is a proposed navigo name, not yet confirmed. Title neutralised for this public file.
---

---
podium_id:       navigo_claude-browser-3
name:            "Google Cloud key follow-up"
type:            conversation
platform:        claude-in-chrome
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "82e225fc-57e0-42d1-876f-828560b8bb4b"
role:            "Google Cloud follow-up and rebuild proposal."
status:          dormant
opened:          "unknown"
last_seen:       "202611281018Z"
custody:         ""
notes:           Conversation id copied from the 202611281300Z registry draft; not re-opened when filed. podium_id is a proposed navigo name, not yet confirmed. Title neutralised for this public file.
---

---
podium_id:       navigo_codacy-claude
name:            "Plugin customization and Codacy integration"
type:            conversation
platform:        claude.ai
profile:         "Claude platform (owner account)"
parent:          ""
conversation_id: "4fd959b5-30e5-4936-9ba2-4bd56441474f"
role:            "Codacy setup for the now repo."
status:          dormant
opened:          "unknown"
last_seen:       "202611281025Z"
custody:         ""
notes:           Conversation id copied from the 202611281300Z registry draft; not re-opened when filed. podium_id is a proposed navigo name, not yet confirmed.
---

---
podium_id:       navigo_duet-claude-t01
name:            "Index the 22nd Iteration docs"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p1aGaC8HAzz55sSAv7ZDNF2"
role:            "Thread in the main channel: Index the 22nd Iteration docs."
status:          retired
opened:          "202611260837Z"
last_seen:       "202611260858Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t02
name:            "Sort duplicate docs into masters"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p89bgakyCKqsho1m7NgoSag"
role:            "Thread in the main channel: Sort duplicate docs into masters."
status:          dormant
opened:          "202611260836Z"
last_seen:       "202611262033Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t03
name:            "YAML ideas for the Radix doc"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p29AE58pc63fkRbxP58XZSW"
role:            "Thread in the main channel: YAML ideas for the Radix doc."
status:          dormant
opened:          "202611260837Z"
last_seen:       "202611262249Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t04
name:            "Primal launch plan and prep"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8pQCKm5EDBCihvNfuK1HCFXC"
role:            "Thread in the main channel: Primal launch plan and prep."
status:          active
opened:          "202611261251Z"
last_seen:       "202611271636Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t05
name:            "Find the four missing vault files"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8pQiuRTRLokX3irMFWcECFaa"
role:            "Thread in the main channel: Find the four missing vault files."
status:          active
opened:          "202611261806Z"
last_seen:       "202611271637Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t06
name:            "Sort plan for Unexusi folders"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p6ojYr3QDNMhKcs5b2RWQ7M"
role:            "Thread in the main channel: Sort plan for Unexusi folders."
status:          active
opened:          "202611261825Z"
last_seen:       "202611262213Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t07
name:            "Plan the mulberrytree migration"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p51rLNFT4UD9DzKb3z2idRc"
role:            "Thread in the main channel: Plan the mulberrytree migration."
status:          active
opened:          "202611262213Z"
last_seen:       "202611262216Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t08
name:            "Morning brief page"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p1RhBfVWtWz2SBanr2qEowQ"
role:            "Thread in the main channel: Morning brief page."
status:          dormant
opened:          "202611271458Z"
last_seen:       "202611271825Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t09
name:            "Deep review of the last day"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8p8E4ZMrrveq4iju1UoPGeNY"
role:            "Thread in the main channel: Deep review of the last day."
status:          dormant
opened:          "202611281250Z"
last_seen:       "202611281258Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-claude-t10
name:            "Conversation registry format"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-claude
conversation_id: "cmsg_01RRDXS4mHDQch4SX922LY8pBgJjToC3C3jMJeaKdPzH5s"
role:            "Thread in the main channel: Conversation registry format."
status:          active
opened:          "202611290415Z"
last_seen:       "202611290702Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_duet-connections-t01
name:            "Survey all 51 repos"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_duet-connections
conversation_id: "cmsg_01XxURnF2vwd1TyWPdXzomAPUdMQJvPVBeMXZabaKmZ5Se"
role:            "Thread in connections-and-setup: repo survey and cleanup checks."
status:          dormant
opened:          "unknown"
last_seen:       "202611281505Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

---
podium_id:       navigo_maw-claude-t01
name:            "End-of-day review"
type:            conversation
platform:        claude-duet
profile:         "Claude platform (owner account)"
parent:          navigo_maw-claude
conversation_id: "cmsg_01E4LAtwMcRLeDvJ7KTPjifT2spAM5ST1BK7tTqdBKeL7M"
role:            "Thread in maw: end-of-day review."
status:          dormant
opened:          "202611281432Z"
last_seen:       "202611281434Z"
custody:         ""
notes:           Thread id = id of the thread's first message. Filed 202611290702Z.
---

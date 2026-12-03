# Podium Schema

A **podium** is any place custos work happens from — a device, an IDE, an
app, or a conversation/session on some platform. Append entries to
`device/podiums.md`.

```
---
podium_id:       [slug — referenceable id, e.g. "pixel8", "mulberry", "custos-web-jolly-bohr"]
name:            [human name, e.g. "Pixel 8 (Termux)", "Mulberry (Windows laptop)"]
type:            [device | conversation | app | platform-stream]
platform:        [termux | windows | vscode | claude.ai | claude-duet | claude-in-chrome | console-api | claude-code-web | claude-code-cli | chatgpt | gemini | ...]
profile:         [account/stream this runs under, e.g. "Claude platform (owner account)", "console/API"]
parent:          [parent podium_id, if this one runs on/inside another]
conversation_id: [the id that opens it: session/conversation id, Claude Duet channel (chan_…) or thread (cmsg_… of its first message), claude.ai chat id, or the "pandora seed" — first message — if applicable]
role:            [what this podium is for]
status:          [active | dormant | retired]
opened:          [optional: YYYYMMDDHHMM + Z (UTC) or P (Pacific) — when it first opened; leave blank if not recorded and say what is known in notes]
last_seen:       [optional: YYYYMMDDHHMM + Z or P — last activity seen when the entry was written; blank if unknown]
custody:         [optional: paths of custody files it wrote]
notes:           [dialect, skills, field of vision — whatever makes this podium distinct]
---
```

## Why This Exists

Work on custos arrives from multiple podiums (devices, IDEs, conversations)
and multiple teams (the Shepherd plus various AI sessions). Each podium has
its own "dialect" — skills, field of vision, persistence model. Giving each
one a `podium_id` makes it a referenceable anchor: turns, carriers, and
install-log entries can point at *which* podium did the work, which makes
periodic review ("did anything get missed or change?") tractable.

## Filling It In

This is a living form — give a location (a device, app, conversation type)
and add an entry to `device/podiums.md` following the schema above. Not
every field applies to every podium; leave unknowns blank rather than
guessing. Entries can be extended later as more is learned about a podium.

## Rules

- Append only — never edit past entries except to update `status` or add
  `notes`.
- Stamps in `opened` and `last_seen` always carry a zone letter: Z for UTC,
  P for Pacific. A bare stamp is ambiguous (see prima-clock row 202610091052).
- Public file: no email addresses, street addresses, location data, key
  values or artifact ids for security work. Use neutral role text where a
  conversation's own title describes security work.
- One entry per podium. If a podium's role changes significantly, add a new
  `notes` line rather than rewriting history.

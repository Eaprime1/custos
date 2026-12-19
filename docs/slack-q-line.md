# Slack Q-line notices

Prima-clock: 202612191143
status: first version (2026-12-19), from the Slack hub plan and the owner's decisions of 2026-12-19

*custos does the thinking; Slack carries the notice; the record stays here.*

## Why it runs from the repo

Slack's free plan has no Workflow Builder and shows only the last 90 days of
history. So pre-processing runs here, in GitHub Actions, and Slack receives
the finished notice. The owner chose this route on 2026-12-19. Slack is for
the hand-off moment, not the record (see the custos Slack skills' conventions).

## The Q-line format

Every hub post opens with one fixed line, so an AI reader can parse it without
reading the body. Up to three short lines follow.

```text
Q R · Update · `202612191143` · #0001 · navigo_gcp-gemini → #custos
BLUF: GCP keys for prima-clavis deleted; billing off.
REF: custody/google-cloud/202612190030.md · sha256:<64 hex>
ASK: none
```

| Part | Values | Borrowed from |
| --- | --- | --- |
| `Q` | Fixed opener | The owner's queue concept (concept Q) |
| Precedence | `Z` flash, `O` immediate, `P` priority, `R` routine | Military message precedence |
| Type | `Alert`, `Update`, `Cancel`, `Ack`, `Error` | OASIS CAP 1.2 `msgType` |
| Stamp | Prima-clock, UTC, `YYYYMMDDHHMM` | custos prima-clock |
| `#NNNN` | Sequence number (the workflow's run number) | Radiogram message number |
| Sender → destination | A navigo name from the naming key | ICS-213 To/From |
| `BLUF:` | The point, one line, 280 characters at most | Bottom line up front |
| `REF:` | Where the record lives; a repo file gets its SHA-256 | CAP resource digest |
| `ASK:` | `none`, `placet?`, or a dated MUST | RFC 2119 words |

Precedence `R` is the default. A queue serves in order; `Z` and `O` jump it
and should be rare.

The SHA-256 is a seal, not a copy. Anyone holding the file can recompute it
and know the copy is exact. It carries no content and can't be reversed, so it
always travels with a path.

## The placet set (Slack reactions)

In Slack the nod is a reaction on a post whose ASK line says `placet?`. Most
notices inform and need no nod.

| Word | Meaning | Reaction |
| --- | --- | --- |
| placet | Yes, go ahead | :white_check_mark: |
| non placet | No; reason in the thread | :x: |
| placet iuxta modum | Yes, with a change; change in the thread | :pencil2: |
| vidi | Seen, no view yet | :eyes: |
| faciam | Taken on | :hourglass_flowing_sand: |

These Slack reactions change nothing in GitHub. The GitHub `placet` cue on
mission issues is separate; see `docs/latin-workflow-glossary.md`. `vidi` and
`faciam` are proposals for the Latin lexeme channel to confirm.

## Sending a notice

By hand: Actions → **Custos — Q-line notice** → **Run workflow**, then fill in
the fields.

From another workflow:

```yaml
jobs:
  tell-custos:
    uses: ./.github/workflows/q-line-notice.yml
    with:
      bluf: "Turn 21 closed; log entry filed."
      ref: turns/log.md
    secrets: inherit
```

Locally, to see a notice without sending it:

```bash
bash tools/q_line.sh -p R -t Update -b "One-line point" -r turns/log.md -a "placet?"
```

Tests: `bash tools/test_q_line.sh` (needs jq; posts nothing).

## Turning posting on (owner)

Until this secret exists, every run is a dry run that writes the notice to the
job summary and posts nothing.

1. In Slack, create an app for the Prime workspace with an incoming webhook
   pointed at #custos (api.slack.com/apps → Create New App → Incoming Webhooks
   → Add New Webhook to Workspace). It uses one of the free plan's 10 app
   slots.
2. Copy the webhook address. It is a secret: don't paste it into chat, a
   commit or an issue.
3. In custos on GitHub: Settings → Secrets and variables → Actions → New
   repository secret, named `SLACK_CUSTOS_WEBHOOK`, value the address.
4. Run the workflow once with a test BLUF and check #custos.

The script refuses any address that isn't a Slack incoming-webhook address,
and never prints the address.

# ∰🛠️🌿-custos_slack_q_line_v1

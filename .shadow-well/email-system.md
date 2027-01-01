# Email system: one home file

`prima-clock: 202612281706` · nowhere · draft, nothing here is running yet

Pre-custody. This repo is public, so personal details stay out. Earlier mining notes (PRs #562 to
#565 and #567) are unmerged; this file is meant to be the one place later passes append to.

## One system, three modules

The modules share one ledger. Each reads it, and only the intake and management modules write to it.

| Module | Job | May change mail? | Hands on |
|--------|-----|------------------|----------|
| 1. Manage | count, keep the ledger, list dated todos, propose cleanup | labels only, once approved; trash or unsubscribe only on a yes | ledger rows |
| 2. Mine | read what changed in the ledger, then report ideas | no | ideas, with sources |
| 3. Transport | self-addressed mail between the operator's own addresses, as a carrier | no | rows marked `carrier` |

**Ledger row** (the basic identity and how often it was met):

`sender, subject_template, first_seen, last_seen, times_seen, copies, trashed, opened, variants, keep_with, deadline, state`

**Rules**, gathered from the earlier passes:

- One carbonite per identity: keep one body, record only what differs between copies.
- Match on the identifier in the body (project or order number) before calling two mails copies.
- Never store body text, links or codes. Point at the thread id.
- A protect list holds sources a project depends on.

**Build order:** dated todos first, then the ledger in counts-only mode, then the miner.

**Cadence:** manage daily and silent unless something has a date; mine weekly.

## Pass of 2026-12-28

Sampled: newest 50 inbox threads of 4 days, sent (14 days), label counts, xda and Electronic
Goldmine (21 days), trash (newest 30 of 7 days), spam (4 days). The mailbox was only read.

### 1. The carbonite can hold a price history
- Source: trash, a razor retailer. 8 of the 30 newest trashed threads, about two a day.
- Different headlines carry near-identical offers, at $15, $26.99 and $30 (from the snippets).
- Why it matters: merge on the offer and keep the price and date as the unique part.
- Link: the same row shape could track component prices for the parts feed in the navigo2 guide.

### 2. Trash is a readable record of verdicts
- Source: the connector returns trashed mail, and withholds spam (10 results omitted).
- The 30 newest come mostly from a few repeat senders, all still unread.
- Why it matters: `times_seen` against `trashed` ranks unsubscribe candidates with no body reading.
- Not checked: whether a filter or a hand moved them. Ask before treating trash as intent.

### 3. One notice, two clocks
- Source: a task service that deletes dormant accounts.
- One date closes the account; a later, separate one drops old history even if the account stays.
- Why it matters: a ledger row needs a list of `(deadline, loss)` pairs, not one date. Old task
  history is also a possible mining source that expires.

### 4. A folder allowlist for the manage module
- Source: xda, 2026-12-28, "replacing Microsoft Copilot with a local LLM ... only touches the folders I
  allow" (headline).
- Link: give each module a written list of the labels and actions it may touch.
- Same issue: Claude Code reviving smart home devices their makers abandoned, and an offline finance
  app built the same way. Both fit a device-side tool on the Termux podium (headlines only read).

### 5. Broken templates are a sender health signal
- Source: a rewards panel mail that greets the reader as `{first_name}`.
- Why it matters: a cheap flag for a low-care sender, worth a column once the ledger exists.

### Census point

| Date | Inbox messages | Inbox unread |
|------|----------------|--------------|
| 2026-12-24 | 101,675 | 95,716 |
| 2026-12-28 | 101,791 | 95,825 |

About 29 net new a day over these four days.

## Open for the Shepherd

- Should the ledger live here (public) or in a private home such as Drive? Sender counts show habits.
- Which senders go on the protect list?

## Pass of 2026-12-29

Sampled: newest 50 inbox threads of 4 days, sent (30 days), drafts (first 15), label counts, xda
(14 days), Electronic Goldmine (30 days), `_eaprime/vetting` (120 days), deadline words (10 days),
tool notices (12 days), Drive searches for exports and audio. Mail and Drive were only read.

### 1. Some mail is a delivery with a countdown
- Source: an audio cleanup service. "Your file is ready" links last 7 days, then the file is deleted.
- Drive showed the raw recordings and no cleaned copies. A copy kept elsewhere would not show.
- Why it matters: the deadline is inside the body, and an unread notice hides it.
- Ledger: `(deadline, loss)` plus a `fetched` state that is checked where the file should land.
- Link: the creative chain in PR #564 (recording, cleaned, text, render).

### 2. The ledger can close a todo by looking outside the mail
- Source: the data export from a closing service, and Drive.
- A copy sits in the operator's own Drive with the same byte size as the shared original.
  Contents were not compared.
- Why it matters: mail alone would still show this as open. States could run
  `notice, requested, delivered, kept`, with `kept` confirmed in Drive.

### 3. Invitations show a drifting profile
- Source: an expert survey network, invitations on 2026-12-28 and 2026-12-29 about security
  hardware, auto shop software and supplier sourcing.
- Why it matters: this is the navigo2 guide's "who the world thinks you are" in one sender.
  The topics could be logged over time and compared with the real skills.

### 4. The miner feeds its own inbox
- Source: Linear digests that list custos PR numbers, including earlier mining passes.
- On 2026-12-29, PRs #562 to #565, #567 and #570 from this routine were open drafts.
- Why it matters: each pass adds review work and notices, and later passes reread the noise.
- Suggestion: merge or close the older drafts, and have later passes add to this file only when
  something is new.

### 5. xda: physical objects as inputs (headlines only)
- Source: xda, 2026-12-29.
- "Disney runs its parks on cheap NFC wristbands, and I copied the idea to run my house." NFC tags
  could start a quest or a THEE capture from the Pixel 8.
- "Claude and a LiDAR scanner to generate a 3D repair guide for their car." It sits next to the
  vehicle anchor in the navigo2 guide.
- "Two boards' Wi-Fi signals as an invisible tripwire" (ESP32), a parts list to price against.

### Census point

| Date | Inbox messages | Inbox unread |
|------|----------------|--------------|
| 2026-12-29 | 101,834 | 95,866 |

## Pass of 2027-01-01

Sampled: newest 50 inbox threads of 7 days, sent (60 days), label counts, xda and Electronic
Goldmine (60 days), topic alerts (10 days), expiry wording (5 days). Mail was only read.

### 1. Topic alerts are a sensor that is already running
- Source: a daily Google Alert on bismuth, 10 messages from 2026-12-22 to 12-31 in the search, all unread.
- One issue (12-30) mixes supply news with research on ceramics, battery separators and perovskites.
- Why it matters: this is a feed the operator chose, unlike most of the inbox. It can be mined by
  link, with price items kept as a dated series.
- Link: the parts price feed in the navigo2 guide, and Electronic Goldmine as the buying side.

### 2. A digest needs identity one level down
- Source: the same alert. Two messages on 12-31 share a subject and thread and carry different items.
- Why it matters: merging by subject would lose content. For digests the carbonite is the item
  (its link), and the message is only a carrier.

### 3. "Tomorrow" that comes back is not a deadline
- Source: a rewards app sent "coins expiring tomorrow" on 12-28 and again on 01-01, same subject.
- A subscription trial reminder also came twice (12-26, 12-31), with one fixed date both times.
- Why it matters: repetition separates the two. Put an absolute date on the todo list; count a
  rolling "tomorrow" against the sender.

### 4. Silence can be a ledger field
- Source: xda. It arrived daily for most of the month; nothing newer than 12-30 was found on 01-01.
  A holiday pause is the likely reason, and spam is not visible to this search.
- Why it matters: `expected_interval` beside `last_seen` would flag a protected source that stops,
  for example when a filter starts catching it.

### Census point

| Date | Inbox messages | Inbox unread |
|------|----------------|--------------|
| 2027-01-01 | 101,973 | 96,005 |

Since 12-29 both counts rose by 139, about 46 a day.

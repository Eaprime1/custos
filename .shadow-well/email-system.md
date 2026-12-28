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

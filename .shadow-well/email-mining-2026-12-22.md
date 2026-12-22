# Email mining, 202612221706 (UTC)

`prima-clock: 202612221706` · nowhere · routine run, read-only (nothing in the mailbox was changed)

Pre-custody. Personal, medical, housing and account-security details are left out on purpose.
Earlier passes: PR #432, PR #541, and branch `claude/modest-hopper-baom5o` (2026-12-06, no PR seen).
This note records what is new since then.

## Sampled
- Inbox, last 4 days (50 of about 201 threads); sent, last 14 days (1 thread)
- Label list; xda (5 days); tool and vendor mail (16 days); expiry and deadline subjects (16 days)
- Spam, last 7 days: the connector withheld all 64 results

## Ideas

### 1. A natural duplicatus test case: one newsletter, three copies, every week
- Source: a weekly government newsletter, one Gmail thread per issue (issues of Nov 25, Dec 2, 9 and 16).
- Each issue arrives three times within about three hours: two copies to the second address, one to the main one.
  Subject matches. Recipient, send time and size differ (about 5 KB smaller for the last copy).
- Why it matters: it is a clean fixture for the Carbonite rule. Keep one body; record `copies=3`,
  `recipients`, `arrival_times`, `size_variants`. A matcher that fails here will fail everywhere.
- Cleanup: unsubscribing the second address should remove two of the three copies.

### 2. Urgency can be measured
- Source: Bridge, subject "Rewards expiring"; 9 found in the last 30 days, about every Monday and Friday.
- The two snippets that open the pitch and the ones sampled all claim coins expire "tomorrow".
- Proposed number per sender: `deadline_claims / days_observed`. A sender claiming a deadline twice a week
  carries almost no deadline information, so its urgency weight can decay toward zero.
- Link: a small, concrete piece of the "emotion circuit with math" idea: pressure discounted by repetition.
  GOG subjects of the form `<random code> expires in 24 HOURS` are a second test input.

### 3. Senders notice silence too
- Source: Electronic Goldmine. The 2026-11-17 pass counted 35 mails in 60 days. This search of the last
  14 days found one: a "Just Checking In" note saying the specials have not been opened lately.
- Why it matters: unopened mail changes what a sender does. A change in cadence is a ledger event
  (`state: throttled`), and it warns that a component price feed can dry up if nothing reads it.

### 4. Spam can be counted here but not read
- Source: `in:spam newer_than:7d` returned no threads and reported 64 omitted as SPAM.
- Why it matters: the junk-mail module cannot mine spam content through this connector. It can log volume
  (about 9 a day). Content would need another path, such as IMAP, Apps Script or a Zapier trigger (none tested).

### 5. Digest counts as a backlog gauge
- Source: Linear digests: 19 (Dec 9), 143 (Dec 14), 9 (Dec 15), 115 (Dec 21), 3 (Dec 22) unread.
- Why it matters: the subject line alone is a time series of review backlog; no API call needed.
- Link: Jira's weekly mail lists `KAN-21 Sorter: route work to the right system`. Mail routing and work
  routing look like the same problem (title seen in a snippet only; the ticket was not opened).

## xda, this week
- AI detector tested over three months; AI used to reconstruct shredded documents; ESP32 turning USB
  devices into Wi-Fi ones; Raspberry Pi with Tailscale as a travel VPN.
- The shredded-document piece rhymes with duplicatus: rebuild one whole from many partial pieces.

## Suggested build order
One system, three modules, one shared ledger file:
1. **Ledger** (first): sender, template, count, copies, first and last seen, state.
2. **Management**: reads the ledger; labels and lists todos. Deleting or unsubscribing waits for a yes.
3. **Mining**: reads ledger changes only, so each run reports what is new and does not re-describe the inbox.

Three mining notes now sit unmerged, so each run cannot build on the last from `main`.
Merging them, or naming one home file, is the cheapest next step.

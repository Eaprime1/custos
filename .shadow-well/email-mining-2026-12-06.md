# Email mining — 202612061712 (UTC)

Exploratory pass. Pre-custody, nothing here is routed.

## Sampled
- Inbox, last 14 days (40 threads of about 667), sent, last 30 days (7 threads)
- Labels: `__prime paradox paradigm`, `Microstreams`, `_eaprime`
- xda-developers newsletter, 30 days (about 43)
- Volume counts for four noisy senders

## Mailbox shape (label counts)
- INBOX: about 96.7k threads, about 92k unread (roughly 95%)
- Promotions: about 66.9k threads
- Updates: about 54.9k
- Primary: 2.7k
- Triage labels (To Respond, FYI, Awaiting Reply, Actioned, Marketing) hold 5 to 619 threads each. Cold Email and Meeting Update hold 0.
- Unroll.me labels: about 3k threads

## Ideas

1. **Noise as a clock: the duplicatus ledger.**
   30-day counts: localnewsbreak 42, Google Alerts 36, Walmart 33, Google Play receipts 9, xda 43.
   - Source: sender counts, `help@walmart.com` and the rest.
   - Why it's interesting: sender volume per window is a cheap, stable signal. One Carbonite row per sender holds `identity`, `first_seen`, `times_encountered`, `times_deleted`, `unique_variants` and `last_seen`. That is the "one carbonite carrying each copy's unique aspects" idea.
   - Link: a Zapier or IFTTT trigger could append these rows. It joins `.shadow-well/pinecone-noise-typology.md` and `gmail-vetting-layer.md`.

2. **Receipt chains as a spend and subscription graph.**
   Google Play receipts, a PayPal "Google: $12.49 / $19.99 / $20.00" notice, and Walmart orders follow the same few days (Dec 1 to 2).
   - Why it's interesting: the same charge appears as two or three emails across senders. Matching amount plus date gives a deduplicated ledger with no bank feed.
   - Link: the duplicatus strategy and the PayPal archive label.

3. **xda as a content conduit, with a visible theme.**
   Recent subjects cluster around AI coding agents on hardware: "Claude Code wrote my ESPHome config on the first try", "Three AI coding agents wrote ESP32 firmware. Only one worked", "I rebuilt Claude with open-source tools", "My local LLM has one daily job".
   - Why it's interesting: several articles are bake-offs and each gives a pass/fail result. That is cheap external evidence for work-eval and Termux-on-Pixel8 tooling.
   - Link: a weekly xda digest into `returns/` or atelier. The ESP32/ESPHome pieces suit the Sentinel (embedded) lens. "Making the most of old CPUs" fits the Podium.

4. **Self-forwarding as a transport layer.**
   Sent mail is almost all to the owner's own secondary Unexusi mailbox: Claude Code newsletters, "Prime Unexusi", "Monica AI Consortium", "@claude", and a Genspark-generated "Woodstock Split Documents" mail.
   - Why it's interesting: the Unexusi mailbox already works as a manual inbox for fragments. This matches the THEE/YOD/EMBER intake. A label or subject convention such as `@claude` could make it a parseable queue.
   - Link: `tools/thee.sh` could ingest from that mailbox. The split-documents mail (seven docs plus an index, all content kept verbatim) is a ready-made atelier seed.

5. **Panel-reward mail as dormant signal.**
   The `_eaprime` and paradox labels hold years-old Cross Media Panel, Tango Card and Screenwise mail, plus a support thread.
   - Why it's interesting: this is a dated pattern of earning from small tasks. Its shape (task, reward order, missing-card support ticket) matches the Sparstone reward loop.
   - Link: lore for the no-cash reward system. Compare it with `docs/issue-system.md` §4.

## Actionable
- Perplexity security notice (Dec 5): a Pipedream incident. Rotate any static API keys connected through Pipedream-backed connectors.
- One time-sensitive personal reminder is unread in the inbox (details kept out of the repo).

## Two-routine sketch (management, then mining)
- **Management:** nightly, count by sender and label, upsert the Carbonite row, apply triage labels (To Respond, FYI, Marketing), and flag unread Primary mail older than 7 days. Optionally auto-archive senders with `times_deleted` above a threshold. That last step needs the Shepherd's yes.
- **Mining:** reads the Carbonite deltas (new senders, volume spikes, sudden silence), samples threads, and writes a file like this one.
- Shared state is one file, for example `queue/email-carbonite.json`, so the two can stay modules of one system.

## Next time
Sample Spam (1.5k), Starred (1k) and `Savings Catcher` (227 threads). Read the Woodstock split attachments. Check whether the Pipedream keys were rotated.

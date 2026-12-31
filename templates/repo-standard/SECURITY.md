# Security

Thank you for looking out for this project.

## Reporting a problem

Please report privately, not in a public issue:

- GitHub private report: https://github.com/Eaprime1/{{REPO}}/security/advisories/new

Include what you found, where, and how you found it. If a secret is
involved, please don't paste the secret itself; the file and line is enough.

## What happens next

The owner reads every report, says thank you, revokes or fixes first, and
writes back about what was done. A first reply aims for within 7 days.

## How this repo protects secrets

- Workflows ask for the least permission they need, and pin every action
  to a full commit SHA (Dependabot keeps the pins current).
- No workflow prints a secret, turns on shell tracing, or runs pull-request
  code with secrets present.
- Each repo that runs Claude in CI has its own token, so one can be revoked
  without touching the others.
- `bash tools/certified_ready.sh` (from custos) is run before a repo is
  called ready.

Standard: https://github.com/Eaprime1/custos/blob/main/docs/repo-standard.md

<!-- Prima-clock: 202612270936 (repo standard template, custos PR 569) -->

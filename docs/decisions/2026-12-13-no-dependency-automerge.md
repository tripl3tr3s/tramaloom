# Dependency updates wait for the maintainer

| Field | Value |
| --- | --- |
| Date | 2026-12-13 |
| Status | Accepted |
| Decided by | tripl3tr3s |
| Related | PR [#9](https://github.com/tripl3tr3s/tramaloom/pull/9) (Q2), PR [#10](https://github.com/tripl3tr3s/tramaloom/pull/10) |

## Context

`.github/renovate.json` let Renovate merge minor and patch updates by itself. Every merge to `main` deploys, so those updates would have gone live unreviewed. Renovate had not opened a PR on this repo when this was decided.

## Options considered

### Option 1: turn automerge off

One grouped PR a month to review and merge.

### Option 2: keep automerge and document the exception

Less work, but dependency code would reach users without a human looking at it.

## Decision

Option 1. The maintainer wants to be the only one who merges.

## Consequences

- Updates, including security fixes, wait until someone merges them.
- Grouping and the monthly schedule are unchanged.

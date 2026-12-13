# Docs-only pull requests skip the e2e tests

| Field | Value |
| --- | --- |
| Date | 2026-12-13 |
| Status | Accepted |
| Decided by | tripl3tr3s |
| Related | [Require a pull request and green CI to change main](2026-12-13-protect-main-with-ci.md) |

## Context

`e2e` is a required check and takes about 5 minutes; `build` takes about 30 seconds. The suite runs on the pull request and again on `main` before each deploy. A pull request that only changes documentation cannot change what the suite tests, but still had to wait for it.

## Options considered

### Option 1: run e2e everywhere

Simplest, but every docs change waits 5 minutes for nothing.

### Option 2: skip e2e on docs-only pull requests, keep it on `main`

Docs changes merge quickly, and nothing deploys without the full suite.

### Option 3: run e2e on pull requests only

Also removes the second run for code changes. But a branch does not have to be up to date with `main` before merging, so the run on `main` is the only one that tests the merged result before it goes live.

## Decision

Option 2. Docs-only means every changed file is a `.md` file, is under `docs/`, or is `LICENSE`.

## Consequences

- The `e2e` job still starts and reports success in seconds. Filtering the workflow by path instead would leave the required check pending and block the merge.
- Anything outside that list, including the workflow itself, runs the full suite.
- If the studio or the tests ever read a file under `docs/` or a `.md` file, the list must change.

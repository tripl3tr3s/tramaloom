# Freeze module output with golden tests and an engine version

| Field | Value |
| --- | --- |
| Date | 2026-11-19 |
| Status | Accepted (recorded retroactively on 2026-12-13) |
| Decided by | tripl3tr3s |
| Related | Commit `cce02d3`, [determinism rules](../determinism.md) |

## Context

A share link stores a document and a seed, not an image, and redraws the piece when opened. Any change to how an existing module draws would silently change every link, saved file and minted piece that uses it.

## Decision

Freeze the output of every module in `packages/core/test/golden.json`, and version the engine with `ENGINE_VERSION` (`packages/core/src/version.ts`). Share links carry the version (`e=<engine>`), so a link from an older engine shows a warning and keeps its number until it is edited.

New behaviour goes behind a param whose default keeps the old output. New modules and such params do not bump the version. An intentional change to existing output bumps it and regenerates the goldens.

The history does not record which alternatives were weighed.

## Consequences

- A failing golden test is a contract break, not a snapshot to refresh.
- Fixing the look of a shipped module needs a new param or a major release ([CONTRIBUTING](../../CONTRIBUTING.md#releases)).
- The app does not carry old engines, so after a bump an old link warns but draws with the new one. The version is still 1, so this path has not been used for a real change.

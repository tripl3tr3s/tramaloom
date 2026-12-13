# Animation takes an optional integer frame; a still never changes

| Field | Value |
| --- | --- |
| Date | 2026-12-02 |
| Status | Accepted (recorded retroactively on 2026-12-13) |
| Decided by | tripl3tr3s |
| Related | PR [#6](https://github.com/tripl3tr3s/tramaloom/pull/6), [design document](../design/animation.md) |

## Context

Modules should be able to draw pieces that move without weakening the promise that a document and a seed always draw the same picture. The design document covers the API, playback, export and tests. Nothing is implemented yet.

## Decision

- Time enters `generate` as an optional `{ frame, frames }` pair of integers. Without it, every module draws exactly what it draws today, so goldens, links and mints do not change and `ENGINE_VERSION` stays 1.
- Video export steps through frames. `MediaRecorder` is ruled out because it records in real time and drops frames under load.

PR #6 asked two questions, answered there:

- **Should `grow` hold at the end or loop back?** Hold. Looping can be a later opt-in.
- **Is 1200 frames (40 s at 30 fps) a sensible cap?** Yes for v1.

## Consequences

- The studio clock may only choose which integer frame to ask for; no clock value reaches `packages/core`.
- Motion randomness comes from new named streams, drawn once per element and never per frame.
- Minted pieces stay still in the first version.
- Revisit the frame cap after export benchmarks.

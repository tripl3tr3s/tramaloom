# Minted pieces carry only the modules they use

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Status | Accepted (recorded retroactively on 2026-12-13) |
| Decided by | tripl3tr3s |
| Related | Commits `8e8328d`, `127c365`, `c528271` |

## Context

A minted piece is one self-contained `index.html`, and on-chain storage charges per byte. The player was a single bundle with every module. Adding help text to every setting pushed it to 86.8 KB, over the 80 KB budget its test enforces. Stripping the help brought it to 77 KB, so each new module would have kept eating into the budget.

## Options considered

### Option 1: one bundle with every module

A simpler build, but every piece pays for modules it never uses, and the size grows with the module count.

### Option 2: an engine plus one script per module

A 23 KB engine and module scripts of 1 to 7 KB each (sizes at the time). `assembleMint` includes only what the piece uses.

## Decision

Option 2. Built-in presets went from 77 KB to between 33 and 47 KB.

## Consequences

- Adding modules no longer makes existing pieces bigger.
- The build is more complex: module scripts read shared helpers from the engine's global, so `packages/runtime/scripts/build.ts` fails when a module imports something the engine does not export.
- Tests hold the engine under 40,000 bytes and every preset's page under 80,000 (`packages/runtime/test/assemble.test.ts`).

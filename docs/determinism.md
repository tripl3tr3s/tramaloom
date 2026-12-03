# Determinism rules and adding a module

A document and a seed must draw the same picture forever, in every browser: share links, saved files and minted pieces depend on it. These rules keep it that way. Back to the [README](../README.md) or the [developer guide](developers.md).

## Determinism rules

Enforced by tests:

- No `Math.random`, `Date.now`, `performance.now` or `crypto` in `packages/core/src`.
- Drawing code uses only `+ - * /`, `Math.floor`, `Math.round`, `Math.sqrt`, `Math.abs`, `Math.min` and `Math.max`. Engines are not required to agree on the last bit of `Math.sin`, `Math.cos`, `Math.exp`, `Math.pow`, `**`, `Math.atan2` or `Math.hypot`, so a test (`generate.test.ts`) rejects them anywhere in `packages/core/src`: use `dsin` and `dcos` from `packages/core/src/math/trig.ts`, which do agree. A line that only feeds text on screen can opt out with the comment `determinism: display only`.
- `packages/core/test/golden.test.ts` freezes the output of every existing module. If it fails, an existing module now draws differently, which changes saved links: restore the old output (put new behaviour behind a param whose default keeps it), or bump `ENGINE_VERSION` in `packages/core/src/version.ts` and regenerate with `UPDATE_GOLDEN=1 pnpm test`.
- Every built-in preset is drawn in Node, Chromium, Firefox and WebKit and the display lists must match byte for byte (`e2e/determinism.spec.ts`).

By convention (review them in every change to `packages/core`):

- Draw a fixed number of random values per cell, line or attempt, before any early return, so changing one probability does not reshuffle everything after it. Or give the varying part its own named stream.
- Layer ids name random streams: never reuse or renumber them.

## Adding a module

1. Create `packages/core/src/modules/<id>.ts` with `defineModule({ id, label, description, params, apply })`.
2. Give every param a `label`, a `help` text (a test requires it), a `group` for its section, and `showIf` when it only applies in some modes. Use `colorHelp()` for a Color setting.
3. In `apply(scene, values, ctx)`, read `scene.frame`, `scene.cells`, `scene.lattice` and `scene.palette`, draw with `addItems`, take randomness from `ctx.rng("label")` streams, and pick colors with `pickColor` and `colorLookup` from `modules/color.ts`.
4. Register it in `packages/core/src/modules/registry.ts`. If it draws into grid cells, add its id to `GRID_USERS` in `apps/studio/src/state/layerOrder.ts`, so the studio warns when no Grid runs above it.
5. Test its invariants, add entries to `packages/core/test/golden.test.ts`, and run `UPDATE_GOLDEN=1 pnpm test`: the diff of `golden.json` must only add entries.
6. Add a built-in preset that uses it (with at least 3 traits), so the cross-engine check covers it.

The studio builds the settings panel, the Add menu entry, mutation, breeding, traits and plotter support from the module definition alone, and the mint player build (`packages/runtime/scripts/build.ts`) gives it its own small script from the registry, so a minted piece only carries the modules it uses.

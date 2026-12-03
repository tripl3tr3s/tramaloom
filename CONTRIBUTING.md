# Contributing to Tramaloom

Thanks for helping. Tramaloom is a free, open-source (MIT) studio for grid-based generative art. It runs entirely in the browser, with no server, accounts or tracking, and it should stay that way.

## Before you start

- **Bugs:** open an issue with the bug template. A share link or a `.tramaloom.json` file plus the seed is the fastest way to reproduce one.
- **New modules:** open a "New module idea" issue first. Check the module list in the README for one that already does it: a new param on an existing module is often the better fit.
- **Security problems:** do not open a public issue. See [SECURITY.md](SECURITY.md).

## Set up

You need Node 22.18 or later and pnpm (the version is pinned in `package.json`).

```
pnpm install
pnpm --filter @tramaloom/studio exec vite     # dev server with hot reload
```

## Check your change

Run these in this order, and stop at the first failure:

```
pnpm --filter @tramaloom/runtime build && pnpm typecheck && pnpm -r test && pnpm e2e
```

The runtime build comes first because `packages/runtime/test/assemble.test.ts` reads the built player. `pnpm e2e` runs Chromium, Firefox and WebKit; if WebKit cannot launch on your machine, CI runs it for you.

## The rules that keep pictures stable

A document and a seed must draw the same picture forever, in every browser. Share links depend on it. Read [Determinism rules](docs/determinism.md#determinism-rules) before touching `packages/core`. In short:

- No `Math.random`, `Date.now`, `performance.now` or `crypto` in `packages/core/src`.
- No `Math.sin`, `Math.cos`, `Math.pow`, `Math.exp`, `Math.atan2`, `Math.hypot` or `**` there either. Use `dsin` and `dcos` from `packages/core/src/math/trig.ts`. A test enforces this.
- **Never change what an existing module draws.** `packages/core/test/golden.json` freezes it. Put new behaviour behind a new param whose default keeps the old output. Do not regenerate `golden.json` to make a test pass; for a new module the diff of `golden.json` must only add entries.
- Never reuse or renumber layer ids or random stream names (`ctx.rng("...")`).
- Draw a fixed number of random values per cell, line or attempt, before any early return, or give the varying part its own named stream.

## Adding a module

Follow [Adding a module](docs/determinism.md#adding-a-module). Every param needs a `label` and a `help` text, and the module needs golden entries and a built-in preset with at least 3 traits, so the cross-browser check covers it.

## Studio text: English and Spanish

Every string a person can read in the studio lives in `apps/studio/src/i18n/messages.ts`, in both `en` and `es`, with the same `{placeholders}`. `apps/studio/test/i18n.test.ts` checks this. If you do not write Spanish, add the English text and say so in the pull request; someone will translate it before merging.

## Style

- TypeScript, immutable updates (spread, `map`, `filter`), no `console.log` in shipped code.
- `packages/core` has zero runtime dependencies. Keep it that way.
- No em dash characters in code, comments, docs or UI text. Use a comma, colon, parentheses or a plain hyphen.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.

## Art and credit

Techniques are shared heritage; specific artworks are not. Presets and modules must not recreate another artist's piece. Write modules from scratch, and do not copy code from GPL or AGPL projects into this MIT codebase.

## Releases

`main` deploys to [tramaloom.com](https://tramaloom.com) on every push. Releases are tags `vX.Y.Z` on `main`, listed in [CHANGELOG.md](CHANGELOG.md):

- **patch** for fixes,
- **minor** for new modules, params or features,
- **major** only when `ENGINE_VERSION` changes (an existing module draws differently).

The three `package.json` versions move together.

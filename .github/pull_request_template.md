## What and why

<!-- One or two sentences. Link the issue if there is one. -->

## Checklist

- [ ] `pnpm --filter @tramaloom/runtime build && pnpm typecheck && pnpm -r test` passes locally
- [ ] Tests added or updated for the change
- [ ] `packages/core/test/golden.json` is unchanged, or (for a new module only) the diff only adds entries
- [ ] No `Math.random`, clocks, `crypto`, `Math.sin`/`cos`/`pow`/`exp`/`atan2`/`hypot` or `**` in `packages/core/src`
- [ ] No layer id or random stream name was reused or renumbered
- [ ] New studio text is in both `en` and `es` in `apps/studio/src/i18n/messages.ts` (or I said below that it needs a translation)
- [ ] No em dash characters in code, comments, docs or UI text
- [ ] For a visual change: screenshot or share link below

## Notes for the reviewer

<!-- Anything you are unsure about, and how you checked it. -->

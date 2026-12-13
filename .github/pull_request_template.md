## What and why

<!-- One or two sentences: the change and the reason. Link the issue if there is one. -->

## How it was tested

<!-- Exact commands and their result. Say what was NOT tested. For a visual change: screenshot or share link. -->

## Self-review catches

<!-- What automated review, security review or the tests caught before handoff, and how it was fixed. "None" is a valid answer. -->

## Assumptions made

<!-- Calls you made without asking, and anything you are unsure about, so the reviewer can check them. -->

## Decisions needed

<!--
Q1. <question>
    - Option A: ... (trade-off)
    - Option B: ... (trade-off)
    Recommendation: A, because ...
Delete this section if there are no open questions.
-->

## Risk and rollback

<!-- What could break, who it affects, how to undo it (revert is fine for most changes). -->

## Checklist

- [ ] `pnpm --filter @tramaloom/runtime build && pnpm typecheck && pnpm -r test` passes locally
- [ ] Tests added or updated for the change
- [ ] `packages/core/test/golden.json` is unchanged, or (for a new module only) the diff only adds entries
- [ ] No `Math.random`, clocks, `crypto`, `Math.sin`/`cos`/`pow`/`exp`/`atan2`/`hypot` or `**` in `packages/core/src`
- [ ] No layer id or random stream name was reused or renumbered
- [ ] New studio text is in both `en` and `es` in `apps/studio/src/i18n/messages.ts` (or I said above that it needs a translation)
- [ ] Docs, README or CHANGELOG updated where behavior changed
- [ ] No secrets, session links, emojis or em dash characters in code, comments, docs, UI text or this PR

## Review catches

<!-- Filled during review: real bugs found by the reviewer (what, where, why self-review missed it). -->

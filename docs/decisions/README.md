# Decision records

Each file records one significant decision: the context that forced it, the options, what was chosen and what it costs us. Records are append-only. When a decision changes, a new record supersedes the old one, and the old one keeps its text with its status updated.

Files are named `YYYY-MM-DD-<slug>.md` (date of the decision), so records written on parallel branches never collide. Copy the shape of any record below.

Records marked "retroactive" were written on 2026-12-13 from commits, pull requests and code comments. They list only the options and reasons found there.

| Date | Decision | Status |
| --- | --- | --- |
| 2026-12-14 | [CSS tokens with Tailwind, both themes from one definition](2026-12-14-design-tokens.md) | Accepted |
| 2026-12-13 | [Docs-only pull requests skip the e2e tests](2026-12-13-docs-prs-skip-e2e.md) | Accepted |
| 2026-12-13 | [Require a pull request and green CI to change main](2026-12-13-protect-main-with-ci.md) | Accepted |
| 2026-12-13 | [Dependency updates wait for the maintainer](2026-12-13-no-dependency-automerge.md) | Accepted |
| 2026-12-02 | [Animation takes an optional integer frame; a still never changes](2026-12-02-animation-integer-frame.md) | Accepted (retroactive) |
| 2026-11-20 | [Run user scripts in an opaque-origin sandbox, after consent](2026-11-20-script-sandbox.md) | Accepted (retroactive) |
| 2026-11-20 | [Minted pieces carry only the modules they use](2026-11-20-split-mint-player.md) | Accepted (retroactive) |
| 2026-11-20 | [Deterministic dsin and dcos instead of Math.sin and Math.cos](2026-11-20-deterministic-trig.md) | Accepted (retroactive) |
| 2026-11-19 | [Freeze module output with golden tests and an engine version](2026-11-19-frozen-output-engine-version.md) | Accepted (retroactive) |

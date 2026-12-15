# Engineering

How this project is built and why it looks the way it does. For usage, see the [README](README.md); for setup and contributing, [CONTRIBUTING](CONTRIBUTING.md).

## Principles

- **Same document and seed, same picture, in every browser.** Share links redraw a piece instead of storing it. `e2e/determinism.spec.ts` compares display lists byte for byte across Node, Chromium, Firefox and WebKit.
- **Shipped modules never change what they draw.** `packages/core/test/golden.json` freezes their output. New behaviour goes behind a param whose default keeps the old one.
- **No clocks, unseeded randomness or engine-dependent math in `packages/core`.** A source scan in the tests rejects them. See the [determinism rules](docs/determinism.md).
- **`packages/core` has zero runtime dependencies.** It ships inside every minted piece, where each byte counts.
- **No server, accounts or tracking.** The studio is a static site, and a piece stays in the browser unless its author shares it.
- **Code from other people is untrusted.** It runs only in the sandbox, only after consent, and its output is validated. See [SECURITY](SECURITY.md) for the scope.

## How changes ship

Every change, human or agent-built, goes through a pull request:

1. A branch per change, opened as a **draft** PR with the [template](.github/pull_request_template.md).
2. Self-review (automated review, tests, security review where relevant) before handoff; what it catches is listed in the PR.
3. Human review. The maintainer is the only one who merges (squash).
4. Open questions are listed in the PR under "Decisions needed". Significant answers become a [decision record](docs/decisions/) in the PR that implements them, or in a separate small PR.

AI agents (Claude Code) write a share of the code here. Their commits carry a `Co-Authored-By: Claude` trailer.

This process was adopted on 2026-12-13. Work before PR #1 (2026-12-02) was committed directly to `main`, and PRs #1 to #8 were merged with merge commits.

## Decision log

| Date | Decision | Status |
| --- | --- | --- |
| 2026-12-14 | [CSS tokens with Tailwind, both themes from one definition](docs/decisions/2026-12-14-design-tokens.md) | Accepted |
| 2026-12-13 | [Docs-only pull requests skip the e2e tests](docs/decisions/2026-12-13-docs-prs-skip-e2e.md) | Accepted |
| 2026-12-13 | [Require a pull request and green CI to change main](docs/decisions/2026-12-13-protect-main-with-ci.md) | Accepted |
| 2026-12-13 | [Dependency updates wait for the maintainer](docs/decisions/2026-12-13-no-dependency-automerge.md) | Accepted |
| 2026-12-02 | [Animation takes an optional integer frame; a still never changes](docs/decisions/2026-12-02-animation-integer-frame.md) | Accepted |
| 2026-11-20 | [Run user scripts in an opaque-origin sandbox, after consent](docs/decisions/2026-11-20-script-sandbox.md) | Accepted |
| 2026-11-20 | [Minted pieces carry only the modules they use](docs/decisions/2026-11-20-split-mint-player.md) | Accepted |
| 2026-11-20 | [Deterministic dsin and dcos instead of Math.sin and Math.cos](docs/decisions/2026-11-20-deterministic-trig.md) | Accepted |
| 2026-11-19 | [Freeze module output with golden tests and an engine version](docs/decisions/2026-11-19-frozen-output-engine-version.md) | Accepted |

## Notable catches

Real defects and what caught them. Kept to learn which safety nets work.

| Date | Change | What was caught | Caught by | Lesson |
| --- | --- | --- | --- | --- |
| 2026-12-02 | [#5](https://github.com/tripl3tr3s/tramaloom/pull/5) | Escape was ignored just after a dialog appeared, and outdated thumbnail batches rendered to the end | WebKit e2e runs that looked flaky | Reproduce a flaky test with retries off before blaming the test |
| 2026-12-02 | [#5](https://github.com/tripl3tr3s/tramaloom/pull/5) | The first fix for the above stopped focus returning when a dialog closed | Full e2e suite, before merge | Run the whole suite, not only the test being fixed |
| 2026-11-20 | `c528271` | The scan for banned math missed aliases of `Math`, `**=` and the inverse hyperbolic functions | Review | A guard needs tests for the ways around it |
| 2026-11-20 | `8e8328d` | Help text for settings pushed the mint player to 86.8 KB | 80 KB size budget test | Put a budget in a test when size is a feature |
| 2026-11-19 | `774c9bf` | One malformed stored favourite discarded all the others | Review | Validate stored lists entry by entry |

## Trade-offs we carry

- **The script sandbox shares the studio's origin on tramaloom.com.** Scripts cannot read its data, but one that exhausts memory can crash the tab. A separate site would fix that and break offline script layers ([record](docs/decisions/2026-11-20-script-sandbox.md)).
- **GitHub Pages cannot send response headers.** The studio checks for itself whether it is framed and refuses to run. `public/_headers` applies only on hosts that read it.
- **CI retries a failed e2e test once.** This absorbs slow browser starts, but it can also hide a real race, as it did before PR #5.
- **`workbox-build` runs with a newer `glob` than it asks for.** An override in `pnpm-workspace.yaml` forces `glob` 14 because version 11 has known vulnerabilities. Remove it once `workbox-build` updates its own dependency.

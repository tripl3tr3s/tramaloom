# Require a pull request and green CI to change main

| Field | Value |
| --- | --- |
| Date | 2026-12-13 |
| Status | Accepted |
| Decided by | tripl3tr3s |
| Related | PR [#9](https://github.com/tripl3tr3s/tramaloom/pull/9) (Q1, Q3), PR [#10](https://github.com/tripl3tr3s/tramaloom/pull/10) |

## Context

`main` deploys to tramaloom.com on every push. The "Protect main" ruleset blocked only branch deletion and force pushes, so a direct push could go live without a pull request.

## Options considered

### Option 1: require a PR, resolved threads, and passing `build` and `e2e`

Nothing reaches `main` with red CI. The cost is that a flaky e2e test blocks a merge until it is re-run.

### Option 2: require a PR and resolved threads only

No waiting on CI, but a PR with failing checks could still be merged.

## Decision

Option 1, applied to the existing ruleset on 2026-12-13. Nobody can bypass it, including the maintainer. Merge, squash and rebase all stay enabled; squashing is a habit, not a setting.

## Consequences

- No approval count is required, because GitHub does not let the only maintainer approve their own PRs.
- A branch does not have to be up to date with `main` before merging. Several green PRs can be merged in a row, but two that pass alone could still break together. The CI run on `main` checks the combination before it deploys.
- Renaming the `build` or `e2e` job in `.github/workflows/deploy.yml` means updating the ruleset too, or every PR stays blocked.

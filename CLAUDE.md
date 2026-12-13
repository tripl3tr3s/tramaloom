# Tramaloom

Browser studio for deterministic, grid-based generative art. pnpm workspace: `packages/core` (engine), `packages/runtime` (mint player), `apps/studio` (React app).

- Setup, checks and style: [CONTRIBUTING.md](CONTRIBUTING.md). Commands and layout: [docs/developers.md](docs/developers.md).
- Read [docs/determinism.md](docs/determinism.md) before touching `packages/core`. Never regenerate `golden.json` to make a test pass.

Full check, in this order (the runtime build must come first):

```
pnpm --filter @tramaloom/runtime build && pnpm typecheck && pnpm -r test && pnpm e2e
```

## How changes ship

Branch, draft PR, self-review, human review, squash merge by the maintainer. `main` deploys to tramaloom.com on every push, so never commit or push to it.

- Process, decision log and known trade-offs: [ENGINEERING.md](ENGINEERING.md). Decision records: [docs/decisions/](docs/decisions/).
- Maintainer's agent rules (local, not in this repo): `~/.claude/rules/adlc.md`.

# Deterministic dsin and dcos instead of Math.sin and Math.cos

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Status | Accepted (recorded retroactively on 2026-12-13) |
| Decided by | tripl3tr3s |
| Related | Commits `59b5fac`, `76a17b5`, `c528271`, [frozen output](2026-11-19-frozen-output-engine-version.md) |

## Context

Phyllotaxis, Spirograph, Waves and Attractor need sine and cosine. JavaScript does not specify `Math.sin` and `Math.cos` to the last bit, so two browsers may differ in the final digits, and that can flip a layout decision and change the picture.

## Options considered

### Option 1: the built-in `Math` functions

Nothing to maintain, but the same seed could draw differently in another engine.

### Option 2: our own `dsin` and `dcos`

Range reduction plus fixed Taylor polynomials, using only operations every engine rounds the same way (`packages/core/src/math/trig.ts`).

## Decision

Option 2. A source scan in the core tests rejects `Math.sin`, `cos`, `pow`, `exp`, `atan2`, `hypot`, their relatives and `**` anywhere in `packages/core/src`. Code that only feeds text on screen can opt out with the comment `determinism: display only`.

## Consequences

- Cross-browser equality is checked byte for byte in Node, Chromium, Firefox and WebKit (`e2e/determinism.spec.ts`).
- Contributors cannot use familiar math functions in core; easing and noise need polynomials or `dsin`/`dcos`.
- Script layers are outside the scan. The editor only warns about this math there.

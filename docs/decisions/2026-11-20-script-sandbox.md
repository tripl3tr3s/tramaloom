# Run user scripts in an opaque-origin sandbox, after consent

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Status | Accepted (recorded retroactively on 2026-12-13) |
| Decided by | tripl3tr3s |
| Related | Commits `feeea1b` (spike), `82f13b5`, `eea0045`, `4e5d6dc`, PR [#1](https://github.com/tripl3tr3s/tramaloom/pull/1) |

## Context

Script layers let a person draw with their own JavaScript, and share links, files and Library imports can carry that code to someone else. It must not reach the studio's storage or the network, or run before the person agrees.

## Decision

- **Isolation.** Scripts run only in `apps/studio/public/sandbox.html`, framed with `sandbox="allow-scripts"` and no `allow-same-origin`. That gives an opaque origin. The page's CSP blocks all network access, and scripts run in a Worker that can be stopped. A spike tested this before the feature was built.
- **Untrusted output.** Every drawing a script returns is validated (`checkDrawing`) before use.
- **Consent.** Code that arrives with a piece is left out of the drawing until the person approves it. Approvals are remembered per browser by SHA-256 of the code. This replaced a 53-bit fingerprint that could be forged.

On 2026-12-02, PR #1 documented why the live site serves the sandbox from its own origin. A separate origin would add process isolation but not confidentiality. It would also need a different registrable domain and stop script layers working offline. It stays available through `VITE_SANDBOX_URL`.

## Consequences

- A script that exhausts memory can take the studio's tab down with it, because the sandbox may share its process.
- Minted pieces with script layers need `'unsafe-eval'` in their CSP. Other pieces never get it.

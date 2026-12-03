# For developers

How to run, test and deploy Tramaloom. Before changing `packages/core`, read [Determinism rules and adding a module](determinism.md). Back to the [README](../README.md).

## Run it

```
pnpm install
pnpm build && pnpm preview                   # production build served locally
pnpm --filter @tramaloom/studio exec vite     # dev server with hot reload
pnpm --filter @tramaloom/runtime build        # the mint player; tests and the gallery read it
pnpm -r test                                 # unit tests, including the frozen reference outputs
pnpm typecheck
pnpm e2e                                     # Chromium, Firefox and WebKit, incl. cross-engine determinism
node packages/core/scripts/render.ts 9 out   # SVG previews of the starter document
node packages/core/scripts/render.ts 9 out --preset bloom   # ... or of a built-in preset
node scripts/gallery.ts                      # the README gallery (docs/gallery/*.webp) from the share links in docs/gallery/pieces.json
```

## Layout

```
packages/core     pure TS, zero runtime deps; the engine, modules and presets. Ships inside mint exports.
packages/runtime  the player for exported pieces (an engine plus one script per module) and the HTML assembler
apps/studio       Vite + React 19 + Tailwind 4 static app (PWA)
```

## Core concepts

- **Document:** an ordered stack of layers. Each layer names a module and holds its param settings.
- **Param setting:** a fixed `value`, plus an optional `vary` (range with a distribution, or weights), plus `locked`.
- **Hash:** 64 hex chars. Every layer, param and draw domain gets its own named sub-stream, so adding something never reshuffles the rest of an edition.
- **Display list:** modules emit primitives in normalised space (short side = 1), and renderers scale once.

## Deploy

Push to `main`. The GitHub Actions workflow typechecks, tests, builds `apps/studio` and publishes it to GitHub Pages. In the repo settings, set Pages to "GitHub Actions" once. There is no server, database or secret to maintain.

Security settings that depend on the host:

- **Content security policy.** Built pages carry their own policy in a `<meta>` tag (scripts, workers and data only from the site itself; no plugins; the only frame is the script sandbox). The dev server runs without it.
- **Response headers.** `public/_headers` is read by Cloudflare Pages and Netlify (other hosts ignore it). It keeps the studio out of other sites' frames, and forces `sandbox.html` into an isolated origin even when it is opened directly. GitHub Pages cannot set headers; the pages then rely on their own checks: the studio refuses to run inside another page's frame and shows a link to open it in its own tab, and `sandbox.html` refuses to run unless its origin is opaque. The headers are a second layer.
- **The script sandbox (tramaloom.com serves it from the same origin).** The studio always frames `sandbox.html` with `sandbox="allow-scripts"` and no `allow-same-origin`, so scripts get an opaque origin, cannot read the studio's storage, and the sandbox's own policy blocks every network request. That holds on the same origin. What a separate origin adds is a separate browser process, so a script that exhausts memory cannot take the studio's tab down with it.
- **Optional: the sandbox on its own site.** Serve the same `sandbox.html` from a different *site*: another registrable domain, or a host on a public suffix such as `<name>.pages.dev`. A subdomain of the studio's domain is the same site and does not reliably get its own process. Build with `VITE_SANDBOX_URL=https://that-host/sandbox.html` and allow the studio's origin in that host's `frame-ancestors` (see `_headers`). The page carries no engine code (the studio sends it), so it rarely needs redeploying. The cost: the offline app caches only same-origin files, so script layers stop working offline.

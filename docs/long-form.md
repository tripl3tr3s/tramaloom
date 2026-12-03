# Long-form editions and self-hosted release

Optional tools for publishing an edition: many outputs of one design, one per seed. You do not need any of this to make or export a picture. Back to the [README](../README.md).

## Long-form workflow

For an edition (many outputs of one design, one per seed), open **Edition** with `E`.

1. Build the piece and decide the traits: 4 to 8 axes, values as words.
2. **Settle the rarity table first.** Each seed picks a value by where its random number falls along the weights, so changing one weight moves the boundaries and many seeds switch value, not only rare ones. A seed you liked can change palette after a rarity tweak. (Share links and saved files carry their own weights, so they keep looking the same.)
3. Run a census at the edition size and fix anything flagged: values that never appear, one value at 80% or more, values expected less than once.
4. Look at many outputs on the contact sheet, then pick favourite seeds.
5. Freeze the document before any mint or public sharing, and export with Batch (PNGs, a manifest with seeds and traits, and the document).

## Self-hosted release (Edition > Mint export)

Exports one file named `index.html` (about 35 to 50 KB) with the player engine, only the modules the piece uses, the document frozen as it is, and a header documenting the seed format, traits and weights, licences and the suggested capture size. It follows a minimal contract that most tools understand:

- **Seed in:** `?hash=` (exactly 64 hex, optional `0x`), or `#hash=`. Without one, a random seed is chosen and written into the address bar. Anything else is rejected, never padded: `window.tramaloomError` is set and a `genart:error` event fires.
- **Size:** `?width=` or `?height=` fixes that side in pixels and the other follows the aspect; both together fit the piece inside that box. Without them it fits the window, and resizes redraw the same piece. Capped at 8192 px a side and 16.7 megapixels so every current browser can draw it.
- **Features out:** `window.$features`, computed from the seed before anything is drawn.
- **Done:** `window.rendered` (the canvas) and a `genart:done` event, once per seed, when its frame is complete.
- **Entry point:** `window.render(hash)`, and `window.tramaloom.svg()` for the same piece as SVG.
- **Offline:** a Content-Security-Policy blocks every network request. The e2e test opens the file with the network disabled and checks that features and the display list match the studio byte for byte, plus an A-B-A render, the error signal, sizing, and non-ASCII names.

Host it somewhere permanent (IPFS with a pinning service you pay for, or Arweave); a personal domain is mortal. Freeze the rarity table before exporting.

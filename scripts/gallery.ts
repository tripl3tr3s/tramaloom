/**
 * Renders the README gallery through the same self-hosted player a mint export uses, in
 * headless Chromium. Dev only; nothing here ships.
 *
 * Each slot draws the share link listed for it in docs/gallery/pieces.json (a hand-picked
 * document and seed), or the built-in preset at its own seed when no link is listed.
 *
 * Usage (after `pnpm --filter @tramaloom/runtime build`):
 *   node scripts/gallery.ts [outDir] [width]
 * Defaults: docs/gallery, 640 px wide. Writes <slot>.webp files.
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import type { ArtDocument } from "../packages/core/src/index.ts";
import { builtinPresets, ENGINE_VERSION, hasScripts } from "../packages/core/src/index.ts";
import { assembleMint } from "../packages/runtime/src/assemble.ts";
import { decodeState } from "../apps/studio/src/state/url.ts";

const GALLERY = ["breadboard", "knotwork", "topography", "bloom", "currents", "specimens"] as const;

const outDir = process.argv[2] ?? "docs/gallery";
const width = Number(process.argv[3] ?? 640);
if (!Number.isInteger(width) || width < 64 || width > 4000) throw new Error(`width must be an integer from 64 to 4000, got ${process.argv[3]}`);

/** Share links picked by hand, keyed by gallery slot. */
const piecesFile = join(import.meta.dirname, "../docs/gallery/pieces.json");
const pieces: Readonly<Record<string, string>> = existsSync(piecesFile) ? (JSON.parse(readFileSync(piecesFile, "utf8")) as Record<string, string>) : {};
const unknown = Object.keys(pieces).filter((k) => !(GALLERY as readonly string[]).includes(k));
if (unknown.length) throw new Error(`pieces.json names slots the gallery does not have: ${unknown.join(", ")}`);

/** The document and seed for one slot: from its share link when there is one, else the preset. */
async function pieceFor(id: string): Promise<{ readonly doc: ArtDocument; readonly hash: string; readonly from: string }> {
  const link = pieces[id];
  if (link === undefined) {
    const preset = builtinPresets.find((p) => p.id === id);
    if (!preset) throw new Error(`no built-in preset "${id}"`);
    return { doc: preset.doc, hash: preset.hash, from: "preset" };
  }
  const state = await decodeState(new URL(link).hash);
  if (!state.doc || !state.hash) throw new Error(`${id}: the share link in pieces.json does not hold a valid document and seed`);
  // A link from another engine version would draw differently here than where it was made.
  if (state.engine !== ENGINE_VERSION) throw new Error(`${id}: the link was made by engine ${state.engine}, this is engine ${ENGINE_VERSION}`);
  // The README build never runs code that arrived in a link.
  if (hasScripts(state.doc)) throw new Error(`${id}: the link has script layers; the gallery only draws built-in modules`);
  return { doc: state.doc, hash: state.hash, from: "share link" };
}

const built = join(import.meta.dirname, "../packages/runtime/dist");
const player = {
  engine: readFileSync(join(built, "runtime.js"), "utf8"),
  modules: JSON.parse(readFileSync(join(built, "modules.json"), "utf8")) as Record<string, string>,
};
const meta = { title: "Tramaloom gallery", artist: "", licence: "CC0 1.0", captureWidth: width, captureHeight: width };

declare global {
  interface Window {
    rendered?: HTMLCanvasElement;
  }
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "tramaloom-gallery-"));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const id of GALLERY) {
    const piece = await pieceFor(id);
    const file = join(work, `${id}.html`);
    writeFileSync(file, assembleMint(player, piece.doc, meta));
    await page.goto(`${pathToFileURL(file).href}?hash=${piece.hash}&width=${width}`);
    await page.waitForFunction(() => window.rendered instanceof HTMLCanvasElement, undefined, { timeout: 30_000 });
    const shot = await page.evaluate(() => ({ url: window.rendered?.toDataURL("image/webp", 0.9) ?? "", w: window.rendered?.width ?? 0, h: window.rendered?.height ?? 0 }));
    const prefix = "data:image/webp;base64,";
    if (!shot.url.startsWith(prefix)) throw new Error(`${id}: the canvas did not export as WebP`);
    const bytes = Buffer.from(shot.url.slice(prefix.length), "base64");
    const out = join(outDir, `${id}.webp`);
    writeFileSync(out, bytes);
    process.stdout.write(`${out}  ${shot.w}x${shot.h}  ${(bytes.length / 1024).toFixed(0)} KB  (${piece.from})\n`);
  }
} finally {
  await browser.close();
  rmSync(work, { recursive: true, force: true });
}

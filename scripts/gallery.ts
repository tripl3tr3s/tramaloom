/**
 * Renders the README gallery: chosen presets at their own seed, through the same self-hosted
 * player a mint export uses, in headless Chromium. Dev only; nothing here ships.
 *
 * Usage (after `pnpm --filter @tramaloom/runtime build`):
 *   node scripts/gallery.ts [outDir] [width]
 * Defaults: docs/gallery, 640 px wide. Writes <preset>.webp files.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { builtinPresets } from "../packages/core/src/index.ts";
import { assembleMint } from "../packages/runtime/src/assemble.ts";

const GALLERY = ["breadboard", "knotwork", "topography", "bloom", "currents", "specimens"] as const;

const outDir = process.argv[2] ?? "docs/gallery";
const width = Number(process.argv[3] ?? 640);
if (!Number.isInteger(width) || width < 64 || width > 4000) throw new Error(`width must be an integer from 64 to 4000, got ${process.argv[3]}`);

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
    const preset = builtinPresets.find((p) => p.id === id);
    if (!preset) throw new Error(`no built-in preset "${id}"`);
    const file = join(work, `${id}.html`);
    writeFileSync(file, assembleMint(player, preset.doc, meta));
    await page.goto(`${pathToFileURL(file).href}?hash=${preset.hash}&width=${width}`);
    await page.waitForFunction(() => window.rendered instanceof HTMLCanvasElement, undefined, { timeout: 30_000 });
    const dataUrl = await page.evaluate(() => window.rendered?.toDataURL("image/webp", 0.9) ?? "");
    const prefix = "data:image/webp;base64,";
    if (!dataUrl.startsWith(prefix)) throw new Error(`${id}: the canvas did not export as WebP`);
    const bytes = Buffer.from(dataUrl.slice(prefix.length), "base64");
    const out = join(outDir, `${id}.webp`);
    writeFileSync(out, bytes);
    process.stdout.write(`${out}  ${(bytes.length / 1024).toFixed(0)} KB\n`);
  }
} finally {
  await browser.close();
  rmSync(work, { recursive: true, force: true });
}

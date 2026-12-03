/**
 * Dev preview: render N hashes of a document to SVG.
 * Usage: node scripts/render.ts [count] [outDir] [--preset <id>]
 * Without --preset it draws the starter document; with it, that built-in preset from its own seed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { builtinPresets, generate, starterDocument, stepHash, toSVG } from "../src/index.ts";

const args = process.argv.slice(2);
const flag = args.indexOf("--preset");
const presetId = flag >= 0 ? args[flag + 1] : undefined;
if (flag >= 0 && !presetId) throw new Error("--preset needs a preset id");
const preset = presetId === undefined ? undefined : builtinPresets.find((p) => p.id === presetId);
if (presetId !== undefined && !preset) throw new Error(`no built-in preset "${presetId}"; try one of: ${builtinPresets.map((p) => p.id).join(", ")}`);
const positional = flag >= 0 ? args.filter((_, i) => i !== flag && i !== flag + 1) : args;

const count = Number(positional[0] ?? 9);
const outDir = positional[1] ?? "out";
mkdirSync(outDir, { recursive: true });

const doc = preset?.doc ?? starterDocument;
const root = preset?.hash ?? "7f3a9c0e11d2b4a5968e7d6c5b4a39281706f5e4d3c2b1a09f8e7d6c5b4a3921";
const hashes = Array.from({ length: count }, (_, i) => (i === 0 ? root : stepHash(root, i)));

hashes.forEach((hash) => {
  const out = generate(doc, hash);
  const file = join(outDir, `${preset ? `${preset.id}-` : ""}${hash.slice(0, 10)}.svg`);
  writeFileSync(file, toSVG(out.scene, { size: 800 }));
  const traits = out.resolved
    .filter((r) => r.module === "palette" || r.module === "grid")
    .map((r) => Object.entries(r.values).filter(([k]) => ["palette", "zoneMode", "cols", "rows"].includes(k)).map(([k, v]) => `${k}=${v}`).join(" "))
    .join(" ");
  process.stdout.write(`${file}  ${traits}\n`);
});

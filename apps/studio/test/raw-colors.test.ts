import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The studio's look comes from the design tokens (src/design/). Tailwind's own palette is
 * switched off, but Tailwind ignores a class it does not know without an error, so a stray
 * `bg-zinc-800` would just silently draw nothing: this test catches it, and raw hex colors too.
 */
const SRC = join(import.meta.dirname, "../src");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(p) ? [p] : [];
  });

const HUES = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white";
const PALETTE_CLASS = new RegExp(`\\b(?:bg|text|border|ring|outline|fill|stroke|from|via|to|decoration|divide|accent|shadow|caret|placeholder)-(?:${HUES})(?:-\\d{2,3})?(?:/\\d+)?\\b`, "g");
const HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;

/** Files whose hex colors are art or data, not studio chrome. */
const HEX_ALLOWED = new Set([
  "lessons/lessons.ts", // colors in the lessons' example code
  "ui/code/starter.ts", // the starter script's default ink
  "state/schema.ts", // the example in a validation message
  "ui/edition/SheetTab.tsx", // the exported contact sheet is a picture
  "design/theme.ts", // the browser bar color, checked against tokens.css by theme.test.ts
]);

describe("studio colors come from the design tokens", () => {
  const sources = files(SRC).map((f) => [relative(SRC, f), readFileSync(f, "utf8")] as const);

  it("uses no Tailwind palette class", () => {
    const found = sources.flatMap(([name, src]) => [...src.matchAll(PALETTE_CLASS)].map((m) => `${name}: ${m[0]}`));
    expect(found).toEqual([]);
  });

  it("writes no hex color outside the files that draw art", () => {
    const found = sources.filter(([name]) => !HEX_ALLOWED.has(name)).flatMap(([name, src]) => [...src.matchAll(HEX)].map((m) => `${name}: ${m[0]}`));
    expect(found).toEqual([]);
  });
});

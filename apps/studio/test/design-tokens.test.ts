import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * The design tokens are CSS (src/design/*.css), so this test reads the CSS itself: every
 * semantic color role must have a light and a dark value, and the pairs the UI puts together
 * must meet WCAG 2.x contrast in both themes.
 */
const read = (name: string): string => readFileSync(new URL(`../src/design/${name}`, import.meta.url), "utf8");
const stripComments = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, "");

/** Every `--name: value;` declaration in a token file (each file declares its tokens once). */
function declarations(css: string): ReadonlyMap<string, string> {
  return new Map([...stripComments(css).matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1] ?? "", (m[2] ?? "").trim()]));
}

/** Splits `a, b` at top-level commas only, so `light-dark(color-mix(a, b), c)` stays whole. */
function topLevelArgs(inner: string): readonly string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  [...inner].forEach((ch, i) => {
    if (ch === "(") depth += 1;
    else if (ch === ")") depth -= 1;
    else if (ch === "," && depth === 0) {
      out.push(inner.slice(start, i).trim());
      start = i + 1;
    }
  });
  return [...out, inner.slice(start).trim()];
}

const primitives = declarations(read("tokens.css"));
const roles = declarations(read("semantic.css"));
type Theme = "light" | "dark";

/** A role or primitive as a hex color in one theme. Throws on anything it cannot resolve to hex. */
function resolve(value: string, theme: Theme): string {
  const ld = /^light-dark\(([\s\S]*)\)$/.exec(value);
  if (ld) {
    const [light, dark, ...rest] = topLevelArgs(ld[1] ?? "");
    if (!light || !dark || rest.length > 0) throw new Error(`bad light-dark(): ${value}`);
    return resolve(theme === "light" ? light : dark, theme);
  }
  const ref = /^var\(--([\w-]+)\)$/.exec(value);
  if (ref) {
    const name = ref[1] ?? "";
    const next = roles.get(name) ?? primitives.get(name);
    if (next === undefined) throw new Error(`unknown token --${name}`);
    return resolve(next, theme);
  }
  if (/^#[0-9a-f]{6}$/i.test(value)) return value.toLowerCase();
  throw new Error(`not an opaque hex color: ${value}`);
}
const role = (name: string, theme: Theme): string => {
  const v = roles.get(name);
  if (v === undefined) throw new Error(`unknown role --${name}`);
  return resolve(v, theme);
};

function luminance(hex: string): number {
  const channel = (i: number): number => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const SURFACES = ["bg-app", "surface-1", "surface-2", "surface-3"] as const;
const CONTROLS = ["control", "control-hover"] as const;
const SYNTAX = [...roles.keys()].filter((k) => k.startsWith("syntax-"));
const THREADS = [...roles.keys()].filter((k) => k.startsWith("thread-"));

/** [foreground, background, minimum ratio]: text 4.5:1, marks and focus rings 3:1. */
const PAIRS: readonly (readonly [string, string, number])[] = [
  ...["fg", "fg-muted", "fg-subtle"].flatMap((fg) => [...SURFACES, ...CONTROLS].map((bg) => [fg, bg, 4.5] as const)),
  ...["accent-text", "warn", "danger", "success"].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 4.5] as const)),
  ["warn", "warn-soft", 4.5],
  ["danger", "danger-soft", 4.5],
  ["success", "success-soft", 4.5],
  ["fg-on-accent", "accent", 4.5],
  ["fg-on-accent", "accent-hover", 4.5],
  ["fg", "accent-soft", 4.5],
  ["fg", "selection", 4.5],
  ...SYNTAX.flatMap((fg) => ["surface-1", "surface-2"].map((bg) => [fg, bg, 4.5] as const)),
  ...["focus-ring", "mark", "accent", ...THREADS].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 3] as const)),
];

describe("design tokens", () => {
  it("defines every primitive color as a 6-digit hex", () => {
    const colors = [...primitives].filter(([name]) => /^(ink|cream|loom|coral|saffron|mint|violet|white)\b/.test(name));
    expect(colors.length).toBeGreaterThan(40);
    for (const [name, value] of colors) expect(value, `--${name}`).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("gives every color role a light and a dark value", () => {
    expect(roles.size).toBeGreaterThan(40);
    for (const [name, value] of roles) {
      expect(value, `--${name} must use light-dark()`).toMatch(/^light-dark\(/);
      expect(topLevelArgs(value.slice("light-dark(".length, -1)), `--${name}`).toHaveLength(2);
    }
  });

  it("resolves every opaque role in both themes", () => {
    const translucent = new Set(["scrim", "shadow-color", "canvas-dot"]);
    for (const name of roles.keys()) {
      if (translucent.has(name)) continue;
      for (const theme of ["light", "dark"] as const) expect(() => role(name, theme), `--${name} (${theme})`).not.toThrow();
    }
  });

  for (const theme of ["light", "dark"] as const) {
    it(`meets WCAG contrast for every used pair in the ${theme} theme`, () => {
      const failures = PAIRS.flatMap(([fg, bg, min]) => {
        const ratio = contrast(role(fg, theme), role(bg, theme));
        return ratio < min ? [`--${fg} on --${bg}: ${ratio.toFixed(2)} < ${min}`] : [];
      });
      expect(failures).toEqual([]);
    });
  }
});

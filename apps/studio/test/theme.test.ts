import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { nextThemeChoice, parseThemeChoice, resolvedTheme, THEME_COLOR, THEME_KEY } from "../src/design/theme.ts";

describe("theme choice", () => {
  it("keeps a stored choice and falls back to the system for anything else", () => {
    expect(["light", "dark", "system"].map(parseThemeChoice)).toEqual(["light", "dark", "system"]);
    expect([null, "", "Dark", 1, { theme: "dark" }].map(parseThemeChoice)).toEqual(["system", "system", "system", "system", "system"]);
  });

  it("cycles system, light, dark and back", () => {
    expect(nextThemeChoice("system")).toBe("light");
    expect(nextThemeChoice("light")).toBe("dark");
    expect(nextThemeChoice("dark")).toBe("system");
  });

  it("follows the system only when no theme is chosen", () => {
    expect(resolvedTheme("system", true)).toBe("dark");
    expect(resolvedTheme("system", false)).toBe("light");
    expect(resolvedTheme("light", true)).toBe("light");
    expect(resolvedTheme("dark", false)).toBe("dark");
  });

  it("matches the boot script and the page background", () => {
    const boot = readFileSync(new URL("../public/theme-boot.js", import.meta.url), "utf8");
    expect(boot).toContain(`"${THEME_KEY}"`);
    const css = readFileSync(new URL("../src/design/tokens.css", import.meta.url), "utf8");
    // --bg-app is cream-100 in light and ink-950 in dark (semantic.css).
    expect(css).toContain(`--cream-100: ${THEME_COLOR.light};`);
    expect(css).toContain(`--ink-950: ${THEME_COLOR.dark};`);
  });
});

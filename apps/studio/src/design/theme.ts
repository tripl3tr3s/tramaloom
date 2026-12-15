import { useCallback, useEffect, useState } from "react";
import { z } from "zod";

/**
 * The studio's theme: follow the system, or a choice remembered per browser. The choice is a
 * data-theme attribute on <html>; semantic.css does the rest. public/theme-boot.js applies a
 * stored choice before the first paint, so a light page never flashes dark (and back).
 */
export const THEME_KEY = "tramaloom.theme";
const Choice = z.enum(["system", "light", "dark"]);
export type ThemeChoice = z.infer<typeof Choice>;

/** The browser bar color per theme: the page background, --bg-app (semantic.css). */
export const THEME_COLOR = { light: "#f9f5ea", dark: "#070d16" } as const;

/** Whatever storage held, a valid choice; anything else means "follow the system". */
export function parseThemeChoice(raw: unknown): ThemeChoice {
  const r = Choice.safeParse(raw);
  return r.success ? r.data : "system";
}

/** The toggle's order: system, then light, then dark, then back to system. */
export function nextThemeChoice(choice: ThemeChoice): ThemeChoice {
  return choice === "system" ? "light" : choice === "light" ? "dark" : "system";
}

/** The theme actually shown for a choice, given whether the system prefers dark. */
export function resolvedTheme(choice: ThemeChoice, systemDark: boolean): "light" | "dark" {
  return choice === "system" ? (systemDark ? "dark" : "light") : choice;
}

function loadThemeChoice(): ThemeChoice {
  try {
    return parseThemeChoice(localStorage.getItem(THEME_KEY));
  } catch {
    return "system";
  }
}

function saveThemeChoice(choice: ThemeChoice): void {
  try {
    if (choice === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, choice);
  } catch {
    // Blocked storage: the choice still holds until the tab closes.
  }
}

const darkQuery = (): MediaQueryList | null => (typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null);

/** The current choice and a setter; keeps <html data-theme> and the browser bar color in step. */
export function useTheme(): { readonly choice: ThemeChoice; readonly theme: "light" | "dark"; readonly setChoice: (c: ThemeChoice) => void } {
  const [choice, setState] = useState<ThemeChoice>(loadThemeChoice);
  const [systemDark, setSystemDark] = useState(() => darkQuery()?.matches ?? true);

  useEffect(() => {
    const q = darkQuery();
    if (!q) return;
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    q.addEventListener("change", onChange);
    return () => q.removeEventListener("change", onChange);
  }, []);

  const theme = resolvedTheme(choice, systemDark);
  useEffect(() => {
    const root = document.documentElement;
    if (choice === "system") delete root.dataset["theme"];
    else root.dataset["theme"] = choice;
    for (const meta of Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'))) {
      meta.content = THEME_COLOR[theme];
    }
  }, [choice, theme]);

  const setChoice = useCallback((c: ThemeChoice) => {
    saveThemeChoice(c);
    setState(c);
  }, []);
  return { choice, theme, setChoice };
}

import type { Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

// Light and dark themes: the system's by default, a choice that survives a reload, and motion
// that switches off when the system asks for less of it.

const background = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
// --bg-app: cream-100 in light, ink-950 in dark (apps/studio/src/design/).
const LIGHT = "rgb(249, 245, 234)";
const DARK = "rgb(7, 13, 22)";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("tramaloom.welcomed", "1"));
});

test("with no choice made, the studio follows the system", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("main canvas")).toBeVisible();
  await expect.poll(() => background(page)).toBe(LIGHT);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(() => background(page)).toBe(DARK);
  expect(await page.evaluate(() => document.documentElement.dataset["theme"])).toBeUndefined();
});

test("the theme toggle cycles light, dark and system, and the choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /^Theme:/ });
  await expect(toggle).toHaveAccessibleName(/follows the system/);

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect.poll(() => background(page)).toBe(LIGHT);

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  // The boot script applies the stored choice before the studio loads.
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => background(page)).toBe(DARK);

  await page.getByRole("button", { name: /^Theme:/ }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.*/);
  await expect.poll(() => background(page)).toBe(LIGHT);
});

test("reduced motion turns every animation and transition off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const durations = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return ["--dur-fast", "--dur-base", "--dur-slow"].map((d) => root.getPropertyValue(d).trim());
  });
  // The build may write 0ms as 0s.
  for (const d of durations) expect(d).toMatch(/^0m?s$/);
});

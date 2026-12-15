import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { THREAD_COUNT, threadColor } from "../src/design/threads.ts";

describe("threadColor", () => {
  it("gives each position a thread, cycling after the last", () => {
    expect([0, 1, 4, 5, 11].map(threadColor)).toEqual(["var(--thread-1)", "var(--thread-2)", "var(--thread-5)", "var(--thread-1)", "var(--thread-2)"]);
  });

  it("falls back to the first thread for a position that is not a valid index", () => {
    expect([-1, 1.5, Number.NaN].map(threadColor)).toEqual(["var(--thread-1)", "var(--thread-1)", "var(--thread-1)"]);
  });

  it("matches the number of thread roles in semantic.css", () => {
    const css = readFileSync(new URL("../src/design/semantic.css", import.meta.url), "utf8");
    expect(new Set(css.match(/--thread-\d+(?=:)/g)).size).toBe(THREAD_COUNT);
  });
});

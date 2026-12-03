import { describe, expect, it } from "vitest";
import { isFramed } from "../src/ui/framed.ts";

describe("isFramed", () => {
  it("is false for a top-level page", () => {
    const win: { top: unknown; self: unknown } = { top: null, self: null };
    win.top = win;
    win.self = win;
    expect(isFramed(win)).toBe(false);
  });

  it("is true inside another page's frame", () => {
    expect(isFramed({ top: {}, self: {} })).toBe(true);
  });

  it("assumes framed when the browser refuses to say", () => {
    const win = {
      get top(): unknown {
        throw new Error("blocked");
      },
      self: {},
    };
    expect(isFramed(win)).toBe(true);
  });
});

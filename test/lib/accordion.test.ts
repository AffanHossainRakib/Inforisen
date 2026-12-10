import { describe, expect, it } from "vitest";
import { toggleSingleOpen } from "@/lib/accordion";

describe("toggleSingleOpen", () => {
  it("opens a closed item", () => {
    expect(toggleSingleOpen(null, 2)).toBe(2);
  });
  it("closes the currently open item", () => {
    expect(toggleSingleOpen(2, 2)).toBeNull();
  });
  it("switches directly from one open item to another", () => {
    expect(toggleSingleOpen(0, 3)).toBe(3);
  });
});

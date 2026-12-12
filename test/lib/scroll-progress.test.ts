import { describe, expect, it } from "vitest";
import {
  getScrollProgress,
  getScrollToTopBehavior,
  SCROLL_TO_TOP_THRESHOLD_PX,
  shouldShowScrollToTop,
} from "@/lib/scroll-progress";

describe("getScrollProgress", () => {
  it("is 0 at the top and 1 only at the very bottom", () => {
    expect(getScrollProgress(0, 2000, 1000)).toBe(0);
    expect(getScrollProgress(500, 2000, 1000)).toBe(0.5);
    expect(getScrollProgress(1000, 2000, 1000)).toBe(1);
  });

  it("clamps positions past either end (overscroll)", () => {
    expect(getScrollProgress(-50, 2000, 1000)).toBe(0);
    expect(getScrollProgress(5000, 2000, 1000)).toBe(1);
  });

  it("is 0 for a page that cannot scroll (never NaN)", () => {
    expect(getScrollProgress(0, 800, 1000)).toBe(0);
    expect(getScrollProgress(0, 1000, 1000)).toBe(0);
    expect(getScrollProgress(100, 900, 1000)).toBe(0);
  });
});

describe("shouldShowScrollToTop", () => {
  it("pins the show threshold at 400px", () => {
    expect(SCROLL_TO_TOP_THRESHOLD_PX).toBe(400);
    expect(shouldShowScrollToTop(400, 2000, 1000)).toBe(false);
    expect(shouldShowScrollToTop(401, 2000, 1000)).toBe(true);
  });

  it("stays hidden at the top of a scrollable page", () => {
    expect(shouldShowScrollToTop(0, 2000, 1000)).toBe(false);
  });

  it("never shows on a page that cannot scroll, however far the offset claims", () => {
    expect(shouldShowScrollToTop(1000, 800, 1000)).toBe(false);
    expect(shouldShowScrollToTop(1000, 1000, 1000)).toBe(false);
  });
});

describe("getScrollToTopBehavior", () => {
  it("smooth-scrolls normally and jumps under reduced motion", () => {
    expect(getScrollToTopBehavior(false)).toBe("smooth");
    expect(getScrollToTopBehavior(true)).toBe("auto");
  });
});

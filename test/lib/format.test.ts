import { describe, expect, it } from "vitest";
import { countUpValue, easeOutCubic, formatIndianGrouping } from "@/lib/format";

describe("easeOutCubic", () => {
  it("clamps below 0 and above 1", () => {
    expect(easeOutCubic(-1)).toBe(0);
    expect(easeOutCubic(2)).toBe(1);
  });
  it("is 0 at start and 1 at end", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
  });
});

describe("countUpValue", () => {
  it("starts at 0 and lands exactly on target", () => {
    expect(countUpValue(1390199, 0)).toBe(0);
    expect(countUpValue(1390199, 1)).toBe(1390199);
  });
  it("is monotonically non-decreasing", () => {
    let previous = -1;
    for (let p = 0; p <= 1; p += 0.05) {
      const value = countUpValue(13485, p);
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
  });
});

describe("formatIndianGrouping", () => {
  it("formats the Figma stat literals", () => {
    expect(formatIndianGrouping(13485)).toBe("13,485");
    expect(formatIndianGrouping(4298)).toBe("4,298");
    expect(formatIndianGrouping(13590)).toBe("13,590");
    expect(formatIndianGrouping(1390199)).toBe("13,90,199");
    expect(formatIndianGrouping(1109869)).toBe("11,09,869");
    expect(formatIndianGrouping(10561)).toBe("10,561");
  });
  it("leaves small numbers untouched", () => {
    expect(formatIndianGrouping(0)).toBe("0");
    expect(formatIndianGrouping(999)).toBe("999");
  });
});

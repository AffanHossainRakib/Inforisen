import { describe, expect, it } from "vitest";
import {
  DEFAULT_THEME,
  resolveTheme,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  toggleTheme,
} from "@/lib/theme";

describe("resolveTheme", () => {
  it("returns light only for the exact stored light value", () => {
    expect(resolveTheme("light")).toBe("light");
  });

  it("returns the dark default for dark, missing, and empty values", () => {
    expect(resolveTheme("dark")).toBe("dark");
    expect(resolveTheme(null)).toBe(DEFAULT_THEME);
    expect(resolveTheme(undefined)).toBe(DEFAULT_THEME);
    expect(resolveTheme("")).toBe(DEFAULT_THEME);
  });

  it("falls back to dark for garbage values (never follows OS or junk input)", () => {
    expect(resolveTheme("bogus")).toBe("dark");
    expect(resolveTheme("LIGHT")).toBe("dark");
    expect(resolveTheme(" light")).toBe("dark");
  });

  it("defaults to dark", () => {
    expect(DEFAULT_THEME).toBe("dark");
  });
});

describe("toggleTheme", () => {
  it("flips both ways", () => {
    expect(toggleTheme("dark")).toBe("light");
    expect(toggleTheme("light")).toBe("dark");
  });
});

describe("THEME_INIT_SCRIPT", () => {
  it("reads the shared storage key and sets data-theme", () => {
    expect(THEME_STORAGE_KEY).toBe("inforisen-theme");
    expect(THEME_INIT_SCRIPT).toContain(`localStorage.getItem("${THEME_STORAGE_KEY}")`);
    expect(THEME_INIT_SCRIPT).toContain(`setAttribute("data-theme",t)`);
  });

  it("accepts exactly the light and dark values, like resolveTheme", () => {
    expect(THEME_INIT_SCRIPT).toContain(`t==="light"`);
    expect(THEME_INIT_SCRIPT).toContain(`t==="dark"`);
  });
});

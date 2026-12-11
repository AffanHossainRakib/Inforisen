export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "inforisen-theme";

/** First visit is always dark (today's design), regardless of OS preference. */
export const DEFAULT_THEME: Theme = "dark";

/**
 * Resolve a stored value to the effective theme. Anything that is not exactly
 * "light" — "dark", missing, empty, or garbage — falls back to the dark default.
 */
export function resolveTheme(stored: string | null | undefined): Theme {
  return stored === "light" ? "light" : DEFAULT_THEME;
}

export function toggleTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark";
}

/**
 * Inline pre-paint script for the root layout `<head>`: applies the stored
 * theme to `<html data-theme>` before first paint so there is no flash of the
 * wrong theme. Duplicates `resolveTheme`'s exact-value validation because an
 * inline script cannot import; `test/lib/theme.test.ts` pins the key and
 * values so the two cannot drift.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

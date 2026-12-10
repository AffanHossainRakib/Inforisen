"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS } from "./nav-config";

/**
 * Figma Header 1:12089 (Cycle 0 shell): wordmark, nav, Sign Up, theme toggle.
 * Toggle is state-only until D4 (no light theme designed in Figma).
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled ? "border-b border-white/10 bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-22 max-w-350 items-center justify-between px-6">
        <a href="#home" className="font-brand text-6 font-extrabold tracking-tight text-white">
          Inforisen
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-white/90 transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button href="#home" variant="text" size="sm" className="hidden sm:inline-flex">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            Sign Up
          </Button>

          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Dark theme"
            onClick={() => setDark((value) => !value)}
            className="relative h-8 w-15.5 shrink-0 rounded-full border border-primary/50 bg-panel transition focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span
              aria-hidden="true"
              className={`absolute top-1/2 h-6.5 w-6.5 -translate-y-1/2 rounded-full bg-linear-to-b from-primary-light to-primary-deep shadow-sm transition-all duration-300 ${
                dark ? "left-8" : "left-0.75"
              }`}
            />
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile"
          className="border-t border-white/10 bg-black/95 px-6 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base text-white transition hover:bg-white/5 hover:text-primary-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

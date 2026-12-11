"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LockIcon } from "@/components/ui/LockIcon";
import { resolveTheme, THEME_STORAGE_KEY, toggleTheme } from "@/lib/theme";
import { NAV_ITEMS } from "./nav-config";

/**
 * Figma Header 1:12089 (Cycle 0 shell): wordmark, nav, Sign Up, theme toggle.
 * The toggle drives the site-wide theme: it reads/writes `data-theme` on
 * `<html>` (set pre-paint by the root-layout script) and persists the choice.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    // Re-apply after dev StrictMode remounts clear <html> attributes (Next.js
    // flash-prevention guide); a no-op in production.
    if (stored === "light" || stored === "dark") {
      document.documentElement.setAttribute("data-theme", stored);
    }
    setDark(resolveTheme(document.documentElement.getAttribute("data-theme") ?? stored) === "dark");
    setMounted(true);
  }, []);

  const onToggleTheme = () => {
    const next = toggleTheme(dark ? "dark" : "light");
    setDark(next === "dark");
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (e.g. private mode): theme still applies this session.
    }
  };

  return (
    // Unscrolled the header sits on the dark hero band, so pin dark variables
    // for its subtree; scrolled it becomes a translucent themed bar.
    <header
      {...(scrolled ? {} : { "data-on-dark": "" })}
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-foreground/10 bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-22 max-w-350 items-center justify-between px-6">
        <a href="#home" className="font-brand text-6 font-extrabold tracking-tight text-foreground">
          Inforisen
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-foreground/90 transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="#home"
            className="hidden items-center gap-1.5 text-sm leading-normal font-semibold text-foreground transition hover:text-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
          >
            <LockIcon />
            Sign Up
          </a>

          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Dark theme"
            onClick={onToggleTheme}
            className="relative h-8 w-15.5 shrink-0 overflow-hidden rounded-full bg-[#f7f2f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* Figma Toggle 1:12123: desert illustration track, sun knob (dark = right). */}
            <Image
              src="/figma/toggle-desert-v2.jpg"
              alt=""
              fill
              sizes="62px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className={`absolute top-0.5 size-7 overflow-hidden rounded-full shadow-[0_4.8px_9.6px_rgba(0,0,0,0.15)] ${
                mounted ? "transition-[left] duration-300 motion-reduce:transition-none" : ""
              } ${dark ? "left-8" : "left-0.5"}`}
            >
              {/* Figma's knob is a GIF of the rays turning; a slow spin of the still frame matches it. */}
              <Image
                src="/figma/toggle-sun.png"
                alt=""
                width={28}
                height={28}
                className="animate-[spin_12s_linear_infinite] motion-reduce:animate-none"
              />
            </span>
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/15 text-foreground lg:hidden"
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
          className="border-t border-foreground/10 bg-background/95 px-6 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base text-foreground transition hover:bg-foreground/5 hover:text-primary-light"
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

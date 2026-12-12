/**
 * Scroll-to-top button logic: how far down the page the user has scrolled, whether
 * the button should be showing, and how the jump to the top should animate.
 */

/** Pixels of scroll past which the scroll-to-top button appears. */
export const SCROLL_TO_TOP_THRESHOLD_PX = 400;

/**
 * Page scroll progress as a 0–1 fraction: 0 at the top, 1 only at the very bottom.
 * A page that cannot scroll (document no taller than the viewport) is always 0, and
 * out-of-range positions (iOS overscroll past either end) clamp into range.
 */
export function getScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

/**
 * The button shows only when there is room to go back to: the page actually scrolls
 * and the user has scrolled past the threshold.
 */
export function shouldShowScrollToTop(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
): boolean {
  return scrollHeight > viewportHeight && scrollY > SCROLL_TO_TOP_THRESHOLD_PX;
}

/** Smooth-scroll to the top, unless the user prefers reduced motion. */
export function getScrollToTopBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? "auto" : "smooth";
}

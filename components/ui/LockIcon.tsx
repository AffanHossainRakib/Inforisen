/** Padlock glyph used on Figma's sign-up CTAs. Figma vector (in its 16x16
 *  frame): 10x13 centreline, 1.5px stroke, round caps/joins. */
export function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5.5 8V4a2.5 2.5 0 0 1 5 0v4" />
      <rect x="3" y="8" width="10" height="6.5" rx="1.5" />
    </svg>
  );
}

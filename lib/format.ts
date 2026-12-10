/** Ease-out cubic for count-up animations. `t` is clamped to [0, 1]. */
export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - (1 - clamped) ** 3;
}

/** Animated counter value at `progress` (0..1) toward `target`. */
export function countUpValue(target: number, progress: number): number {
  return Math.round(target * easeOutCubic(progress));
}

/**
 * Indian digit grouping (last 3 digits, then pairs), matching the Figma stats
 * literals: 1390199 -> "13,90,199", 1109869 -> "11,09,869", 13485 -> "13,485".
 */
export function formatIndianGrouping(value: number): string {
  const rounded = Math.round(Math.abs(value));
  const digits = String(rounded);
  if (digits.length <= 3) return digits;
  const lastThree = digits.slice(-3);
  let rest = digits.slice(0, -3);
  const groups: string[] = [];
  while (rest.length > 2) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest.length > 0) groups.unshift(rest);
  return `${groups.join(",")},${lastThree}`;
}

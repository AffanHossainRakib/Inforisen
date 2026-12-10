/**
 * Single-open accordion logic: toggling the open item closes it,
 * toggling a closed item opens it (and closes any other).
 */
export function toggleSingleOpen(current: number | null, index: number): number | null {
  return current === index ? null : index;
}

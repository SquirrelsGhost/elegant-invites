/** Shared SVG path builders for the Amalfi Botanical illustrations. */

/** A pointed leaf lying along the x-axis, base at the origin. */
export function leafPath(length: number): string {
  const belly = length * 0.27;
  return `M0 0 Q${length * 0.45} ${-belly} ${length} 0 Q${length * 0.45} ${belly} 0 0Z`;
}

/** A lemon hanging from the origin (stalk at the top). */
export const LEMON_PATH = "M0 2 C15 2 21 16 19 30 C17 46 8 52 0 57 C-8 52 -17 46 -19 30 C-21 16 -15 2 0 2Z";

export const LEAF_GREENS = ["#5A7452", "#6E8A5E", "#48603F", "#7F9A6C"] as const;

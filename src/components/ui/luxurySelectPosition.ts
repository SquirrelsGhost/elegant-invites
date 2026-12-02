export interface DropdownRect {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxHeight: number;
  flipUp: boolean;
}

/**
 * Computes fixed viewport coordinates for a portaled select menu, flipping upward near the bottom edge.
 */
export function computeDropdownRect(
  triggerRect: DOMRect,
  align: "start" | "end",
  minWidth = 0,
  maxMenuHeight = 272,
): DropdownRect {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(vw - 24, Math.max(triggerRect.width, minWidth));
  const rawLeft = align === "end" ? triggerRect.right - width : triggerRect.left;
  const left = Math.max(12, Math.min(rawLeft, vw - width - 12));
  const spaceBelow = vh - triggerRect.bottom - 16;
  const spaceAbove = triggerRect.top - 16;
  const flipUp = spaceBelow < Math.min(maxMenuHeight, 220) && spaceAbove > spaceBelow;
  const maxHeight = Math.max(140, Math.min(maxMenuHeight, flipUp ? spaceAbove : spaceBelow));

  return flipUp
    ? { bottom: vh - triggerRect.top + 6, left, width, maxHeight, flipUp: true }
    : { top: triggerRect.bottom + 6, left, width, maxHeight, flipUp: false };
}

export interface ToolbarPlacementInput {
  /** Top edge (viewport px) of the visible scrolling area, below any fixed admin header. */
  visibleTop: number;
  containerTop: number;
  containerBottom: number;
  toolbarHeight: number;
}

/** Returns the fixed `top` for the toolbar, or null when it should stay in normal flow. */
export function getFloatingToolbarTop({
  visibleTop,
  containerTop,
  containerBottom,
  toolbarHeight,
}: ToolbarPlacementInput): number | null {
  const scrolledPastTop = containerTop < visibleTop;
  const stillVisible = containerBottom > visibleTop;
  if (!scrolledPastTop || !stillVisible) return null;

  // Stop at the bottom edge so the toolbar never hangs below the editor.
  return Math.min(visibleTop, containerBottom - toolbarHeight);
}

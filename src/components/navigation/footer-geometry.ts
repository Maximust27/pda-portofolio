// Pure geometry for the delayed foreground overlap. All dimensions are
// viewport CSS pixels, independent of scroll position.
export function getFooterOverlayGeometry({ viewport, headerHeight, stageHeight, footerHeight, motionAllowed }: {
  viewport: number;
  headerHeight: number;
  stageHeight: number;
  footerHeight: number;
  motionAllowed: boolean;
}) {
  const available = viewport - headerHeight;
  const initialVisible = footerHeight * 0.5;
  const distance = Math.floor(Math.min(footerHeight - initialVisible, stageHeight, available - initialVisible));
  if (!motionAllowed || available < 320 || distance < 48 || !Number.isFinite(distance)) return null;
  return { distance, top: viewport - stageHeight - initialVisible };
}

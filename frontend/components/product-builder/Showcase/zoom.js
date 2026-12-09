// Zoom and pan maths for the showcase (design D10), ported from the legacy script.
export const ZOOM_MIN = 1;
export const ZOOM_MAX = 3;
export const ZOOM_STEP = 1.5; // the plus and minus buttons
export const DETAIL_BASE = 1.75; // the upper-body view is already zoomed this much

export const clampZoom = (z) => Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
export const zoomLabel = (z) => `${Math.round(z * 100)}%`;
export const canZoomOut = (z) => z > ZOOM_MIN + 0.001;
export const canZoomIn = (z) => z < ZOOM_MAX - 0.001;

// One wheel notch scales by e^(-deltaY * .0015), at most 1.4 either way.
export const wheelFactor = (deltaY) => Math.min(1.4, Math.max(1 / 1.4, Math.exp(-deltaY * 0.0015)));

// At 100% the look is centred. Zoomed in, the pan stops where the render would leave the frame completely.
export function clampPan({ zoom, panX, panY, figWidth, figHeight, view }) {
  if (zoom <= 1) return { zoom: 1, panX: 0, panY: 0 };
  const base = view === 'detail' ? DETAIL_BASE : 1;
  const maxX = (figWidth * (base * zoom - 1)) / 2;
  const maxY = (figHeight * (base * zoom - 1)) / 2;
  return {
    zoom,
    panX: Math.max(-maxX, Math.min(maxX, panX)),
    panY: Math.max(-maxY, Math.min(maxY, panY)),
  };
}

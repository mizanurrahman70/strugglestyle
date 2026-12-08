import { pinkedPoints } from './utils';

// The shared zig-zag ("pinked") clip path every swatch uses (`clip-path: url(#pinked)`).
// Pinked edge plus a soft sheen over the weave.
export function PinkedDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <clipPath id="pinked" clipPathUnits="objectBoundingBox">
        <polygon points={pinkedPoints()} />
      </clipPath>
    </svg>
  );
}

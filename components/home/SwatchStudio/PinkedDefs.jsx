import { studioClasses as c } from './classes';
import { pinkedPoints } from './utils';

// The shared zig-zag ("pinked") clip path every swatch uses (`clip-path: url(#pinked)`).
export function PinkedDefs() {
  return (
    <svg width="0" height="0" className={c.defs} aria-hidden="true">
      <clipPath id="pinked" clipPathUnits="objectBoundingBox">
        <polygon points={pinkedPoints()} />
      </clipPath>
    </svg>
  );
}

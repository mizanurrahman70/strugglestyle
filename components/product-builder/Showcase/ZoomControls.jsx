import { zoomClasses as c } from './classes';
import { canZoomIn, canZoomOut, zoomLabel } from './zoom';

// The glass zoom pill over the top right of the showcase: out, the current percentage, in, reset.
export function ZoomControls({ zoom, onIn, onOut, onReset }) {
  const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true };
  return (
    <div className={c.root} role="group" aria-label="Zoom the look" data-zoom-controls>
      <button
        type="button"
        className={c.button}
        aria-label="Zoom out"
        title="Zoom out"
        disabled={!canZoomOut(zoom)}
        onClick={onOut}
      >
        <svg {...icon}>
          <path d="M5 12h14" />
        </svg>
      </button>
      <output className={c.value} aria-live="polite">
        {zoomLabel(zoom)}
      </output>
      <button
        type="button"
        className={c.button}
        aria-label="Zoom in"
        title="Zoom in"
        disabled={!canZoomIn(zoom)}
        onClick={onIn}
      >
        <svg {...icon}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <button type="button" className={c.button} aria-label="Reset zoom" title="Reset zoom" onClick={onReset}>
        <svg {...icon}>
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
      </button>
    </div>
  );
}

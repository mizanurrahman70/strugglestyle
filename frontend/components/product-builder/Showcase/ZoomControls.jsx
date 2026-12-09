import { canZoomIn, canZoomOut, zoomLabel } from './zoom';

// The glass zoom pill over the top right of the showcase: out, the current percentage, in, reset.
export function ZoomControls({ zoom, onIn, onOut, onReset }) {
  const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true };
  return (
    <div
      className="absolute top-5 right-5 z-[4] flex items-center gap-[2px] rounded-[999px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.7)] p-1 shadow-[0_12px_26px_-16px_rgba(15,31,23,.45)] backdrop-blur-[16px] [transition:opacity_.3s] group-data-[view=fabric]/show:pointer-events-none group-data-[view=fabric]/show:opacity-0 lt-760:top-3 lt-760:right-3 lt-760:p-[3px]"
      role="group"
      aria-label="Zoom the look"
      data-zoom-controls
    >
      <button
        type="button"
        className="grid size-8 place-items-center rounded-full [transition:background_.2s,transform_.2s_var(--spring)] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 hover:enabled:bg-[rgba(15,31,23,.08)] active:enabled:[transform:scale(.94)] disabled:cursor-default disabled:opacity-30 lt-760:size-7 [&_svg]:size-[15px]"
        aria-label="Zoom out"
        title="Zoom out"
        disabled={!canZoomOut(zoom)}
        onClick={onOut}
      >
        <svg {...icon}>
          <path d="M5 12h14" />
        </svg>
      </button>
      <output
        className="min-w-[42px] text-center text-[11.5px] font-semibold text-muted [font-variant-numeric:tabular-nums] lt-760:min-w-9 lt-760:text-[10.5px]"
        aria-live="polite"
      >
        {zoomLabel(zoom)}
      </output>
      <button
        type="button"
        className="grid size-8 place-items-center rounded-full [transition:background_.2s,transform_.2s_var(--spring)] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 hover:enabled:bg-[rgba(15,31,23,.08)] active:enabled:[transform:scale(.94)] disabled:cursor-default disabled:opacity-30 lt-760:size-7 [&_svg]:size-[15px]"
        aria-label="Zoom in"
        title="Zoom in"
        disabled={!canZoomIn(zoom)}
        onClick={onIn}
      >
        <svg {...icon}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <button
        type="button"
        className="grid size-8 place-items-center rounded-full [transition:background_.2s,transform_.2s_var(--spring)] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 hover:enabled:bg-[rgba(15,31,23,.08)] active:enabled:[transform:scale(.94)] disabled:cursor-default disabled:opacity-30 lt-760:size-7 [&_svg]:size-[15px]"
        aria-label="Reset zoom"
        title="Reset zoom"
        onClick={onReset}
      >
        <svg {...icon}>
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
      </button>
    </div>
  );
}

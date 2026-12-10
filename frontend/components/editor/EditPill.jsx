'use client';

// The "Edit" button: a pill with a pencil, easy to see and to reach with the keyboard.
export function EditPill({ label, className = 'absolute top-3 left-1/2 z-[70] -translate-x-1/2', onClick }) {
  return (
    <button
      type="button"
      data-editor-edit
      data-editor-chrome
      onClick={onClick}
      aria-label={`Edit ${label}`}
      title={`Edit ${label}`}
      className={`${className} flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white/95 py-1.5 pr-4 pl-1.5 text-[14px] leading-none font-semibold tracking-[.01em] text-neutral-900 shadow-[0_6px_20px_rgba(0,0,0,.2)] backdrop-blur-md transition-all duration-200 ease-out outline-none hover:-translate-y-0.5 hover:border-green-800 hover:shadow-[0_10px_28px_rgba(0,0,0,.28)] focus-visible:ring-4 focus-visible:ring-green-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95`}
    >
      <span className="grid size-7 place-items-center rounded-full bg-green-800 text-white">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </span>
      Edit
    </button>
  );
}

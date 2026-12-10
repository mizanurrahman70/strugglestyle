'use client';

// Wraps one section on the canvas: an outline on hover, a label, selection on click. Links and buttons inside do
// not navigate while editing (the click is caught before they see it), except the controls marked data-editor-live.
export function EditableSection({ id, label, badge, selected, hidden, preview, onSelect, children }) {
  if (preview) return <div data-section-id={id} className={hidden ? 'hidden' : ''}>{children}</div>;
  return (
    <div
      data-section-id={id}
      data-selected={selected || undefined}
      className={`group/edit relative outline-2 -outline-offset-2 transition-[outline-color] ${selected ? 'outline outline-green-700' : 'outline outline-transparent hover:outline-green-700/50'} ${hidden ? 'opacity-40' : ''}`}
      onClickCapture={(e) => {
        // Slider arrows, dots, tabs and the like (marked data-editor-live) keep working so the page can be paged;
        // the section is still selected, but no text field is focused for them.
        if (e.target.closest?.('[data-editor-edit]')) {
          e.preventDefault();
          e.stopPropagation();
          onSelect(id, null);
          return;
        }
        if (e.target.closest?.('[data-editor-live]')) {
          onSelect(id, null);
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        onSelect(id, e.target);
      }}
    >
      <span className={`pointer-events-none absolute bottom-2 left-2 z-[60] rounded bg-green-800 px-2 py-0.5 text-[12px] font-medium text-white ${selected ? '' : 'opacity-0 group-hover/edit:opacity-100'}`}>
        {label}
        {badge && <em className="ml-2 not-italic opacity-80">{badge}</em>}
        {hidden && <em className="ml-2 not-italic opacity-80">Hidden</em>}
      </span>
      {!selected && <button
        type="button"
        data-editor-edit
        aria-label={`Edit ${label}`}
        aria-pressed={!!selected}
        title={`Edit ${label}`}
        className={`absolute top-3 left-1/2 z-[70] flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 text-[14px] leading-none font-semibold tracking-[.01em] backdrop-blur-md transition-all duration-200 ease-out outline-none hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,.28)] focus-visible:ring-4 focus-visible:ring-green-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95 ${selected ? 'border-green-900 bg-green-900 text-white shadow-[0_8px_24px_rgba(0,0,0,.3)]' : 'border-black/10 bg-white/95 text-neutral-900 shadow-[0_6px_20px_rgba(0,0,0,.2)] hover:border-green-800'}`}
      >
        <span className={`grid size-7 place-items-center rounded-full transition-colors ${selected ? 'bg-white text-green-900' : 'bg-green-800 text-white'}`}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </span>
        {selected ? 'Editing' : 'Edit'}
      </button>}
      {children}
    </div>
  );
}

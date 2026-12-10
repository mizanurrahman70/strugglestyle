'use client';

import { EditPill } from './EditPill';

// Wraps one section on the canvas: an outline on hover, a label, selection on click. Links and buttons inside do
// not navigate while editing (the click is caught before they see it), except the controls marked data-editor-live.
export function EditableSection({ id, label, badge, pillClass, selected, hidden, preview, onSelect, children }) {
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
        // A section opens in the panel only from its Edit button (above). Once it is open, a click on its text or an
        // element that names its field (data-field) jumps to that field. Otherwise the click does nothing, so
        // links and buttons do not navigate while editing; slider arrows, tabs and the like (data-editor-live) keep working.
        const live = e.target.closest?.('[data-editor-live]');
        if (live) {
          const clicks = live.closest('[data-editor-clicks]');
          if (clicks && e.target.closest('a[href]')) e.preventDefault();
          if (selected) {
            const field = e.target.closest?.('[data-field]')?.dataset.field ?? null;
            onSelect(id, clicks && !field ? e.target : null, field);
          }
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (selected) onSelect(id, e.target, e.target.closest?.('[data-field]')?.dataset.field ?? null);
      }}
    >
      <span className={`pointer-events-none absolute bottom-2 left-2 z-[60] rounded bg-green-800 px-2 py-0.5 text-[12px] font-medium text-white ${selected ? '' : 'opacity-0 group-hover/edit:opacity-100'}`}>
        {label}
        {badge && <em className="ml-2 not-italic opacity-80">{badge}</em>}
        {hidden && <em className="ml-2 not-italic opacity-80">Hidden</em>}
      </span>
      {!selected && (pillClass ? (
        <EditPill label={label} className={pillClass} />
      ) : (
        // Stays centred just under the toolbar and header while the section is on screen, so the Edit button is always reachable.
        <div className="pointer-events-none sticky top-[calc(56px+var(--hdr,85px)+12px)] z-[70] flex h-0 items-start justify-center">
          <EditPill label={label} className="pointer-events-auto relative shrink-0 whitespace-nowrap" />
        </div>
      ))}
      {children}
    </div>
  );
}

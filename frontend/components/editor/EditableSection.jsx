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
      {!selected && <EditPill label={label} className={pillClass} />}
      {children}
    </div>
  );
}

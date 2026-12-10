'use client';

import { useEffect } from 'react';
import { registry } from '@strugglestyle/sections';
import { FieldList } from './fields/FieldList';
import { ItemsEditor } from './ItemsEditor';
import { EditorScope } from './sync';
import { highlight, unhighlight } from './focusField';

// The editing panel for the selected section: its fields, or, for a section that shows another page's content,
// a note saying where it is edited.
export function SidePanel({ section, errors, onChange, onClose, source, collectionNames = [], click, openSlug }) {
  useEffect(() => unhighlight, [section?.id]);
  if (!section) return null;
  const def = registry.get(section.type);
  return (
    <aside className="[&_*]:min-w-0 [&_input]:max-w-full [&_textarea]:max-w-full [&_select]:max-w-full fixed top-0 right-0 bottom-0 z-[10000] w-[380px] overflow-x-hidden overflow-y-auto overscroll-contain border-l border-[#d8d2c4] bg-[#fbf9f4] p-4 pt-[72px] text-text" aria-label="Section settings"
      onFocusCapture={(e) => e.target.matches?.('input, textarea, select') && highlight(e.target)}
      onBlurCapture={unhighlight}
      onKeyDown={(e) => {
        // Escape closes the panel, unless it was meant for a dialog or a list that is open inside it.
        if (e.key === 'Escape' && !e.defaultPrevented && !e.target.closest?.('[role="dialog"]')) onClose();
      }}
    >
      <EditorScope.Provider value={section.id}>
          {/* Stays at the top while the form scrolls, so it can always be closed. */}
          <div className="sticky -top-4 z-10 -mx-4 -mt-4 mb-4 flex items-center justify-between gap-3 border-b border-[#e6e0d2] bg-[#fbf9f4]/95 px-4 py-3 backdrop-blur">
            <h2 className="m-0 truncate text-[18px] font-semibold">{def?.label ?? section.type}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              title="Close (Esc)"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d8d2c4] bg-white py-1 pr-3 pl-2.5 text-[13px] font-medium text-text transition-colors hover:border-green-700 hover:bg-green-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
              Close
            </button>
          </div>
          {source ? (
            <p className="m-0 text-[14px]">Opening {source.label}…</p>
          ) : (
            <FieldList fields={def.fields} value={section.props} onChange={onChange} path={[]} errors={errors} />
          )}
          {!source && collectionNames.length > 0 && <ItemsEditor key={section.id} names={collectionNames} click={click} openSlug={openSlug} />}
      </EditorScope.Provider>
    </aside>
  );
}

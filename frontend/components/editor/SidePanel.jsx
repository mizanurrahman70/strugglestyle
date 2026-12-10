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
    >
      <EditorScope.Provider value={section.id}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="m-0 text-[18px] font-semibold">{def?.label ?? section.type}</h2>
            <button type="button" className="text-[13px] text-muted hover:text-text" onClick={onClose}>Close</button>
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

'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { defaultItem, fieldLabel, formatPath } from '@strugglestyle/sections';
import { FieldList } from './FieldList';
import { useOpenPath } from '../fieldPaths';
import { EditorScope, announceOpen, useEditorSelect } from '../sync';

const BTN = 'rounded border border-[#d8d2c4] px-2 py-0.5 text-[12px] hover:bg-[#f4efe4] disabled:opacity-40';

// A list of items with the same fields: collapsible, add, duplicate, remove (with confirmation) and reorder.
// min and max are enforced by disabling the buttons; the server checks them again.
export function RepeaterField({ name, field, value, onChange, path, errors }) {
  const items = value ?? [];
  const [open, setOpen] = useState(0);
  const set = (next) => onChange(next);
  // Tell the page which item is open, so slides, tabs and maps on the left show it; and follow the page when
  // its own controls (dots, arrows) choose another one.
  const scope = useContext(EditorScope);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (open >= 0) announceOpen(name, scope, { index: open });
  }, [open, name, scope]);
  useEditorSelect(name, scope, ({ index }) => index < items.length && setOpen(index));
  // A click on the page that names a field inside one of the items opens that item.
  useOpenPath(formatPath(path), (index) => index < items.length && setOpen(index));
  const move = (i, to) => {
    const next = [...items];
    next.splice(to, 0, next.splice(i, 1)[0]);
    set(next);
    setOpen(to);
  };
  const title = (item, i) => (field.itemLabel && item?.[field.itemLabel]) || `Item ${i + 1}`;
  const error = errors[formatPath(path)];
  return (
    <fieldset className="mb-4 rounded-md border border-[#e6e0d2] p-3">
      <legend className="px-1 text-[13px] font-semibold text-text">{fieldLabel(name, field)}</legend>
      {field.help && <p className="mb-2 text-[12px] text-muted">{field.help}</p>}
      {items.map((item, i) => {
        const itemPath = [...path, i];
        const hasError = Object.keys(errors).some((p) => p.startsWith(formatPath(itemPath)));
        return (
          <div key={i} className={`mb-2 rounded-md border ${hasError ? 'border-red-600' : 'border-[#e6e0d2]'}`}>
            <div className="flex items-center gap-1 px-2 py-1.5">
              <button type="button" className="flex-1 truncate text-left text-[13px] font-medium" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {i + 1}. {title(item, i)}
              </button>
              <button type="button" className={BTN} aria-label="Move up" disabled={i === 0} onClick={() => move(i, i - 1)}>↑</button>
              <button type="button" className={BTN} aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>↓</button>
              <button type="button" className={BTN} disabled={items.length >= field.max} onClick={() => { set([...items.slice(0, i + 1), structuredClone(item), ...items.slice(i + 1)]); setOpen(i + 1); }}>Copy</button>
              <button
                type="button"
                className={BTN}
                disabled={items.length <= field.min}
                onClick={() => window.confirm(`Remove "${title(item, i)}"?`) && (set(items.filter((_, k) => k !== i)), setOpen(-1))}
              >
                Remove
              </button>
            </div>
            {open === i && (
              <div className="border-t border-[#e6e0d2] p-3">
                <FieldList fields={field.item} value={item} onChange={(next) => set(items.map((it, k) => (k === i ? next : it)))} path={itemPath} errors={errors} />
              </div>
            )}
          </div>
        );
      })}
      {error && <p className="mb-2 text-[12px] font-medium text-red-600" role="alert">{error}</p>}
      <button type="button" className={BTN} disabled={items.length >= field.max} onClick={() => { set([...items, defaultItem(field)]); setOpen(items.length); }}>
        + Add
      </button>
    </fieldset>
  );
}

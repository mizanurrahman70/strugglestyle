'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// A small modal for the editor: replaces the browser's own prompt and confirm boxes. Escape or a click outside
// closes it; Enter confirms. With `field`, it asks for one line of text and `onConfirm` gets it.
export function Dialog({ title, message, field, confirmLabel = 'OK', danger = false, busy = false, onConfirm, onCancel }) {
  const [value, setValue] = useState(field?.initial ?? '');
  const input = useRef(null);
  const id = useId();
  const error = field?.validate?.(value.trim()) ?? null;
  const ok = !busy && (!field || (value.trim() !== '' && !error));

  useEffect(() => {
    input.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  const submit = (e) => {
    e.preventDefault();
    if (ok) onConfirm(value.trim());
  };

  return createPortal(
    <div
      data-editor-chrome
      className="fixed inset-0 z-[200] grid place-items-center bg-black/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => e.target === e.currentTarget && onCancel()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-t`}
        onSubmit={submit}
        className="w-full max-w-[400px] rounded-xl border border-[#e6e0d2] bg-white p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,.35)]"
      >
        <h2 id={`${id}-t`} className="m-0 text-[17px] font-semibold text-text">{title}</h2>
        {message && <p className="mt-1.5 mb-0 text-[13px] leading-[1.5] text-muted">{message}</p>}
        {field && (
          <div className="mt-4">
            <label htmlFor={`${id}-f`} className="mb-1 block text-[12px] font-medium text-text">{field.label}</label>
            <input
              id={`${id}-f`}
              ref={input}
              value={value}
              maxLength={field.max}
              placeholder={field.placeholder}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              className="w-full rounded-md border border-[#d8d2c4] bg-white px-3 py-2 text-[14px] outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/20"
            />
            <p className={`mt-1.5 mb-0 min-h-[18px] text-[12px] ${error ? 'text-red-600' : 'text-muted'}`}>{error ?? field.hint?.(value.trim())}</p>
          </div>
        )}
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="rounded-md border border-[#d8d2c4] px-4 py-2 text-[13px] hover:bg-[#f6f3ea]">Cancel</button>
          <button
            type="submit"
            disabled={!ok}
            className={`rounded-md px-4 py-2 text-[13px] font-medium text-white disabled:opacity-40 ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-green-800 hover:bg-green-900'}`}
          >
            {busy ? 'Working…' : confirmLabel}
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}

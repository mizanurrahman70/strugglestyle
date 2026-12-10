'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { defaultProps, registry, validateProps } from '@strugglestyle/sections';
import { FieldList } from './fields/FieldList';
import { focusField, highlight, unhighlight } from './focusField';
import { getDraft, saveDraft } from './api';
import { EditorScope } from './sync';

const SETTINGS_SECTIONS = { siteHeader: 'header', siteFooter: 'footer' };
const errorMap = (result) => (result.success ? {} : Object.fromEntries(result.errors.map((e) => [e.path, e.message])));

// The site header or footer is edited right here, on whatever page is open: its wording lives on the "settings" page, which is
// loaded and saved from this panel without leaving the page. A moment after typing stops, the footer on the page updates.
export function FooterPanel({ type = 'siteFooter', click, onClose, onEdited }) {
  const router = useRouter();
  const [data, setData] = useState(null); // { sections, rev }
  const [message, setMessage] = useState(null);
  const [edits, setEdits] = useState(0);
  const latest = useRef(null);

  useEffect(() => {
    let live = true;
    getDraft('settings')
      .then((draft) => {
        if (!live) return;
        // Missing sections are created, and fields added since a section was saved get their default.
        const sections = Object.entries(SETTINGS_SECTIONS).map(([type, id]) => {
          const def = registry.get(type);
          const found = draft.sections.find((s) => s.type === type);
          return found ? { ...found, props: { ...defaultProps(def), ...found.props } } : { id, type, v: def.version, hidden: false, props: defaultProps(def) };
        });
        setData({ sections, rev: draft.rev });
        if (click.text) focusField(click.text, { tries: 12 });
      })
      .catch((e) => live && setMessage(e.message));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load once per opening
  }, []);

  useEffect(() => {
    latest.current = data;
  });
  useEffect(() => unhighlight, []);

  const index = data?.sections.findIndex((s) => s.type === type) ?? -1;
  const footer = index >= 0 ? data.sections[index] : null;
  const def = registry.get(type);
  const errors = footer ? errorMap(validateProps(def, footer.props)) : {};

  const change = (props) => {
    setData((d) => ({ ...d, sections: d.sections.map((s, i) => (i === index ? { ...s, props } : s)) }));
    setEdits((n) => n + 1);
  };

  useEffect(() => {
    if (!edits) return undefined;
    const timer = setTimeout(async () => {
      const cur = latest.current;
      const f = cur?.sections.find((s) => s.type === type);
      if (!cur || !f || !validateProps(def, f.props).success) return;
      try {
        const saved = await saveDraft('settings', cur.sections, cur.rev);
        setData((d) => (d ? { ...d, rev: saved.rev } : d));
        setMessage(null);
        onEdited();
        router.refresh();
      } catch (e) {
        setMessage(e.message);
      }
    }, 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new edit should restart the timer
  }, [edits]);

  return (
    <aside
      className="[&_*]:min-w-0 [&_input]:max-w-full [&_textarea]:max-w-full [&_select]:max-w-full fixed top-0 right-0 bottom-0 z-[10000] w-[380px] overflow-x-hidden overflow-y-auto overscroll-contain border-l border-[#d8d2c4] bg-[#fbf9f4] p-4 pt-[72px] text-text"
      aria-label="Section settings"
      onFocusCapture={(e) => e.target.matches?.('input, textarea') && highlight(e.target)}
      onBlurCapture={unhighlight}
    >
      <EditorScope.Provider value={`site-${type}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="m-0 text-[18px] font-semibold">{def.label}</h2>
          <button type="button" className="text-[13px] text-muted hover:text-text" onClick={onClose}>Close</button>
        </div>
        {footer ? (
          <FieldList fields={def.fields} value={footer.props} onChange={change} path={[]} errors={errors} />
        ) : (
          <p className="text-[13px] text-muted">{message ?? 'Loading…'}</p>
        )}
        {footer && message && <p className="mt-2 text-[13px] text-red-600" role="alert">{message}</p>}
      </EditorScope.Provider>
    </aside>
  );
}

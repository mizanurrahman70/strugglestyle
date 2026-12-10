'use client';

import { createContext, useEffect, useRef } from 'react';

// Two-way link between the side panel and the page on the left (editor only; on the public site nothing
// listens, so the events do nothing).
//   OPEN   panel -> page: an item was opened in the panel; the page shows it (slide, tab, office, step).
//   SELECT page -> panel: the visitor-style controls on the page (dots, arrows, tabs) chose an item; the panel opens it.
// `detail` is { name, index } for a list in a section, or { name, slug } for a collection item. `sectionId` keeps two
// sections that use the same list name apart.
export const OPEN = 'editor:item-open';
export const SELECT = 'editor:page-select';

/** The id of the section whose panel is open, so the lists inside it can say which section they belong to. */
export const EditorScope = createContext(null);

const sectionOf = (el) => el?.closest?.('[data-section-id]')?.dataset.sectionId ?? null;
const same = (a, b) => !a || !b || a === b;

/** Page side: run `onOpen(detail)` when the panel opens an item of list `name` that belongs to this component's section. */
export function useEditorOpen(ref, name, onOpen) {
  const latest = useRef(onOpen);
  useEffect(() => {
    latest.current = onOpen;
  });
  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.name !== name || !same(e.detail.sectionId, sectionOf(ref.current))) return;
      latest.current(e.detail);
    };
    window.addEventListener(OPEN, handler);
    return () => window.removeEventListener(OPEN, handler);
  }, [ref, name]);
}

/** Page side: tell the panel the visitor-style controls chose an item. Call it from clicks, not from autoplay. */
export function announceSelect(ref, name, detail) {
  window.dispatchEvent(new CustomEvent(SELECT, { detail: { name, sectionId: sectionOf(ref.current), ...detail } }));
}

/** Panel side: run `onSelect(detail)` when the page chose an item of list `name` (in the section `scope`, when known). */
export function useEditorSelect(name, scope, onSelect) {
  const latest = useRef(onSelect);
  useEffect(() => {
    latest.current = onSelect;
  });
  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.name === name && same(e.detail.sectionId, scope)) latest.current(e.detail);
    };
    window.addEventListener(SELECT, handler);
    return () => window.removeEventListener(SELECT, handler);
  }, [name, scope]);
}

/** Panel side: tell the page which item was opened. */
export const announceOpen = (name, scope, detail) =>
  window.dispatchEvent(new CustomEvent(OPEN, { detail: { name, sectionId: scope, ...detail } }));

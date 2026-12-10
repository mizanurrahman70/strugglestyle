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

// The last event of each kind, so a component that mounts a moment later (the panel opening, the carousel redrawn
// with a new card) still follows it.
const last = { [OPEN]: { detail: null, at: 0 }, [SELECT]: { detail: null, at: 0 } };
const send = (type, detail) => {
  last[type] = { detail, at: Date.now() };
  window.dispatchEvent(new CustomEvent(type, { detail }));
};

/** The panel's last opened item of list `name`, if it was opened within `ms`; else null. */
export const recentOpen = (name, ms = 4000) => (last[OPEN].detail?.name === name && Date.now() - last[OPEN].at < ms ? last[OPEN].detail : null);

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
  send(SELECT, { name, sectionId: sectionOf(ref?.current ?? ref), ...detail });
}

/** Panel side: run `onSelect(detail)` when the page chose an item of list `name` (in the section `scope`, when known). */
export function useEditorSelect(name, scope, onSelect) {
  const latest = useRef(onSelect);
  useEffect(() => {
    latest.current = onSelect;
  });
  useEffect(() => {
    const follow = (detail) => {
      if (detail?.name === name && same(detail.sectionId, scope)) latest.current(detail);
    };
    // A page click that also opened the panel: this list mounted just after it was sent.
    if (Date.now() - last[SELECT].at < 1500) follow(last[SELECT].detail);
    const handler = (e) => follow(e.detail);
    window.addEventListener(SELECT, handler);
    return () => window.removeEventListener(SELECT, handler);
  }, [name, scope]);
}

/** Panel side: tell the page which item was opened. */
export const announceOpen = (name, scope, detail) => send(OPEN, { name, sectionId: scope, ...detail });

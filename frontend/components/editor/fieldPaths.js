'use client';

import { useEffect, useRef } from 'react';

// Exact links between the panel's fields and what they show on the page, by field path (`collections[0].garments[1].label`,
// the format of validation errors). A page element names its field with `data-field`; every panel field sits in a
// wrapper with `data-path` (FieldRenderer). Used where text matching cannot work: values inside collapsed lists, and
// live widgets such as the product builder.
//   page -> panel: openPath() opens each list along the path, then focuses the field.
//   panel -> page: highlightPath() outlines the elements that show the focused field (or the list item it belongs to).

const PANEL = 'aside[aria-label="Section settings"]';
const OPEN = 'editor:open-path';
let pending = { path: '', at: 0 }; // the last request: lists that mount later (nested ones) still follow it

/** The list item a path belongs to: `collections[0].garments[1].moq` -> `collections[0].garments[1]` ('' for none). */
export const itemOf = (path) => {
  const end = path.lastIndexOf(']');
  return end < 0 ? '' : path.slice(0, end + 1);
};

/** Open the panel field at `path` (from a page click), focusing it once its lists are open. */
export function openPath(path) {
  pending = { path, at: Date.now() };
  window.dispatchEvent(new CustomEvent(OPEN, { detail: { path } }));
  let tries = 0;
  const attempt = () => {
    const panel = document.querySelector(PANEL);
    const wrapper = [...(panel?.querySelectorAll('[data-path]') ?? [])].find(
      (el) => el.dataset.path === path && !el.closest('[data-items]'),
    );
    if (wrapper) {
      const target = wrapper.querySelector('input:not([type="hidden"]), textarea, select, button') ?? wrapper;
      target.focus?.({ preventScroll: true });
      wrapper.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } else if (++tries < 20) setTimeout(attempt, 60);
  };
  setTimeout(attempt, 40);
}

/**
 * For a list field at `listPath` (e.g. `collections[0].garments`): open item `i` when a requested path runs through
 * it, now or (for a list that has just mounted) a moment ago.
 */
export function useOpenPath(listPath, setOpen) {
  const latest = useRef(setOpen);
  useEffect(() => {
    latest.current = setOpen;
  });
  useEffect(() => {
    const follow = (path) => {
      if (!path.startsWith(`${listPath}[`)) return;
      const index = Number.parseInt(path.slice(listPath.length + 1), 10);
      if (Number.isInteger(index)) latest.current(index);
    };
    if (Date.now() - pending.at < 1500) follow(pending.path);
    const handler = (e) => follow(e.detail.path);
    window.addEventListener(OPEN, handler);
    return () => window.removeEventListener(OPEN, handler);
  }, [listPath]);
}

/** The page elements that show the field at `path`, or another field of the same list item. Empty when none. */
export function elementsFor(path, root) {
  if (!path || !root) return [];
  const item = itemOf(path);
  return [...root.querySelectorAll('[data-field]')].filter((el) => {
    const field = el.dataset.field;
    if (field === path) return true;
    return item !== '' && itemOf(field) === item;
  });
}

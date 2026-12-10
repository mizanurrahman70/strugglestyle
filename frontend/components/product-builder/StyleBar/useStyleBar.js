'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { tabAfterKey, tabForHash, tabsOf } from './utils';

const subscribeNever = () => () => {};

// The style bar's behaviour: which tab is active, the roving focus, arrow keys, the URL hash, and whether the
// tabs overflow (which shows the side arrows). Picking a tab puts that style's garments on the avatar.
export function useStyleBar({ styles, repeat, onPick }) {
  const tabs = tabsOf(styles, repeat);
  // A page opened as /products/denim#skirt starts in that style. (The server always renders the first tab.)
  const hashTab = useSyncExternalStore(
    subscribeNever,
    () => tabForHash(styles, location.hash),
    () => 0,
  );
  const [picked, setPicked] = useState(null);
  const active = picked ?? hashTab;
  const [overflow, setOverflow] = useState(false);
  const strip = useRef(null);

  // The server renders the first style; once the hash is known, put that style's garments on the avatar.
  useEffect(() => {
    if (hashTab > 0) onPick(styles[hashTab]);
  }, [hashTab, styles, onPick]);

  useEffect(() => {
    const el = strip.current;
    const observer = new ResizeObserver(() => setOverflow(el.scrollWidth > el.clientWidth + 2));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // `announce`: tell the editor's side panel, which opens that collection (editor only; nothing listens on the site).
  const select = (index, button, announce = true) => {
    if (index === active) return;
    history.replaceState(null, '', `#${tabs[index].id}`);
    button.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    setPicked(index);
    onPick(tabs[index]);
    if (announce) announceSelect(strip, 'collections', { index: index % styles.length });
  };

  // A collection opened in the editor's side panel: show its tab (and so its builder).
  useEditorOpen(strip, 'collections', ({ index }) => {
    const button = strip.current?.querySelector(`[data-tab="${index}"]`);
    if (button) select(index, button, false);
  });

  const onKeyDown = (e) => {
    const all = [...strip.current.querySelectorAll('[data-tab]')];
    const to = tabAfterKey(e.key, all.indexOf(document.activeElement), all.length);
    if (to === null) return;
    e.preventDefault();
    all[to].focus();
    all[to].click();
  };

  const scrollBy = (direction) => {
    strip.current.scrollLeft += direction * strip.current.clientWidth * 0.7;
  };

  return { tabs, active, overflow, strip, select, onKeyDown, scrollBy };
}

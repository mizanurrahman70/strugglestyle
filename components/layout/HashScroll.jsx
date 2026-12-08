'use client';

import { useEffect } from 'react';

// Scrolls to the URL's #anchor once the target is actually on screen. Sections streamed in behind
// Suspense arrive after the browser's own hash scroll has already run (their markup first sits in a
// hidden container), so `/#certifications` would otherwise stay at the top. Gives up after 10 s.
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    const visible = () => {
      const el = document.getElementById(id);
      return el && el.getClientRects().length > 0 ? el : null;
    };
    const go = () => {
      const el = visible();
      if (el) el.scrollIntoView();
      return Boolean(el);
    };
    // Layout settles after the first scroll (carousel fit, images), so scroll again once the page has loaded.
    const settle = () => setTimeout(go, 150);
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
    if (go()) return () => window.removeEventListener('load', settle);
    const observer = new MutationObserver(() => go() && observer.disconnect());
    observer.observe(document.body, { childList: true, subtree: true });
    const giveUp = setTimeout(() => observer.disconnect(), 10000);
    return () => {
      window.removeEventListener('load', settle);
      observer.disconnect();
      clearTimeout(giveUp);
    };
  }, []);
  return null;
}

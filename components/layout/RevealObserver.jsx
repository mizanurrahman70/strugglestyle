'use client';

import { useEffect } from 'react';

// Global scroll reveal (legacy: one IntersectionObserver per page, threshold .12). Adds `in` to each
// `.rv` element the first time it is 12% visible. A MutationObserver picks up `.rv` elements that
// arrive later (sections streamed in behind Suspense, client navigation). Under reduced motion the
// `rv` utility shows everything immediately, so nothing is hidden waiting for this.
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    const watch = (root) => {
      if (root.nodeType !== 1) return;
      if (root.matches('.rv:not(.in)')) io.observe(root);
      root.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));
    };
    watch(document.body);
    const mo = new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach(watch)));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}

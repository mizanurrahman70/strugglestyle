'use client';

import { useEffect, useRef } from 'react';
import { announceSelect, recentOpen, useEditorOpen } from '@/components/editor/sync';
import { attachClipLoader } from './clipLoader';
import { START_INDEX, cardWidth, slotOf, stepIndex, swipeStep, usedHeight, visibleCount } from './utils';

// Drives the endless category carousel (legacy script, same behaviour): positions the cards, steps
// with the arrows or a swipe, and plays the clip of the centred (or hovered) card while it is in view.
// It writes classes, styles and videos on nodes React rendered once and never re-renders (the
// component holds no state), so the two never fight.
export function useCarousel({ trackRef, prevRef, nextRef, ids }) {
  // The controller is rebuilt when the categories change (one added or removed), so the centred card is kept outside it.
  const centre = useRef(START_INDEX);
  const goTo = useRef(null);
  // Editor: a category chosen in the panel (or just added) moves to the centre.
  useEditorOpen(trackRef, 'categories', ({ slug }) => goTo.current?.(slug));
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const cards = [...track.querySelectorAll('.cat')];
    const N = cards.length;
    const cleanups = [];
    let cur = ((centre.current % N) + N) % N;
    let hovered = null;
    let inView = false;
    // Photo first; the clip plays only while a card is hovered. Touch screens have no hover, so there
    // the centred card plays instead.
    const canHover = window.matchMedia('(hover: hover)').matches;

    // One muted looping video per card that has a clip (legacy created them all up front).
    cards.forEach((card) => {
      const src = card.dataset.clip;
      if (!src) {
        card.clip = { play: () => Promise.reject(new Error('no clip')), pause() {} };
        return;
      }
      const v = Object.assign(document.createElement('video'), {
        src,
        muted: true,
        loop: true,
        playsInline: true,
        preload: 'auto',
      });
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.addEventListener('canplay', () => {
        if (card.classList.contains('active') && inView && v.paused) setActive();
      });
      card.querySelector('.media').append(v);
      card.clip = v;
      cleanups.push(attachClipLoader(card, v), () => v.remove());
    });

    const setActive = () => {
      const active = hovered || cards[((cur % N) + N) % N];
      cards.forEach((c) => {
        c.classList.toggle('active', c === active);
        if (c === active && inView && (!canHover || c === hovered)) {
          c.clip
            .play()
            .then(() => c.classList.contains('active') && c.classList.add('playing'))
            .catch(() => {});
        } else {
          c.classList.remove('playing');
          c.clip.pause();
        }
      });
    };

    const layout = () => {
      const width = track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).getPropertyValue('--gap')) || 16;
      const count = visibleCount(width);
      let used = 0;
      if (count > 1) {
        const section = track.closest('section');
        const head = section.querySelector('.cats-head');
        const nav = section.querySelector('.cats-nav');
        used = usedHeight({
          headHeight: head.offsetHeight,
          navHeight: nav.offsetHeight,
          headMargin: parseFloat(getComputedStyle(head).marginBottom),
          navMargin: parseFloat(getComputedStyle(nav).marginTop),
        });
      }
      const cw = cardWidth({ width, gap, count, innerHeight: window.innerHeight, used });
      const resized = Math.abs(cw - (parseFloat(track.style.getPropertyValue('--cw')) || 0)) > 1; // snap, don't sweep
      track.style.setProperty('--cw', `${cw}px`);
      const edge = (count - 1) / 2;
      cards.forEach((c, i) => {
        const x = slotOf(i, cur, N);
        const old = +c.style.getPropertyValue('--x');
        // a card wrapping from one side to the other moves instantly while hidden, so it never sweeps across
        c.classList.toggle('jump', resized || Math.abs(x - old) > 1);
        c.classList.toggle('far', Math.abs(x) > edge);
        c.style.setProperty('--x', x);
      });
      void track.offsetWidth; // apply the instant jumps before turning transitions back on
      cards.forEach((c) => c.classList.remove('jump'));
      setActive();
    };
    const step = (d) => {
      cur = stepIndex(cur, d, N);
      centre.current = cur;
      layout();
      // Editor: the panel follows the card that is now in the middle (nothing listens on the public site).
      announceSelect(track, 'categories', { slug: cards[cur].dataset.slug });
    };
    goTo.current = (slug) => {
      const i = cards.findIndex((c) => c.dataset.slug === slug);
      if (i < 0 || i === cur) return;
      cur = i;
      centre.current = cur;
      layout();
    };

    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };
    cards.forEach((c) => {
      on(c, 'mouseenter', () => {
        hovered = c;
        setActive();
      });
      on(c, 'mouseleave', () => {
        hovered = null;
        setActive();
      });
    });
    let sx = null;
    let moved = false;
    on(track, 'pointerdown', (e) => {
      sx = e.clientX;
      moved = false;
    });
    on(track, 'pointerup', (e) => {
      if (sx === null) return;
      const d = swipeStep(e.clientX - sx);
      sx = null;
      if (d) {
        moved = true;
        step(d);
      }
    });
    on(
      track,
      'click',
      (e) => {
        if (moved) {
          e.preventDefault();
          moved = false;
        }
      },
      true,
    );
    on(prevRef.current, 'click', () => step(-1));
    on(nextRef.current, 'click', () => step(1));

    cards.forEach((c) => c.classList.add('jump'));
    layout();
    // A category that was just opened in the panel (the one just added) is already waiting: show it.
    const opened = recentOpen('categories');
    if (opened?.slug) goTo.current(opened.slug);
    on(window, 'resize', layout);
    on(window, 'load', layout); // fonts and images settled: re-fit to the screen
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        setActive();
      },
      { threshold: 0.1 },
    );
    io.observe(track);
    cleanups.push(() => io.disconnect());

    return () => {
      goTo.current = null;
      cleanups.forEach((fn) => fn());
      cards.forEach((c) => {
        c.clip?.pause?.();
        c.classList.remove('active', 'playing', 'far', 'jump');
      });
    };
  }, [trackRef, prevRef, nextRef, ids]);
}

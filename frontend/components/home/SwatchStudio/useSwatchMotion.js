'use client';

import { useLayoutEffect } from 'react';
import { flightFrames, swatchStyle } from './utils';

// The studio's three animations, run with the Web Animations API on nodes React has rendered (legacy
// used the same calls): the dye spreading over the big swatch, the old swatch lifting off like a page,
// and a swatch arcing into its kit slot. Each is driven by state, so React stays the source of truth.
// Pinked edge plus a soft sheen over the weave.
export function useSwatchMotion({
  swatches,
  bigRef,
  dye,
  dyeRef,
  onDyeDone,
  page,
  pageRef,
  onPageDone,
  flight,
  slotsRef,
  onLanded,
}) {
  // Dye: the new colourway spreads from the clicked dot. A timer backs up onfinish, which can be skipped
  // (e.g. in background tabs).
  useLayoutEffect(() => {
    const el = dyeRef.current;
    if (!dye || !el) return undefined;
    const anim = el.animate([{ clipPath: `circle(0% at ${dye.at})` }, { clipPath: `circle(150% at ${dye.at})` }], {
      duration: 800,
      easing: 'cubic-bezier(.4,0,.2,1)',
    });
    const done = () => onDyeDone(dye);
    const timer = setTimeout(done, 900);
    anim.onfinish = done;
    return () => {
      clearTimeout(timer);
      anim.onfinish = null;
      anim.cancel();
    };
  }, [dye, dyeRef, onDyeDone]);

  // Page flip: the old swatch lifts off the swatch-book ring, revealing the new one beneath.
  useLayoutEffect(() => {
    if (!page) return undefined;
    pageRef.current?.animate(
      [
        { transform: 'perspective(900px) rotateX(0)', filter: 'brightness(1)' },
        { transform: 'perspective(900px) rotateX(-100deg)', filter: 'brightness(.65)', opacity: 0 },
      ],
      { duration: 650, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
    );
    bigRef.current?.animate(
      [
        { transform: 'scale(.97)', filter: 'brightness(.88)' },
        { transform: 'none', filter: 'none' },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' },
    );
    const timer = setTimeout(onPageDone, 700);
    return () => clearTimeout(timer);
  }, [page, pageRef, bigRef, onPageDone]);

  // Fly to the kit: a copy of the big swatch turns over once in the air; the slot's own swatch stays
  // hidden until it lands, then the slot pops.
  useLayoutEffect(() => {
    if (!flight) return undefined;
    const slot = slotsRef.current?.children[flight.index];
    const target = slot?.querySelector('[data-fab]');
    const big = bigRef.current;
    if (!target || !big) return undefined;
    const from = big.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const el = document.createElement('span');
    el.className =
      "bg-(color:--c) bg-(image:--img) bg-cover bg-center block [clip-path:url(#pinked)] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))] pointer-events-none fixed z-[60]";
    const vars = swatchStyle(swatches[flight.swatch], flight.colour);
    Object.entries(vars).forEach(([name, value]) => el.style.setProperty(name, value));
    Object.assign(el.style, {
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
    });
    document.body.append(el);
    target.style.opacity = 0;
    el.animate(flightFrames(from, to), { duration: 850, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    const timer = setTimeout(() => {
      el.remove();
      target.style.opacity = '';
      onLanded(flight.index);
    }, 850);
    return () => {
      clearTimeout(timer);
      el.remove();
      target.style.opacity = '';
    };
  }, [flight, swatches, slotsRef, bigRef, onLanded]);
}

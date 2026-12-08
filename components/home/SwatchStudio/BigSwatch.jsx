'use client';

import { useRef, useState } from 'react';
import { loupeTransforms, swatchStyle } from './utils';

// The large swatch: the painted colourway, the dye layer spreading over it, the old swatch lifting off
// as a "page", the code label and the loupe that follows the mouse. The loupe's position is written
// straight to its node (it changes on every pointer move); everything else is rendered from state.
// Like legacy, the loupe's inner texture box has no background rule, so it shows an empty lens.
// Pinked edge plus a soft sheen over the weave.
export function BigSwatch({ swatches, paint, dye, page, label, loupeColour, refs }) {
  const { bigRef, dyeRef, pageRef } = refs;
  const loupe = useRef(null);
  const inner = useRef(null);
  const [zoom, setZoom] = useState(false);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !loupe.current || !inner.current) return;
    const rect = bigRef.current.getBoundingClientRect();
    const t = loupeTransforms(rect, e.clientX - rect.left, e.clientY - rect.top, loupe.current.clientWidth);
    loupe.current.style.transform = t.loupe;
    Object.assign(inner.current.style, { width: t.width, height: t.height, transform: t.inner });
    setZoom(true);
  };

  const swatch = (state) => swatches[state.swatch];
  return (
    <span
      className="fab-sh relative block [filter:drop-shadow(0_6px_10px_rgba(33,28,22,.16))] [transition:transform_.45s_var(--ease)]"
      id="swBigSh"
    >
      <span
        className={
          "group/big relative block aspect-square cursor-crosshair bg-(color:--c) bg-(image:--img) bg-cover bg-center [clip-path:url(#pinked)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))] after:content-['']"
        }
        id="swBig"
        ref={bigRef}
        style={swatchStyle(swatch(paint), paint.colour)}
        data-zoom={zoom ? '' : undefined}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setZoom(false)}
      >
        {dye && (
          <span
            className="pointer-events-none absolute inset-0 bg-(color:--c) bg-(image:--img) bg-cover bg-center"
            ref={dyeRef}
            style={swatchStyle(swatch(dye), dye.colour)}
          />
        )}
        <span
          className="pointer-events-none absolute top-0 left-0 z-[2] size-[150px] overflow-hidden rounded-full border-[3px] border-white opacity-0 shadow-[0_10px_30px_-6px_rgba(0,0,0,.45)] [transition:opacity_.2s] group-data-[zoom]/big:opacity-100"
          ref={loupe}
          aria-hidden="true"
        >
          <div
            className="absolute top-0 left-0 [transform-origin:0_0]"
            ref={inner}
            style={swatchStyle(swatch(loupeColour), loupeColour.colour)}
          />
        </span>
        <span className="absolute bottom-4 left-4 z-[1] rounded-[3px] bg-white px-[9px] py-[5px] text-[10.5px] font-semibold tracking-[.1em] text-green-800 shadow-[0_1px_3px_rgba(0,0,0,.15)]">
          {label}
        </span>
      </span>
      {page && (
        <span
          key={page.key}
          className={
            "pointer-events-none absolute inset-0 z-[3] block [transform-origin:50%_0] bg-(color:--c) bg-(image:--img) bg-cover bg-center [clip-path:url(#pinked)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))] after:content-['']"
          }
          ref={pageRef}
          style={swatchStyle(swatch(page), page.colour)}
        />
      )}
    </span>
  );
}

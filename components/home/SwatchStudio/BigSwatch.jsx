'use client';

import { useRef, useState } from 'react';
import { studioClasses as c } from './classes';
import { loupeTransforms, swatchStyle } from './utils';

// The large swatch: the painted colourway, the dye layer spreading over it, the old swatch lifting off
// as a "page", the code label and the loupe that follows the mouse. The loupe's position is written
// straight to its node (it changes on every pointer move); everything else is rendered from state.
// Like legacy, the loupe's inner texture box has no background rule, so it shows an empty lens.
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
    <span className={c.fabSh} id="swBigSh">
      <span
        className={c.big}
        id="swBig"
        ref={bigRef}
        style={swatchStyle(swatch(paint), paint.colour)}
        data-zoom={zoom ? '' : undefined}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setZoom(false)}
      >
        {dye && <span className={c.dye} ref={dyeRef} style={swatchStyle(swatch(dye), dye.colour)} />}
        <span className={c.loupe} ref={loupe} aria-hidden="true">
          <div className={c.loupeInner} ref={inner} style={swatchStyle(swatch(loupeColour), loupeColour.colour)} />
        </span>
        <span className={c.label}>{label}</span>
      </span>
      {page && <span key={page.key} className={c.page} ref={pageRef} style={swatchStyle(swatch(page), page.colour)} />}
    </span>
  );
}

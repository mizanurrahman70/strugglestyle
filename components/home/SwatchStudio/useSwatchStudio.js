'use client';

import { useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useKit } from './useKit';
import { useSwatchMotion } from './useSwatchMotion';
import { KIT_MAX, dyeOrigin, kitIndex } from './utils';

// All swatch studio state and actions (legacy: setSwatch, setColour, dye, flip, fly, renderKit):
//   selected   which swatch is open, and the colourway chosen for each swatch
//   paint      what the big swatch currently shows (it lags `picked` while the dye spreads)
//   dye/page   the dye layer and the lifting old "page", both rendered by SwatchCard
//   flight     the swatch arcing into the kit, `pop` the index of the slot that just received it
export function useSwatchStudio(swatches) {
  const reduce = useReducedMotion();
  const [kit, setKit] = useKit(swatches);
  const [selected, setSelected] = useState(0);
  const [picked, setPicked] = useState(() => swatches.map(() => 0));
  const [paint, setPaint] = useState({ swatch: 0, colour: 0 });
  const [dye, setDye] = useState(null);
  const [page, setPage] = useState(null);
  const [flight, setFlight] = useState(null);
  const [pop, setPop] = useState(null);
  const bigRef = useRef(null);
  const dyeRef = useRef(null);
  const pageRef = useRef(null);
  const slotsRef = useRef(null);
  const liveDye = useRef(null);
  const counter = useRef(0);

  const onDyeDone = useCallback((layer) => {
    setPaint({ swatch: layer.swatch, colour: layer.colour });
    setDye(null);
    liveDye.current = null;
  }, []);
  const onPageDone = useCallback(() => setPage(null), []);
  const onLanded = useCallback((index) => setPop(index), []);
  useSwatchMotion({ swatches, bigRef, dye, dyeRef, onDyeDone, page, pageRef, onPageDone, flight, slotsRef, onLanded });

  // Choose a colourway of swatch `swatch`. With a dot (a click) the new colour spreads from it; a
  // second pick mid-dye first settles the first one, as legacy did.
  const chooseColour = (swatch, colour, dot) => {
    setPicked((p) => p.map((v, i) => (i === swatch ? colour : v)));
    if (liveDye.current) setPaint({ swatch: liveDye.current.swatch, colour: liveDye.current.colour });
    liveDye.current = null;
    if (reduce || !dot || !bigRef.current) {
      setDye(null);
      setPaint({ swatch, colour });
      return;
    }
    const layer = {
      swatch,
      colour,
      at: dyeOrigin(bigRef.current.getBoundingClientRect(), dot.getBoundingClientRect()),
    };
    liveDye.current = layer;
    setDye(layer);
  };

  const selectSwatch = (index) => {
    if (index === selected) return;
    if (!reduce) setPage({ key: ++counter.current, ...paint });
    setSelected(index);
    chooseColour(index, picked[index]);
  };

  // Any change to the kit clears the "pop" (legacy re-rendered the slots), so only a fresh landing pops.
  const toggleKit = () => {
    setPop(null);
    const colour = picked[selected];
    const at = kitIndex(kit, swatches[selected], colour);
    if (at > -1) return setKit(kit.filter((_, i) => i !== at));
    if (kit.length >= KIT_MAX) return undefined;
    setKit([...kit, { code: swatches[selected].code, c: colour }]);
    return setFlight({ id: ++counter.current, index: kit.length, swatch: selected, colour });
  };
  const removeFromKit = (index) => {
    setPop(null);
    setKit(kit.filter((_, i) => i !== index));
  };

  const has = kitIndex(kit, swatches[selected], picked[selected]) > -1;
  return {
    kit,
    selected,
    picked,
    paint,
    dye,
    page,
    popIndex: pop,
    has,
    full: kit.length >= KIT_MAX,
    refs: { bigRef, dyeRef, pageRef, slotsRef },
    selectSwatch,
    chooseColour,
    toggleKit,
    removeFromKit,
  };
}

'use client';

import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { builderReducer, initBuilder } from './builderReducer';

// The builder's state plus bound actions. One reducer holds the selection, view, flyout and calculator fields,
// so every panel, the dock and the rail flyout change the same look through the same rules.
// `style` is the tab's outfit when tabs share one catalogue (local data); null when the catalogue has its own first look.
export function useBuilderState(cat, style = null) {
  const [state, dispatch] = useReducer(builderReducer, { cat, style }, initBuilder);
  const send = useCallback((action) => dispatch({ ...action, cat }), [cat]);
  // A new catalogue (the editor saved a change and the page refreshed) re-checks the look against it.
  const first = useRef(cat);
  useEffect(() => {
    if (first.current !== cat) send({ type: 'catalogue' });
  }, [cat, send]);
  const actions = useMemo(
    () => ({
      pickGarment: (id) => send({ type: 'garment', id }),
      pickColour: (garment, colour) => send({ type: 'colour', garment, colour }),
      pickFabric: (id) => send({ type: 'fabric', id }),
      pickStyle: (style) => send({ type: 'style', style }),
      pickWash: (id) => send({ type: 'wash', id }),
      pickSize: (id) => send({ type: 'size', id }),
      setView: (view) => send({ type: 'view', view }),
      openFly: (open) => send({ type: 'fly', open }),
      closeFly: () => send({ type: 'fly', open: null }),
      setInput: (name, value) => send({ type: 'input', name, value }),
    }),
    [send],
  );
  return { state, actions };
}

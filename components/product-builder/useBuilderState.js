'use client';

import { useCallback, useMemo, useReducer } from 'react';
import { builderReducer, initBuilder } from './builderReducer';

// The builder's state plus bound actions. One reducer holds the selection, view, flyout and calculator fields,
// so every panel, the dock and the rail flyout change the same look through the same rules.
export function useBuilderState(cat) {
  const [state, dispatch] = useReducer(builderReducer, { cat, style: cat.styles?.[0] ?? null }, initBuilder);
  const send = useCallback((action) => dispatch({ ...action, cat }), [cat]);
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

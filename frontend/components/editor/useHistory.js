'use client';

import { useCallback, useRef, useState } from 'react';

const LIMIT = 100;
const MERGE_MS = 800;

// A value with undo and redo. Edits that follow each other within MERGE_MS count as one step, so typing a
// word is one undo, not one per letter.
export function useHistory(initial) {
  const [state, setState] = useState({ value: initial, past: [], future: [] });
  const lastEdit = useRef(0);
  const set = useCallback((next) => {
    const now = Date.now();
    const merge = now - lastEdit.current < MERGE_MS;
    lastEdit.current = now;
    setState((s) => ({ value: next, past: merge && s.past.length ? s.past : [...s.past, s.value].slice(-LIMIT), future: [] }));
  }, []);
  const undo = useCallback(() => {
    lastEdit.current = 0;
    setState((s) => (s.past.length ? { value: s.past.at(-1), past: s.past.slice(0, -1), future: [s.value, ...s.future] } : s));
  }, []);
  const redo = useCallback(() => {
    lastEdit.current = 0;
    setState((s) => (s.future.length ? { value: s.future[0], past: [...s.past, s.value], future: s.future.slice(1) } : s));
  }, []);
  return { value: state.value, set, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}

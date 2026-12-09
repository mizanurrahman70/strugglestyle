'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ApiError, saveDraft } from './api';

const DELAY_MS = 800;

// Saves `sections` to the draft a moment after the last edit, when they are valid. `status` is one of
// saved | pending | saving | invalid | conflict | error. Server field errors (422) come back as `serverErrors`.
// After each save the page refreshes so the canvas (drawn on the server) shows the new draft.
export function useAutosave({ pageKey, sections, valid, initialRev }) {
  const router = useRouter();
  const [savedSections, setSavedSections] = useState(sections);
  const [phase, setPhase] = useState('idle'); // idle | saving | conflict | error
  const [serverErrors, setServerErrors] = useState({});
  const [rev, setRev] = useState(initialRev);
  const state = useRef({});
  useEffect(() => {
    state.current = { sections, savedSections, rev };
  });

  const flush = useCallback(async () => {
    const { sections: toSave, savedSections: already, rev: baseRev } = state.current;
    if (toSave === already) return true;
    setPhase('saving');
    try {
      const result = await saveDraft(pageKey, toSave, baseRev);
      state.current.savedSections = toSave;
      state.current.rev = result.rev;
      setRev(result.rev);
      setSavedSections(toSave);
      setServerErrors({});
      setPhase('idle');
      router.refresh();
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) setPhase('conflict');
      else if (error instanceof ApiError && error.status === 422) {
        setServerErrors(Object.fromEntries((error.details?.errors ?? []).map((e) => [e.path, e.message])));
        setPhase('idle');
      } else setPhase('error');
      return false;
    }
  }, [pageKey, router]);

  useEffect(() => {
    if (sections === savedSections || !valid || phase === 'conflict') return undefined;
    const timer = setTimeout(flush, DELAY_MS);
    return () => clearTimeout(timer);
  }, [sections, savedSections, valid, phase, flush]);

  useEffect(() => {
    const guard = (e) => {
      if (state.current.sections !== state.current.savedSections) e.preventDefault();
    };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, []);

  const unsaved = sections !== savedSections;
  const hasServerErrors = Object.keys(serverErrors).length > 0;
  let status = 'saved';
  if (phase === 'saving' || phase === 'conflict' || phase === 'error') status = phase;
  else if (unsaved) status = !valid || hasServerErrors ? 'invalid' : 'pending';
  return { status, serverErrors, flush, rev };
}

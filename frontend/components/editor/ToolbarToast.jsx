'use client';

import { useEffect, useState } from 'react';
import { Icon } from './ToolbarIcon';

export const TEXT = {
  saved: 'All changes saved',
  pending: 'Unsaved changes…',
  saving: 'Saving…',
  invalid: 'Fix the highlighted fields to save',
  conflict: 'Changed elsewhere: reload to see the latest',
  error: 'Could not save. Retrying on the next edit',
};

// A message in the middle of the bar for what the person just asked for: Publishing…, Published, or a problem.
export function Toast({ status }) {
  const [gone, setGone] = useState(null);
  useEffect(() => {
    if (status !== 'published') return undefined;
    const t = setTimeout(() => setGone('published'), 3500);
    return () => clearTimeout(t);
  }, [status]);
  const kind = status === 'publishing' ? 'work' : status === 'published' && gone !== 'published' ? 'ok' : status === 'conflict' || status === 'error' ? 'bad' : null;
  if (!kind) return null;
  const label = status === 'publishing' ? 'Publishing…' : status === 'published' ? 'Published' : TEXT[status];
  return (
    <div
      role="status"
      className={`pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold shadow-[0_8px_24px_rgba(0,0,0,.35)] ${kind === 'ok' ? 'bg-[#2f9e5f] text-white' : kind === 'bad' ? 'bg-[#d64545] text-white' : 'bg-white text-green-900'}`}
    >
      {kind === 'work' && <span className="size-3.5 animate-spin rounded-full border-2 border-green-900/30 border-t-green-900" />}
      {kind === 'ok' && <Icon d={<path d="M20 6 9 17l-5-5" />} />}
      {label}
    </div>
  );
}

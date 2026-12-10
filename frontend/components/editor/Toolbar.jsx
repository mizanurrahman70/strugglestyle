'use client';

import { Icon } from './ToolbarIcon';
import { TEXT, Toast } from './ToolbarToast';

const GHOST = 'inline-flex h-9 items-center gap-2 rounded-full border border-white/20 px-4 text-[14px] font-medium text-white transition hover:border-white/50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/20 disabled:hover:bg-transparent';
const DOT = { saved: 'bg-[#4ade80]', pending: 'bg-[#fbbf24]', saving: 'bg-[#fbbf24] animate-pulse', invalid: 'bg-[#f87171]', conflict: 'bg-[#f87171]', error: 'bg-[#f87171]' };

export function Toolbar({ status, hasChanges, canUndo, canRedo, onUndo, onRedo, onPublish, onDiscard, exitHref, back, preview, onTogglePreview }) {
  const busy = status === 'saving' || status === 'publishing';
  const shown = TEXT[status];
  return (
    <header data-editor-chrome className="fixed top-0 right-0 left-0 z-[10001] flex h-14 items-center gap-3 border-b border-white/10 bg-green-900 px-4 text-white">
      <a href={exitHref} className={GHOST}>
        <Icon d={<path d="M19 12H5m6-7-7 7 7 7" />} />
        Exit editor
      </a>
      {back && (
        <a href={back.href} className={GHOST}>
          <Icon d={<path d="m15 18-6-6 6-6" />} />
          {back.label}
        </a>
      )}
      {shown && (
        <span className="ml-1 hidden items-center gap-2 text-[13px] text-white/70 xl:flex">
          <span className={`size-2 rounded-full ${DOT[status]}`} />
          {shown}
        </span>
      )}
      <Toast status={status} />
      <span className="flex-1" />
      <button type="button" className={`${GHOST} ${preview ? 'border-white/50 bg-white/15' : ''}`} aria-pressed={preview} onClick={onTogglePreview}>
        <Icon d={<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>} />
        {preview ? 'Back to editing' : 'Preview'}
      </button>
      <span className="mx-1 h-6 w-px bg-white/15" />
      <button type="button" className={`${GHOST} px-3`} disabled={!canUndo} onClick={onUndo} title="Undo">
        <Icon d={<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" />} />
        Undo
      </button>
      <button type="button" className={`${GHOST} px-3`} disabled={!canRedo} onClick={onRedo} title="Redo">
        <Icon d={<path d="m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3" />} />
        Redo
      </button>
      <button type="button" className={GHOST} disabled={busy || !hasChanges} onClick={onDiscard}>Discard changes</button>
      <button
        type="button"
        className="inline-flex h-9 items-center gap-2 rounded-full bg-[#e3c98e] px-5 text-[14px] font-semibold text-green-900 shadow-sm transition hover:bg-[#ecd9a8] disabled:cursor-not-allowed disabled:opacity-40"
        disabled={busy || status === 'invalid' || status === 'conflict'}
        onClick={onPublish}
      >
        <Icon d={<path d="M20 6 9 17l-5-5" />} />
        Save &amp; publish
      </button>
    </header>
  );
}

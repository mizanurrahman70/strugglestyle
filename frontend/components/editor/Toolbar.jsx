'use client';

const BTN = 'rounded-md border border-white/30 px-3 py-1.5 text-[14px] hover:bg-white/10 disabled:opacity-40';
const TEXT = {
  saved: 'All changes saved',
  pending: 'Unsaved changes…',
  saving: 'Saving…',
  invalid: 'Fix the highlighted fields to save',
  conflict: 'Changed elsewhere: reload to see the latest',
  error: 'Could not save. Retrying on the next edit',
  publishing: 'Publishing…',
  published: 'Published',
};

export function Toolbar({ status, hasChanges, canUndo, canRedo, onUndo, onRedo, onPublish, onDiscard, exitHref, back, preview, onTogglePreview }) {
  const busy = status === 'saving' || status === 'publishing';
  return (
    <header data-editor-chrome className="fixed top-0 right-0 left-0 z-[10001] flex h-14 items-center gap-3 bg-green-900 px-4 text-white">
      <a href={exitHref} className="text-[14px] underline-offset-2 hover:underline">← Exit editor</a>
      {back && <a href={back.href} className="ml-2 text-[14px] underline-offset-2 hover:underline">← Back to {back.label}</a>}
      <span className="ml-2 text-[14px] opacity-90" role="status">{TEXT[status]}</span>
      <span className="flex-1" />
      <button type="button" className={`${BTN} ${preview ? 'bg-white/20' : ''}`} aria-pressed={preview} onClick={onTogglePreview}>{preview ? 'Back to editing' : 'Preview'}</button>
      <button type="button" className={BTN} disabled={!canUndo} onClick={onUndo}>Undo</button>
      <button type="button" className={BTN} disabled={!canRedo} onClick={onRedo}>Redo</button>
      <button type="button" className={BTN} disabled={busy || !hasChanges} onClick={onDiscard}>Discard changes</button>
      <button type="button" className="rounded-md bg-white px-4 py-1.5 text-[14px] font-semibold text-green-900 disabled:opacity-40" disabled={busy || status === 'invalid' || status === 'conflict'} onClick={onPublish}>
        Save &amp; publish
      </button>
    </header>
  );
}

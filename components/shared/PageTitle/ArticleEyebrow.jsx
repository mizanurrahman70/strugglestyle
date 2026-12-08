// Category tag and publication date above an article title.
export function ArticleEyebrow({ tag, date, dateLabel }) {
  return (
    <div className={'mb-4 flex items-center justify-center gap-[14px] text-[13px] text-muted'}>
      <span className={'rounded-[999px] bg-green-100 px-[11px] py-1 text-[12px] font-semibold text-green-700'}>
        {tag}
      </span>
      <time className={'[font-variant-numeric:tabular-nums]'} dateTime={date}>
        {dateLabel}
      </time>
    </div>
  );
}

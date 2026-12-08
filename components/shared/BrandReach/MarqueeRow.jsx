import { BrandTile } from './BrandTile';

// One scrolling row: the logos, an optional visible second pass, and hidden copies that make the
// loop seamless (aria-hidden, display:contents). `rowKind` picks how the row behaves while filtering.
export function MarqueeRow({ row, rowKind }) {
  const { items, reversed, visibleRepeat, hiddenCopies, hiddenAlt } = row;
  const cls = [
    'flex w-max gap-4 [animation:mq_50s_linear_infinite] group-hover/mq:[animation-play-state:paused] group-data-[filtered]/mq:w-auto group-data-[filtered]/mq:flex-wrap group-data-[filtered]/mq:justify-center group-data-[filtered]/mq:px-8 group-data-[filtered]/mq:[animation:none]',
    reversed && '[animation:mq_58s_linear_infinite_reverse]',
    rowKind === 'home' && reversed && 'group-data-[filtered]/mq:hidden!',
    rowKind === 'partners' && 'group-data-[filtered]/mq:[&:not(:has([data-match]))]:hidden',
  ];
  return (
    <div className={cls.filter(Boolean).join(' ')} {...(reversed ? { 'data-rev': '' } : {})}>
      {items.map((item) => (
        <BrandTile key={item.key} item={item} alt />
      ))}
      {visibleRepeat && items.map((item) => <BrandTile key={`r-${item.key}`} item={item} alt repeat />)}
      {Array.from({ length: hiddenCopies }, (_, copy) => (
        <div key={copy} className="contents group-data-[filtered]/mq:hidden!" aria-hidden="true">
          {items.map((item) => (
            <BrandTile key={item.key} item={item} alt={hiddenAlt} />
          ))}
        </div>
      ))}
    </div>
  );
}

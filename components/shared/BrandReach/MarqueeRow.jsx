import { BrandTile } from './BrandTile';
import { reachClasses as c } from './classes';

// One scrolling row: the logos, an optional visible second pass, and hidden copies that make the
// loop seamless (aria-hidden, display:contents). `rowKind` picks how the row behaves while filtering.
export function MarqueeRow({ row, rowKind }) {
  const { items, reversed, visibleRepeat, hiddenCopies, hiddenAlt } = row;
  const cls = [
    c.row,
    reversed && c.rowReversed,
    rowKind === 'home' && reversed && c.rowHideRev,
    rowKind === 'partners' && c.rowHideEmpty,
  ];
  return (
    <div className={cls.filter(Boolean).join(' ')} {...(reversed ? { 'data-rev': '' } : {})}>
      {items.map((item) => (
        <BrandTile key={item.key} item={item} alt />
      ))}
      {visibleRepeat && items.map((item) => <BrandTile key={`r-${item.key}`} item={item} alt repeat />)}
      {Array.from({ length: hiddenCopies }, (_, copy) => (
        <div key={copy} className={c.hiddenCopy} aria-hidden="true">
          {items.map((item) => (
            <BrandTile key={item.key} item={item} alt={hiddenAlt} />
          ))}
        </div>
      ))}
    </div>
  );
}

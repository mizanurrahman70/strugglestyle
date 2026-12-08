import { Button } from '@/components/ui/Button/Button';
import { Img } from '@/components/ui/Img';
import { withQuery } from '@/utils/query';
import { panelClasses as c } from './classes';
import { lookLabel, lowestMoq, pieceMoq, quoteQuery } from './utils';

// The side panel for the front look: number, pieces, MOQ, style code and the quote link.
// Keyed on the look so the title and the piece rows replay their entrance, like the legacy re-render.
export function InLookPanel({ look, index, count }) {
  const facts = [
    ['Lowest MOQ', lowestMoq(look.pieces)],
    ['Style code', look.code],
    ['Quote reply', 'Within 1 business day'],
    ['Shipping', 'FOB Chattogram or to your port'],
  ];
  return (
    <aside className={c.panel} aria-live="polite">
      <div className={c.top}>
        <span className={c.number}>{lookLabel(index, count)}</span>
        <span className={c.pieceCount}>{look.pieces.length} pieces</span>
      </div>
      <h3 key={`name-${look.id}`} className={c.name}>
        {look.name}
      </h3>
      <p className={c.category}>
        Category · <b>{look.category}</b>
      </p>
      <h4 className={c.heading}>Pieces in this look</h4>
      <ul key={`pieces-${look.id}`} className={c.pieces}>
        {look.pieces.map((piece, k) => (
          <li key={piece.name} className={c.piece} style={{ '--k': k }}>
            <Img src={piece.swatch} alt="" className={c.swatch} />
            <div>
              <b className={c.pieceName}>{piece.name}</b>
              <span className={c.pieceDetail}>{piece.detail}</span>
            </div>
            <em className={c.pieceMoq}>
              MOQ<strong className={c.pieceMoqValue}>{pieceMoq(piece.moq)}</strong>
            </em>
          </li>
        ))}
      </ul>
      <Button href={withQuery('/quote', quoteQuery(look))} className={c.button}>
        Request a quote for this look
      </Button>
      <dl className={c.facts}>
        {facts.map(([label, value]) => (
          <div key={label} className={c.fact}>
            <dt className={c.factLabel}>{label}</dt>
            <dd className={c.factValue}>{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

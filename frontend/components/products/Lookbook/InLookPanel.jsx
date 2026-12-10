import { Button } from '@/components/ui/Button/Button';
import { Img } from '@/components/ui/Img';
import { withQuery } from '@/utils/query';
import { lookLabel, lowestMoq, pieceMoq, quoteQuery } from './utils';

// The side panel for the front look: number, pieces, MOQ, style code and the quote link.
// Keyed on the look so the title and the piece rows replay their entrance, like the legacy re-render.
export function InLookPanel({ look, index, count, panel }) {
  const facts = [
    [panel.lowestMoqLabel, lowestMoq(look.pieces)],
    [panel.styleCodeLabel, look.code],
    ...panel.facts.map((fact) => [fact.label, fact.value]),
  ];
  return (
    <aside
      className="relative z-[1] flex min-w-0 flex-col justify-start border-l border-border bg-white px-10 pt-10 pb-8 lt-1180:border-t lt-1180:border-l-0 lt-1180:px-8 lt-1180:py-7 gt-1180:overflow-y-auto gt-1180:[overscroll-behavior:contain] wide-short-700:px-7 wide-short-700:pt-4 wide-short-700:pb-3"
      aria-live="polite"
    >
      <div className="mb-[14px] flex items-center justify-between">
        <span className="font-head text-[14px] font-semibold tracking-[.02em] text-green-700">
          {lookLabel(index, count)}
        </span>
        <span className="rounded-[999px] bg-green-100 px-[11px] py-[5px] text-[12px] font-semibold text-green-700">
          {look.pieces.length} {panel.piecesUnit}
        </span>
      </div>
      <h3
        key={`name-${look.id}`}
        className="[animation:pieceIn_.45s_var(--ease)_both] text-[28px] leading-[1.05] tracking-[-.02em] wide-short-700:text-[22px]"
      >
        {look.name}
      </h3>
      <p className="mt-[6px] mb-[18px] text-[14px] text-muted wide-short-700:mt-[2px] wide-short-700:mb-[6px] [&_b]:text-text">
        {panel.categoryLabel} · <b>{look.category}</b>
      </p>
      <h4 className="mb-[6px] font-body text-[12.5px] font-semibold text-muted">{panel.piecesTitle}</h4>
      <ul key={`pieces-${look.id}`} className="mb-[18px] list-none border-t border-border wide-short-700:mb-2">
        {look.pieces.map((piece, k) => (
          <li
            key={`${k}-${piece.name}`}
            className="grid [animation:pieceIn_.45s_var(--ease)_both] grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-border py-[10px] [animation-delay:calc(var(--k)*.06s)] wide-short-700:gap-[10px] wide-short-700:py-1"
            style={{ '--k': k }}
          >
            <Img
              src={piece.swatch}
              alt=""
              className="size-11 rounded-[12px] bg-soft object-cover shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)] wide-short-700:size-[30px] wide-short-700:rounded-[8px]"
            />
            <div>
              <b className="block text-[14px] leading-[1.3] font-semibold">{piece.name}</b>
              <span className="mt-[2px] block text-[12.5px] text-muted">{piece.detail}</span>
            </div>
            <em className="text-right text-[11.5px] leading-[1.3] font-semibold whitespace-nowrap text-muted not-italic">
              {panel.moqLabel}<strong className="block text-[13.5px] text-text">{pieceMoq(piece.moq)}</strong>
            </em>
          </li>
        ))}
      </ul>
      <Button
        href={withQuery('/quote', quoteQuery(look))}
        className="w-full wide-short-700:py-[10px] wide-mid-820:py-3"
      >
        {panel.quoteButton}
      </Button>
      <dl className="mt-[18px] border-t border-border wide-short-700:mt-[6px]">
        {facts.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-border py-[10px] wide-short-700:py-1">
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="text-right text-[13.5px] leading-[1.3] font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

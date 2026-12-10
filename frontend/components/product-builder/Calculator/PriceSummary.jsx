// "Estimated price" per piece or set, and the order total. Dashes while a field needs fixing.
import { useBuilderText, useFieldPaths } from '../BuilderText';

export function PriceSummary({ price, unitSuffix }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4" aria-live="polite">
      <div>
        <small className="block text-[11.5px] text-muted" {...wording('estimate')}>
          {t.estimate}
        </small>
        <div className="font-head text-[34px] leading-[1.05] font-bold tracking-[-.02em] [font-variant-numeric:tabular-nums] [&_small]:inline [&_small]:font-body [&_small]:text-[13px] [&_small]:font-medium [&_small]:tracking-[0] [&_small]:text-muted">
          {price ? (
            <>
              {price.unitLabel} <small>/ {unitSuffix}</small>
            </>
          ) : (
            '—'
          )}
        </div>
      </div>
      <div className="text-right [&_b]:block [&_b]:font-head [&_b]:text-[17px] [&_b]:leading-[1.2] [&_b]:font-semibold [&_b]:[font-variant-numeric:tabular-nums]">
        <small className="block text-[11.5px] text-muted" {...wording('total')}>
          {t.total}
        </small>
        <b>{price ? price.totalLabel : '—'}</b>
      </div>
    </div>
  );
}

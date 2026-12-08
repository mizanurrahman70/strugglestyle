import { calcClasses as c } from './classes';

// "Estimated price" per piece or set, and the order total. Dashes while a field needs fixing.
export function PriceSummary({ price, unitSuffix }) {
  return (
    <div className={c.sum} aria-live="polite">
      <div>
        <small className={c.sumLabel}>Estimated price</small>
        <div className={c.unitPrice}>
          {price ? (
            <>
              {price.unitLabel} <small>/ {unitSuffix}</small>
            </>
          ) : (
            '—'
          )}
        </div>
      </div>
      <div className={c.total}>
        <small className={c.sumLabel}>Order total</small>
        <b>{price ? price.totalLabel : '—'}</b>
      </div>
    </div>
  );
}

import { SelectionRow } from './SelectionRow';
import { sideClasses as c } from './classes';

// "Your selection": what the visitor configured in a builder, from the address. Every value is
// rendered as text (React escapes it), never as HTML. Hidden when nothing came from a builder.
export function SelectionCard({ copy, rows, estimate }) {
  if (!rows.length) return null;
  return (
    <div className={c.selection} aria-live="polite">
      <h3 className={c.selTitle}>
        {copy.title} <span className={c.selBadge}>{copy.badge}</span>
      </h3>
      <dl className={c.list}>
        {rows.map(([label, value]) => (
          <SelectionRow key={label} label={label} value={value} />
        ))}
      </dl>
      {estimate && (
        <div className={c.estimate}>
          <span>Estimate</span>
          <b className={c.estimateValue}>{estimate}</b>
        </div>
      )}
    </div>
  );
}

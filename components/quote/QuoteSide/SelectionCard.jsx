import { SelectionRow } from './SelectionRow';

// "Your selection": what the visitor configured in a builder, from the address. Every value is
// rendered as text (React escapes it), never as HTML. Hidden when nothing came from a builder.
export function SelectionCard({ copy, rows, estimate }) {
  if (!rows.length) return null;
  return (
    <div
      className="block rounded-[20px] border border-border border-green-900 bg-green-900 bg-white p-6 phone:p-5 text-[rgba(255,255,255,.75)] lt-1024:[grid-column:1/-1]"
      aria-live="polite"
    >
      <h3 className="flex items-center justify-between text-white">
        {copy.title}{' '}
        <span className="rounded-[999px] bg-[rgba(212,175,95,.16)] px-[10px] py-1 font-body text-[11px] font-semibold tracking-[.06em] text-leaf uppercase">
          {copy.badge}
        </span>
      </h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13.5px] [&_dd]:min-w-0 [&_dd]:break-words">
        {rows.map(([label, value]) => (
          <SelectionRow key={label} label={label} value={value} />
        ))}
      </dl>
      {estimate && (
        <div className="mt-[14px] flex items-baseline justify-between border-t border-[rgba(255,255,255,.12)] pt-[14px]">
          <span>Estimate</span>
          <b className="font-head text-[26px] text-white">{estimate}</b>
        </div>
      )}
    </div>
  );
}

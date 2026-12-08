// A 1–5 bar meter (Stretch, Weight, Crisp) with the value in its accessible name.
// Pinked edge plus a soft sheen over the weave.
export function Meter({ label, value }) {
  return (
    <div
      className="mb-[6px] grid grid-cols-[58px_1fr] items-center gap-[10px] text-[12.5px] text-muted"
      role="img"
      aria-label={`${label} ${value} of 5`}
    >
      <span>{label}</span>
      <i className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <b
            key={n}
            className="h-[6px] flex-1 rounded-[3px] bg-border [transition:background_.3s] data-[on]:bg-green-600"
            data-on={n <= value ? '' : undefined}
          />
        ))}
      </i>
    </div>
  );
}

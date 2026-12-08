import { cn } from '@/utils/cn';
import { calcClasses as c } from './classes';

// The collapsible price breakdown: one label and amount per line (discounts green, surcharges amber).
export function LineItems({ lines }) {
  return (
    <details className={c.breakdown}>
      <summary className={c.summary}>Price breakdown</summary>
      <dl className={c.lines}>
        {lines.map((line) => (
          <div key={line.label} className="contents">
            <dt className={c.lineLabel}>{line.label}</dt>
            <dd className={cn(c.lineValue, line.tone && c[line.tone])}>{line.value}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

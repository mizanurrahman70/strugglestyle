import { cn } from '@/utils/cn';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// The collapsible price breakdown: one label and amount per line (discounts green, surcharges amber).
export function LineItems({ lines }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <details className="group/breakdown mt-3">
      <summary className="flex cursor-pointer list-none items-center gap-[6px] text-[12.5px] font-semibold text-muted after:size-[6px] after:[transform:rotate(45deg)_translateY(-2px)] after:[border-width:0_1.5px_1.5px_0] after:content-[''] after:[border:solid_currentColor] after:[transition:transform_.25s] group-open/breakdown:after:[transform:rotate(-135deg)_translateY(-2px)] [&::-webkit-details-marker]:hidden">
        <span {...wording('breakdown')}>{t.breakdown}</span>
      </summary>
      <dl className="mt-[10px] grid grid-cols-[1fr_auto] gap-x-4 gap-y-[7px] text-[12.5px]">
        {lines.map((line) => (
          <div key={line.label} className="contents">
            <dt className="text-muted">{line.label}</dt>
            <dd
              className={cn(
                'text-right [font-variant-numeric:tabular-nums]',
                line.tone === 'neg' && 'text-green-700',
                line.tone === 'pos' && 'text-[#B4541A]',
              )}
            >
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

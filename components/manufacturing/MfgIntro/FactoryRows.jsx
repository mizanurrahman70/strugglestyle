import { Figure } from './Figure';
import { cn } from '@/utils/cn';

// One factory's labelled row followed by its four figures. Renders straight into the parent grid.
export function FactoryRows({ factory, first }) {
  return (
    <>
      <p
        className={cn(
          'col-span-full -mb-[6px] flex items-baseline gap-[10px] text-[13px] text-muted',
          !first && 'pt-[22px] [border-top:1px_dashed_var(--border)]',
        )}
      >
        <b className="font-head text-[12px] font-semibold tracking-[.14em] text-green-600 uppercase">{factory.name}</b>
        {factory.kind}
      </p>
      {factory.figures.map((figure) => (
        <Figure key={figure.label} figure={figure} />
      ))}
    </>
  );
}

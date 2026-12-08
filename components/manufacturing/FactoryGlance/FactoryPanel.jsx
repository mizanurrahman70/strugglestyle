import { FactoryCard } from './FactoryCard';
import { SpecGrid } from './SpecGrid';
import { cn } from '@/utils/cn';
import { SLIDE_SHIFT } from './utils';

// One slide: the card and the fact sheet. `phase` (leaving | entering) fades it out or slides it in
// from `dir`; `--dx` is the horizontal travel.
export function FactoryPanel({ factory, index, count, hidden, phase, dir }) {
  const dx = phase === 'leaving' ? -dir * SLIDE_SHIFT : dir * SLIDE_SHIFT;
  return (
    <article
      className={cn(
        'grid grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)] items-start gap-14 [transition:opacity_.25s_ease,transform_.25s_ease] lt-1100:grid-cols-[1fr] lt-1100:gap-8 [&[hidden]]:hidden',
        phase === 'leaving' && '[transform:translateX(var(--dx,0px))] opacity-0',
        phase === 'entering' && '[animation:glIn_.5s_var(--ease)]',
      )}
      style={phase ? { '--dx': `${dx}px` } : undefined}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}: ${factory.name}`}
      id={`gl-p${factory.id}`}
      hidden={hidden}
    >
      <FactoryCard factory={factory} />
      <SpecGrid specs={factory.specs} />
    </article>
  );
}

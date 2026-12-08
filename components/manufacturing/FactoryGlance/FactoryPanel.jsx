import { FactoryCard } from './FactoryCard';
import { SpecGrid } from './SpecGrid';
import { glanceClasses as c } from './classes';
import { cn } from '@/utils/cn';
import { SLIDE_SHIFT } from './utils';

// One slide: the card and the fact sheet. `phase` (leaving | entering) fades it out or slides it in
// from `dir`; `--dx` is the horizontal travel.
export function FactoryPanel({ factory, index, count, hidden, phase, dir }) {
  const dx = phase === 'leaving' ? -dir * SLIDE_SHIFT : dir * SLIDE_SHIFT;
  return (
    <article
      className={cn(c.panel, phase === 'leaving' && c.panelLeaving, phase === 'entering' && c.panelEnter)}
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

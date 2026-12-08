import { Eyebrow } from '@/components/ui/Eyebrow';
import { headClasses as c } from './classes';

// The page heading: eyebrow, h1 and the intro line.
export function QuoteHead({ head }) {
  return (
    <div className={c.head}>
      <Eyebrow dot className={c.eyebrow}>
        {head.eyebrow}
      </Eyebrow>
      <h1 className={c.title}>{head.title}</h1>
      <p className={c.lead}>{head.lead}</p>
    </div>
  );
}

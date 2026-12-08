import { CountUp } from '@/components/shared/CountUp';
import { mfgClasses as c } from './classes';

// One capability figure: a count-up number (with optional suffix such as "K" or "+") or fixed text.
export function Figure({ figure }) {
  return (
    <div>
      <strong className={c.capValue}>
        {figure.text ?? <CountUp value={figure.value} />}
        {figure.suffix}
      </strong>
      <span className={c.capLabel}>{figure.label}</span>
    </div>
  );
}

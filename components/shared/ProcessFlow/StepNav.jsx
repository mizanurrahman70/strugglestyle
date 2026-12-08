import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';

// Previous / next buttons with the progress bar between them.
export function StepNav({ intro, current, count, classes: c, onGo, motion }) {
  const last = count - 1;
  return (
    <div className={c.nav}>
      <button
        type="button"
        className={c.navButton('outline', motion)}
        id="po-prev"
        aria-label="Previous stage"
        disabled={current === 0}
        onClick={() => onGo(current - 1)}
      >
        <ArrowRightIcon style={{ transform: 'scaleX(-1)' }} />
        <span>{intro.prev}</span>
      </button>
      <div className={c.bar} aria-hidden="true">
        <i className={c.barFill} style={{ width: `${(current / last) * 100}%` }} />
      </div>
      <button
        type="button"
        className={c.navButton('primary', motion)}
        id="po-next"
        aria-label="Next stage"
        disabled={current === last}
        onClick={() => onGo(current + 1)}
      >
        <span>{intro.next}</span>
        <ArrowRightIcon />
      </button>
    </div>
  );
}

import { keyTarget } from './utils';

// The stage tabs: a swipeable chip rail on phones (the chart is hidden there). Arrow keys, Home and
// End move between stages (legacy tab keyboard model); the active chip scrolls into view (see
// ProcessWidget). On desktop the rail is hidden, but it stays in the markup as the tablist.
export function ChipRail({ intro, steps, current, classes: c, onSelect, railRef }) {
  const onKeyDown = (e) => {
    const target = keyTarget(e.key, current, steps.length);
    if (target === null) return;
    e.preventDefault();
    onSelect(target, true);
  };
  return (
    <ol className={`po-rail ${c.rail}`} role="tablist" aria-label={intro.railLabel} ref={railRef}>
      {steps.map((step, i) => (
        <li key={step.id} className={c.railItem}>
          <button
            type="button"
            role="tab"
            id={`po-t${i + 1}`}
            className={c.step}
            aria-controls={`po-p${i + 1}`}
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            data-phase={step.phase}
            data-done={i < current ? '' : undefined}
            onClick={() => onSelect(i)}
            onKeyDown={onKeyDown}
          >
            <span className={c.stepDot}>{String(i + 1).padStart(2, '0')}</span>
            <span className={c.stepLabel}>{step.rail}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

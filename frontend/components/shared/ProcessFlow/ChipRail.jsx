import { keyTarget } from './utils';

// The stage tabs: a swipeable chip rail on phones (the chart is hidden there). Arrow keys, Home and
// End move between stages (legacy tab keyboard model); the active chip scrolls into view (see
// ProcessWidget). On desktop the rail is hidden, but it stays in the markup as the tablist.
export function ChipRail({ intro, steps, current, mode, onSelect, railRef }) {
  const onKeyDown = (e) => {
    const target = keyTarget(e.key, current, steps.length);
    if (target === null) return;
    e.preventDefault();
    onSelect(target, true);
  };
  return (
    <ol
      data-editor-live
      className={`po-rail ${'hidden list-none lt-760:-mx-4 lt-760:mb-6 lt-760:flex lt-760:snap-x lt-760:snap-mandatory lt-760:[scroll-padding-inline:16px] lt-760:[scrollbar-width:none] lt-760:gap-2 lt-760:overflow-x-auto lt-760:px-4 lt-760:pt-1 lt-760:pb-2'}`}
      role="tablist"
      aria-label={intro.railLabel}
      ref={railRef}
    >
      {steps.map((step, i) => (
        <li key={step.id} className={'lt-760:flex-none lt-760:snap-start'}>
          <button
            type="button"
            role="tab"
            id={`po-t${i + 1}`}
            className={
              'group/step relative z-[1] flex w-full flex-col items-center gap-3 px-1 pb-1 text-center lt-760:h-11 lt-760:flex-row lt-760:gap-2 lt-760:rounded-[999px] lt-760:border lt-760:border-border lt-760:bg-white lt-760:pr-4 lt-760:pb-0 lt-760:pl-[6px] lt-760:aria-selected:border-green-700'
            }
            aria-controls={`po-p${i + 1}`}
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            data-phase={step.phase}
            data-done={i < current ? '' : undefined}
            onClick={() => onSelect(i)}
            onKeyDown={onKeyDown}
          >
            <span
              className={
                'grid size-12 place-items-center rounded-full border-2 border-border bg-white font-head text-[15px] font-semibold text-muted [transition:background_.3s,border-color_.3s,color_.3s,transform_.3s_var(--ease),box-shadow_.3s] group-hover/step:border-green-600 group-hover/step:text-green-700 group-aria-selected/step:[transform:scale(1.08)] group-aria-selected/step:border-green-700 group-aria-selected/step:bg-green-700 group-aria-selected/step:text-white group-aria-selected/step:shadow-[0_0_0_6px_var(--green-100)] group-data-[done]/step:border-green-600 group-data-[done]/step:bg-green-100 group-data-[done]/step:text-green-700 lt-760:size-8 lt-760:border-[1.5px] lt-760:text-[13px] lt-760:group-aria-selected/step:[transform:none] lt-760:group-aria-selected/step:shadow-none'
              }
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={
                'text-[14px] leading-[1.3] font-semibold text-muted [transition:color_.3s] group-aria-selected/step:text-text group-data-[done]/step:text-text lt-1100:text-[13px] lt-760:whitespace-nowrap'
              }
            >
              {step.rail}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

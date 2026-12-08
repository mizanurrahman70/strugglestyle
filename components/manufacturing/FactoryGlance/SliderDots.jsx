import { glanceClasses as c } from './classes';

// The dot pager: one button per factory, the current one stretched.
export function SliderDots({ factories, current, onSelect }) {
  return (
    <div className={c.dots}>
      {factories.map((f, i) => (
        <button
          key={f.id}
          type="button"
          className={c.dot}
          aria-controls={`gl-p${f.id}`}
          aria-label={`Show ${f.name}`}
          aria-current={i === current ? 'true' : undefined}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}

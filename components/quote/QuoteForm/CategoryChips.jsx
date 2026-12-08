import { formClasses as c } from './classes';

// "Pick one or more" category checkboxes drawn as pills (legacy .q-chips).
export function CategoryChips({ options, selected, onToggle }) {
  return (
    <div className={c.chips} role="group" aria-label="Category">
      {options.map((name) => (
        <label className={c.chip} key={name}>
          <input
            className={c.chipInput}
            type="checkbox"
            name="category"
            value={name}
            checked={selected.includes(name)}
            onChange={() => onToggle(name)}
          />
          <span className={c.chipText}>{name}</span>
        </label>
      ))}
    </div>
  );
}

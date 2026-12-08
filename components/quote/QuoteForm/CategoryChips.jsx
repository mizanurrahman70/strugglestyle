// "Pick one or more" category checkboxes drawn as pills (legacy .q-chips).
export function CategoryChips({ options, selected, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
      {options.map((name) => (
        <label className="group/chip relative cursor-pointer" key={name}>
          <input
            className="peer pointer-events-none absolute opacity-0"
            type="checkbox"
            name="category"
            value={name}
            checked={selected.includes(name)}
            onChange={() => onToggle(name)}
          />
          <span className="inline-flex h-10 items-center rounded-[999px] border border-[#DDD6CA] px-4 text-[14px] font-medium [transition:border-color_.2s,background_.2s,color_.2s] group-hover/chip:border-green-600 peer-checked:border-green-800! peer-checked:bg-green-800 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green-600">
            {name}
          </span>
        </label>
      ))}
    </div>
  );
}

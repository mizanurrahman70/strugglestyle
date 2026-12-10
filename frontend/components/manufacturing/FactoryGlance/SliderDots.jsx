// The dot pager: one button per factory, the current one stretched.
export function SliderDots({ factories, current, onSelect }) {
  return (
    <div data-editor-live className="mt-12 flex h-12 items-center gap-1 justify-self-center rounded-[999px] border border-border bg-white px-[10px] [grid-area:dots] phone:mt-8">
      {factories.map((f, i) => (
        <button
          key={f.id}
          type="button"
          className={
            "relative grid h-10 w-8 place-items-center rounded-[999px] [transition:width_.4s_var(--ease)] before:h-[10px] before:w-[10px] before:rounded-[999px] before:bg-[rgba(140,107,39,.28)] before:content-[''] before:[transition:width_.4s_var(--ease),background_.25s] hover:before:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 aria-[current=true]:w-16 aria-[current=true]:before:w-12 aria-[current=true]:before:bg-green-700"
          }
          aria-controls={`gl-p${f.id}`}
          aria-label={`Show ${f.name}`}
          aria-current={i === current ? 'true' : undefined}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}

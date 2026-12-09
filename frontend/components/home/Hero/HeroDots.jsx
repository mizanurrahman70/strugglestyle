// The slide bullets: a tablist, one tab per slide, labelled by the slide's name.
export function HeroDots({ slides, current, onGo }) {
  return (
    <div className="flex gap-1" id="dots" role="tablist" aria-label="Slides">
      {slides.map((slide, i) => (
        <button
          key={slide.id}
          type="button"
          role="tab"
          aria-label={slide.label}
          aria-selected={i === current}
          data-on={i === current ? '' : undefined}
          className={
            "grid size-6 place-items-center before:size-2 before:rounded-full before:bg-[rgba(255,255,255,.45)] before:content-[''] before:[transition:background_.25s,transform_.25s] hover:before:bg-[rgba(255,255,255,.8)] focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white data-[on]:before:[transform:scale(1.25)] data-[on]:before:bg-white data-[on]:hover:before:bg-white"
          }
          onClick={() => onGo(i)}
        />
      ))}
    </div>
  );
}

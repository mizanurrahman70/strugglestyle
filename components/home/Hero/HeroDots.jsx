import { heroClasses as c } from './classes';

// The slide bullets: a tablist, one tab per slide, labelled by the slide's name.
export function HeroDots({ slides, current, onGo }) {
  return (
    <div className={c.dots} id="dots" role="tablist" aria-label="Slides">
      {slides.map((slide, i) => (
        <button
          key={slide.id}
          type="button"
          role="tab"
          aria-label={slide.label}
          aria-selected={i === current}
          data-on={i === current ? '' : undefined}
          className={c.dot}
          onClick={() => onGo(i)}
        />
      ))}
    </div>
  );
}

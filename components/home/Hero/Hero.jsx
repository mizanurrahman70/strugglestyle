import { HeroSlideshow } from './HeroSlideshow';
import { heroClasses as c } from './classes';

// The home hero. Server shell: the slides (title, text, photos) come from the content layer and the
// client slideshow owns only the timer and the controls.
export function Hero({ slides }) {
  return (
    <section className={c.section} aria-label="Introduction">
      <HeroSlideshow slides={slides} />
    </section>
  );
}

import { HeroSlideshow } from './HeroSlideshow';

// The home hero. Server shell: the slides (title, text, photos) come from the content layer and the
// client slideshow owns only the timer and the controls.
// Hero classes (legacy .hero, .hero-card, .slide, .hero-content, .hero-glass, .hero-ctrl, #dots, .hero-pp).
// State comes from data attributes: `data-on` on a slide or dot, `data-swap` on the content block.
export function Hero({ slides }) {
  return (
    <section
      className="p-0 [--edge:max(32px,calc((100vw-var(--max))/2+32px))] phone:[--edge:16px]"
      aria-label="Introduction"
    >
      <HeroSlideshow slides={slides} />
    </section>
  );
}

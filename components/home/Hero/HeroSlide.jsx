import { Img } from '@/components/ui/Img';
import { mediaUrl } from '@/utils/media';
import { heroClasses as c } from './classes';

// One slide: a responsive <picture> (phone crop at 640px and below). The first slide is the page's
// largest image, so it loads eagerly with high priority; the others stay lazy (legacy).
export function HeroSlide({ slide, active, first }) {
  return (
    <div className={c.slide} data-on={active ? '' : undefined}>
      <picture>
        <source media="(max-width:640px)" srcSet={mediaUrl(slide.mobileImage)} />
        <Img
          media={slide.image}
          alt=""
          {...(first ? { loading: 'eager', fetchPriority: 'high', decoding: 'async' } : { loading: 'lazy' })}
        />
      </picture>
    </div>
  );
}

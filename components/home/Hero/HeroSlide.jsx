import { Img } from '@/components/ui/Img';
import { mediaUrl } from '@/utils/media';

// One slide: a responsive <picture> (phone crop at 640px and below). The first slide is the page's
// largest image, so it loads eagerly with high priority; the others stay lazy (legacy).
export function HeroSlide({ slide, active, first }) {
  return (
    <div
      className="group/slide absolute inset-0 size-full opacity-0 [transition:opacity_1.4s_ease] data-[on]:opacity-100 [&_img]:size-full [&_img]:[transform:scale(1.06)] [&_img]:object-cover [&_img]:[transition:transform_7s_ease-out] data-[on]:[&_img]:[transform:scale(1)] [&_picture]:block [&_picture]:size-full"
      data-on={active ? '' : undefined}
    >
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

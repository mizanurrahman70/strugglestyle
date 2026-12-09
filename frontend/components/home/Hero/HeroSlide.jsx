import { getImageProps } from 'next/image';
import { mediaUrl } from '@/utils/media';

// Rendered width of a photo that covers the hero (object-fit: cover, at least 620px tall): the
// viewport's width, or its height times the photo's aspect ratio when that is wider (tall screens).
// Landscape 16:9 crop above 640px, portrait 9:16 crop at 640px and below.
const SIZES = 'max(100vw, 177.8vh, 1102px)';
const PHONE_SIZES = 'max(100vw, 56.25vh)';

// One slide: a responsive <picture> (phone crop at 640px and below), both crops served by next/image
// at their rendered width. The first slide is the page's largest image, so it loads eagerly with high
// priority. The others are only mounted once the slideshow starts (`load`): they are invisible until
// then, and fetching them earlier delays the page's load event, which the intro waits for.
export function HeroSlide({ slide, active, first, load }) {
  const { srcSet: phone } = getImageProps({
    alt: '',
    fill: true,
    sizes: PHONE_SIZES,
    src: mediaUrl(slide.mobileImage),
  }).props;
  const { props: img } = getImageProps({
    alt: '',
    fill: true,
    sizes: SIZES,
    src: mediaUrl(slide.image),
    ...(first ? { loading: 'eager', fetchPriority: 'high' } : { loading: 'lazy' }),
  });
  return (
    <div
      className="group/slide absolute inset-0 size-full opacity-0 [transition:opacity_1.4s_ease] data-[on]:opacity-100 [&_img]:size-full [&_img]:[transform:scale(1.06)] [&_img]:object-cover [&_img]:[transition:transform_7s_ease-out] data-[on]:[&_img]:[transform:scale(1)] [&_picture]:block [&_picture]:size-full"
      data-on={active ? '' : undefined}
    >
      {load && (
        <picture>
          <source media="(max-width:640px)" srcSet={phone} sizes={PHONE_SIZES} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from getImageProps */}
          <img {...img} />
        </picture>
      )}
    </div>
  );
}

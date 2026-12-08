import { Img } from '@/components/ui/Img';

// The story photo with its caption.
export function StoryFigure({ figure }) {
  return (
    <figure className="lt-800:max-w-[680px]">
      <Img media={figure.image} className="aspect-[4/3] w-full rounded-std object-cover" loading="eager" />
      <figcaption className="mt-3 text-[13px] text-muted">{figure.caption}</figcaption>
    </figure>
  );
}

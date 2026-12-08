import { Img } from '@/components/ui/Img';
import { storyClasses as c } from './classes';

// The story photo with its caption.
export function StoryFigure({ figure }) {
  return (
    <figure className={c.figure}>
      <Img media={figure.image} className={c.figureImg} loading="eager" />
      <figcaption className={c.caption}>{figure.caption}</figcaption>
    </figure>
  );
}

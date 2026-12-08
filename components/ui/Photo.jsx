import Image from 'next/image';
import { mediaUrl } from '@/utils/media';

// Content photography through next/image (design D8): served resized to the rendered width and as
// WebP. Takes a media object ({ url, alt }) or a `src` path, like Img. Without width and height it
// fills its positioned parent, so `sizes` must describe the box's width. Lazy unless told otherwise.
export function Photo({ media, src, alt, sizes, width, height, ...props }) {
  const url = mediaUrl(media ?? src);
  if (!url) return null;
  const box = width && height ? { width, height } : { fill: true };
  return <Image src={url} alt={alt ?? media?.alt ?? ''} sizes={sizes} {...box} {...props} />;
}

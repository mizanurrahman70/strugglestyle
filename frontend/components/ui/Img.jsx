import { mediaUrl } from '@/utils/media';

// Plain <img> for logos, marquee tiles, swatches and builder renders (design D8): media that JS
// transforms or swaps gains nothing from next/image, and plain markup keeps parity exact.
// Accepts a media object ({ url, alt, width, height }) or a `src` path. Lazy by default, like legacy.
export function Img({ media, src, alt, width, height, loading = 'lazy', ...props }) {
  const url = mediaUrl(media ?? src);
  if (!url) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt ?? media?.alt ?? ''}
      width={width ?? media?.width ?? undefined}
      height={height ?? media?.height ?? undefined}
      loading={loading}
      {...props}
    />
  );
}

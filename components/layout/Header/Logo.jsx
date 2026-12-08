import Link from 'next/link';
import { mediaUrl } from '@/utils/media';

// Header logo. The overlay skin carries two images (on-dark and on-light, swapped by CSS); the
// Article and product skins use one (`single`). Image attributes are the legacy ones.
export function Logo({ logo, classes, label, single }) {
  return (
    <Link href="/" className="inline-flex items-center leading-none" aria-label={label}>
      {single ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={classes.single} src={mediaUrl(single.url)} alt={single.alt} {...dimensions(single)} />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={classes.dark}
            src={mediaUrl(logo.onDark.url)}
            alt={logo.onDark.alt}
            {...dimensions(logo.onDark)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={classes.light}
            src={mediaUrl(logo.onLight.url)}
            alt={logo.onLight.alt}
            {...dimensions(logo.onLight)}
          />
        </>
      )}
    </Link>
  );
}

const dimensions = ({ width, height }) => (width ? { width, height } : {});

import Link from 'next/link';
import { mediaUrl } from '@/utils/media';
import { pick } from '@/utils/pick';

// Header logo. The overlay skin carries two images (on-dark and on-light, swapped by CSS); the
// Article and product skins use one (`single`). Image attributes are the legacy ones.
export function Logo({ logo, variant, label, single }) {
  return (
    <Link href="/" className="inline-flex items-center leading-none" aria-label={label}>
      {single ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={pick(variant, {
            'home solid doc': undefined,
            article: 'block h-[64px] w-auto phone:h-[52px]',
            product: 'block h-[60px] w-auto phone:h-[50px]',
          })}
          src={mediaUrl(single.url)}
          alt={single.alt}
          {...dimensions(single)}
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={pick(variant, {
              'home solid doc':
                'block h-[64px] w-auto [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.45))_drop-shadow(0_2px_10px_rgba(0,0,0,.3))] group-data-[solid]/hdr:hidden phone:h-[52px]',
              'article product': undefined,
            })}
            src={mediaUrl(logo.onDark.url)}
            alt={logo.onDark.alt}
            {...dimensions(logo.onDark)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={pick(variant, {
              'home solid doc': 'hidden h-[64px] w-auto group-data-[solid]/hdr:block phone:h-[52px]',
              'article product': undefined,
            })}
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

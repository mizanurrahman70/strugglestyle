import Link from 'next/link';
import { mediaUrl } from '@/utils/media';
import { SocialLinks } from './SocialLinks';
import { pick } from '@/utils/pick';

// Footer logo, tagline and social links.
export function FooterAbout({ settings, variant }) {
  const { onDark } = settings.logo;
  return (
    <div>
      <Link href="/" className="inline-flex items-center leading-none" aria-label={`${settings.name} home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={pick(variant, {
            'base home doc product': 'block h-[64px] w-auto',
            article: 'block h-[64px] w-auto phone:h-[52px]',
          })}
          src={mediaUrl(onDark.url)}
          alt={onDark.alt}
          width={onDark.width}
          height={onDark.height}
        />
      </Link>
      <p
        className={pick(variant, {
          'base doc product': 'mt-5 mb-6 max-w-[320px]',
          home: 'mt-5 mb-6 max-w-[320px] tracking-[.04em]',
          article: 'mt-[18px] max-w-[300px] text-[14px] leading-[1.7]',
        })}
      >
        {settings.tagline}
      </p>
      <SocialLinks social={settings.social} variant={variant} />
    </div>
  );
}

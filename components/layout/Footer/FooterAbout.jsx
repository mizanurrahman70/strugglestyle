import Link from 'next/link';
import { mediaUrl } from '@/utils/media';
import { SocialLinks } from './SocialLinks';

// Footer logo, tagline and social links.
export function FooterAbout({ settings, classes }) {
  const { onDark } = settings.logo;
  return (
    <div>
      <Link href="/" className="inline-flex items-center leading-none" aria-label={`${settings.name} home`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={classes.logoImg}
          src={mediaUrl(onDark.url)}
          alt={onDark.alt}
          width={onDark.width}
          height={onDark.height}
        />
      </Link>
      <p className={classes.about}>{settings.tagline}</p>
      <SocialLinks social={settings.social} classes={classes} />
    </div>
  );
}

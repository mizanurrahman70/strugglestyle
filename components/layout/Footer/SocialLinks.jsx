import { FacebookIcon } from '@/components/ui/icons/FacebookIcon';
import { InstagramIcon } from '@/components/ui/icons/InstagramIcon';
import { LinkedInIcon } from '@/components/ui/icons/LinkedInIcon';
import { XLogoIcon } from '@/components/ui/icons/XLogoIcon';

const ICONS = { linkedin: LinkedInIcon, instagram: InstagramIcon, facebook: FacebookIcon, x: XLogoIcon };

// Social profile links (from site settings).
export function SocialLinks({ social, classes }) {
  return (
    <div className={classes.social}>
      {social.map(({ id, network, label, url }) => {
        const Icon = ICONS[network];
        return (
          <a key={id} href={url} aria-label={label} className={classes.socialLink}>
            <Icon />
          </a>
        );
      })}
    </div>
  );
}

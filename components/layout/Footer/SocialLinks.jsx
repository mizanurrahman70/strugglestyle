import { FacebookIcon } from '@/components/ui/icons/FacebookIcon';
import { InstagramIcon } from '@/components/ui/icons/InstagramIcon';
import { LinkedInIcon } from '@/components/ui/icons/LinkedInIcon';
import { XLogoIcon } from '@/components/ui/icons/XLogoIcon';
import { pick } from '@/utils/pick';

const ICONS = { linkedin: LinkedInIcon, instagram: InstagramIcon, facebook: FacebookIcon, x: XLogoIcon };

// Social profile links (from site settings).
export function SocialLinks({ social, variant }) {
  return (
    <div className={pick(variant, { 'base home doc product': 'flex gap-[10px]', article: 'mt-5 flex gap-[10px]' })}>
      {social.map(({ id, network, label, url }) => {
        const Icon = ICONS[network];
        return (
          <a
            key={id}
            href={url}
            aria-label={label}
            className={pick(variant, {
              'base home doc product':
                'grid size-10 place-items-center rounded-full bg-[rgba(255,255,255,.08)] [transition:background_.2s,color_.2s] hover:bg-white hover:text-green-900 [&_svg]:size-4',
              article:
                'grid size-[34px] place-items-center rounded-full border border-[rgba(255,255,255,.18)] text-white [&_svg]:size-4',
            })}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}

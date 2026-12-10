import { getSiteSettings } from '@/services/settings';
import { FooterAbout } from './FooterAbout';
import { FooterContact } from './FooterContact';
import { FooterInfo } from './FooterInfo';
import { FooterLocations } from './FooterLocations';
import { pick } from '@/utils/pick';

// Where the "Contact" link in the Information column goes, per page type (legacy).
const CONTACT_HREF = { article: '/quote', product: '/#quote' };

// The site footer. `variant` selects the legacy look: base | home | doc | product | article.
export async function SiteFooter({ variant = 'base', settings: given }) {
  const settings = given ?? (await getSiteSettings());
  const info = settings.infoLinks.map((l) =>
    l.id === 4 && CONTACT_HREF[variant] ? { ...l, href: CONTACT_HREF[variant] } : l,
  );
  return (
    <footer
      id={variant === 'home' ? 'faq' : undefined}
      className={pick(variant, {
        'base home doc': 'bg-green-900 pt-20 pb-8 text-[15px] text-[rgba(255,255,255,.7)] phone:pt-20',
        product: 'bg-green-900 pt-20 pb-8 text-[15px] text-[rgba(255,255,255,.7)] lt-760:pt-14 lt-760:pb-7',
        article: 'bg-green-900 pt-[72px] pb-7 text-[rgba(255,255,255,.7)] phone:pt-14',
      })}
    >
      <div className="wrap">
        <div
          className={pick(variant, {
            'base home doc':
              'grid grid-cols-[1.3fr_.8fr_1.2fr_1.5fr] gap-10 pb-12 lt-960:grid-cols-2 phone:grid-cols-1',
            product:
              'grid grid-cols-[1.3fr_.8fr_1.2fr_1.5fr] gap-10 pb-12 lt-1100:grid-cols-2 lt-760:grid-cols-1 lt-760:gap-9',
            article: 'grid grid-cols-[1.2fr_.8fr_1fr_1.2fr] gap-10 lt-1100:grid-cols-2 phone:grid-cols-1',
          })}
        >
          <FooterAbout settings={settings} variant={variant} />
          <FooterInfo links={info} variant={variant} />
          <FooterContact contact={settings.contact} variant={variant} />
          <FooterLocations offices={settings.offices} variant={variant} />
        </div>
        <div
          className={pick(variant, {
            'base home doc product': 'flex flex-wrap items-center justify-center gap-5 pt-7 text-center text-[14px]',
            article: 'mt-8 border-t border-[rgba(255,255,255,.14)] pt-6 text-center text-[13px]',
          })}
        >
          {pick(variant, { 'base home doc product': true, article: false }) ? (
            <span>{settings.copyright}</span>
          ) : (
            settings.copyright
          )}
        </div>
      </div>
    </footer>
  );
}

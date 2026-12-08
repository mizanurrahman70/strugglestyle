import { getSiteSettings } from '@/services/settings';
import { FooterAbout } from './FooterAbout';
import { FooterContact } from './FooterContact';
import { FooterInfo } from './FooterInfo';
import { FooterLocations } from './FooterLocations';
import { footerClasses } from './classes';

// Where the "Contact" link in the Information column goes, per page type (legacy).
const CONTACT_HREF = { article: '/quote', product: '/#quote' };

// The site footer. `variant` selects the legacy look: base | home | doc | product | article.
export async function SiteFooter({ variant = 'base' }) {
  const settings = await getSiteSettings();
  const classes = footerClasses[variant];
  const info = settings.infoLinks.map((l) =>
    l.label === 'Contact' && CONTACT_HREF[variant] ? { ...l, href: CONTACT_HREF[variant] } : l,
  );
  return (
    <footer id={variant === 'home' ? 'faq' : undefined} className={classes.footer}>
      <div className="wrap">
        <div className={classes.grid}>
          <FooterAbout settings={settings} classes={classes} />
          <FooterInfo links={info} classes={classes} />
          <FooterContact contact={settings.contact} classes={classes} />
          <FooterLocations offices={settings.offices} classes={classes} />
        </div>
        <div className={classes.bottom}>{classes.icons ? <span>{settings.copyright}</span> : settings.copyright}</div>
      </div>
    </footer>
  );
}

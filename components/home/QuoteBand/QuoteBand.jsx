import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { CheckIcon } from '@/components/ui/icons/CheckIcon';
import { LeafIcon } from '@/components/ui/icons/LeafIcon';
import { getQuoteBand } from '@/services/home';
import { getSiteSettings } from '@/services/settings';
import { quoteClasses as c } from './classes';

// "Ready to source?" band (the #quote anchor): copy and two buttons on the left, what to send on the
// right, and the contact email and phone from the site settings.
export async function QuoteBand() {
  const [band, settings] = await Promise.all([getQuoteBand(), getSiteSettings()]);
  const { email, phone, phoneHref, whatsappHref } = settings.contact;
  return (
    <section className={c.section} id="quote">
      <span className={c.leaf}>
        <LeafIcon aria-hidden="true" />
      </span>
      <div className={c.grid}>
        <div className="rv">
          <h2 className={c.title}>{band.title}</h2>
          <p className={c.text}>{band.text}</p>
          <div className={c.buttons}>
            <Button href={band.primary.href}>
              {band.primary.label} <ArrowRightIcon />
            </Button>
            <Button href={whatsappHref} variant="outline-fill" target="_blank" rel="noopener">
              {band.secondary.label}
            </Button>
          </div>
        </div>
        <div className="rv" style={{ '--d': '.1s' }}>
          <h3 className={c.listTitle}>{band.listTitle}</h3>
          <ul className="list-none">
            {band.list.map((item) => (
              <li className={c.item} key={item}>
                <CheckIcon strokeWidth="2.2" />
                {item}
              </li>
            ))}
          </ul>
          <div className={c.contact}>
            <span>
              Email{' '}
              <a className={c.contactLink} href={`mailto:${email}`}>
                {email}
              </a>
            </span>
            <span>
              Phone{' '}
              <a className={c.contactLink} href={phoneHref}>
                {phone}
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

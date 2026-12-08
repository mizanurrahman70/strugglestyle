import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { CheckIcon } from '@/components/ui/icons/CheckIcon';
import { LeafIcon } from '@/components/ui/icons/LeafIcon';
import { getQuoteBand } from '@/services/home';
import { getSiteSettings } from '@/services/settings';

// "Ready to source?" band (the #quote anchor): copy and two buttons on the left, what to send on the
// right, and the contact email and phone from the site settings.
// Quote band classes (legacy .rfq, .rfq-grid, .rfq-copy, .rfq-btns, .rfq-list, .rfq-contact).
export async function QuoteBand() {
  const [band, settings] = await Promise.all([getQuoteBand(), getSiteSettings()]);
  const { email, phone, phoneHref, whatsappHref } = settings.contact;
  return (
    <section className="relative isolate overflow-hidden bg-soft py-[104px] phone:py-20" id="quote">
      <span className="pointer-events-none absolute right-[-70px] bottom-[-90px] z-[-1] w-[380px] [transform:rotate(160deg)] text-green-600 opacity-[.07]">
        <LeafIcon aria-hidden="true" />
      </span>
      <div className="wrap grid grid-cols-[1.1fr_1fr] items-center gap-20 lt-960:grid-cols-1 lt-960:gap-12">
        <div className="rv">
          <h2 className="mb-[18px] text-[clamp(34px,4vw,52px)] text-balance">{band.title}</h2>
          <p className="max-w-[480px] text-[18px] text-muted">{band.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={band.primary.href}>
              {band.primary.label} <ArrowRightIcon />
            </Button>
            <Button href={whatsappHref} variant="outline-fill" target="_blank" rel="noopener">
              {band.secondary.label}
            </Button>
          </div>
        </div>
        <div className="rv" style={{ '--d': '.1s' }}>
          <h3 className="mb-[14px] text-[17px]">{band.listTitle}</h3>
          <ul className="list-none">
            {band.list.map((item) => (
              <li
                className="flex items-center gap-3 border-b border-border py-3 text-[16px] [&_svg]:size-[18px] [&_svg]:flex-none [&_svg]:text-green-600"
                key={item}
              >
                <CheckIcon strokeWidth="2.2" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-muted">
            <span>
              Email{' '}
              <a className="font-medium text-text hover:text-green-600" href={`mailto:${email}`}>
                {email}
              </a>
            </span>
            <span>
              Phone{' '}
              <a className="font-medium text-text hover:text-green-600" href={phoneHref}>
                {phone}
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

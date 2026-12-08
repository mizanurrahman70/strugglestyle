import { MailIcon } from '@/components/ui/icons/MailIcon';
import { PhoneIcon } from '@/components/ui/icons/PhoneIcon';
import { PinIcon } from '@/components/ui/icons/PinIcon';
import { pick } from '@/utils/pick';

// "Contact" column from site settings. The Article footer has no icons; only Home writes a comma after
// "1st Floor" (legacy).
export function FooterContact({ contact, variant }) {
  const [line1, line2] = contact.addressLines;
  const address = pick(variant, { 'base doc product article': false, home: true }) ? line1 : line1.replace(/,$/, '');
  const row = (key, icon, content) => (
    <li
      key={key}
      className={
        pick(variant, { 'base home doc product': true, article: false })
          ? pick(variant, { 'base home doc product': 'flex items-start gap-3', article: undefined })
          : pick(variant, { 'base home doc product': undefined, article: 'mb-[10px] text-[13px] leading-[1.7]' })
      }
    >
      {pick(variant, { 'base home doc product': true, article: false }) && icon}
      {content}
    </li>
  );
  const icon = (Icon) => (
    <Icon
      className={pick(variant, {
        'base home doc product': 'mt-[3px] size-[18px] shrink-0 text-leaf',
        article: undefined,
      })}
    />
  );
  return (
    <div>
      <h5
        className={pick(variant, {
          'base home product': 'mb-[18px] text-[15px] font-semibold text-white',
          doc: 'mb-[18px] text-[15px] font-medium text-white',
          article: 'mb-[18px] font-body text-[15px] font-semibold text-white',
        })}
      >
        Contact
      </h5>
      <ul className={pick(variant, { 'base home doc product': 'grid list-none gap-[11px]', article: 'list-none' })}>
        {row(
          'email',
          icon(MailIcon),
          <a
            href={`mailto:${contact.email}`}
            className={pick(variant, {
              'base home doc product': '[transition:color_.2s] hover:text-white',
              article: 'hover:text-white',
            })}
          >
            {contact.email}
          </a>,
        )}
        {row(
          'phone',
          icon(PhoneIcon),
          <a
            href={contact.phoneHref}
            className={pick(variant, {
              'base home doc product': '[transition:color_.2s] hover:text-white',
              article: 'hover:text-white',
            })}
          >
            {contact.phone}
          </a>,
        )}
        {row(
          'address',
          icon(PinIcon),
          pick(variant, { 'base home doc product': true, article: false }) ? (
            <span>
              {address}
              <br />
              {line2}
            </span>
          ) : (
            <>
              {address}
              <br />
              {line2}
            </>
          ),
        )}
      </ul>
    </div>
  );
}

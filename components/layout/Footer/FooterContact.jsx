import { MailIcon } from '@/components/ui/icons/MailIcon';
import { PhoneIcon } from '@/components/ui/icons/PhoneIcon';
import { PinIcon } from '@/components/ui/icons/PinIcon';

// "Contact" column from site settings. The Article footer has no icons; only Home writes a comma after
// "1st Floor" (legacy).
export function FooterContact({ contact, classes }) {
  const [line1, line2] = contact.addressLines;
  const address = classes.addressComma ? line1 : line1.replace(/,$/, '');
  const row = (key, icon, content) => (
    <li key={key} className={classes.icons ? classes.contactItem : classes.item}>
      {classes.icons && icon}
      {content}
    </li>
  );
  const icon = (Icon) => <Icon className={classes.contactIcon} />;
  return (
    <div>
      <h5 className={classes.heading}>Contact</h5>
      <ul className={classes.list}>
        {row(
          'email',
          icon(MailIcon),
          <a href={`mailto:${contact.email}`} className={classes.link}>
            {contact.email}
          </a>,
        )}
        {row(
          'phone',
          icon(PhoneIcon),
          <a href={contact.phoneHref} className={classes.link}>
            {contact.phone}
          </a>,
        )}
        {row(
          'address',
          icon(PinIcon),
          classes.icons ? (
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

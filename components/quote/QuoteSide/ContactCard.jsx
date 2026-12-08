import { MailIcon } from '@/components/ui/icons/MailIcon';
import { WhatsAppIcon } from '@/components/ui/icons/WhatsAppIcon';
import { sideClasses as c } from './classes';

// "Prefer to talk?": the contact email and WhatsApp number from the site settings.
export function ContactCard({ title, contact }) {
  return (
    <div className={c.card}>
      <h3 className={c.title}>{title}</h3>
      <a className={c.contactLink} href={`mailto:${contact.email}`}>
        <MailIcon aria-hidden="true" />
        {contact.email}
      </a>
      <a className={c.contactLink} href={contact.whatsappHref}>
        <WhatsAppIcon aria-hidden="true" />
        WhatsApp {contact.whatsapp}
      </a>
    </div>
  );
}

import { MailIcon } from '@/components/ui/icons/MailIcon';
import { WhatsAppIcon } from '@/components/ui/icons/WhatsAppIcon';

// "Prefer to talk?": the contact email and WhatsApp number from the site settings.
export function ContactCard({ title, contact }) {
  return (
    <div className="rounded-[20px] border border-border bg-white p-6 phone:p-5">
      <h3 className="mb-[14px] text-[16px]">{title}</h3>
      <a
        className="flex items-center gap-[10px] border-b border-border py-[10px] text-[14px] font-medium break-all last:border-b-0 [&_svg]:size-[18px] [&_svg]:text-green-700"
        href={`mailto:${contact.email}`}
      >
        <MailIcon aria-hidden="true" />
        {contact.email}
      </a>
      <a
        className="flex items-center gap-[10px] border-b border-border py-[10px] text-[14px] font-medium break-all last:border-b-0 [&_svg]:size-[18px] [&_svg]:text-green-700"
        href={contact.whatsappHref}
      >
        <WhatsAppIcon aria-hidden="true" />
        WhatsApp {contact.whatsapp}
      </a>
    </div>
  );
}

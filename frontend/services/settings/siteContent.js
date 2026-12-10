// The header and footer wording an admin can change (page "settings", sections siteHeader and siteFooter) laid over
// the settings in code. Names are matched by position, so links, logos and layout never change.
const names = (items, list) => items.map((item, i) => (list?.[i]?.label ? { ...item, label: list[i].label } : item));

export const withHeader = (settings, props) =>
  props ? { ...settings, nav: names(settings.nav, props.nav), cta: { ...settings.cta, label: props.ctaLabel || settings.cta.label } } : settings;

export const withFooter = (settings, props) =>
  props
    ? { ...settings, tagline: props.tagline || settings.tagline, copyright: props.copyright || settings.copyright, infoLinks: names(settings.infoLinks, props.infoLinks), contact: props.contact ? { ...settings.contact, email: props.contact.email || settings.contact.email, phone: props.contact.phone || settings.contact.phone, phoneHref: props.contact.phone ? `tel:${props.contact.phone.replace(/[^\d+]/g, '')}` : settings.contact.phoneHref, addressLines: [props.contact.address1 ?? '', props.contact.address2 ?? ''] } : settings.contact,
      offices: Array.isArray(props.offices) ? props.offices.map((o, i) => ({ id: i + 1, ...o })) : settings.offices,
      social: Array.isArray(props.social) ? props.social.map((s, i) => ({ id: i + 1, ...s })) : settings.social }
    : settings;

/** `sections` is a settings page's list of sections (published or draft). */
export function applySiteContent(settings, sections = []) {
  const props = (type) => sections.find((s) => s.type === type && !s.hidden)?.props;
  return withFooter(withHeader(settings, props('siteHeader')), props('siteFooter'));
}

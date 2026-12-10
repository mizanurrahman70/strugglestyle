// Turns the site's current content (frontend/data) into the props of the sections on every page except Home.
// Like home.js, each result is exactly what the section's registry definition accepts, picked field by field.
import { image } from '../lib/images.js';

export const OTHER_DATA_FILES = ['company', 'manufacturing', 'sustainability', 'news', 'quote', 'productBuilder'];

const pick = (source, keys) => Object.fromEntries(keys.map((key) => [key, source[key]]));
const parts = (list) => list.map((p) => ({ text: p.text, em: Boolean(p.em) }));
const link = (l) => pick(l, ['label', 'href']);

/** @param {Record<string, object>} data Result of loadData(OTHER_DATA_FILES). */
export function otherProps({ company, manufacturing, sustainability, news, quote }) {
  const { ceo, journey, team, locations } = company;
  const glance = manufacturing.glanceIntro;
  const mfg = manufacturing.mfgIntro;
  const cta = (c) => pick(c, ['title', 'text', 'button', 'href']);
  return {
    about: {
      pageTitle: { title: parts(company.aboutTitle) },
      ceoMessage: {
        ...pick(ceo, ['name', 'initials', 'role', 'title', 'first']),
        photo: image(ceo.photo),
        facts: ceo.facts.map((x) => pick(x, ['year', 'text'])),
        letter: ceo.letter.map((l) => ({ kind: l.type, text: l.text, emphasis: l.emphasis ?? '' })),
        signature: pick(ceo.signature, ['name', 'role']),
      },
      journey: {
        title: parts(journey.title),
        text: journey.text,
        steps: journey.steps.map((s) => pick(s, ['number', 'title', 'text'])),
        primary: link(journey.primary),
        secondary: link(journey.secondary),
        media: {
          ...pick(journey.media, ['href', 'ariaLabel', 'tagline']),
          image: image(journey.media.image),
          badge: pick(journey.media.badge, ['title', 'text']),
        },
      },
      team: {
        ...pick(team, ['title', 'lead']),
        link: link(team.link),
        members: team.members.map((m) => ({
          ...pick(m, ['name', 'initials', 'role', 'email']),
          photo: image(m.photo),
          phone: link(m.phone),
        })),
      },
      locations: {
        ...pick(locations, ['title', 'lead', 'mapTitle', 'openLabel']),
        offices: locations.offices.map((o) => pick(o, ['name', 'place', 'address', 'query'])),
      },
      poCta: cta(company.aboutCta),
    },
    manufacturing: {
      mfgIntro: {
        ...pick(mfg, ['title', 'text']),
        images: { main: image(mfg.images.main), inset: image(mfg.images.inset) },
        label: pick(mfg.label, ['title', 'text']),
        badge: pick(mfg.badge, ['title', 'text']),
        factories: mfg.factories.map((fa) => ({
          name: fa.name,
          kind: fa.kind,
          figures: fa.figures.map((fig) => ({
            ...(fig.value !== undefined ? { value: fig.value } : {}),
            ...pick(fig, ['label']),
            ...(fig.prefix ? { prefix: fig.prefix } : {}),
            ...(fig.suffix ? { suffix: fig.suffix } : {}),
            ...(fig.text ? { text: fig.text } : {}),
          })),
        })),
        total: pick(mfg.total, ['value', 'text']),
      },
      factoryGlance: {
        intro: pick(glance, ['title', 'lead', 'ariaLabel']),
        factories: manufacturing.factories.map((fa) => ({
          ...pick(fa, ['name', 'title', 'text', 'certsLabel']),
          certsPending: fa.certsPending ?? '',
          numbers: fa.numbers.map((n) => pick(n, ['value', 'label'])),
          certLogos: fa.certLogos.map((c) => ({ image: image(c), alt: c.alt, size: c.size ?? 'normal' })),
          specs: fa.specs.map(([label, value]) => ({ label, value })),
        })),
      },
      partners: {
        intro: pick(manufacturing.partnersIntro, ['title', 'lead', 'ariaLabel']),
        countries: manufacturing.partnerCountries.map((c) => ({ id: c.id, label: c.label, flags: [...c.flags] })),
        rows: manufacturing.partnerRows.map((row, i) => ({
          name: i === 0 ? 'Machine makers' : 'Brands',
          visibleRepeat: row.visibleRepeat,
          hiddenCopies: row.hiddenCopies,
          items: row.items.map((it) => ({ country: it.country, alt: it.logo.alt, logo: image(it.logo) })),
        })),
      },
      poCta: cta(manufacturing.manufacturingCta),
    },
    sustainability: {
      intro: {
        ...pick(sustainability.sustainabilityIntro, ['title', 'lead']),
        focus: sustainability.sustainabilityIntro.focus.map((x) => pick(x, ['href', 'icon', 'title', 'text'])),
      },
      rows: sustainability.sustainabilitySections.map((s) => ({
        key: s.key,
        props: {
          anchor: s.anchor ?? '',
          soft: s.soft,
          flip: s.flip,
          title: s.title,
          intro: s.intro,
          more: [...s.more],
          checks: s.checks.map(([lead, rest]) => ({ lead, rest })),
          image: image(s.image),
        },
      })),
      poCta: cta(sustainability.sustainabilityCta),
    },
    news: { newsGrid: pick(news.newsIntro, ['title', 'lead', 'ariaLabel', 'readMore']) },
    quote: {
      quoteRequest: {
        head: pick(quote.quotePage.head, ['eyebrow', 'title', 'lead']),
        categories: [...quote.quotePage.categories],
        shippingOptions: [...quote.quotePage.shippingOptions],
        countries: [...quote.quotePage.countries],
        consent: quote.quotePage.consent,
        submit: pick(quote.quotePage.submit, ['label', 'note']),
        done: { title: quote.quotePage.done.title, before: quote.quotePage.done.before, back: link(quote.quotePage.done.back) },
        selection: pick(quote.quotePage.selection, ['title', 'badge']),
        nextSteps: {
          title: quote.quotePage.nextSteps.title,
          steps: quote.quotePage.nextSteps.steps.map((s) => pick(s, ['title', 'text'])),
        },
        contactTitle: quote.quotePage.contactTitle,
      },
    },
  };
}

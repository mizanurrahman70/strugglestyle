import { byOrder, cta, intro, link, media, one, richParts, rows } from '../cms/normalize.js';

// About Page + Team Members + Offices -> getAbout() shape. `local` = data/company.js (code defaults).
export function normalizeAbout(pageRes, teamRes, officesRes, local) {
  const p = one(pageRes);
  const [first, ...restLetter] = p.letter ?? [];
  return {
    title: richParts(p.title),
    ceo: {
      name: p.ceoName,
      initials: p.ceoInitials,
      role: p.ceoRole,
      photo: media(p.ceoPhoto),
      facts: (p.ceoFacts ?? []).map(({ year, text }) => ({ year, text })),
      title: p.letterTitle,
      first: p.letterIntro,
      letter: [first, ...restLetter].filter(Boolean).map((b) =>
        b.type === 'quote'
          ? { type: 'quote', text: b.text, emphasis: b.emphasis }
          : { type: b.type, text: b.text },
      ),
      signature: { name: p.signatureName, role: p.signatureRole },
    },
    journey: {
      title: richParts(p.journeyTitle),
      text: p.journeyText,
      steps: (p.journeySteps ?? []).map(({ number, title, text }) => ({ number, title, text })),
      primary: link(p.journeyPrimary),
      secondary: link(p.journeySecondary),
      media: {
        ...local.journey.media,
        image: media(p.journeyImage),
        tagline: p.journeyTagline,
        badge: { title: p.journeyBadge.title, text: p.journeyBadge.text },
      },
    },
    team: {
      ...intro(p.teamIntro),
      link: link(p.teamLink),
      members: [...rows(teamRes)].sort(byOrder).map((m) => ({
        id: m.id,
        name: m.name,
        initials: m.initials,
        role: m.role,
        photo: media(m.photo),
        phone: { label: m.phone, href: `tel:+${String(m.phone ?? '').replace(/\D/g, '')}` },
        email: m.email,
      })),
    },
    locations: {
      ...local.locations,
      ...intro(p.locationsIntro),
      openLabel: p.openMapLabel,
      offices: [...rows(officesRes)].sort(byOrder).map((o) => ({
        id: o.id,
        name: o.name,
        place: o.place,
        address: o.address,
        query: o.mapQuery,
      })),
    },
    cta: cta(p.cta),
  };
}

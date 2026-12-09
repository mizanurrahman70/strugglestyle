'use strict';
const { media, UID, seo, intro, cta, link, richTitle, single, entry } = require('../lib/markers');

function mapAbout({ company: c, settings }) {
  const out = [];

  c.team.members.forEach((m, i) =>
    out.push(
      entry(UID.team, 'name', {
        name: m.name,
        initials: m.initials,
        role: m.role,
        photo: media(m.photo.url, m.photo.alt),
        phone: m.phone.label,
        email: m.email,
        order: i + 1,
      }),
    ),
  );

  // One Offices collection feeds both the footer and the About map.
  c.locations.offices.forEach((o, i) =>
    out.push(entry(UID.office, 'name', { name: o.name, place: o.place, address: o.address, mapQuery: o.query, order: i + 1 })),
  );

  const { ceo, journey: j, team, locations } = c;
  out.push(
    single(UID.aboutPage, {
      seo: seo(settings.pageSeo.about),
      title: richTitle(c.aboutTitle),
      ceoName: ceo.name,
      ceoInitials: ceo.initials,
      ceoRole: ceo.role,
      ceoPhoto: media(ceo.photo.url, ceo.photo.alt),
      ceoFacts: ceo.facts.map(({ year, text }) => ({ year, text })),
      letterTitle: ceo.title,
      letterIntro: ceo.first,
      letter: ceo.letter.map(({ type, text, emphasis }) => ({ type, text, emphasis })),
      signatureName: ceo.signature.name,
      signatureRole: ceo.signature.role,
      journeyTitle: richTitle(j.title),
      journeyText: j.text,
      journeySteps: j.steps.map(({ number, title, text }) => ({ number, title, text })),
      journeyPrimary: link(j.primary),
      journeySecondary: link(j.secondary),
      journeyImage: media(j.media.image.url, j.media.image.alt),
      journeyTagline: j.media.tagline,
      journeyBadge: j.media.badge,
      teamIntro: intro(team),
      teamLink: link(team.link),
      locationsIntro: intro(locations),
      openMapLabel: locations.openLabel,
      cta: cta(c.aboutCta),
    }),
  );
  return out;
}

module.exports = { mapAbout };

'use strict';
const { media, seo, cta, single, UID } = require('../lib/markers');

function mapSustainability({ sustainability: s, settings }) {
  return [
    single(UID.sustainabilityPage, {
      seo: seo(settings.pageSeo.sustainability),
      title: s.sustainabilityIntro.title,
      lead: s.sustainabilityIntro.lead,
      // href '#impact' -> anchor 'impact'
      focusLinks: s.sustainabilityIntro.focus.map((f) => ({
        anchor: f.href.replace(/^#/, ''),
        icon: f.icon,
        title: f.title,
        text: f.text,
      })),
      sections: s.sustainabilitySections.map((x) => ({
        title: x.title,
        intro: x.intro,
        more: x.more.join('\n\n'),
        checks: x.checks.map(([bold, text]) => ({ bold, text })),
        image: media(x.image.url, x.image.alt),
        imageAlt: x.image.alt,
      })),
      cta: cta(s.sustainabilityCta),
    }),
  ];
}

module.exports = { mapSustainability };

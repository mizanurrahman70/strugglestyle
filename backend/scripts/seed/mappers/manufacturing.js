'use strict';
const { media, rel, UID, lines, seo, intro, cta, single, entry } = require('../lib/markers');

const PHASE = { 1: 'preProduction', 2: 'production', 3: 'delivery' };
const CERT_SIZE = { xw: 'extraWide', w: 'wide' };
const ROW = ['machineMakers', 'brands'];

function mapManufacturing({ manufacturing: m, settings }) {
  const out = [];

  // Partner countries ("all" is a UI pill built in code)
  m.partnerCountries
    .filter((c) => c.id !== 'all')
    .forEach((c, i) =>
      out.push(
        entry(UID.partnerCountry, 'code', { code: c.id, label: c.label, flags: lines(c.flags), flagsTitle: c.flagsTitle, order: i + 1 }),
      ),
    );

  // Partners: row 0 = machine makers, row 1 = brands. Order runs on within each row.
  m.partnerRows.forEach((row, r) =>
    row.items.forEach((p, i) =>
      out.push(
        entry(UID.partner, 'name', {
          name: p.logo.alt,
          logo: media(p.logo.url, p.logo.alt),
          country: rel(UID.partnerCountry, 'code', p.country),
          row: ROW[r],
          order: i + 1,
        }),
      ),
    ),
  );

  // Process steps. Step 8's Manufacturing-page photo is the override (design D3).
  m.processSteps.forEach((s, i) =>
    out.push(
      entry(UID.step, 'title', {
        phase: PHASE[s.phase],
        railLabel: s.rail,
        title: s.title,
        text: s.text,
        image: media(s.image.url, s.image.alt),
        manufacturingImage: media(m.manufacturingProcessImages[s.id]?.url, s.image.alt),
        caption: s.caption,
        whatWeDo: lines(s.does),
        signOffLabel: s.you.label,
        signOffText: s.you.text,
        nodeTerminal: s.node.terminal,
        nodeImage: media(s.node.image),
        nodeNumber: s.node.number,
        nodeTitle: s.node.title,
        nodeSubtitle: s.node.subtitle,
        order: i + 1,
      }),
    ),
  );

  m.factories.forEach((f, i) =>
    out.push(
      entry(UID.factory, 'name', {
        name: f.name,
        title: f.title,
        text: f.text,
        numbers: f.numbers.map(({ value, label }) => ({ value, label })),
        certsLabel: f.certsLabel,
        certsPending: f.certsPending ?? undefined,
        certLogos: f.certLogos.map((c) => ({
          logo: media(c.url, c.alt),
          alt: c.alt,
          size: CERT_SIZE[c.size] ?? 'standard',
        })),
        specs: f.specs.map(([label, value]) => ({ label, value })),
        order: i + 1,
      }),
    ),
  );

  const i = m.mfgIntro;
  out.push(
    single(UID.manufacturingPage, {
      seo: seo(settings.pageSeo.manufacturing),
      intro: { title: i.title, lead: i.text },
      mainImage: media(i.images.main.url, i.images.main.alt),
      insetImage: media(i.images.inset.url, i.images.inset.alt),
      locationLabel: i.label,
      qualityBadge: i.badge,
      factoryFigures: i.factories.map((f) => ({
        name: f.name,
        kind: f.kind,
        figures: f.figures.map(({ value, suffix, text, label }) => ({ value, suffix, text, label })),
      })),
      totalValue: i.total.value,
      totalText: i.total.text,
      processIntro: intro(m.processIntro),
      partnersIntro: intro(m.partnersIntro),
      factoriesIntro: intro(m.glanceIntro),
      cta: cta(m.manufacturingCta),
    }),
  );
  return out;
}

module.exports = { mapManufacturing };

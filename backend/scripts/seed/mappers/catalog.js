'use strict';
const { media, mediaList, rel, UID, lines, entry } = require('../lib/markers');

// Categories, markets, brands, certifications and fabrics (swatches).
function mapCatalog({ categories, brands, certifications, swatches }) {
  const out = [];

  brands.markets
    // "all" is a UI pill built in code, not a market the client edits
    .filter((m) => m.id !== 'all')
    .forEach((m, i) =>
      out.push(
        entry(UID.market, 'code', {
          code: m.id,
          label: m.label,
          flags: lines(m.flags),
          flagsTitle: m.flagsTitle,
          order: i + 1,
        }),
      ),
    );

  brands.brands.forEach((b, i) =>
    out.push(
      entry(UID.brand, 'name', {
        name: b.name,
        logo: media(b.logo.url, b.logo.alt),
        market: rel(UID.market, 'code', b.market),
        order: i + 1,
      }),
    ),
  );

  categories.categories.forEach((c, i) =>
    out.push(
      entry(UID.category, 'slug', {
        name: c.name,
        slug: c.slug,
        summary: c.summary,
        image: media(c.image.url, c.image.alt),
        gallery: mediaList(c.gallery),
        clip: media(c.clip?.url),
        placeholderClip: Boolean(c.clip?.placeholder),
        holdIntro: Boolean(c.holdIntro),
        order: i + 1,
      }),
    ),
  );

  certifications.certifications.forEach((c, i) =>
    out.push(
      entry(UID.certification, 'name', {
        name: c.name,
        shortName: c.short,
        logo: media(c.logo.url, c.logo.alt),
        issuer: c.issuer,
        category: c.category,
        validUntil: c.validUntil,
        colorMain: c.colors[0],
        colorAccent: c.colors[1],
        renewing: Boolean(c.renewing),
        order: i + 1,
      }),
    ),
  );

  swatches.swatches.forEach((f, i) =>
    out.push(
      entry(UID.fabric, 'code', {
        code: f.code,
        name: f.name,
        category: f.category,
        composition: f.composition,
        gsm: f.gsm,
        build: f.build,
        stretch: f.stretch,
        weight: f.weight,
        hand: f.hand,
        uses: lines(f.uses),
        colours: f.colors.map(([name, colour, backing]) => ({ name, colour, backing })),
        order: i + 1,
      }),
    ),
  );

  return out;
}

module.exports = { mapCatalog };

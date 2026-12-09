'use strict';
const { media, mediaList, rel, UID, lines, entry } = require('../lib/markers');

// Garments a product collection may put on the avatar (the schema's enum; mirrors the builder's garment ids).
const GARMENTS = ['shirt', 'blazer', 'dress', 'pants', 'skirt'];

// One product collection per style tab of each product page, linked to its category by slug.
// Tab keys repeat across pages, so the idempotency key is `<category slug>/<key>`, matched with `filters`.
function mapProductCollections(productBuilders) {
  const out = [];
  for (const [slug, builder] of Object.entries(productBuilders)) {
    (builder.styles ?? []).forEach((st, i) => {
      for (const g of [st.top, st.bottom]) {
        if (g && !GARMENTS.includes(g)) throw new Error(`[seed] ${slug}/${st.id}: unknown garment "${g}"`);
      }
      out.push({
        ...entry(UID.productCollection, 'key', {
          name: st.label,
          key: st.id,
          category: rel(UID.category, 'slug', slug),
          thumb: media(st.thumb, st.label),
          top: st.top ?? null,
          bottom: st.bottom ?? null,
          details: (st.details ?? []).map((d) => media(d.url, d.alt)),
          order: i + 1,
        }),
        key: `${slug}/${st.id}`,
        filters: { key: st.id, category: { slug } },
      });
    });
  }
  return out;
}

// One look per ring card, linked to its category by name (the lookbook data stores the category's display name).
function mapLooks(looks, categories) {
  const slugByName = new Map(categories.map((c) => [c.name, c.slug]));
  return looks.map((l, i) => {
    const slug = slugByName.get(l.category);
    if (!slug) throw new Error(`[seed] look ${l.code}: unknown category "${l.category}"`);
    return entry(UID.look, 'code', {
      code: l.code,
      name: l.name,
      category: rel(UID.category, 'slug', slug),
      image: media(l.image.url, l.image.alt),
      pieces: l.pieces.map((p) => ({ name: p.name, detail: p.detail, moq: p.moq, swatch: media(p.swatch, p.name) })),
      order: i + 1,
    });
  });
}

// Categories, markets, brands, certifications, fabrics (swatches) and product collections.
function mapCatalog({ categories, brands, certifications, swatches, productBuilder, lookbook }) {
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
        productImage: media(c.productImage?.url, c.productImage?.alt),
        gallery: mediaList(c.gallery),
        clip: media(c.clip?.url),
        placeholderClip: Boolean(c.clip?.placeholder),
        holdIntro: Boolean(c.holdIntro),
        order: i + 1,
      }),
    ),
  );

  // After the categories: each collection points at one.
  if (productBuilder) out.push(...mapProductCollections(productBuilder.productBuilders));
  if (lookbook) out.push(...mapLooks(lookbook.looks, categories.categories));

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

module.exports = { mapCatalog, mapProductCollections, GARMENTS };

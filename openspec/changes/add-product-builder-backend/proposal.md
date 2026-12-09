# Proposal

## Why

The product pages (`/products/<slug>`) still take the whole look builder from `data/productBuilder.js`: the garments, fabrics and colours, the wash and size options, the indicative price rates and shipping, and the "You may also like" cards. The rates are marked SAMPLE and must be confirmed by Struggle Style, and the client cannot change any of them without a developer. The previous change moved the collection tabs and detail photos to Strapi; this one moves the rest of the builder, so the client can keep the page current from the CMS.

## What Changes

- **Builder content in the CMS**: a new Strapi collection, "Product Builder", holds what every product page's builder uses: the garments (name, minimum order, lead time, fabric use, cut & make cost, build notes), the fabrics with their colours (name, composition, weight, price per kg, care, hex colours), the wash and size options with their costs, the price settings (wastage, trims, packing, margin, volume discounts, small-run surcharge, GSM range, shipping methods), the sample days, and the "You may also like" cards.
- **One default, plus an entry per category when needed**: the local data gives Woven, Denim, Lingerie, Sweater and Knit the same garments, fabrics and rates, so one default entry serves every page. The editor can add a separate entry for any of the five categories. A category's entry replaces the default whole for that page; a category with no entry uses the default. Each page also keeps its own collection tabs (previous change).
- **Fixed where the site needs it**: anything tied to a rendered image or to code stays out of the editor's reach: garment ids and types, fabric and colour ids (they name the look and swatch images), the garment focus values used for zoom, and the image path templates. The editor can change names, numbers, hex codes and descriptions; they cannot add or delete a garment, fabric or colour, because that would need new renders.
- **Seed**: the seed command loads today's builder content as the default entry. Category entries are created by the editor.
- **Fallback is kept**: with no CMS configured, or the CMS down and nothing cached, the builder and calculator work from the local data as today.
- **BREAKING (spec)**: the requirement "Products page unaffected" (as it stands after the previous change) is replaced again: the builder's options and rates now also come from the CMS when it is configured. The 360° lookbook stays local.

Out of scope: new garments, fabrics or colours (they need rendered images first), merging a category's entry with the default field by field (an entry replaces the default whole), the 360° lookbook, the existing Fabric collection used by the swatch studio (a different list), and any change to how prices are calculated.

## Capabilities

### New Capabilities
- `product-builder-catalogue`: what the product-page builder offers (garments, fabrics and colours, washes, size types, price rates and shipping, related products), which parts the editor can change, and where that content comes from.

### Modified Capabilities
- `cms-site-integration`: "Products page unaffected" is replaced so that the builder's options, rates and related cards also read from the CMS when it is configured, with a local fallback.
- `cms-default-content`: adds a requirement that the seed command loads the builder content.

## Impact

- **Backend** (`backend/`): new collection type `api::product-builder.product-builder` (API path `product-builders`; an entry with no category is the default), new components under `src/components/builder/` (garment, fabric, colour, wash, size type, shipping method, volume tier, related look), seed mapper, permission matrix row (Editor: create, read, edit, delete, publish; locked fields), a check that keeps one default and at most one entry per category, list-view config.
- **Frontend** (`frontend/`): `services/products` (builder fetched from Strapi, normalized to today's catalogue shape, local fallback), `data/productBuilder.js` stays as the fallback and the source for the seed, revalidation tag map for the new type.
- **Tests**: the seed and round-trip tests, `services/products-data.test.mjs`, a normalizer test, and a pricing check that CMS data and local data give the same quote.
- **Depends on**: `add-products-collections-backend` being archived first, because both change the same requirement.

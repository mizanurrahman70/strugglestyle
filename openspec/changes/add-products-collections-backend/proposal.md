# Proposal

## Why

The Products page (`/products`) and the product pages (`/products/[slug]`) still read only from local data files. The "Offering a diverse range of products" cards show generic category photos instead of each product's own photography. Each product page also has collection tabs (for example Denim's "Jacket & jeans" and "Vest & maxi skirt"), but the detail photos already in `public/products/denim/` (hem, placket, wash, belt, panels…) are never shown. The client wants to manage these cards, collections and detail photos in Strapi like the rest of the site.

## What Changes

- **Products page cards from the CMS**: each card in the "Offering a diverse range of products" carousel on `/products` shows its own product photo (for example, the Denim card shows `products/denim/model.webp`) and links to that product's page (`/products/denim`). The photo is a new optional field on the category. When it is empty, the card uses the existing category image. The Home carousel does not change.
- **Product collections in the CMS**: a new Strapi collection type, "Product Collection", holds each product page's collection tabs: name, tab key, portrait thumbnail, the top and bottom garments it puts on the avatar, its detail photos (with alt text), and its order. Each one belongs to one category.
- **Detail photos follow the selected collection**: the product page shows a detail-photo strip for the active collection. Choosing another collection tab swaps the strip to that collection's photos, along with the avatar outfit, which already changes. A collection with no detail photos hides the strip.
- **Seed**: the seed command loads today's collections (denim, woven, lingerie, sweater, knit) and Denim's existing detail photos (`denim/{detail,hem,placket,wash}.webp` for "Jacket & jeans", `denim/skirt/{belt,hem,panels,vest}.webp` for "Vest & maxi skirt") into Strapi.
- **Fallback is kept**: with no CMS configured, or with the CMS down and nothing cached, both pages render from local data as they do today, including the new detail photos.
- **BREAKING (spec)**: the requirement "Products page unaffected" is replaced. When the CMS is configured, the Products page and the product pages now read cards and collections from it.

Out of scope: the builder's garments, fabrics, washes, size types and pricing stay in `data/productBuilder.js`. The 360° lookbook stays local. No new product slugs: a product page still exists only for the five built-in catalogues.

## Capabilities

### New Capabilities
- `product-collections`: what the Products page cards and the product-page collection tabs show, how a collection's detail photos switch with the selected tab, and where that content comes from.

### Modified Capabilities
- `cms-site-integration`: "Products page unaffected" is replaced by a requirement that `/products` and `/products/[slug]` read cards and collections from the CMS when it is configured, with a local fallback.
- `cms-default-content`: adds a requirement that the seed command loads product collections and their detail photos.

## Impact

- **Backend** (`backend/`): new content type `api::product-collection.product-collection` (schema, controller, routes, service); new optional `productImage` media field on `api::category.category`; seed mapper additions in `scripts/seed/mappers/catalog.js`; public `find` permission for the new type.
- **Frontend** (`frontend/`): `services/catalog` (category normalizer gains `productImage`), `services/products` (collections fetched from Strapi with a local fallback, merged into the builder catalogue), `data/productBuilder.js` (style entries gain `details`), `components/shared/CategoryCarousel` (products variant uses the product photo), `components/product-builder` (new detail strip bound to the active style), the revalidation tag map for the new type.
- **Tests**: `services/products-data.test.mjs`, the builder reducer and utils tests, and the backend `seed.test.js`.

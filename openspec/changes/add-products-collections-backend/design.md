# Design

## Context

See proposal.md (Why) for the motivation and specs/ for the required behavior.

How it works today:
- `/products` renders `CategorySection variant="products"`. Its data comes from `getCategories()` in `services/catalog`, which already reads the Strapi `category` collection through `fromCms(cmsFn, localFn)`, with `data/categories.js` as the fallback. Each card shows `category.image` and links to `category.href`.
- `/products/[slug]` renders `ProductBuilder` from `getProductBuilder(slug)` in `services/products`, which reads only `data/productBuilder.js`. `dynamicParams = false` limits pages to the five built-in catalogues.
- The collection tabs are `catalogue.styles` (`{ id, label, thumb, top, bottom }`), drawn by `StyleBar`. Picking a tab dispatches `{ type: 'style' }` to `builderReducer`, which changes only `sel.top` and `sel.bottom`. The URL hash (`#skirt`) selects a tab on load (`useStyleBar`).
- The Denim detail photos exist in `public/products/denim/` and `public/products/denim/skirt/`, but no code references them.
- Strapi edits reach the site through tag-based `revalidateTag`. Each fetch passes `tags: [<collection>]`.

## Goals / Non-Goals

**Goals:**
- Read collection tabs and detail photos from the CMS, with the same local fallback pattern as other content.
- Keep the builder's state shape and the `StyleBar` interaction. Detail photos derive from the active style, so no new state is needed.
- Make the change additive for the Home carousel and the existing `category` entries.

**Non-Goals:**
- Moving garments, fabrics, pricing, washes or size types to Strapi.
- Creating product pages from CMS slugs.
- New photography. Collections without detail photos simply hide the strip.

## Decisions

### D1. A new collection type, "Product Collection", rather than a repeatable component on Category
Fields: `name` (string, required), `key` (string, required; the tab id used in the URL hash, unique per category), `category` (many-to-one relation to `api::category.category`), `thumb` (single image), `top` and `bottom` (enumeration `shirt | blazer | dress | pants | skirt`, optional), `details` (multiple images), `order` (integer, ≥1), with draft & publish.
- **Why**: editors can publish a single collection without republishing the category card, ordering works like other collections (`order:asc`), and the category stays a small card entity.
- **Alternative**: a repeatable component `product.collection` on Category. It is simpler to query, but every edit republishes the Home and Products cards, and the Category form becomes long. Rejected.
- Garment enums mirror `woven.garments[].id`. A seed or normalizer check fails loudly if an id is unknown.

### D2. `productImage` on Category for the Products page card
An optional single-image field. `CategoryCard` takes `variant`. For `products`, it renders `category.productImage ?? category.image`. Home passes nothing, so it keeps `image`.
- **Alternative**: reuse `gallery[0]`. That is implicit, and the gallery means something else (category page photos). Rejected.
- Local data: `data/categories.js` gains `productImage` for Denim (`products/denim/model.webp`). The other categories leave it unset until their photography exists (see Open Questions).

### D3. Merge CMS collections into the local builder catalogue
`getProductBuilder(slug)` keeps returning the local catalogue (garments, fabrics, pricing) and replaces `styles` with `getCollections(slug)`:
```
getCollections = cache(slug => fromCms(
  async () => normalizeCollections(await fetchStrapi(Q.collections(slug), { tags: ['product-collections'] })),
  () => productBuilders[slug]?.styles ?? []))
```
The normalizer maps to the existing style shape and adds `details: [{ url, alt, width, height }]` through `toMedia`. When the CMS returns zero collections for a slug, the page falls back to the local styles. That way, an unseeded CMS never leaves Denim without tabs.
- `dynamicParams = false` and `generateStaticParams` stay on the local slugs. This satisfies "Unknown product pages stay not found".

### D4. Detail strip derived from the active style
A new `Showcase/DetailStrip.jsx` (or a sibling of `StyleBar` under the builder) takes `style.details` and `style.label`. The reducer already stores the active style id via `pickStyle`. We add `styleId` to the state (`initBuilder` sets it from the initial style, and the `style` action updates it), so the strip and the tab bar agree after a hash-based start. The strip renders `<section aria-label="{label} details">` with `Photo` tiles, and it renders nothing when `details` is empty. Keyboard focus is untouched because the tab bar keeps managing focus.
- **Alternative**: keep the strip's own `useState` fed from `onPick`. That duplicates state and drifts from the hash start. Rejected.
- Styling follows the existing builder tokens (`rounded-std`, `bg-studio`, `--ease`). This change adds no new design tokens.

### D5. Revalidation
The Strapi lifecycle that posts to `/api/revalidate` sends the model's plural name. `product-collections` becomes a fetch tag, so publishing a collection revalidates every product page. The `categories` tag already covers `productImage`.

### D6. Seed
`scripts/seed/mappers/catalog.js` adds a `productCollections` mapper. It reads `productBuilders[*].styles` (already loaded via `lib/load-data.js`), links each entry to its category by slug, uploads `thumb` and `details` through `lib/upload.js`, and uses the natural key `category.slug + key` for idempotency. Category entries gain `productImage`. Existing rules apply: missing files are reported and skipped, nothing is overwritten without reset, and entries are published.

## Risks / Trade-offs

- [Editors delete every collection for Denim] → The page falls back to the local styles (D3), so it never shows an empty tab bar.
- [An editor picks a garment combo with no rendered look image] → The look image 404s. Mitigation: the enum limits choices to the existing garments, and the field description warns that only combos with renders exist. A placeholder avatar already covers missing looks.
- [Extra Strapi request per product page] → One small cached query per slug, tag-revalidated. Negligible.
- [Detail photos are large] → They render through `Photo` with `sizes`, so Next/Image resizes them. The originals are already WebP.

## Migration Plan

1. Deploy the backend (new type plus category field). Strapi auto-migrates. Grant public `find` on Product Collection.
2. Run the seed (without reset) to create the collections and Denim's `productImage`.
3. Deploy the frontend. Until the seed runs, the local fallback keeps the pages unchanged.
4. Rollback: redeploy the previous frontend. The extra Strapi type is harmless.

## Open Questions

- Which product photo should the Lingerie, Sweater, Woven and Knit cards use until their own photography exists? The default is their current category image. This only changes seed values and local data, not the approach.
- Should the Woven, Lingerie, Sweater and Knit collections reuse the woven look renders as detail photos for now, or stay without a strip? The default is no strip.

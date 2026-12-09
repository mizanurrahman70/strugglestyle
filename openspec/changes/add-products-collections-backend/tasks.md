# Tasks

## 1. Backend content model

- [x] 1.1 Add the optional single-image field `productImage` ("Photo on the Products page card") to `backend/src/api/category/content-types/category/schema.json`. Verify: Strapi starts and the field appears in the Category edit form.
- [x] 1.2 Create `backend/src/api/product-collection/` (schema, controller, routes, service) with the fields from design D1: `name`, `key`, `category` relation, `thumb`, `top`/`bottom` enums, `details` (multiple images), `order`, and draft & publish. Verify: `npm run build` in `backend/` succeeds and the type appears in the Content Manager.
- [x] 1.3 Grant public `find` on Product Collection wherever the project sets public permissions for the other types (bootstrap or seed). Verify: `GET /api/product-collections?populate=*` returns 200 without a token.

## 2. Seed

- [x] 2.1 Add `productImage: 'products/denim/model.webp'` to the Denim entry in `frontend/data/categories.js`, and map it in the category branch of `backend/scripts/seed/mappers/catalog.js`. Verify: a seed run sets Denim's product photo, and the other categories stay empty.
- [x] 2.2 Add `details` (`[{ url, alt }]`) to the Denim styles in `frontend/data/productBuilder.js`: `denim/{detail,hem,placket,wash}.webp` for `jacket` and `denim/skirt/{belt,hem,panels,vest}.webp` for `skirt`, with descriptive alt text. Verify: the products data test still passes.
- [x] 2.3 Add a `productCollections` mapper: one entry per style of every `productBuilders` slug, linked to its category by slug, with thumb and details uploaded, keyed on `category slug + key`, and published. Verify: extend `backend/scripts/seed/seed.test.js` so that a second run creates no duplicates and a missing detail file is reported and skipped.

## 3. Frontend data layer

- [x] 3.1 Return `productImage` (through `toMedia`, or `null` if empty) from `normalizeCategories` in `frontend/services/catalog/normalizer.js`, and populate it in `Q.categories`. Verify: a normalizer unit test covers both the set and the empty case.
- [x] 3.2 Add `Q.collections(slug)` (filter `category.slug`, `sort order:asc`, populate `thumb` and `details`) and `normalizeCollections` to the existing style shape plus `details`. Verify: a unit test with a recorded Strapi response gives the same shape as the local Denim styles.
- [x] 3.3 In `frontend/services/products/index.js`, add `getCollections(slug)` with the `product-collections` tag, and make `getProductBuilder` use it for `styles`, falling back to local styles when the CMS is unset, down, or returns none (design D3). Verify: `services/products-data.test.mjs` covers the CMS, empty-CMS and no-CMS paths.

## 4. Products page cards

- [x] 4.1 Pass `variant` from `CategorySection` → `CategoryCarousel` → `CategoryCard`, and render `productImage ?? image` for `variant="products"`. Verify: `/products` shows the Denim card with `products/denim/model.webp`, the other cards keep their photos, and `/` is unchanged (check both by viewing the pages).
- [x] 4.2 Confirm that each card's `href` is `/products/<slug>` for CMS and local data. Verify: clicking the Denim card on `/products` opens `/products/denim`.

## 5. Collection detail photos on the product page

- [x] 5.1 Add `styleId` to the builder state (`initBuilder` and the `style` action in `builderReducer.js`), including the hash-based start from `useStyleBar`. Verify: new cases in `builderReducer.test.mjs` pass.
- [x] 5.2 Build `DetailStrip`, which renders the active style's `details` with `Photo` in a labelled section (`"<collection> details"`) and renders nothing when the list is empty. Mount it in `ProductBuilder.jsx`, styled with the existing builder tokens. Verify: on `/products/denim`, switching "Jacket & jeans" ↔ "Vest & maxi skirt" swaps the photos without a reload, `/products/denim#skirt` opens on the skirt set, and `/products/woven` shows no strip.
- [x] 5.3 Accessibility check: arrow-key tab switching keeps focus on the tab, and the strip's label updates. Verify with keyboard only and the browser accessibility tree.

## 6. Spec alignment and integration

- [x] 6.1 Remove the "Strapi later" comment in `services/products/index.js`, and update `frontend/services/README.md` to list Product Collection as CMS-backed. Verify: the README matches the code.
- [x] 6.2 Integration: run the seed against an empty Strapi, point the frontend at it, and compare `/products` and `/products/denim` with the no-CMS render. Publish a changed detail photo and confirm the page updates within one minute. Verify: both pages match, and the change appears without a redeploy.
- [x] 6.3 Run `npm test` and `npm run build` in `frontend/` and the seed tests in `backend/`. Verify: all pass, and `/products/outerwear` still returns 404.

## Workflow follow-up

- Archive the change after review, which replaces the "Products page unaffected" requirement in `cms-site-integration`.

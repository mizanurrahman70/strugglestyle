# Tasks

## 1. Backend content model

- [x] 1.1 Create the components under `backend/src/components/builder/` (`garment`, `fabric`, `fabric-colour`, `wash`, `size-type`, `shipping-method`, `volume-tier`, `related-look`) with the fields and limits from design D1. Verify: `npm run build` in `backend/` succeeds.
- [x] 1.2 Create `backend/src/api/product-builder/` as a single type (schema, controller, routes, service) with the components, the sample days and the price settings, descriptions that state units and that rates are SAMPLE, and draft & publish. Verify: the type appears in the Content Manager and `GET /api/product-builder?populate=*` returns 200 with a token that has `find`.
- [x] 1.3 Add a validation on the type that rejects a save whose garments, fabrics, colours, washes, size types or shipping methods are not the known keys exactly once each. Verify: a test covers a missing, duplicated and unknown key, and a valid save.
- [x] 1.4 Add the matrix row (page type; locked fields `garments.key`, `garments.type`, `garments.code`, `garments.focusY`, `garments.focusZoom`, `fabrics.key`, `fabrics.code`, `fabrics.colours.key`, `washes.key`, `sizeTypes.key`, `shippingMethods.key`) and the list-view config. Verify: `npm test` in `backend/` passes, and the Editor sees those fields read-only.

## 2. Seed

- [x] 2.1 Add a `productBuilder` mapper that maps `productBuilders.woven` to the single type (tuples to components, related cards linked to categories by slug, photos uploaded), failing loudly on an unknown id. Verify: a test checks the counts (5 garments, 2 fabrics with 4 colours each, 5 washes, 4 size types, 4 shipping methods, 3 volume tiers, 4 related cards) and the plan keys stay unique.
- [x] 2.2 Extend `backend/scripts/seed/seed.test.js`: a second run creates nothing, `--reset` overwrites, and a missing related photo is reported and skipped. Verify: tests pass, then seed a throwaway database and read the single type back through the API.

## 3. Frontend data layer

- [x] 3.1 Add `Q.builder` to `services/products/queries.js` (explicit populate for every component and the related photos and category) and `normalizeBuilder` to `services/products/normalizer.js`, returning today's catalogue shape including tuples and the `pricing` block, with code-bound values merged from local data, and throwing on a missing or non-finite value. Verify: a round-trip test (local data, seed mapper, fake response, normalizer) deep-equals the local data.
- [x] 3.2 In `services/products/index.js`, add `getBuilderBase` with the `product-builder` tag and a local fallback, and make `getProductBuilder` combine it with the page identity and `getCollections`. Verify: `services/products-data.test.mjs` covers the CMS, unseeded-CMS, CMS-down and no-CMS paths, and that `/products/outerwear` still returns null.
- [x] 3.3 Add `product-builder` to the single-type tags in `utils/revalidate.js`. Verify: `utils/revalidate.test.mjs` covers the new model.
- [x] 3.4 Pricing parity: price a set of looks, quantities and shipping methods from the normalized CMS data and from the local data. Verify: a test shows identical per-piece prices, totals and breakdowns.

## 4. Related cards

- [x] 4.1 Make sure `RelatedLooks` and `RelatedCard` work with the normalized related cards (media objects, `href` from the category). Verify: the four cards render with the same text, photos and links as with no CMS.

## 5. Spec alignment and integration

- [x] 5.1 Update `frontend/services/README.md` (products row, "Still local" list) and `backend/README.md` (permission table and the Website token note: tick `find` on Product Builder). Verify: the documents match the code.
- [x] 5.2 Integration: seed an empty Strapi, point the frontend at it, and compare `/products/denim` and `/products/woven`, including the calculator result, with the no-CMS render. Change a wash cost and a related photo, publish, and confirm the page updates within one minute. Verify: pages match, and edits appear without a redeploy.
- [x] 5.3 Run `npm test` and `npm run build` in `frontend/` and `npm test` in `backend/`. Verify: no new failures, and `/products/outerwear` still returns 404.

## 6. Per-category builders (reworks groups 1 to 3)

- [x] 6.1 Turn `api::product-builder.product-builder` into a collection type (`product-builders`): add `name` (required) and an optional `category` relation, keep the components, add the list view (`name`, `category`), and change the matrix row to a collection row (Editor C, R, U, D, P; token `find`, `findOne`). Verify: `npm run build` succeeds, the Editor can create and delete entries, and `npm test` in `backend/` passes.
- [x] 6.2 Extend the save check: at most one entry without a category, at most one entry per category, and no deleting the default, each with a readable message. Verify: tests cover a second default, a second Denim entry, editing an entry without tripping the duplicate rule on itself, and deleting the default.
- [x] 6.3 Update the seed mapper to write one entry, "Default", with no category, matched by `name`, and update its tests. Verify: a second run creates nothing and no category entries exist after seeding.
- [x] 6.4 Replace `Q.builder` with `Q.builders` (all entries, category included), add `getBuilders` and the pick in `getBuilderBase(slug)`, using the order category entry, default entry, local data, and tag `product-builders` (replace `product-builder` in `utils/revalidate.js` and its test). Verify: `services/products/builder.test.mjs` covers a Denim entry, no category entry, a bad Denim entry (falls back to the default), a bad default (falls back to the local data), CMS down and no CMS, and re-record `fixtures/builder.json` from the new collection.
- [x] 6.5 Integration: seed an empty Strapi, add a Denim entry with a changed Stone wash cost and publish. Verify: only `/products/denim` changes, `/products/woven` keeps the default, and after deleting the Denim entry the page returns to the default within one minute.
- [x] 6.6 Update `frontend/services/README.md` and `backend/README.md` (permission table: Editor can add and remove category entries but not the default; Website token needs `find` and `findOne`). Verify: the documents match the code.
- [x] 6.7 Run `npm test` and `npm run build` in `frontend/` and `npm test` in `backend/`. Verify: no new failures, and `/products/outerwear` still returns 404.

## Workflow follow-up

- Groups 1 to 3 were first written for a single shared entry. Group 6 supersedes the parts that differ (single type, `Q.builder`, `getBuilderBase()` without a slug, the `product-builder` tag); the rest still applies.

- Archive `add-products-collections-backend` first, then review and archive this change. It replaces the "Products page unaffected" requirement a second time.

# Tasks

## 1. Content model

- [ ] 1.1 Add the `look-render` collection (first, second, fabric, colourFirst, colourSecond, image; draft and publish); verify it appears in the admin and `npm test` passes.
- [ ] 1.2 Add `swatch`, `smallSwatch` to `builder.fabric-colour` and `tile`, `initial`, `quoteLink` to `builder.garment`; verify by creating an entry in the admin.
- [ ] 1.3 Register Look Render in the permission matrix (Editor full, Writer read, token find/findOne) and list view config; `matrix.test.js` passes.

## 2. Validation

- [ ] 2.1 Replace the known-key lists in `validate.js` with unique-key, pattern, type and minimum-count rules; update `validate.test.js`.
- [ ] 2.2 Remove the garment/fabric/colour paths from the permission lock list; matrix test passes.
- [ ] 2.3 Add the unique-combination check for Look Render; test duplicate refused.
- [ ] 2.4 Add the required-renders check on builder publish with grouped message; test missing and complete cases.
- [ ] 2.5 Refuse unpublish/delete of a render a published builder needs; test.

## 3. Website

- [ ] 3.1 Add the renders query, normalizer and cached `getLookRenders` with fixtures; unit tests pass.
- [ ] 3.2 Make `lookUrl`, `tileUrl`, `swatchUrl`, `swatchSmallUrl`, `warmUrls` use the map with template fallback; tests for hit, miss and CMS-down.
- [ ] 3.3 Read `initial` and `quoteLink` in the reducer and quote link; fall back to today's values; tests pass.
- [ ] 3.4 Fall back to the fabric's first colour when the selected colour is removed; reducer test.
- [ ] 3.5 Add `look-render` to the revalidate map; `revalidate.test.mjs` passes.

## 4. Seed

- [ ] 4.1 Parse the local render files into render entries with images; skip and report unparseable names; `seed.test.js` covers parse.
- [ ] 4.2 Attach swatches, small swatches and tiles to the default builder; idempotent on a second run (test).

## 5. Verification

- [ ] 5.1 End to end on a scratch Strapi and built site: seeded default builder publishes, avatar images match today's, replacing one render shows the new picture, adding a fabric without renders is refused.
- [ ] 5.2 Update `backend/README.md` and `frontend/services/README.md`.

## Workflow follow-up

- Archive `add-products-collections-backend` and `add-product-builder-backend` before archiving this change.

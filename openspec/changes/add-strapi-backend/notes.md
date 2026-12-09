# Implementation notes

## Test baseline (task 1.1, recorded 2026-12-09, before any backend work)

`npm test` in `frontend/` (the site moved from the repo root into `frontend/` before task 1.2): **89 tests, 83 pass, 6 fail**.

All 6 failures already existed. They read files from the `legacy/` folder, which is no longer in the repo (`ENOENT ... legacy/index.html`):

- `frontend/services/services.test.mjs`: every page SEO entry equals the legacy `<title>` and meta description
- `frontend/services/pages-data.test.mjs` (file-level failure)
- `frontend/services/home-data.test.mjs` (file-level failure)
- `frontend/services/products-data.test.mjs`: woven catalogue deep-equals legacy WOVEN
- `frontend/services/products-data.test.mjs`: lookbook has the same looks, pieces and images as legacy LOOKS
- `frontend/services/products-data.test.mjs`: denim page has the same catalogue plus its style bar

After the service swaps (group 7), `npm test` without `STRAPI_URL` must still show 83 passing and the same 6 failures, with no new ones.

## Default content seed (group 5, 2026-12-09)

- `npm run seed` in `backend/` (`scripts/seed.js`, helpers and mappers in `scripts/seed/`). `npm test` in `backend/` runs the 11 seed tests.
- Result on the dev database: 91 documents (7 single types, 84 collection entries), 92 media files with unique names. Run 2 skipped all 91 and changed no counts; a hand edit survived run 3; `--reset` reverted it and kept counts and files the same. Every document has a published row.
- **Round-trip tests are partial.** Tasks 5.3–5.5 ask for mapper → site normalizer → deep-equal. The normalizers do not exist until group 7, so the tests invert the shape-changing mappings by hand (rich-title split, title lines, check lines, spec pairs, the step-8 photo override) and check counts, unique keys and that every media path exists. Replace or extend them with true round-trips when the normalizers land in group 7.
- **Blocks text nodes:** Strapi's Blocks validator rejects text nodes without `type: 'text'`. The news mapper adds it. The news normalizer must drop it to match `frontend/data/news.js`.
- **Seed choices the normalizers must reverse:** markets and partner countries exclude the `all` pill (built in code); partner `name` is the logo alt text; team `phone` stores the label only (href is derived from digits); quote `doneText` is the `before` string (the site appends the email); sustainability focus-link `anchor` drops the leading `#`; `more` paragraphs are joined with a blank line.
- `frontend/data/*.js` loads with a `MODULE_TYPELESS_PACKAGE_JSON` warning (harmless; adding `"type": "module"` to `frontend/package.json` would silence it but is outside this task).

## Group 4: single types and admin experience (recorded 2026-12-09)

**RBAC check (task 4.3).** Strapi 5.65 Community Edition offers custom roles, field-level permissions (`properties.fields`) and the `admin::is-creator` condition. Verified by creating a throwaway role with a field restriction and the "Is creator" condition, reading it back, and deleting it. No fallback from design D4b is needed.

- Strapi ships built-in **Editor** and **Author** roles. The matrix syncs the built-in Editor (code `strapi-editor`) instead of creating a second "Editor". **News Writer** is created with code `news-writer`. Author is left alone and should not be assigned.
- Strapi returns **401** (not 403) to an anonymous request on `/api/articles` once Public is empty. Access is denied either way; the 403 in task 4.8's wording applies to a token without permission (POST, `/api/users`).
- The seven single types live in `backend/src/api/{site-setting,home-page,manufacturing-page,sustainability-page,about-page,news-page,quote-page}`. A new component `manufacturing.factory-figures` (name, kind, figures) holds the per-factory counting numbers.
- The sync removes duplicate permission rows before diffing. A first start on one database produced doubled rows once (cause not found); the diff alone would never remove them.
- Product Categories and Markets were empty when the Editor test ran (the seed is group 5), so the "cannot change slug / code" locks were checked in the stored permission fields, not by saving a real entry.

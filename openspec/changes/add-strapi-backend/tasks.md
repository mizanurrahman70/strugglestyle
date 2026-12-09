# Tasks

> Phase 1 (groups 1–5) is the first deliverable: Strapi set up on PostgreSQL, with every content type created and seeded. The site keeps running on local data until phase 2.

## 1. Strapi and PostgreSQL setup

- [x] 1.1 Run `npm test` in `frontend/` and record the baseline result (pass and fail counts) in the change notes, so later failures can be compared with failures that already existed. Verify that the baseline is written down.
- [ ] 1.2 On your own PostgreSQL server (no Docker), create the `strapi` user and the `strugglestyle_cms` database owned by it, in Beekeeper Studio or with `psql` (design D2). Verify that a new Beekeeper Studio connection as `strapi` opens the empty database and runs `select 1`.
- [ ] 1.3 Scaffold Strapi 5 in JavaScript with `npx create-strapi@latest backend` (Postgres client, no example data, no cloud login). Verify that `backend/package.json` exists and that `cd backend && npm run develop` serves the admin registration page at `http://localhost:1337/admin`.
- [ ] 1.4 Wire the database and secrets through environment variables: `backend/config/database.js` reads only `DATABASE_*`, and add `backend/.env.example` and a `frontend/.env.example` (`STRAPI_URL`, `STRAPI_API_TOKEN`, `STRAPI_REVALIDATE_SECRET`). Make sure `.env` files are git-ignored. Verify that `git status` shows no `.env` file, that after the first `npm run develop` the Strapi tables (for example `admin_users`, `strapi_migrations`) appear in Beekeeper Studio, and that a wrong `DATABASE_PASSWORD` makes Strapi fail at startup with a database connection error.
- [ ] 1.5 Brand the admin in `backend/src/admin/app.js` (logo, favicon, title "Struggle Style", tutorials and release notifications off). Verify by loading `/admin` and seeing the Struggle Style logo and title.

## 2. Shared and page components

- [x] 2.1 Create the `shared.*` components (`link`, `cta`, `section-intro`, `seo`, `text-item`, `label-value`, `check-line`, `rich-title`) with plain display names and descriptions (design D3). Verify that they appear in the Content-Type Builder after a restart, under the "Shared" category.
- [x] 2.2 Create the page-specific components: `home.hero-slide`, `home.proof-stat` (icon enum: sprout, globe, heart), `about.ceo-fact`, `about.letter-block`, `about.journey-step`, `sustainability.focus-link`, `sustainability.section`, `manufacturing.figure`, `manufacturing.factory-number`, `manufacturing.cert-logo`, `fabric.colour` (hex regex), `quote.next-step` and `settings.social-link`. Verify that each loads without schema errors on `npm run develop`.

## 3. Collections

- [ ] 3.1 Create the Markets and Partner Countries collections (`code` uid, label, flag codes, optional flags title, order). Verify by creating and deleting a test entry in the admin.
- [ ] 3.2 Create the Brands collection (name, logo, market relation, order) and the Partners collection (name, logo, country relation, `row` enum, order). Verify that the market and country appear as dropdowns in the edit view.
- [ ] 3.3 Create the Product Categories collection (name, slug uid, summary, image, gallery, clip, "placeholder clip" boolean, "wait for this video" boolean, order) and the Certifications collection (name, short name, logo, issuer, category, valid-until text, two brand colours, renewing flag, order, with a "demo data, replace" description). Verify that a test entry saves with the media fields.
- [ ] 3.4 Create the Fabrics collection (code, name, category, composition, GSM, build, stretch, weight and hand integers 0–5, uses list, colours, order, with a sample-data description) and the Order Process Steps collection (phase enum, rail label, title, text, image, "photo on Manufacturing page", caption, what-we-do list, sign-off label and text, flow-chart node fields, order). Verify that saving stretch = 6 is rejected.
- [ ] 3.5 Create the Factories, Team Members and Offices collections (fields as in design D3). Verify that each has its title column set in the list view.
- [ ] 3.6 Create the News Articles collection (title, slug uid from title, unique, tag, date, date label, teaser, lead, card, home and figure images, figure caption, blocks body). Verify that saving two articles with the same slug is rejected.

## 4. Single types and admin experience

- [x] 4.1 Create the Site Settings, Home Page, Manufacturing Page, Sustainability Page, About Page, News Page and Quote Page single types, with field order matching each page from top to bottom (design D3 table). Verify that all seven appear under "Single Types" with their display names.
- [x] 4.2 Add the content-manager view configuration (main field, default sort, list columns, edit layouts, field descriptions), applied on bootstrap from committed config (design D4). Verify by dropping the database, restarting, and confirming that the News Articles list shows title and date sorted newest first.
- [x] 4.3 Check which RBAC features the installed Community Edition offers (custom roles, field-level permissions, the `admin::is-creator` condition), and record the result and any fallback from design D4b's risk in the change notes. Verify by creating a throwaway role in the admin that uses a field-level restriction and the "Is creator" condition, then deleting it.
- [x] 4.4 Write `backend/src/permissions/matrix.js` with one row per content type and role, exactly as in the design D4b table, plus a unit test that fails when a content type under `src/api` has no row. Verify that the test passes, and fails when a row is temporarily removed.
- [x] 4.5 In `backend/src/index.js` bootstrap, sync the Editor and News Writer roles from the matrix (create if missing, add matrix permissions with field restrictions and conditions, remove anything else), and empty the Public role. Verify by dropping the database, restarting, and seeing both roles with the matrix permissions in Settings → Roles. Then add a stray permission by hand, restart, and confirm it is gone.
- [x] 4.6 Test the Editor role with a test user. Verify that the user can create, publish and delete a Brand, a Certification and a News Article; can edit and publish the Home Page but sees no delete; cannot change a category slug, a market code or the Site Settings navigation; sees no create or delete on Product Categories, Markets, Partner Countries or Order Process Steps; and cannot open the Content-Type Builder or Settings → API Tokens.
- [x] 4.7 Test the News Writer role with a test user. Verify that the user can create and save an article draft but sees no publish or delete; cannot edit another user's article; can read but not save the Home Page and a Brand; and can upload an image.
- [x] 4.8 Create the "Website" Custom API token with only the matrix's `find` and `findOne` permissions. Verify with curl: without a token, `/api/articles` is refused (Strapi 5.65 returns 401); with the token, `GET /api/articles` returns 200, `POST /api/articles` returns 403, and `GET /api/users` returns 403.
- [ ] 4.9 Write `backend/README.md`, covering:
  - setup on your own PostgreSQL (create the user and database in Beekeeper Studio or `psql`; no Docker)
  - env variables
  - a warning to edit content in the admin, not in Beekeeper Studio tables
  - the permission matrix, and that bootstrap overwrites permissions changed by hand
  - creating the Custom "Website" token
  - creating the client's Editor and the News Writer accounts
  - a short "How to edit your site" section, one line per page type

  Verify by following it on a clean clone through to a running admin.

## 5. Default content seed

- [x] 5.1 Add the seed runner `backend/scripts/seed.js` and the `npm run seed` script (boot Strapi programmatically, `--conditions=react-server`, dynamic import of `../../frontend/data/*.js`, `--reset` flag) (design D5). Verify that `npm run seed -- --help` prints its options.
- [x] 5.2 Implement media upload with dedupe by source path and missing-file logging. Verify with a unit test that uploading the same path twice creates one Media Library file, and that a missing path is reported and skipped.
- [x] 5.3 Write the seed mappers for settings, home, the catalog intros, categories, brands and markets, certifications and swatches. Verify that the round-trip tests (mapper, then site normalizer, then deep-equal with `frontend/data/*`) pass for each.
- [x] 5.4 Write the seed mappers for manufacturing (process steps with the Manufacturing photo override, partners and countries, factories, page), sustainability, about (team, offices, CEO letter, journey) and quote. Verify that the round-trip tests pass for each.
- [x] 5.5 Write the seed mapper for news (articles with the Blocks body, News Page). Verify that the round-trip test passes, and that the unseeded types (`look`, `product-builder`, the products SEO keys) are confirmed absent.
- [x] 5.6 Run the seed on an empty database, then again without `--reset`, then with `--reset` after editing the Home Page title. Verify that entry counts are equal after runs 1 and 2, that no media duplicates exist, that the edit survives run 2 and is reverted by `--reset`, and that every entry is published.

## 6. Site-side Strapi client

- [x] 6.1 Add `frontend/services/strapi.js` with `fetchStrapi(path, { tags })` (server-only, bearer token, `revalidate: 300`, throws on non-2xx) and `fromCms(cmsFn, localFn)` (local fallback when `STRAPI_URL` is unset or the CMS errors, logs `[cms] … failed`) (design D6). Verify with unit tests using a stubbed `fetch`: no URL means local data, a 500 means local data plus a log line, and a 200 means the normalized data.
- [x] 6.2 Confirm how Next 16 handles a non-2xx `fetch` response in the data cache (see `frontend/node_modules/next/dist/docs/app/guides/caching-without-cache-components.md`) and adjust `fetchStrapi` if error responses get cached. Verify that, with Strapi stopped after one successful render, a revalidated page still shows the CMS content.
- [x] 6.3 Add `images.remotePatterns` for the `STRAPI_URL` host in `frontend/next.config.js`, and make normalizers resolve relative `/uploads/…` URLs against `STRAPI_URL`. Verify that `next build` succeeds with and without `STRAPI_URL` set.

## 7. Service swaps (one service per task, same exports and shapes)

- [x] 7.1 Swap `frontend/services/settings.js` (Site Settings, Offices, per-page SEO from each page single type, products SEO keys stay local) with `normalizers/settings.js`. Verify that its round-trip test passes, and that the footer, header and `<title>` match before and after with `STRAPI_URL` set.
- [x] 7.2 Swap `frontend/services/home.js` and `frontend/services/catalog.js` (Home Page, categories, brands, markets, certifications, fabrics). Verify that the normalizer round-trip tests pass and that the Home page matches visually (`npm run parity`).
- [x] 7.3 Swap `frontend/services/manufacturing.js` (Manufacturing Page, process steps with the per-page photo, partners, factories). Verify that the round-trip tests pass, and that the step-8 photo differs between Home and Manufacturing as it does today.
- [x] 7.4 Swap `frontend/services/company.js` and `frontend/services/sustainability.js`, including the `rich-title` emphasis split. Verify with unit tests for the emphasis split (found, not found, at the start or end), and that the About and Sustainability pages match visually.
- [x] 7.5 Swap `frontend/services/news.js` and `frontend/services/quotePage.js`, with `getStory` using a slug filter and returning `null` for drafts or unknown slugs. Verify that `/news/<draft-slug>` returns 404 and that the News, article and Quote pages match visually.
- [x] 7.6 Leave `frontend/services/products.js` untouched, and update `frontend/services/README.md` (the Strapi swap is done, the fallback rule, `populate=deep` corrected to explicit populate, products still local). Verify that `/products` and `/products/denim` render identically with and without `STRAPI_URL`.
- [x] 7.7 In `frontend/`, run `npm test` without `STRAPI_URL`. Verify that the result matches the baseline from 1.1, with no new failures.

## 8. Publishing and revalidation

- [x] 8.1 Add `frontend/app/api/revalidate/route.js` (POST, constant-time secret check, maps the webhook `model` to tags, calls `revalidateTag(tag, 'max')`) (design D7). Verify with route tests: no or wrong secret returns 401 and nothing is revalidated; a valid `article` event revalidates the `articles` tag.
- [ ] 8.2 Register the Strapi webhook in the backend bootstrap from `SITE_URL` and `STRAPI_REVALIDATE_SECRET` (events: publish, unpublish, delete, media update). Verify that it appears under Settings → Webhooks and that "Trigger" returns 200.

## 9. End-to-end check

- [ ] 9.1 With a freshly seeded CMS and `STRAPI_URL` set, build and start the site from `frontend/` (`next build && next start`). Verify that every in-scope page matches the local-data build (`npm run parity`), and that `grep -r STRAPI_API_TOKEN .next/static` finds nothing.
- [ ] 9.2 As the Editor user, publish a new article and change the Home hero text. Verify that both appear on the running production site within one minute without a rebuild. Then stop Strapi and confirm the pages keep serving the last content.

## Workflow follow-up

- Review the change, then archive it with `/openspec-archive-change` once it is merged.
- Later changes to consider: model the Products page, lookbook and product builder; store quote requests in Strapi; choose a production host and a cloud media provider.

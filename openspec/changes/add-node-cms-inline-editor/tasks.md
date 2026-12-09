# Tasks

## 1. Server scaffold and shared registry package

- [ ] 1.1 Create `server/` (Express 5, ESM, `node --test`) with `src/app.js`, a config loader that validates the env with Zod, `helmet`, a 1 MB JSON limit, a central error handler with no stacks in production, and `GET /health`; verify `npm run dev` starts and `/health` returns 200, and that starting without `MONGODB_URI` exits with an error naming it
- [ ] 1.2 Add the Mongoose connection with a replica-set check, plus `server/.env.example` (`MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `REVALIDATE_SECRET`, `SITE_URL`, `ALLOWED_ORIGINS`, `STORAGE_DRIVER`); verify a test against `mongodb-memory-server` (replica set) connects and creates indexes
- [ ] 1.3 Create `shared/sections/` with the field DSL (`f.text`, `textarea`, `rich`, `number`, `boolean`, `select`, `link`, `image`, `lines`, `repeater`, `group`), `defineSection`, `toZod`, `migrate`, and default helpers; verify unit tests cover each field kind, strict unknown-key rejection, repeater min/max and a v1→v2 migration
- [ ] 1.4 Link `@strugglestyle/sections` into `server/` and `frontend/` (`file:` dependency, `transpilePackages`); verify both import it and `next build` succeeds
- [ ] 1.5 Write `server/README.md` (MongoDB setup including a single-node replica set, Compass, env, scripts); verify a fresh clone following it reaches `/health`

## 2. Admin authentication (spec: admin-auth)

- [ ] 2.1 Add the `Admin` and `Session` models and a `create-admin` CLI (bcrypt cost 12, password of at least 12 characters, lowercase email); verify a test that creates an admin and rejects duplicates and short passwords
- [ ] 2.2 Implement `POST /auth/login`, which sets the `ss_at` JWT (15 min), the `ss_rt` opaque refresh token (7 d, hashed in the DB), `ss_csrf` and `ss_admin`, with a generic error on failure; verify tests for correct and wrong credentials and that the cookie flags are httpOnly, SameSite=Strict, and Secure in production
- [ ] 2.3 Implement `POST /auth/refresh` with rotation and reuse detection (revoke the family and bump `tokenVersion`), `POST /auth/logout`, and `GET /auth/me`; verify tests for rotation, a reused token ending all sessions, and logout clearing the cookies
- [ ] 2.4 Add `requireAdmin` middleware, CSRF double-submit with an Origin check, login rate limiting (5 per 15 min per IP and per email), and NoSQL key sanitising; verify tests for a 401 write without a token, a 403 without the CSRF header, a 429 on the 6th failure, and a 404 for `/auth/register`
- [ ] 2.5 Document the auth flow and cookie names in `server/README.md`; verify the documented curl login sequence works

## 3. Content store and publish (spec: page-content-store)

- [ ] 3.1 Add the `Page`, `Entry`, `Version` and `Media` models with indexes (`key` unique, `{collection, slug}` unique, `mediaRefs` multikey); verify the index test
- [ ] 3.2 Add the public reads `GET /pages/:key` and `GET /collections/:name[/:slug]` (published only, 404 when missing or never published) and the admin draft reads `GET /pages/:key/draft`; verify tests for a draft that is not public, a 404 for an unpublished entry, and a 401 for a draft read without login
- [ ] 3.3 Add `PATCH /pages/:key/draft` and the entry equivalent with `baseRev` optimistic concurrency and registry validation (errors as field paths); verify tests for a 409 on a stale rev, rejection of an unknown section type, and a 405 on page delete
- [ ] 3.4 Add the publish service (transaction: validate, copy, insert version, trim to 20, then call revalidate with retry) and the `discard`, `versions` list and `restore` endpoints; verify tests that publish then read the public copy, that an invalid draft is refused unchanged, that history is capped at 20, and that the revalidate call goes out with the right tags (mocked)
- [ ] 3.5 Add collection schemas in `shared/sections/collections/` (news, categories with a locked slug, certifications, brands, markets, fabrics, process steps, partners, factories, team, offices, productCollections, productBuilders, porting the builder validation from `backend/src/api/product-builder`); verify tests for a unique slug, a locked category slug and the builder validation cases

## 4. Media library (spec: media-library)

- [ ] 4.1 Add the storage adapter interface, a `local` driver serving `/uploads`, and an `s3` driver stub behind `STORAGE_DRIVER`; verify a unit test of local put, url and delete
- [ ] 4.2 Add `POST /media` (multer caps 10 MB images / 50 MB video, `file-type` sniffing, `sharp` dimensions and EXIF strip, SVG sanitising), `GET /media` (paged, searchable), `PATCH /media/:id` (alt) and `DELETE /media/:id` (refused when referenced, listing where it is used); verify tests for a disguised file, an SVG with a script, an anonymous upload returning 401, and deleting a used image

## 5. Section registry content and seed (spec: section-registry, cms-default-content)

- [ ] 5.1 Define a registry entry for every current section on every page (home: hero, proofStats, swatchStudio, processFlow, categories, certifications, brandsReach, latestNews, quoteBand; plus the about, manufacturing, sustainability, news, quote, products and settings sections), with props matching today's service shapes; verify each `data/*.js`-derived default passes `toZod`
- [ ] 5.2 Port `backend/scripts/seed/mappers/*` to `server/scripts/seed/`, writing page documents and entries (idempotent upsert, `--reset`, media deduplicated by hash, missing files reported); verify that seeding twice produces no duplicates and that a seed test checks counts and sample values against `data/*.js`
- [ ] 5.3 Write `server/scripts/export-strapi.js`, which pulls published Strapi content and media through the same mappers; verify a run against the local Strapi brings over an edit that is not in `data/*.js`
- [ ] 5.4 Document "how to add a new section type" in `shared/sections/README.md`, with a worked `testimonials` example; verify by following it in a scratch branch (registry test plus the component render test passing)

## 6. Website reads the new API (spec: cms-site-integration)

- [ ] 6.1 Replace `services/cms/strapi.js` with `services/cms/api.js` (`fetchCms`, `fromCms`, `getPage`, `getCollection`, tags `page:*` / `collection:*`, last-good cache), with `CMS_API_URL` in place of `STRAPI_*`, and update `.env.example`; verify that the existing service tests pass with no env (local fallback) and with a mocked API
- [ ] 6.2 Add the `/cms/:path*` rewrite and the media `remotePatterns` in `next.config.js`, and update `utils/revalidate.js` and `app/api/revalidate/route.js` for the new tags and secret; verify the revalidate tests, including a 401 without the secret
- [ ] 6.3 Split the async components (`SiteHeader`, `SiteFooter`, `QuoteBand`, `Certifications`, `BrandsReach`, `LatestNews`, `Lookbook`) into pure views plus resolvers in `services/sections/resolve.js`; verify `npm run parity` shows no visual difference
- [ ] 6.4 Add `components/sections/registry.js` and `SectionList` (stored order, hidden sections skipped, unknown types logged and skipped, `data-section-id`), and convert every page in `app/**/page.js` to render from its page document; verify `npm run parity` on all pages against the seeded DB, and a test that an unknown type and a reordered page render correctly
- [ ] 6.5 Point the products page and builder services at the new collections; verify that `/products` and `/products/[slug]` parity matches the local data
- [ ] 6.6 Add a test that fails when a registry type has no component or a component has no registry type, plus a lint rule banning `server-only` in `components/sections/**`; verify both catch a deliberate break
- [ ] 6.7 Update `frontend/services/README.md` for the new data flow; verify the described env and commands work as written

## 7. Login, route guards and noindex (spec: inline-page-editor, admin-auth)

- [ ] 7.1 Add `app/login/page.js` (form, generic error, `next` redirect, robots noindex metadata); verify a Playwright test that logs in and returns to `?next=` and fails with the generic message
- [ ] 7.2 Add `proxy.js` with a matcher for `/edit`, `/edit/:path*`, `/admin/:path*` and `/login`, which verifies the JWT with `jose`, tries one refresh, redirects to `/login?next=`, and sets `X-Robots-Tag: noindex, nofollow, noarchive` and `Cache-Control: no-store`; verify a test that curls `/edit` signed out (302 plus the header) and `/login` (the header)
- [ ] 7.3 Add `app/robots.js` (Disallow `/edit`, `/admin`, `/login`, `/cms/`) and `app/sitemap.js` (public routes only); verify that `/robots.txt` and `/sitemap.xml` contain the expected lines and no edit URLs

## 8. Admin bar (spec: inline-page-editor)

- [ ] 8.1 Add `AdminBarGate` (a client component that checks the `ss_admin` cookie and only then calls `/cms/auth/me`) and a lazy `AdminBar` (name, Edit linking to `/edit` + path, Log out), and mount it in `app/layout.js` without making pages dynamic; verify that `next build` still marks the public pages static, that a visitor's network log has no AdminBar chunk, and that an admin sees the bar with the right Edit link on `/about`

## 9. Inline editor (spec: inline-page-editor)

- [ ] 9.1 Add `app/edit/[[...path]]/page.js` and `layout.js` (dynamic, no-store, noindex), which load the draft and resolved data and render `EditorShell`; verify that `/edit` and `/edit/about` render the draft and match the live page visually
- [ ] 9.2 Build `EditorShell` (draft reducer with undo/redo), `EditableSection` (hover outline, label, select, navigation blocked) and a toolbar (save state, Preview, Save, Discard, History); verify component tests for selection and for links not navigating
- [ ] 9.3 Build `SidePanel` and `FieldRenderer` for every field kind, with validation messages from the registry and server error paths mapped to fields; verify a test that a cleared required title shows "Required" and disables Save
- [ ] 9.4 Build the repeater UI (collapsible items labelled by the first text field, + add with `defaultItem`, duplicate, remove with confirmation, reorder by drag and buttons, min/max enforced); verify a Playwright test that the hero shows 5 slides, + adds a 6th that appears in the canvas, and the last slide cannot be removed
- [ ] 9.5 Build the image field (upload, pick from the media library, preview, alt text); verify a Playwright test that replacing slide 3's image updates the canvas
- [ ] 9.6 Add page-level section management (add an allowed type from the registry, remove, hide/show, reorder); verify a Playwright test that hides Proof Stats and publishes, and the public page no longer shows it
- [ ] 9.7 Add autosave (1.5 s debounce, `baseRev`, 409 offers a reload, `beforeunload` guard); verify a Playwright test that edits, waits for "Saved", reloads, sees the edits, and sees that the public page is unchanged
- [ ] 9.8 Add Preview (flush, then an iframe of `/edit/preview/<path>` at 1440, 834 and 390 widths) and the server route rendering the draft; verify a Playwright test that the preview shows the unpublished title with no editor chrome
- [ ] 9.9 Add Save/publish, Discard and the History restore UI; verify a Playwright test that changes slide 1's image, presses Save, sees "Published", and sees the public `/` show the new image after revalidation
- [ ] 9.10 Add collection editing in the panel ("Manage items" for certifications, brands and categories) and `/edit/news/<slug>` for articles, with locked fields read-only; verify Playwright tests for adding a certification, the category slug being read-only, and publishing an article

## 10. Admin area

- [ ] 10.1 Add `/admin` (noindex): admins list, create and remove (cannot remove yourself), change your own password, media library page, recent publishes; verify Playwright tests for creating a second admin who can then log in

## 11. Integration and cut-over

- [ ] 11.1 Run the full end-to-end flow against a fresh seeded DB (log in, Edit on home, change the hero, add a slide, Preview, Save, see it live within one minute, log out, `/edit` redirects); verify a Playwright suite passes in CI
- [ ] 11.2 Run a security check: the client bundle grep finds no secret names or values, the cookies have the right flags in a production build, and a CSRF and rate-limit smoke test passes; verify a script output that is clean
- [ ] 11.3 Mark `add-dynamic-look-renders` as paused and re-scoped onto this backend (a note in its proposal); verify `openspec list` reflects it
- [ ] 11.4 After the export (5.3) is confirmed, delete `backend/` and the remaining `STRAPI_*` references, and update the root `README.md`; verify that `grep -ri strapi frontend server` finds only history notes, and that `npm test` passes in `frontend/` and `server/`

## Workflow follow-up

- Archive the change after review. This updates the main `cms-*` specs and creates the `admin-auth`, `page-content-store`, `section-registry`, `inline-page-editor` and `media-library` specs.

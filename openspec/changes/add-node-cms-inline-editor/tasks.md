# Tasks

## 1. Server scaffold and shared registry package

- [x] 1.1 Create `server/` (Express 5, ESM, `node --test`) with `src/app.js`, a config loader that validates the env with Zod, `helmet`, a 1 MB JSON limit, a central error handler with no stacks in production, and `GET /health`; verify `npm run dev` starts and `/health` returns 200, and that starting without `MONGODB_URI` exits with an error naming it
- [x] 1.2 Add the Mongoose connection with a replica-set check, plus `server/.env.example` (`MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `REVALIDATE_SECRET`, `SITE_URL`, `ALLOWED_ORIGINS`, `STORAGE_DRIVER`); verify a test against `mongodb-memory-server` (replica set) connects and creates indexes
- [x] 1.3 Create `shared/sections/` with the field DSL (`f.text`, `textarea`, `rich`, `number`, `boolean`, `select`, `link`, `image`, `lines`, `repeater`, `group`), `defineSection`, `toZod`, `migrate`, and default helpers; verify unit tests cover each field kind, strict unknown-key rejection, repeater min/max and a v1→v2 migration
- [x] 1.4 Link `@strugglestyle/sections` into `server/` and `frontend/` (`file:` dependency, `transpilePackages`); verify both import it and `next build` succeeds
- [x] 1.5 Write `server/README.md` (MongoDB setup including a single-node replica set, Compass, env, scripts); verify a fresh clone following it reaches `/health`

## 2. Home page backend (spec: page-content-store, section-registry, cms-default-content)

Build the content store end to end for the home page first, including the two sections it links to on Manufacturing and Products. Admin write routes are mounted in 3.6, after authentication exists; until then the draft and publish logic is built and tested at the service level.

- [x] 2.1 Add the `Page`, `Entry`, `Version` and `Media` models with indexes (`key` unique, `{collection, slug}` unique, `mediaRefs` multikey); verify the index test
- [x] 2.2 Add the storage adapter interface, a `local` driver serving `/uploads`, and an `s3` driver stub behind `STORAGE_DRIVER` (the home seed needs it for images); verify a unit test of local put, url and delete
- [x] 2.3 Define the registry entries for the home sections (hero, proofStats, swatchStudio, processFlow, categories, certifications, brandsReach, latestNews, quoteBand) with props matching today's service shapes, and mark `processFlow` and `categories` as `linkable`; verify each `data/*.js`-derived default passes `toZod`
- [x] 2.4 Add the collection schemas the home page uses in `shared/sections/collections/` (news, categories with a locked slug, certifications, brands, markets, fabrics, process steps); verify tests for a unique slug and a locked category slug
- [x] 2.5 Add the public reads `GET /pages/:key` and `GET /collections/:name[/:slug]` (published only, 404 when missing or never published); verify tests for a draft that is not public and a 404 for an unpublished entry
- [x] 2.6 Add the draft and publish services: draft save with `baseRev` optimistic concurrency and registry validation (errors as field paths), and publish (transaction: validate, copy, insert version, trim to 20, then call revalidate with retry), discard, versions list and restore; verify service tests for a stale rev conflict, rejection of an unknown section type, publish then read the public copy, an invalid draft refused unchanged, history capped at 20, and the revalidate call going out with the right tags (mocked)
- [x] 2.7 Add linked sections (design D13): `link: { page, sectionId }` plus a local `display`, validated on save (source exists, type `linkable`, no link to a link); resolved in the public reads (source published) and draft reads (source draft); an indexed lookup of the pages that link to a page (no stored list); linked sections keep their own `display` settings (a section definition's `display` fields); publishing revalidates every linking page; removing a linked source refused with a conflict naming the linking pages; verify tests for home resolving Manufacturing's process, publishing Manufacturing sending both `page:manufacturing` and `page:home` tags (mocked), a draft read showing the source draft, and the refusals
- [x] 2.8 Port the home-related parts of `backend/scripts/seed/mappers/*` to `server/scripts/seed/`: the home page document, its collections, and the two link targets (the Manufacturing procurement section and the Products categories section) with home's process and categories seeded as links, not copies (idempotent upsert, `--reset`, media deduplicated by hash, missing files reported); verify that seeding twice produces no duplicates, that `GET /pages/home` returns every home section with values matching `data/*.js`, and that its process section resolves to Manufacturing's content

## 3. Admin authentication (spec: admin-auth)

- [x] 3.1 Add the `Admin` and `Session` models and a `create-admin` CLI (bcrypt cost 12, password of at least 12 characters, lowercase username) and an env bootstrap that creates the admin named by `DEV_ADMIN_USERNAME` with `DEV_ADMIN_PASSWORD` on start if missing (exempt from the minimum, never overwrites an existing password, warns in production when short), plus `server/.env.example` with `DEV_ADMIN_USERNAME=admin` and `DEV_ADMIN_PASSWORD=admin1234`; verify tests that create an admin and reject duplicates and short CLI passwords, and that starting twice with the env admin creates one account that can sign in
- [x] 3.2 Implement `POST /auth/login`, which sets the `ss_at` JWT (15 min), the `ss_rt` opaque refresh token (7 d, hashed in the DB), `ss_csrf` and `ss_admin`, with a generic error on failure; verify tests for correct and wrong credentials and that the cookie flags are httpOnly, SameSite=Strict, and Secure in production
- [x] 3.3 Implement `POST /auth/refresh` with rotation and reuse detection (revoke the family and bump `tokenVersion`), `POST /auth/logout`, and `GET /auth/me`; verify tests for rotation, a reused token ending all sessions, and logout clearing the cookies
- [x] 3.4 Add `requireAdmin` middleware, CSRF double-submit with an Origin check, login rate limiting (5 per 15 min per IP and per username), and NoSQL key sanitising; verify tests for a 401 write without a token, a 403 without the CSRF header, a 429 on the 6th failure, and a 404 for `/auth/register`
- [x] 3.5 Document the auth flow, cookie names and the `DEV_ADMIN_USERNAME` and `DEV_ADMIN_PASSWORD` env variables in `server/README.md`; verify the documented curl login sequence works
- [x] 3.6 Mount the admin content routes over the services from 2.6 and 2.7, behind `requireAdmin` and CSRF: `GET /pages/:key/draft`, `PATCH /pages/:key/draft` and the entry equivalents, `publish`, `discard`, `versions` and `restore`; verify tests for a 401 draft read without login, a 409 on a stale rev, a 409 when removing a linked source, a 405 on page delete, and a full home draft → publish → public read round trip as a signed-in admin

## 4. Remaining pages content and seed (spec: section-registry, page-content-store, cms-default-content)

- [ ] 4.1 Define the registry entries for the rest of the sections (about, manufacturing, sustainability, news, quote, products and settings), with props matching today's service shapes; verify each `data/*.js`-derived default passes `toZod`
- [ ] 4.2 Add the remaining collection schemas (partners, factories, team, offices, productCollections, productBuilders, porting the builder validation from `backend/src/api/product-builder`); verify tests for the builder validation cases
- [ ] 4.3 Extend the seed to every other page and collection, keeping the links from 2.8; verify that seeding twice produces no duplicates and that a seed test checks counts and sample values against `data/*.js`
- [ ] 4.4 Write `server/scripts/export-strapi.js`, which pulls published Strapi content and media through the same mappers; warn when the home-only Strapi `processIntro` differs from Manufacturing's, since home now shows Manufacturing's; verify a run against the local Strapi brings over an edit that is not in `data/*.js`
- [ ] 4.5 Document "how to add a new section type" in `shared/sections/README.md`, with a worked `testimonials` example; verify by following it in a scratch branch (registry test plus the component render test passing)

## 5. Media library (spec: media-library)

- [ ] 5.1 Add `POST /media` (multer caps 10 MB images / 50 MB video, `file-type` sniffing, `sharp` dimensions and EXIF strip, SVG sanitising), `GET /media` (paged, searchable), `PATCH /media/:id` (alt) and `DELETE /media/:id` (refused when referenced, listing where it is used); verify tests for a disguised file, an SVG with a script, an anonymous upload returning 401, and deleting a used image

## 6. Website reads the new API (spec: cms-site-integration)

- [ ] 6.1 Replace `services/cms/strapi.js` with `services/cms/api.js` (`fetchCms`, `fromCms`, `getPage`, `getCollection`, tags `page:*` / `collection:*`, last-good cache), with `CMS_API_URL` in place of `STRAPI_*`, and update `.env.example`; verify that the existing service tests pass with no env (local fallback) and with a mocked API
  - Progress: `api.js` and `.env.example` are done; `strapi.js` stays until the other pages move over (4.x, 6.5) and is removed in 11.4.
- [x] 6.2 Add the `/cms/:path*` rewrite and the media `remotePatterns` in `next.config.js`, and update `utils/revalidate.js` and `app/api/revalidate/route.js` for the new tags and secret; verify the revalidate tests, including a 401 without the secret
- [ ] 6.3 Split the async components (`SiteHeader`, `SiteFooter`, `QuoteBand`, `Certifications`, `BrandsReach`, `LatestNews`, `Lookbook`) into pure views plus resolvers in `services/sections/resolve.js`; verify `npm run parity` shows no visual difference
  - Progress: `QuoteBand`, `Certifications`, `BrandsReach` and `LatestNews` are split (the old async wrappers are `*Legacy.jsx`, removed in 11.4). `SiteHeader`, `SiteFooter` and `Lookbook` wait for the settings page (4.1).
- [ ] 6.4 Add `components/sections/registry.js` and `SectionList` (stored order, hidden sections skipped, unknown types logged and skipped, `data-section-id`), and convert `app/page.js` (home, including its linked sections) to render from its page document first and check it with parity, then the other pages in `app/**/page.js`; verify `npm run parity` on all pages against the seeded DB, and a test that an unknown type and a reordered page render correctly
  - Progress: home renders from its page document (`SectionList`, `registry.jsx`, `resolve.js`), checked against a seeded database: same text, same markup, pictures served from `/cms/uploads`. Still to do: the unknown-type and reordered-page test, and the other pages.
- [ ] 6.5 Point the products page and builder services at the new collections; verify that `/products` and `/products/[slug]` parity matches the local data
- [x] 6.6 Add a test that fails when a registry type has no component or a component has no registry type, plus a lint rule banning `server-only` in `components/sections/**`; verify both catch a deliberate break
- [ ] 6.7 Update `frontend/services/README.md` for the new data flow; verify the described env and commands work as written

## 7. Login, route guards and noindex (spec: inline-page-editor, admin-auth)

- [ ] 7.1 Add `app/login/page.js` (username and password form, generic error, robots noindex metadata, a successful login and a signed-in admin who opens it both go to the home page) with no login button or link on any public page, header, footer or admin bar; verify a Playwright test that logs in and lands on the home page, fails with the generic message, and finds no link to `/login` on public pages
- [x] 7.2 Add `proxy.js` with a matcher for `/edit`, `/edit/:path*`, `/admin/:path*` and `/login`, which verifies the JWT with `jose`, tries one refresh, redirects to `/login`, and sets `X-Robots-Tag: noindex, nofollow, noarchive` and `Cache-Control: no-store`; verify a test that curls `/edit` signed out (302 plus the header) and `/login` (the header)
- [ ] 7.3 Add `app/robots.js` (Disallow `/edit`, `/admin`, `/login`, `/cms/`) and `app/sitemap.js` (public routes only); verify that `/robots.txt` and `/sitemap.xml` contain the expected lines and no edit URLs

## 8. Admin bar (spec: inline-page-editor)

- [ ] 8.1 Add `AdminBarGate` (a client component that checks the `ss_admin` cookie and only then calls `/cms/auth/me`) and a lazy `AdminBar` (name, Edit linking to `/edit` + path, Log out), and mount it in `app/layout.js` without making pages dynamic; verify that `next build` still marks the public pages static, that a visitor's network log has no AdminBar chunk, and that an admin sees the bar with the right Edit link on `/about`

## 9. Inline editor (spec: inline-page-editor)

Build and verify every task below on the home page (`/edit`) first. The other pages are turned on in 9.12.


- [ ] 9.1 Add `app/edit/[[...path]]/page.js` and `layout.js` (dynamic, no-store, noindex), which load the draft and resolved data and render `EditorShell`; verify that `/edit` and `/edit/about` render the draft and match the live page visually
  - Progress: home only. `/edit` renders the draft with the shell, toolbar (undo, redo, discard, save and publish), selection, side panel with every field kind and repeaters, and autosave. Still to do for 9.1–9.3: `/edit/<path>` for other pages, the Preview button, and the component tests. The admin routes are open only with `DEV_ADMIN_BYPASS=true` (development), until 3.6 puts them behind login.
- [ ] 9.2 Build `EditorShell` (draft reducer with undo/redo), `EditableSection` (hover outline, label, select, navigation blocked) and a toolbar (save state, Preview, Save, Discard, History); verify component tests for selection and for links not navigating
- [ ] 9.3 Build `SidePanel` and `FieldRenderer` for every field kind, with validation messages from the registry and server error paths mapped to fields; verify a test that a cleared required title shows "Required" and disables Save
- [ ] 9.4 Build the repeater UI (collapsible items labelled by the first text field, + add with `defaultItem`, duplicate, remove with confirmation, reorder by drag and buttons, min/max enforced); verify a Playwright test that the hero shows 5 slides, + adds a 6th that appears in the canvas, and the last slide cannot be removed
- [ ] 9.5 Build the image field (upload, pick from the media library, preview, alt text); verify a Playwright test that replacing slide 3's image updates the canvas
- [ ] 9.6 Add page-level section management (add an allowed type from the registry, remove, hide/show, reorder); verify a Playwright test that hides Proof Stats and publishes, and the public page no longer shows it
- [ ] 9.7 Add autosave (1.5 s debounce, `baseRev`, 409 offers a reload, `beforeunload` guard); verify a Playwright test that edits, waits for "Saved", reloads, sees the edits, and sees that the public page is unchanged
- [ ] 9.8 Add Preview (flush, then an iframe of `/edit/preview/<path>` at 1440, 834 and 390 widths) and the server route rendering the draft; verify a Playwright test that the preview shows the unpublished title with no editor chrome
- [ ] 9.9 Add Save/publish, Discard and the History restore UI; verify a Playwright test that changes slide 1's image, presses Save, sees "Published", and sees the public `/` show the new image after revalidation
- [ ] 9.10 Add collection editing in the panel ("Manage items" for certifications, brands and categories) and `/edit/news/<slug>` for articles, with locked fields read-only; verify Playwright tests for adding a certification, the category slug being read-only, and publishing an article
- [ ] 9.11 Add linked sections in the editor: a "From <Page>" badge, read-only in place, a click (after flushing autosave) that goes to `/edit/<source path>?section=<id>&from=<path>`, `?section` selecting, scrolling to and opening the section's panel on load (an unknown id selects nothing), and a "← Back to <Page>" link; verify a Playwright test that clicks "From purchase order to shipped cartons" on `/edit`, lands on `/edit/manufacturing` with that panel open, edits the title, presses Save, and sees both the public `/manufacturing` and `/` show it, then that Back returns to `/edit`, plus the same click-through for categories → Products
- [ ] 9.12 Turn the editor on for the remaining pages (about, manufacturing, sustainability, news, quote, products) once home passes 9.1–9.11; verify the Edit link opens each one and `/edit/<path>` matches each live page visually

## 10. Admin area

- [ ] 10.1 Add `/admin` (noindex): admins list, create and remove (cannot remove yourself), change your own password, media library page, recent publishes; verify Playwright tests for creating a second admin by username who can then log in

## 11. Integration and cut-over

- [ ] 11.1 Run the full end-to-end flow against a fresh seeded DB (log in, Edit on home, change the hero, add a slide, click the process section through to Manufacturing and back, Preview, Save, see it live within one minute, log out, `/edit` redirects); verify a Playwright suite passes in CI
- [ ] 11.2 Run a security check: the client bundle grep finds no secret names or values, the cookies have the right flags in a production build, and a CSRF and rate-limit smoke test passes; verify a script output that is clean
- [ ] 11.3 Mark `add-dynamic-look-renders` as paused and re-scoped onto this backend (a note in its proposal); verify `openspec list` reflects it
- [ ] 11.4 After the export (4.4) is confirmed, delete `backend/` and the remaining `STRAPI_*` references, and update the root `README.md`; verify that `grep -ri strapi frontend server` finds only history notes, and that `npm test` passes in `frontend/` and `server/`

## Workflow follow-up

- Archive the change after review. This updates the main `cms-*` specs and creates the `admin-auth`, `page-content-store`, `section-registry`, `inline-page-editor` and `media-library` specs.

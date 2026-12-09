# Design

## Context

- The site is Next.js 16 (App Router, JavaScript). Pages call async functions in `frontend/services/*.js`. Each function is wrapped in React `cache()`, imports `server-only`, and returns data already in a "normalized Strapi" shape (see `frontend/services/README.md`): collections are `[{ id, ...fields }]`, media is `{ url, alt, width, height, mime }` via `frontend/utils/media.js` `toMedia()`, and rich text uses Blocks.
- Content lives in `frontend/data/*.js` (about 2,500 lines). Those files import `server-only`, so plain Node can only load them with `--conditions=react-server`, as `npm test` already does.
- Some shapes are developer-friendly but not editor-friendly: titles split into `{ text, em }` parts, title lines as arrays, `[bold, rest]` tuples, `[label, value]` spec pairs, icon names, and colour tuples.
- Some data appears twice: offices are in both `settings.offices` and `company.locations.offices`, and the process steps show on Home and Manufacturing with one photo override.
- Pages above the fold (hero, stats, process, categories) are not wrapped in `SectionBoundary`, so a thrown service error would break the whole page.
- Tooling: Node v26 locally. The latest Strapi is 5.65 and supports Node 22 to 26. Docker is not to be used: the developer runs PostgreSQL themselves and manages it with Beekeeper Studio. At planning time nothing was listening on port 5432, so the server's host and port are not assumed and come from `backend/.env`.
- In this Next.js version, `revalidateTag(tag, profile)` requires a second argument. From a Route Handler, the recommended value is `'max'` (stale-while-revalidate) or `{ expire: 0 }` (`frontend/node_modules/next/dist/docs/app/api-reference/functions/revalidateTag.md`).

## Goals / Non-Goals

**Goals:**
- Phase 1 stands on its own: a running Strapi on Postgres, with every content type created and seeded, can be handed to the client before the site is wired to it.
- Each service swap changes only the inside of a `frontend/services/*.js` file. Components are untouched.
- Show the client only text they can see on the site, organised by page.

**Non-Goals:**
- Changing components or page markup.
- Internationalisation, preview mode (draft previews on the live site), and multiple environments or content sync between them.
- Production hosting, backups and CDN media (S3/Cloudinary). Local upload storage is enough for now, and the upload provider can be swapped later without changing the model.

## Decisions

### D1. Strapi 5 in JavaScript, in `backend/`, as its own npm project
Create it with `npx create-strapi@latest backend` (JavaScript, no example data, `--dbclient=postgres`). It gets its own `package.json` and `node_modules`. The Next.js site lives in its own `frontend/` folder (moved there from the repo root, by request, before task 1.2), also with its own `package.json`, so the site builds without Strapi installed. `openspec/` stays at the repo root.
- *Layout:* `frontend/` (site), `backend/` (Strapi), `openspec/` (plans), all siblings at the root. Commands for the site (`npm test`, `npm run build`, `npm run parity`) run inside `frontend/`; Strapi commands run inside `backend/`.
- *Alternative:* npm workspaces or a monorepo. Rejected: it adds tooling the project doesn't need, and Strapi's dependency tree would slow down site installs.
- *Alternative:* TypeScript. Rejected: the rest of the repo is JavaScript.

### D2. Existing PostgreSQL server, no Docker
The developer uses a PostgreSQL server they already run (PostgreSQL 14 or newer, local or remote). In Beekeeper Studio (or with `psql`), they create a dedicated user `strapi` and a database `strugglestyle_cms` owned by it. Connection settings go only in `backend/.env`: `DATABASE_CLIENT=postgres`, `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_SSL`, and an optional `DATABASE_SCHEMA` (default `public`). Strapi creates and migrates its own tables on start. Nobody creates tables by hand.
- Beekeeper Studio is for inspecting and backing up data (table view, SQL export). The README warns that content must be edited in the Strapi admin, not directly in tables, because Strapi keeps drafts, published versions, relations and components in linked tables that hand edits can break.
- *Alternative:* Docker Compose. Rejected at the user's request.
- *Alternative:* SQLite for local and Postgres in production. Rejected: dev and production would use different database engines.

### D3. Content model: one single type per page, collections for repeats, shared components
Content types are authored as schema files in `backend/src/api/*/content-types/*/schema.json` and `backend/src/components/**`. They are not clicked together in the builder, so they are reviewable and reproducible. Every type uses `draftAndPublish: true`.

**Single types** (display names as the client sees them):

| Single type | Holds (from) |
|---|---|
| Site Settings | name, tagline, copyright, the two logos, email, phone, WhatsApp, footer address lines, social links, main navigation, header button, footer info links, default SEO and title template, theme colours (`frontend/data/settings.js`) |
| Home Page | SEO, hero slides, proof stats, intros for the categories, swatches, brands, certifications and latest-news sections, the "Ready to source" band (`frontend/data/home.js`, plus the intros in `categories.js`, `swatches.js`, `brands.js` and `certifications.js`) |
| Manufacturing Page | SEO, intro and figures, the order-process intro (shared with Home; the description says so), factories intro, partners intro, CTA (`frontend/data/manufacturing.js`) |
| Sustainability Page | SEO, title, lead, focus links, content sections, CTA (`frontend/data/sustainability.js`) |
| About Page | SEO, title, CEO letter, journey, team intro, locations intro, CTA (`frontend/data/company.js`) |
| News Page | SEO for the list page and for article pages, intro, "read more" and "back" labels, not-found text (`frontend/data/news.js` `newsIntro`, `settings.pageSeo.article` and `pageSeo.notFound`) |
| Quote Page | SEO, head, category, shipping and country lists, consent, submit and done texts, next steps, contact title (`frontend/data/quote.js`) |

**Collections:** Product Categories, Brands, Markets, Certifications, Fabrics, Order Process Steps, Partners, Partner Countries, Factories, Team Members, Offices, News Articles.
- Brand belongs to one Market, and Partner belongs to one Partner Country (relations, so they are dropdowns in the editor).
- Partner has a `row` dropdown ("Machine makers" or "Brands") that replaces `partnerRows`. Row presentation flags (`visibleRepeat`, `hiddenCopies`) stay in code.
- Offices are one collection (name, place, address, map search text). The normalizers build both the footer's `settings.offices` and the About page's `locations.offices` from it.
- Process Step has an optional "Photo on the Manufacturing page" media field. When set, it replaces the main photo on that page, which models `manufacturingProcessImages`.

**Shared components** (`shared.*`): `link`, `cta`, `section-intro`, `seo`, `text-item`, `label-value`, `check-line` (bold start plus the rest), `rich-title` (title plus emphasised words). Page-specific components live under `home.*`, `about.*`, `sustainability.*`, `manufacturing.*`, `fabric.*` and `quote.*`.

**Editor-friendly mappings** (normalizers convert back to today's shapes):
- `[{ text, em }]` titles become `rich-title` `{ title, emphasis }`. The normalizer splits `title` around the first occurrence of `emphasis`, and returns a single plain part when it is not found.
- Arrays of title lines become one multi-line text field, split on newlines.
- `[bold, rest]` checks become `check-line` `{ bold, text }`, and spec pairs become `label-value`.
- Icon names, social networks, the certificate tile `size` and the process `phase` become enumerations with readable values.
- Fabric colours become a repeatable `fabric.colour` `{ name, colour, backing }`. The Strapi colour-picker custom field isn't core, so these are text fields with a `#RRGGBB` regex and a description.
- `phoneHref` and `whatsappHref` are derived from the phone number's digits, not edited. This removes a field the client could get out of sync.

**Visible text only:** ARIA labels and control microcopy (`ariaLabel`, `flowLabel`, `railLabel`, "Previous" and "Next stage", map title, `clipTag`) and presentation flags (`soft`, `flip`, `anchor`, `holdIntro`) are not exposed in the CMS. Normalizers merge them from code defaults kept next to the normalizer. This keeps forms short and avoids fields the client can't judge. Exception: `holdIntro` on a category stays editable as "Wait for this video before showing the page", because it depends on which clip is chosen.

*Alternative:* store complex sections as JSON fields. Rejected: JSON fields are unreadable for a non-technical client.

### D4. Admin conventions for the client
- `info.displayName` is in plain English on every type and component, and each non-obvious attribute has a `description` in the content-manager configuration (for example: "Shown in large type on the first hero slide. One line per row.").
- Content-manager view configuration sets each collection's `mainField` (title, name or label), default sort (order ascending, articles by date descending), list columns, and edit-layout field order. It is committed as configuration and applied on bootstrap, so the layout isn't lost on a fresh database.
- Every ordered collection has an integer `order` field (1, 2, 3 …), shown in the list view. It is simpler for a client than drag-and-drop on relations.
- `src/admin/app.js` sets the admin's logo, favicon and title to Struggle Style, and turns off the tutorial videos and release notifications.
- Admin roles and their permissions are described in D4b. The client account gets the Editor role, and the developer keeps Super Admin.

### D4b. Permissions by use case
**Who uses the CMS:**
- **Super Admin:** the developer. Changes the model and settings, and sets up the token.
- **Editor:** the client. Keeps every page current.
- **News Writer:** a staff member who drafts stories for the Editor to review and publish.
- **Website token:** the Next.js server. Reads published content.
- **Public:** anonymous internet traffic. Gets nothing.

**Matrix** (C create, R read, U update, D delete, P publish; "own" = the "Is creator" condition):

| Content type | Editor | News Writer | Website token | Public |
|---|---|---|---|---|
| Home, Manufacturing, Sustainability, About, News and Quote Page (single) | R U P | R | find | – |
| Site Settings (single) | R U P. The `nav`, `headerCta`, `themeColor`, `productThemeColor` and logo fields are read-only | R | find | – |
| News Articles | C R U D P | C, R, U own (no P, no D) | find, findOne | – |
| Brands, Certifications, Partners, Team Members, Offices, Factories, Fabrics | C R U D P | R | find, findOne | – |
| Product Categories | R U P. The `slug` field is read-only. No C or D: each slug maps to a `/products/<slug>` page in code | R | find, findOne | – |
| Markets, Partner Countries | R U P. The `code` and flag fields are read-only. No C or D: flag images live in `frontend/public/images/flags` | R | find, findOne | – |
| Order Process Steps | R U P. No C or D: the flow chart is built for 8 stages in 3 phases | R | find, findOne | – |
| Media Library | all (read, upload, update, delete, download) | read, upload, update own | – (files are served from `/uploads`) | – |
| Content-Type Builder, Roles, Users, API Tokens, Webhooks, other Settings | – | – | – | – |

**How it's applied:**
- `backend/src/permissions/matrix.js` holds the matrix as data. Bootstrap (`src/index.js`) creates or updates the Editor and News Writer roles from it, through the admin role and permission services. Each permission uses Strapi's `properties.fields` (field-level) and `conditions: ['admin::is-creator']`. Re-running is a sync, not an append: on start, permissions not in the matrix are removed from those two roles. A change made by hand in the admin is therefore overwritten on the next start, and the README says so.
- The same matrix generates the Public role (all `find` and `findOne` removed) and the documented token scope.
- **Website token:** an API token of type *Custom*, scoped to `find` and `findOne` exactly as in the matrix, not a generic *Read-only* token. That way, a token leak exposes only published site content. Tokens are secrets, so they are still created by hand (D8).
- New content types added later must get a matrix row. A unit test fails when a content type under `src/api` has no row.

### D5. Seed script: `backend/scripts/seed.js`
- Run it with `npm run seed` in `backend/` (`node --conditions=react-server scripts/seed.js`). It boots Strapi programmatically (`compileStrapi()` then `createStrapi(...).load()`), and imports the site's `../../frontend/data/*.js` with dynamic `import()`. The condition flag turns `server-only` into a no-op, and Node detects the ES module syntax. Strapi doesn't need to be running separately.
- It writes through the Document Service (`strapi.documents(uid)`) with `status: 'published'`.
- Idempotency key per type: `slug` for articles and categories, `code` for markets, partner countries and fabrics, `name` for brands, certifications, factories, offices and team members, and `title` for process steps. A single type exists or it doesn't. An entry that already exists is skipped. With `--reset`, it is updated instead.
- Media: each referenced `frontend/public/` path is uploaded once through the upload plugin service. The file's `name` is the source path (for example `images/brands/hm.png`), which is the dedupe key: an existing file with that name is reused. `alternativeText` comes from the data. A missing file is logged and the field is left empty.
- Mapping from the data files' shapes to the CMS shapes lives in `backend/scripts/seed/mappers/*.js`, one file per data file. This is the inverse of the site's normalizers. A round-trip test (map, then normalize, then deep-equal the original) protects both directions.
- Content in scope is everything listed in the table in D3. `frontend/data/lookbook.js`, `frontend/data/productBuilder.js` and the `product*` and `products` SEO keys are not seeded.

### D6. Site side: `frontend/services/cms/strapi.js` plus per-domain normalizers, with local fallback
- `fetchStrapi(path, { tags })` calls `${STRAPI_URL}/api${path}` with `Authorization: Bearer ${STRAPI_API_TOKEN}`, `next: { tags, revalidate: 300 }`, and a `status=published` query (the Strapi 5 default for the REST API). It imports `server-only`.
- `populate` uses explicit nested `populate` objects per query, so nothing is over-fetched. Strapi 5 has no `populate=deep`, and the comments in `frontend/services/*.js` that mention it are corrected.
- Each domain has its own folder (`frontend/services/<domain>/` with `index.js`, `normalizer.js` and `queries.js`), and the shared client is in `services/cms/`. Normalizers live in `<domain>/normalizer.js`. They are pure functions that take a Strapi 5 response (flat attributes, `documentId`) and return the exact shape the local data has today, using `toMedia()` for media. Media URLs are made absolute with `STRAPI_URL` when Strapi returns a relative `/uploads/...` path.
- Every in-scope service follows this pattern:

  ```js
  export const getHeroSlides = cache(async () =>
    fromCms(() => fetchStrapi(HOME_QUERY, { tags: ['home-page'] }).then(normalizeHome).then((h) => h.heroSlides),
            () => local.heroSlides /* current body */));
  ```

  `fromCms(cmsFn, localFn)` returns `localFn()` when `STRAPI_URL` is unset. On a CMS error, it logs `[cms] <path> failed: <reason>` and returns `localFn()`. That is the fallback the spec requires, and it covers above-the-fold sections that have no error boundary.
- Last good content during an outage comes from an in-memory copy of the last good response per URL, kept in `fetchStrapi`, not from Next's fetch data cache. Task 9.2 showed that a failed refetch during a revalidation does not keep the old data-cache entry: the page regenerated from the local fallback and lost the edited content. So `fetchStrapi` stores each good response and, when a later request for the same URL fails, returns that copy and logs `[cms] request failed, serving the last good response`. `fromCms` reaches the local fallback only when there is no good response yet (first build, or a freshly started server). Next stores only 200 responses in its data cache, so errors are never cached.
- `getStory(slug)` queries `filters[slug][$eq]` and returns `null` when there is no published match. The existing 404 path stays.
- `frontend/services/products.js` is untouched.
- `frontend/next.config.js` adds `images.remotePatterns` for the host in `STRAPI_URL`, read at config time.

### D7. Revalidation webhook
- Add `frontend/app/api/revalidate/route.js` (POST). It compares the `x-revalidate-secret` header with `STRAPI_REVALIDATE_SECRET` in constant time, and returns 401 on a mismatch.
- It maps the webhook's `model` field to tags (for example `article` → `articles`, `home-page` → `home-page`, `site-setting` → `site-setting`; any `upload` event → all tags), then calls `revalidateTag(tag, 'max')`. Visitors get the new content on their next request, which is well within the spec's one minute. The 300-second time-based revalidate is the safety net if a webhook is missed.
- The webhook is created by the backend's bootstrap when `SITE_URL` and `STRAPI_REVALIDATE_SECRET` are set, for the events `entry.publish`, `entry.unpublish`, `entry.delete` and `media.update`. It isn't hand-configured.

### D8. Scoped website API token
The bootstrap does not create tokens, because tokens are secrets. The README walks through creating a "Website" token of type *Custom* in Settings → API Tokens, with only the `find` and `findOne` boxes from the D4b matrix ticked. The bootstrap keeps the Public role empty, so anonymous access is closed.

## Risks / Trade-offs

- [Normalizers drift from local shapes, so a page breaks after the swap] → Round-trip tests (seed mapper, then normalizer, then deep-equal `frontend/data/*`), plus the existing `frontend/services/*.test.mjs` run against a seeded CMS once by hand, and a visual check with `npm run parity` with `STRAPI_URL` set.
- [The README and tests still reference a `legacy/` folder that no longer exists] → Out of scope to fix, but the implementer should run `npm test` first to record the baseline, so new failures aren't confused with old ones.
- [The model has many fields, and the client could get lost] → Visible-text-only rule (D3), descriptions, and field order matching the page from top to bottom. A short "How to edit your site" section in `backend/README.md`, with one line per page type.
- [Local `backend/public/uploads` storage is lost if the server disk is replaced] → Documented. Choosing a cloud upload provider is part of the later deployment work.
- [Field-level permissions or the "Is creator" condition may not be available in the installed Strapi Community Edition] → Check right after scaffolding (task 4.3). If a feature is missing, fall back: lock a field by hiding it from the Editor's edit layout and validating it in a lifecycle hook, and give News Writer update rights on all drafts instead of only their own. Record the fallback in the README.
- [Someone edits rows directly in Beekeeper Studio and breaks draft/publish links] → The README warns about it. Edit content in the Strapi admin, and use Beekeeper Studio for reading and backups.
- [Single types per page duplicate the SEO component shape] → Accepted: it is one shared component, reused.
- [The emphasis-by-substring rule fails silently when the client edits only one of the two fields] → The field description explains it, and the spec defines a plain-title fallback.
- [Strapi schema changes after the client has content] → Schema files are in git. Strapi migrates additive changes automatically. Destructive changes need a written migration note in the change that makes them.

## Migration Plan

1. Phase 1 (backend only): set up Postgres and Strapi, create all content types and admin configuration, then seed. The site is unaffected, because `STRAPI_URL` is unset.
2. Phase 2: swap one service at a time, with `STRAPI_URL` set only in `.env.local` while verifying. Each swap is a single-file change and can be reverted on its own.
3. Phase 3: add the revalidation route and webhook, then do the end-to-end check.
4. Rollback at any point: unset `STRAPI_URL`, and the site serves the local data files again with no code change.

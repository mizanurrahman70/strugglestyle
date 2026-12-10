# Design

## Context

See proposal.md for why. What the design has to work with:

- `frontend/` runs Next 16 (App Router, React 19). Middleware lives in `proxy.js` in this version. Read `node_modules/next/dist/docs/` before coding (see frontend/AGENTS.md).
- Pages call `services/<domain>/index.js`. Each service uses `fromCms(cmsFn, localFn)`: it reads Strapi through `services/cms/strapi.js` and falls back to `data/*.js`. Components get plain props. The exceptions are `SiteHeader`, `SiteFooter`, `QuoteBand`, `Certifications`, `BrandsReach`, `LatestNews` and `Lookbook`, which are `async` server components that fetch their own data.
- Revalidation already works by tag (`utils/revalidate.js`, `app/api/revalidate/route.js`). Each service fetch carries tags.
- `backend/` is Strapi 5 + Postgres with seed mappers in `backend/scripts/seed/mappers/*`. Those mappers already turn `data/*.js` into structured content and can be reused for the Mongo seed.
- The repo has no root `package.json`: `frontend/` and `backend/` are separate npm projects.

## Goals / Non-Goals

**Goals:**
- Public pages stay static and cached. Being an admin must not make every visitor's page dynamic.
- One section schema drives the server validation, the editor form and the defaults.
- The editor canvas uses the real site components, so what the admin edits looks exactly like the live page.
- The site keeps working with no backend (local `data/*.js` fallback), so tests and offline development still run.

**Non-Goals:**
- More than one role, field-level permissions, multi-language content.
- Several people editing the same page at once in real time. Two editors are handled only by conflict detection.
- Scheduled publishing, A/B variants, comments on drafts.
- A separate admin dashboard SPA. `/admin` only holds account management, the media library and the version list.

## Decisions

### D1. Express + Mongoose + Zod in `server/`
Express 5 with Mongoose models, and Zod schemas generated from the registry.
- *Alternatives:* Fastify (faster, but the team knows Express), NestJS (too heavy for about 25 endpoints), Next route handlers + Mongo inside the frontend (rejected: the user asked for a separate Node backend, and keeping it separate means the API can be deployed and scaled on its own).

Layout: `server/src/{app.js, config/, models/, routes/{auth,pages,collections,media,admins,versions}.js, middleware/{auth,csrf,rateLimit,error}.js, services/{publish,revalidate,storage}.js, cli/create-admin.js}` and `server/scripts/seed/`.

### D2. Data model (MongoDB)
```
pages       { _id, key: 'home'|'about'|…|'settings', draft: { sections[], rev, updatedAt, updatedBy },
              published: { sections[], publishedAt, publishedBy } | null }
entries     { _id, collection: 'news'|'certifications'|…, slug, order, draft: {data, rev, …}, published: {data, …}|null }
versions    { _id, docType: 'page'|'entry', docId, snapshot, publishedAt, publishedBy }   // capped to 20 per doc in publish service
media       { _id, key, url, mime, size, width, height, alt, uploadedBy, createdAt }
admins      { _id, username (unique, lowercased), name, passwordHash, role: 'admin', tokenVersion, lastLoginAt }
sessions    { _id, adminId, familyId, tokenHash, expiresAt, revokedAt }               // refresh tokens, TTL index
section     = { id: nanoid, type, v (schema version), hidden: false, props: {...} }
            | { id: nanoid, type, hidden: false, link: { page, sectionId }, display: {...} }   // linked section, see D13
// "Which pages link to this page?" is an indexed lookup over `draft.sections.link.page` and
// `published.sections.link.page`, not a stored list, so it cannot drift out of date (D13).
```
- `draft.rev` is a counter used for optimistic concurrency: `PATCH` takes `baseRev`, and the update filter is `{ 'draft.rev': baseRev }`. No match returns 409.
- An image prop is stored as `{ mediaId, url, alt, width, height }`, denormalised so that reads need no join. Media "in use" is found by querying the pages, entries and versions that hold `mediaId`, using a multikey index on a computed `mediaRefs[]` array that is kept up to date on save.
- *Alternative:* one Mongo document per section. Rejected because publishing a whole page must be atomic, and a page has only about 10 sections.

### D3. The section registry is a shared package
`shared/sections/` is plain ESM JS with no React. It is consumed as `"@strugglestyle/sections": "file:../shared/sections"` by both `server/` and `frontend/`, and the frontend also needs `transpilePackages`.
```js
// shared/sections/types/hero.js
export default defineSection({
  type: 'hero', label: 'Hero', version: 1, pages: ['home'],
  fields: {
    slides: f.repeater({ label: 'Slides', min: 1, max: 8, itemLabel: 'label',
      item: { label: f.text({ required: true }), titleLines: f.lines({ max: 3, required: true }),
              text: f.textarea(), image: f.image({ required: true }), mobileImage: f.image() },
      defaultItem: () => ({ label: 'New slide', titleLines: ['New title'], text: '', image: PLACEHOLDER }) }),
  },
  defaults: () => ({ slides: [] }),
  migrations: { /* 2: (props) => ({...}) */ },
});
```
- `f.*` builders return plain descriptors. `toZod(def)` turns them into server validation (strict, so unknown keys are rejected). The editor's `FieldRenderer` maps each kind to an input.
- Collection schemas use the same DSL (`shared/sections/collections/news.js` and so on).
- Adding a feature means adding `types/<x>.js`, exporting it from `index.js`, adding `frontend/components/sections/<x>.jsx` and registering it in `frontend/components/sections/registry.js`. A unit test fails if a registry type has no component, or a component has no registry type.
- *Alternative:* store the schemas in Mongo so they can be edited at runtime. Rejected because schemas and components have to ship together in code.

### D4. Section props are the current service shapes
Hero props are `{ slides }` in exactly the shape `getHeroSlides()` returns today. Proof stats are `{ stats }`, and so on. The existing view components keep their props.
- Sections that show collection data, such as Certifications and Latest News, store only their own fields (an intro, plus a limit or source setting). A server-side resolver in `frontend/services/sections/resolve.js` adds the collection data before rendering.
- The async self-fetching components (D-context list) are split into a pure view (`Certifications({ intro, items })`) and a resolver. This is needed for the editor canvas (D6).
- `services/<domain>` keep their public functions but read from the page document, for example `getHeroSlides = props of the home section of type 'hero'`, with the local fallback unchanged. That keeps the `cms-site-integration` contract and the existing tests.
- Pages become `const page = await getPage('home'); return <SectionList sections={page.sections} />`. Header and footer read `settings`.

### D5. Same-origin API through a Next rewrite
`next.config.js` rewrites `/cms/:path*` to `${CMS_API_URL}/:path*`. The browser only ever talks to the site's own origin.
- Cookies are first-party, so `SameSite=Strict` works, there is no CORS for the editor, and the API host is not exposed.
- Server components call `CMS_API_URL` directly. For draft reads they forward the incoming `cookie` header.
- *Alternative:* call `api.example.com` directly from the browser. Rejected because it needs a cross-site cookie (`SameSite=None`) and CORS with credentials.

### D6. Editor architecture: client canvas plus server preview
- `app/edit/[[...path]]/page.js` is a server component. It is dynamic and `no-store`. It checks the session, loads the draft and resolves the collection data, then renders `<EditorShell page draft resolved />` (client).
- `EditorShell` keeps the draft in a reducer with undo and redo. The canvas renders the same section view components as client components, wrapped in `<EditableSection id label>`, which adds the outline, the label, click-to-select and a click-capture that blocks navigation. Updates are live because they are local state. This is why D4 requires the views to be pure and synchronous.
- `SidePanel` builds its form from the registry definition of the selected section (D3). Repeaters use `@dnd-kit/sortable`, and each item can be collapsed, duplicated or removed.
- Autosave: a debounced (1.5 s) `PATCH /cms/pages/:key/draft { baseRev, sections }`. Status shows as Saved, Saving or Unsaved, with a `beforeunload` guard.
- **Preview** first flushes autosave, then opens an overlay with an `<iframe src="/edit/preview/<path>">` at 1440, 834 or 390 px. That route renders the draft on the server through the public page code path with `draft=true`, so the server-rendered output is checked too.
- **Save** first flushes autosave, then calls `POST /cms/pages/:key/publish`. Validation errors come back with paths like `sections[0].props.slides[2].titleLines`, and the panel maps them to fields.
- Collection entries: the Certifications, Brands and News sections offer "Manage items", which opens an entry list in the side panel with its own draft and publish actions. News articles open at `/edit/news/<slug>`.

### D7. Admin bar without making pages dynamic
Reading `cookies()` in the root layout would make every page dynamic for everyone. Instead:
- On login the server also sets `ss_admin=1`, a non-httpOnly cookie that holds no secret and only hints that a session may exist. Logout and failed refreshes clear it.
- `AdminBarGate` is a client component of under 1 KB in the root layout. It checks `document.cookie` for `ss_admin`, and only then calls `GET /cms/auth/me` and lazy-loads `AdminBar` with `next/dynamic` and `ssr: false`. Visitors never download the bar or editor chunks.
- Forging `ss_admin` gains nothing: `/auth/me` returns 401 and the bar never renders.
- The Edit link maps the current pathname to `/edit` + pathname. Pages that can't be edited (for example `/fx/*`) hide the button.

### D8. Security
- Passwords: bcrypt with cost 12. The create-admin CLI and `/admin` require at least 12 characters.
- Env admin: `server/.env` holds `DEV_ADMIN_USERNAME` and `DEV_ADMIN_PASSWORD` (`.env.example` lists `DEV_ADMIN_USERNAME=admin`, `DEV_ADMIN_PASSWORD=admin1234`; `.env` is git-ignored). On start, a bootstrap step creates that admin if the username is missing, hashing `DEV_ADMIN_PASSWORD` with bcrypt. It never overwrites an existing admin's password and is exempt from the 12-character minimum. In production it logs a warning when `DEV_ADMIN_PASSWORD` is shorter than 12 characters.
- Login entry: `/login` is reached only by its route. No public page, header, footer or admin bar links to it, and a signed-in admin who opens it goes to `/edit`.
- Refresh: the 15-minute `ss_at` is renewed from the 7-day rotating `ss_rt` as described above.
- Access JWT: HS256, `JWT_ACCESS_SECRET` (at least 32 bytes), claims `{ sub, role, tv: tokenVersion, iss, aud }`, 15 minutes, in cookie `ss_at` (`httpOnly; SameSite=Strict; Secure` in production; `Path=/`).
- Refresh token: an opaque 256-bit random value in cookie `ss_rt` (`httpOnly; SameSite=Strict`, `Path=/` so that `proxy.js` on `/edit` receives it and can renew an expired access token; a narrower path would hide it there). Only its SHA-256 hash is stored in `sessions`, with a `familyId`. Each refresh rotates it. If an already-revoked token is reused, the whole family is revoked and `tokenVersion` goes up, which also kills any access tokens still in flight.
- CSRF: double-submit cookie. `ss_csrf` is readable and random, and every non-GET request must send it as `X-CSRF-Token`. The server also checks that `Origin` (or `Referer`) is in `ALLOWED_ORIGINS`.
- `proxy.js` (Next) verifies the access JWT with `jose` (frontend server env `JWT_ACCESS_SECRET`) for `/edit/:path*` and `/admin/:path*`. If the token is missing or expired it tries one refresh through the API. If that fails it redirects to `/login?next=…`. The real authorisation is always the API's check.
- Hardening: `helmet`, a 1 MB JSON body limit, `express-rate-limit` on `/auth/login` (5 attempts per 15 minutes, keyed by both IP and username) and a looser limit on writes, rejection of keys that start with `$` or contain `.` (NoSQL injection), Zod `strict()` on every input, and a central error handler with no stack traces in production.
- `next.config.js` `images.remotePatterns` allows only the media host.

### D9. Keeping edit routes out of search engines (spec: inline-page-editor)
Four layers:
1. `proxy.js` matcher `['/edit/:path*', '/edit', '/admin/:path*', '/login']` sets `X-Robots-Tag: noindex, nofollow, noarchive` and `Cache-Control: no-store` on every response, redirects included.
2. `app/edit/layout.js`, `app/admin/layout.js` and `app/login/page.js` export `metadata.robots = { index: false, follow: false }`.
3. `app/robots.js` returns `Disallow: /edit`, `/admin`, `/login` and `/cms/`, and `app/sitemap.js` lists public routes only.
4. Authentication itself: a crawler never gets editor content.

Note: `robots.txt` stops crawling but not indexing of a URL someone links to. That is why the header and meta tag are what count, and why `/login` must stay crawlable enough for the noindex to be seen.

### D10. Publish to live
The publish service runs a Mongo transaction (this needs a replica set; Atlas and `mongod --replSet` both qualify). It validates the draft, copies it to the published copy, inserts a version and trims history to 20. Then it calls `POST ${SITE_URL}/api/revalidate` with `x-revalidate-secret` and tags `page:<key>` (or `collection:<name>` and `entry:<name>:<slug>`). It retries 3 times with backoff and logs a failure without undoing the publish, because the 300 s `revalidate` window is the backstop.
- Service fetches move to these tags. The `utils/revalidate.js` tag allow-list is updated, and the Strapi header name is replaced by `x-revalidate-secret`. Strapi already sent that header, so this is a check rather than a rename.

### D11. Media
`multer` (memory, with size caps) → `file-type` sniffing on the content → for images, `sharp` reads the dimensions, strips EXIF and stores the original. Optional WebP derivatives are left for later. For SVG, `DOMPurify` + `jsdom` sanitise the file. A `storage` adapter interface `{ put, delete, urlFor }` has a `local` implementation (served by Express at `/uploads/*`, which the frontend reaches through the `/cms` rewrite) and an `s3` implementation behind `STORAGE_DRIVER`. Stored URLs are root-relative (`/cms/uploads/…`), so changing the driver later only needs a URL rewrite in the migration script.

### D12. Seed and moving off Strapi
- `server/scripts/seed/` reuses the logic of `backend/scripts/seed/mappers/*`, ported to write registry-shaped sections. It is idempotent: it upserts by page key and entry slug, `--reset` overwrites, and media are deduplicated by content hash.
- `server/scripts/export-strapi.js` is run once, before `backend/` is deleted. It pulls published Strapi content and media over REST, so edits the client made in Strapi are not lost, and writes it through the same mappers.
- The products page, builders and collections are seeded from `data/productBuilder.js` plus the Strapi export. The builder's validation rules from `add-product-builder-backend` are ported to the `productBuilder` collection schema.

### D13. Linked sections (content owned by another page)
Some home sections show content that belongs to another page. In the current code the home process flow and the manufacturing `#procurement` section both read `processIntro` and `processSteps` from `data/manufacturing.js`, and the home and `/products` category carousels both read `data/categories.js`. Copying that content into both page documents would let the two copies drift apart, so the content stays on its owning page and other pages link to it.
- A linked section stores `link: { page, sectionId }` and no `props`. Only layout settings that belong to the page showing it (for example `ProcessFlow`'s `mode: 'home'`) stay local, in `display`. Only registry types marked `linkable: true` can be linked (`processFlow`, `categories`).
- Resolving: the public read `GET /pages/:key` fills in the source's **published** props, and the draft read fills in the source's **draft** props, so the editor canvas shows what Preview and Save will show. It goes one level deep only, and a link to a link is rejected.
- Saving a draft rejects a link to a page or section that does not exist or whose type is not linkable. Which pages link to a page is found with an indexed query over the sections themselves (`link.page`, in both copies), so there is no stored list to keep in step.
- Publishing a page also revalidates `page:<key>` for every page whose published copy links to it. Publishing Manufacturing therefore refreshes home too.
- A source section with links cannot be removed (409, naming the linking pages). Hiding it on the source page does not hide it on the linking page, because each page controls its own `hidden`.
- Editor: `EditableSection` shows a linked section with a "From <Page>" badge and keeps it read-only in place. Clicking it (or its "Edit on <Page>" button) first flushes autosave, then navigates to `/edit/<source path>?section=<sectionId>&from=<current path>`. On load, `EditorShell` reads `?section`, selects that section, scrolls it into view and opens its panel. `from` shows a "← Back to <Page>" link in the toolbar. An unknown `section` id opens the page with nothing selected. The linking page can still hide, reorder or remove its link, which only affects that page.
- The old Strapi model gave home its own `processIntro`. That override is dropped: home shows Manufacturing's title and lead. The Strapi export warns if the two differed so the client can pick the text to keep.
- *Alternative:* copy the content and keep the copies in sync on publish. Rejected because it gives two places to edit the same text and the admin can't tell which one is live.

## Risks / Trade-offs

- [Async components refactor touches many files] → Each split keeps the view's props and the visual output identical. The existing parity scripts (`npm run parity`) are run before and after.
- [Client canvas might differ from server render (hydration-only effects, `server-only` imports)] → Section views must not import `server-only`. Preview uses the server path, so the admin can check the real output, and a lint rule bans `server-only` in `components/sections/**`.
- [Mongo transactions need a replica set] → Documented in the server README with a single-node replica set for local use. Without one, the server refuses to start.
- [JWT secret also lives in the frontend env for `proxy.js`] → It is server-side only and never `NEXT_PUBLIC_`. The proxy check is a convenience and the API stays the authority. Alternative if this is a concern: have the proxy call `/auth/me`, which costs one more round trip.
- [`add-dynamic-look-renders` is in progress on Strapi] → Pause it. Its requirements (render entries, swatch and tile images, completeness check) are re-scoped onto a `lookRenders` collection after this change, and this change does not implement them.
- [Losing Strapi edits on cut-over] → The export script runs before `backend/` is removed. Strapi is kept read-only until the content on the new backend is confirmed.
- [The single admin role is all-powerful] → Every publish is recorded (who and when) in `versions`. `role` is already on the model for later restriction.

## Migration Plan

1. Build `server/` and `shared/sections/` next to Strapi. The frontend still reads Strapi.
2. Seed Mongo, then run `export-strapi.js` to bring over client edits.
3. Switch `frontend/services/cms` to the new API behind `CMS_API_URL`, with `STRAPI_URL` unset. Compare with parity screenshots.
4. Ship the editor routes, admin bar and noindex layers, with the editor turned on for the home page first (including its linked sections, which open the Manufacturing and Products editors). Turn the editor on for the remaining pages once home is verified. Create the first admin with the CLI.
5. Deploy: the API (Node host plus MongoDB Atlas, or Mongo on a VM with a replica set), then the frontend with the new env.
6. Rollback: set `STRAPI_URL` again and restore the old `services/cms/strapi.js` from git. `backend/` is deleted only after a stable period, as the last task.

## Open Questions

- Hosting target for `server/` and the media files: local disk is fine on a single VM, and S3 or R2 is needed for multi-instance or serverless hosting. The adapter makes this a configuration choice.
- Whether to add image resizing (WebP derivatives) on upload or keep relying on `next/image` optimisation. This can be decided after launch.

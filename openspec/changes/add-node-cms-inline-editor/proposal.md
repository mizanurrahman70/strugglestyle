# Proposal

## Why

The site's content is edited in the Strapi dashboard, a separate app whose forms don't look like the pages they change. The client wants to edit the live site in place: log in, press **Edit** on any page, click a section (for example the hero), change its text, images and slides in a side panel, preview the result, and press **Save** to publish. Strapi is being dropped. A small Node.js + MongoDB backend that stores each page as a JSON document of sections fits this better, and it lets a new section type be added later with one schema and one component, with no migration.

## What Changes

- **BREAKING**: New Node.js (Express) + MongoDB backend in `server/`. It replaces the Strapi app in `backend/`, which is removed once the site reads from the new API (Postgres goes with it).
- Admin authentication: username and password login (bcrypt hashes), with the first admin created from the `DEV_ADMIN_USERNAME` and `DEV_ADMIN_PASSWORD` env variables, and a login page reached only by the `/login` route (no login button). A short-lived JWT access token and a rotating refresh token, both in `httpOnly`, `Secure`, `SameSite=Strict` cookies, never in `localStorage`. Login rate limiting, CSRF protection on every write, and a CLI command that creates the first admin. Nobody can sign up.
- Page content model: every page (`home`, `about`, `manufacturing`, `sustainability`, `news`, `quote`, `products`, site settings) is one JSON document that is an ordered list of sections `{ id, type, props }`. Each document has a **draft** and a **published** copy, and every publish keeps a version history so an earlier version can be restored.
- **Section registry**: one shared definition per section type (`hero`, `proofStats`, `quoteBand`, …) that gives its fields (text, rich text, image, link, list/repeater, select), its defaults and its validation. The server validates content against the registry and the editor panel builds its form from it. To add a feature you add one registry entry and one component.
- Collections (news articles, categories, certifications, brands, fabrics, team, offices, product collections and builders) are stored as JSON documents with the same draft and publish flow.
- Media upload API: images go to `server/uploads` through a storage adapter that can later point to S3 or R2. The server checks file type and size and records width, height and alt text.
- Inline editor in the website:
  - An admin bar along the top of every page, shown only to a logged-in admin, with an **Edit** button.
  - **Edit** goes to `/edit/<page path>` (for example `/edit` for home, `/edit/about`), which renders the page from the **draft**, with hover outlines and a click target on every section.
  - Clicking a section opens a side panel generated from its registry schema. For the hero it lists the 5 slides (image, mobile image, label, title lines, text). Slides can be added with **+**, removed and reordered.
  - Changes update the canvas as you type. **Preview** shows the draft full screen with the editor hidden. **Save** publishes the draft, the public pages refresh (tag revalidation), and the site is live. **Discard** goes back to the published copy.
  - **Home first:** the editor is built and verified on the home page (`/edit`) before it is turned on for the other pages.
  - **Linked sections:** a page can show a section that belongs to another page. Home shows the procurement flow ("From purchase order to shipped cartons") from Manufacturing and the categories carousel from Products. On `/edit`, a linked section is labelled "From Manufacturing" (or its source page), and clicking it opens the source page's editor at the real section (`/edit/manufacturing?section=<id>`), selected, scrolled into view and with its panel open, plus a "← Back to Home" link. Publishing the source updates every page that shows it.
- Edit routes are hidden from search engines: `/edit/*`, `/admin/*` and `/login` send `X-Robots-Tag: noindex, nofollow` and `<meta name="robots" content="noindex,nofollow">`, are disallowed in `robots.txt`, are never in a sitemap, are never cached, and redirect anyone not logged in to `/login`.
- Website services read the new API in place of Strapi. Function names and returned shapes stay the same. The local `data/*.js` fallback stays.
- A seed script loads the current `data/*.js` content and `public/` images into MongoDB, and can be run again safely.

## Capabilities

### New Capabilities
- `admin-auth`: admin accounts, login, logout, JWT access and refresh cookies, session checks, rate limiting, CSRF, and the first-admin command.
- `page-content-store`: page and collection documents made of JSON sections, draft and published copies, publishing, version history, restoring a version, linked sections that reuse another page's section, validation against the registry, and the public read API.
- `section-registry`: the shared section and field schemas that both the server validator and the editor form generator use, and how a new section type is added.
- `inline-page-editor`: the admin bar, `/edit/*` routes, choosing a section, side panels generated from the schema, repeaters (add, remove, reorder), linked sections that open their source page's editor, deep links to a section (`?section=<id>`), live canvas, Preview, Save/publish, Discard, and keeping edit routes out of search engines.
- `media-library`: image upload, validation, storage adapter, and choosing or replacing images in the editor.

### Modified Capabilities
- `cms-backend`: the backend becomes Node.js + MongoDB in place of Strapi + PostgreSQL. The Strapi roles, permission matrix and API token requirements are removed and replaced by the admin login.
- `cms-content-model`: content is modelled as page documents of typed sections plus JSON collections, in place of Strapi single types and components. The products page content is now included.
- `cms-default-content`: the seed writes to MongoDB and the uploads folder in place of Strapi.
- `cms-site-integration`: the site reads the new public API (published copies only) and refreshes on publish. The products page is no longer excluded.

## Impact

- New `server/` package with dependencies `express`, `mongoose`, `jsonwebtoken`, `bcrypt`, `zod`, `multer`, `sharp`, `helmet`, `express-rate-limit` and `cookie-parser`. It needs `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` and `REVALIDATE_SECRET`.
- New shared package `shared/sections/` (the registry), imported by `server/` and `frontend/`.
- Frontend:
  - `services/cms/strapi.js` is replaced by `services/cms/api.js`, and the domain normalizers become simpler.
  - New `app/edit/[[...path]]`, `app/login` and `app/admin` routes.
  - New `components/editor/*` and `components/admin-bar`.
  - New `proxy.js` (Next 16 middleware) for route guards and noindex headers, `app/robots.js`, and a `next.config.js` image host.
  - Every section component gets a `data-section-id` hook, and its content comes from `props`.
- **BREAKING**: `backend/` (Strapi) is deleted at the end. The in-progress change `add-dynamic-look-renders` targets Strapi and must be re-scoped onto this backend or cancelled.
- Strapi-specific code is removed: the revalidate webhook header name and `STRAPI_*` env vars.

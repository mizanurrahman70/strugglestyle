# Proposal

## Why

All website content (hero slides, news, team, certifications, contact details and more) is hard-coded in `frontend/data/*.js`, so every text or photo change needs a developer and a redeploy. The client needs an admin dashboard where they can edit the site themselves. The Next.js site already reads content only through `frontend/services/*.js` in a Strapi-ready shape, so the backend can be added without touching components.

## What Changes

- Add a **Strapi 5** backend in a new `backend/` folder of this repo, backed by **PostgreSQL**. No Docker: Strapi connects to a PostgreSQL server the developer already runs, with the database created and inspected in Beekeeper Studio.
- **First step:** set up Strapi and create every content type (single types for each page, collections for repeating content, shared components for links, CTAs, SEO and lists).
- Shape the admin dashboard for a non-technical client: plain display names ("Home Page", "News Articles"), field descriptions with hints, a sensible order for fields, and useful list columns.
- Set **permissions per content type, by use case**: an "Editor" role for the client, a "News Writer" role that drafts articles without publishing them, and a custom website API token that can only read the in-scope types. Anonymous access is closed. Content tied to code (product category slugs, market and country codes, the fixed process stages, navigation) can be edited but not created or deleted by the client.
- Add a **seed script** that imports the site's current content from `frontend/data/*.js` into Strapi as the default content, including uploading every referenced image and video from `frontend/public/` into the Media Library. The seed is idempotent: running it again doesn't create duplicates.
- Switch each service in `frontend/services/` to read from Strapi through a shared `fetchStrapi()` client and a normalizer per content type, keeping every function name and returned shape. When `STRAPI_URL` is not set, services keep reading the local `frontend/data/` files, so `npm test` and offline development still work.
- Add on-demand revalidation: a Strapi webhook calls a protected Next.js route, so published edits appear on the site without a redeploy.
- **Out of scope (skipped for now):** the Products page, the lookbook (`look`) and the product builder (`product-builder`). `/products` and `/products/[slug]` keep reading local data. The product categories and the fabric swatches stay in scope, because the Home page shows them.
- **Out of scope:** storing quote-form submissions in Strapi (the form keeps opening the visitor's email app), multi-language content, and production hosting and deployment.

## Capabilities

### New Capabilities

- `cms-backend`: the Strapi application, PostgreSQL database, environment configuration, per-content-type permissions for admin roles and the API, and client-friendly dashboard conventions.
- `cms-content-model`: the content types and shared components that model every in-scope page and section of the site.
- `cms-default-content`: seeding Strapi with the site's current content and media as the default data, repeatably.
- `cms-site-integration`: how the Next.js site reads content from Strapi (client, normalizers, local fallback, caching and revalidation).

### Modified Capabilities

None. (The earlier `content-data-layer` requirements were archived with `convert-site-to-nextjs` but never synced to `openspec/specs/`. This change keeps that service contract and does not alter it.)

## Impact

- **New:** `backend/` (Strapi app, schemas, permission bootstrap, seed script), `.env.example` files, `frontend/services/strapi.js`, `frontend/services/normalizers/`, `frontend/app/api/revalidate/route.js`.
- **Changed:** `frontend/services/settings.js`, `home.js`, `catalog.js`, `manufacturing.js`, `company.js`, `sustainability.js`, `news.js` and `quotePage.js` (implementation only; same exports and shapes); `frontend/next.config.js` (`images.remotePatterns` for the Strapi media host); `frontend/services/README.md`.
- **Unchanged:** all components, `frontend/services/products.js`, and the `frontend/data/` files (they remain the seed source and the offline fallback).
- **Dependencies:** Strapi 5 with `@strapi/plugin-users-permissions` and the `pg` driver in `backend/`; an existing PostgreSQL server (local or remote, managed with Beekeeper Studio). No Docker. The Next.js app gains no new runtime dependencies.
- **Operations:** a running Strapi instance plus Postgres is needed for content editing. Environment variables: `STRAPI_URL`, `STRAPI_API_TOKEN`, `STRAPI_REVALIDATE_SECRET`.

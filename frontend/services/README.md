# Content services

Components never read `data/` directly. Pages call these async service functions and pass the result down as props. That is the only seam between the pages and the content source (spec: content-data-layer).

```
page (server) -> services/<domain>/index.js -> data/*.js        without STRAPI_URL: local files in Strapi's shape
                                -> fetchStrapi()   with STRAPI_URL: REST call + normalizer (data/ is the fallback)
```

Every service function is wrapped in React `cache()` (one call per request) and imports `server-only`, so it can't leak into a client bundle. `services/quote.js` is the exception (task 13.2): the client form imports it.

## Services and the Strapi content type they map to

| Service (`services/`) | Functions                                                           | Strapi type                                                   | Data file           |
| --------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------- |
| `settings/`        | `getSiteSettings`, `getPageSeo(key)`                                | single type `site-setting`                                    | `settings.js`       |
| `home/`            | `getHeroSlides`, `getProofStats`, `getLatestIntro`, `getQuoteBand`  | single type `home-page`                                       | `home.js`           |
| `catalog/`         | `getCategories`, `getCategoriesIntro`                               | collection `category`                                         | `categories.js`     |
|                       | `getBrands`, `getMarkets`, `getReachIntro`                          | collections `brand`, `market`                                 | `brands.js`         |
|                       | `getCertifications`, `getCertificationsIntro`                       | collection `certification`                                    | `certifications.js` |
|                       | `getSwatches`, `getSwatchesIntro`                                   | collection `fabric`                                           | `swatches.js`       |
| `products/`        | `getLookbook`                                                       | none yet (local only)                                         | `lookbook.js`       |
|                       | `getCollections(slug)`                                              | collection `product-collection` (tabs and detail photos)      | `productBuilder.js` |
|                       | `getProductBuilder(slug)`, `getProductBuilderSlugs`                 | collection `product-builder` (options, rates, related cards): the page's category entry, else the default, via `getBuilderBase(slug)`; `styles` from `getCollections` | `productBuilder.js` |
| `manufacturing/`   | `getProcess(page)`                                                  | collection `process-step` + single type                       | `manufacturing.js`  |
|                       | `getMfgIntro`, `getFactories`, `getPartners`, `getManufacturingCta` | single type `manufacturing-page`, collection `partner`        | `manufacturing.js`  |
| `company/`         | `getAbout`                                                          | single type `about-page`, collections `team-member`, `office` | `company.js`        |
| `sustainability/`  | `getSustainability`                                                 | single type `sustainability-page`                             | `sustainability.js` |
| `news/`            | `getStories`, `getStory(slug)`, `getNewsIntro`                      | collection `article`                                          | `news.js`           |
| `quotePage/`       | `getQuotePage`                                                      | single type `quote-page`                                      | `quote.js`          |
| `quote/`           | `submitQuote(request)` (client-safe; email hand-off today)          | none yet: later a server action or `POST /api/quote-requests` | none                |

## Data shape rules

- Collections are arrays of `{ id, ...attributes }`.
- Media is `{ url, alt, width, height, mime }`. `utils/media.js` (`toMedia`, `mediaUrl`) converts bare paths and Strapi v4/v5 media fields into that shape, and roots legacy-relative paths at `/`.
- Rich text is Strapi Blocks: `{ type: 'heading' | 'paragraph' | 'quote', children: [{ text, bold? }] }`.
- Unknown records return `null` (`getStory`, `getProductBuilder`), and the route then responds 404.
- Legacy "SAMPLE / to be confirmed" and "DEMO DATA" notes stay in the data file comments (certifications, swatches, product-builder rates).

## Strapi (done) and the local fallback

Every service now reads from Strapi, except the parts of `products/` listed under **Still local** below. The swap changed only the inside of each service file: function names and returned shapes are the same, and components are untouched.

```
page (server) -> services/<domain>/index.js -> fromCms(cmsFn, localFn)
                                    cmsFn:   fetchStrapi(Q.x) -> <domain>/normalizer.js   (Strapi 5 response -> the shape above)
                                    localFn: data/*.js                               (the fallback)
```

## Folder layout

One folder per content domain. Pages import the folder (`@/services/home`), which resolves to its `index.js`.

```
services/
  cms/            shared Strapi plumbing
    strapi.js       fetchStrapi, fromCms, query/path builders (server-only; token never reaches the browser)
    normalize.js    helpers shared by the normalizers (lines, link, richParts, rows, …)
    queries.js      queries used by more than one domain (offices)
  settings/ home/ catalog/ manufacturing/ company/ sustainability/ news/ quotePage/
    index.js        the service: public functions, cache(), fromCms(cms, local)
    normalizer.js   pure: Strapi 5 response -> the shape in this README
    queries.js      the REST queries (explicit populate) for this domain
  products/       collection tabs from Strapi (index.js, normalizer.js, queries.js); builder options and rates from the `product-builder` collection (queries.js, normalizer.js)
  quote/          client-safe quote submission
  seo/            Next.js metadata helpers
```

A domain that needs another's data imports its service (`catalog` and `manufacturing` read section intros through `home/index.js`).

- **Fallback rule:** `fromCms` returns the local data when `STRAPI_URL` is unset, and also when the CMS call or its normalizer throws (it logs `[cms] request failed: …`). Above-the-fold sections have no error boundary, so a CMS outage never breaks a page. During an outage after a successful render, visitors keep the last good content from Next's fetch data cache, because Next stores only 200 responses and a failed refetch leaves the old entry. The local data is used only when there is no cached response at all.
- Each domain's `queries.js` holds its REST queries. Strapi 5 has no `populate=deep`, so each query lists its populate explicitly. Single types use the singular API name, collections the plural. Tags (`home-page`, `articles`, …) are what the revalidation webhook targets.
- `<domain>/normalizer.js` files are pure functions. Code defaults that the CMS does not expose (aria labels, flow-chart text, row flags, section anchors and the soft/flip flags) are merged from `data/*.js`.
- `utils/media.js` `toMedia` makes relative `/uploads/…` URLs absolute against `STRAPI_URL`.
- **Products:** `getCollections(slug)` reads the `product-collection` collection (filtered by category slug, tag `product-collections`) and `getProductBuilder(slug)` puts those tabs into the local builder catalogue as `styles`. When the CMS is unset, down, or has no collection for the page, the local styles are used, so a page never loses its tabs. Category cards on `/products` use the category's optional `productImage` (`getCategories`). A page exists only for the slugs in `data/productBuilder.js`; a CMS category or collection never creates one.
- **Builder:** `getBuilderBase(slug)` reads every published `product-builder` entry in one request (tag `product-builders`) and uses the first one `normalizeBuilder` accepts, in this order: the entry whose category is the page's, the default entry (no category), then the local data. An entry replaces the default whole (no field-by-field merge), and a bad category entry falls back to the default, so it only affects its own page. `normalizeBuilder` returns today's catalogue shape (tuples and the `pricing` block included), so `pricing.js` and the components are unchanged. Look and swatch paths, the quote link and the first selection are tied to rendered images and code, so they always come from `data/productBuilder.js`.
- **Still local:** `getProductBuilderSlugs` and the product SEO keys.
- Environment: see `frontend/.env.example` (`STRAPI_URL`, `STRAPI_API_TOKEN`, `STRAPI_REVALIDATE_SECRET`).

## Tests

`services/roundtrip.test.mjs` maps `data/*.js` through the backend seed mappers into fake Strapi responses, runs the normalizers, and deep-equals the result with `data/*.js`. A change to a mapper or normalizer that the other side does not follow fails it.

`npm test` checks the local content against the legacy pages themselves (it parses `legacy/*.html` at test time): counts, order, text, every referenced file in `public/`, and a deep-equal of the woven catalogue against the legacy `WOVEN` object. Delete `legacy/` only after replacing those comparisons with fixtures.

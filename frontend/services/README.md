# Content services

Components never read `data/` directly. Pages call these async service functions and pass the result down as props. That is the only seam between the pages and the content source (spec: content-data-layer).

```
page (server) -> services/*.js -> data/*.js        without STRAPI_URL: local files in Strapi's shape
                                -> fetchStrapi()   with STRAPI_URL: REST call + normalizer (data/ is the fallback)
```

Every service function is wrapped in React `cache()` (one call per request) and imports `server-only`, so it can't leak into a client bundle. `services/quote.js` is the exception (task 13.2): the client form imports it.

## Services and the Strapi content type they map to

| Service (`services/`) | Functions                                                           | Strapi type                                                   | Data file           |
| --------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------- |
| `settings.js`         | `getSiteSettings`, `getPageSeo(key)`                                | single type `site-setting`                                    | `settings.js`       |
| `home.js`             | `getHeroSlides`, `getProofStats`, `getLatestIntro`, `getQuoteBand`  | single type `home-page`                                       | `home.js`           |
| `catalog.js`          | `getCategories`, `getCategoriesIntro`                               | collection `category`                                         | `categories.js`     |
|                       | `getBrands`, `getMarkets`, `getReachIntro`                          | collections `brand`, `market`                                 | `brands.js`         |
|                       | `getCertifications`, `getCertificationsIntro`                       | collection `certification`                                    | `certifications.js` |
|                       | `getSwatches`, `getSwatchesIntro`                                   | collection `fabric`                                           | `swatches.js`       |
| `products.js`         | `getLookbook`                                                       | collection `look`                                             | `lookbook.js`       |
|                       | `getProductBuilder(slug)`, `getProductBuilderSlugs`                 | collection `product-builder`                                  | `productBuilder.js` |
| `manufacturing.js`    | `getProcess(page)`                                                  | collection `process-step` + single type                       | `manufacturing.js`  |
|                       | `getMfgIntro`, `getFactories`, `getPartners`, `getManufacturingCta` | single type `manufacturing-page`, collection `partner`        | `manufacturing.js`  |
| `company.js`          | `getAbout`                                                          | single type `about-page`, collections `team-member`, `office` | `company.js`        |
| `sustainability.js`   | `getSustainability`                                                 | single type `sustainability-page`                             | `sustainability.js` |
| `news.js`             | `getStories`, `getStory(slug)`, `getNewsIntro`                      | collection `article`                                          | `news.js`           |
| `quotePage.js`        | `getQuotePage`                                                      | single type `quote-page`                                      | `quote.js`          |
| `quote.js`            | `submitQuote(request)` (client-safe; email hand-off today)          | none yet: later a server action or `POST /api/quote-requests` | none                |

## Data shape rules

- Collections are arrays of `{ id, ...attributes }`.
- Media is `{ url, alt, width, height, mime }`. `utils/media.js` (`toMedia`, `mediaUrl`) converts bare paths and Strapi v4/v5 media fields into that shape, and roots legacy-relative paths at `/`.
- Rich text is Strapi Blocks: `{ type: 'heading' | 'paragraph' | 'quote', children: [{ text, bold? }] }`.
- Unknown records return `null` (`getStory`, `getProductBuilder`), and the route then responds 404.
- Legacy "SAMPLE / to be confirmed" and "DEMO DATA" notes stay in the data file comments (certifications, swatches, product-builder rates).

## Strapi (done) and the local fallback

Every service except `products.js` now reads from Strapi. The swap changed only the inside of each service file: function names and returned shapes are the same, and components are untouched.

```
page (server) -> services/*.js -> fromCms(cmsFn, localFn)
                                    cmsFn:   fetchStrapi(Q.x) -> normalizers/x.js   (Strapi 5 response -> the shape above)
                                    localFn: data/*.js                               (the fallback)
```

- `strapi.js`: `fetchStrapi(path, { tags })` (server-only, bearer token from `STRAPI_API_TOKEN`, `revalidate: 300`, throws on non-2xx) and `fromCms`.
- **Fallback rule:** `fromCms` returns the local data when `STRAPI_URL` is unset, and also when the CMS call or its normalizer throws (it logs `[cms] request failed: …`). Above-the-fold sections have no error boundary, so a CMS outage never breaks a page. During an outage after a successful render, visitors keep the last good content from Next's fetch data cache, because Next stores only 200 responses and a failed refetch leaves the old entry. The local data is used only when there is no cached response at all.
- `queries.js` holds one REST query per content type. Strapi 5 has no `populate=deep`, so each query lists its populate explicitly. Single types use the singular API name, collections the plural. Tags (`home-page`, `articles`, …) are what the revalidation webhook targets.
- `normalizers/*.js` are pure functions. Code defaults that the CMS does not expose (aria labels, flow-chart text, row flags, section anchors and the soft/flip flags) are merged from `data/*.js`.
- `utils/media.js` `toMedia` makes relative `/uploads/…` URLs absolute against `STRAPI_URL`.
- **Still local:** `products.js` (`getLookbook`, `getProductBuilder`, `getProductBuilderSlugs`) and the product SEO keys. They have no Strapi model yet.
- Environment: see `frontend/.env.example` (`STRAPI_URL`, `STRAPI_API_TOKEN`, `STRAPI_REVALIDATE_SECRET`).

## Tests

`services/normalizers/roundtrip.test.mjs` maps `data/*.js` through the backend seed mappers into fake Strapi responses, runs the normalizers, and deep-equals the result with `data/*.js`. A change to a mapper or normalizer that the other side does not follow fails it.

`npm test` checks the local content against the legacy pages themselves (it parses `legacy/*.html` at test time): counts, order, text, every referenced file in `public/`, and a deep-equal of the woven catalogue against the legacy `WOVEN` object. Delete `legacy/` only after replacing those comparisons with fixtures.

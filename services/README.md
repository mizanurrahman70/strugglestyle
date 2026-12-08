# Content services

Components never read `data/` directly. Pages call these async service functions and pass the result down as props. That is the only seam to change when Strapi arrives (spec: content-data-layer).

```
page (server) -> services/*.js -> data/*.js        today: local files in Strapi's shape
                                -> fetchStrapi()   later: REST call + normalizer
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

## Swapping a service to Strapi

1. Add `services/strapi.js` with `fetchStrapi(path, { revalidate })` (base URL and token from environment variables; `next: { revalidate }` for ISR).
2. In the service, replace the body, keeping the function name and returned shape:

   ```js
   export const getStories = cache(async () => {
     const res = await fetchStrapi('/api/articles?sort=date:desc&populate=*');
     return res.data.map(normalizeArticle); // -> the shape documented above
   });
   ```

3. Put the Strapi-to-shape mapping in the normalizer, using `toMedia`. Components stay untouched.
4. Add the Strapi media host to `images.remotePatterns` in `next.config.js`.
5. Run `npm test` before and after: the tests in `services/*.test.mjs` pin the shape and compare against `legacy/`, so a swap that changes what a page shows fails them.

## Tests

`npm test` checks the local content against the legacy pages themselves (it parses `legacy/*.html` at test time): counts, order, text, every referenced file in `public/`, and a deep-equal of the woven catalogue against the legacy `WOVEN` object. Delete `legacy/` only after replacing those comparisons with fixtures.

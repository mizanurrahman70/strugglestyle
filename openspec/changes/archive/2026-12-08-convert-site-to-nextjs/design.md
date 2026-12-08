# Design

## Context

See proposal.md (Why) for motivation. The facts below shape the approach:

- **Pages:** 11 HTML pages, about 8,600 lines.
  - Each page has its own inline `<style>`. Home has about 880 lines of CSS, manufacturing about 1,040, and products and quote about 820 each.
  - Each page has its own inline `<script>`. Home's is about 465 lines; each product page's is about 500.
  - Shared scripts: `js/preloader.js`, `js/skeleton.js` and `js/clip-loader.js`. `js/outfit-builder.js` is used only by the commented-out home section.
- **Shared chrome is not identical.** The `#hdr`, `footer`, `:root` token and `.btn` rules hash differently across pages, in 4–5 variants. For example, About and Sustainability share one header variant; News, Quote and Manufacturing share another; Home, Products, Article and the product pages each differ. Pixel parity therefore needs an explicit variant inventory, not one copy-pasted header.
- **Sections reused across pages:**
  - the process flow (`.po-sec`: home and manufacturing)
  - the brand reach marquee (`.reach`: home, and manufacturing as "buyers")
  - the category carousel (`#products`: home and products)
  - the dark CTA panel (`.po-cta`: about, manufacturing and sustainability)
  - the title band (`.page-title`: about, sustainability, news and article)
  - the content row (`.row`: about and sustainability)
- `products/denim.html` and `products/woven.html` run the same builder script. Denim adds a style bar.
- **Cross-page state:**
  - only query strings (builder or lookbook → quote, news → article)
  - `sessionStorage` for the intro flag
  - `localStorage` `ss-kit` for the hidden swatch studio
- The committed `js/skeleton.js` covers only the Products and Manufacturing layouts; Home has no skeleton (an uncommitted home variant was discarded at the user's request).
- **Environment:** Node 26 and npm 12 are available. There are no tests and no build tooling today.

## Goals / Non-Goals

**Goals:**
- Make visual parity provable through automated screenshot comparison against `legacy/`.
- Keep client JavaScript to the interactive leaves. Static sections ship no component JS.
- Make the eventual Strapi swap touch only `services/`, plus image host config.
- Keep every hand-written file at or under 250 lines with one component per file, so each section is findable by name.

**Non-Goals:**
- Changing any design value while moving to Tailwind. Each legacy declaration is translated one-for-one into a utility with the same value; nothing is rounded to Tailwind's default scale.
- Porting the commented-out sections or `js/outfit-builder.js`.
- Adding a test framework beyond the parity and line-count checks. Unit tests for the price calculator are the one exception (see D10).
- Internationalisation, analytics or a CMS preview mode.

## Decisions

### D1. Next.js App Router, JavaScript, server-capable hosting
Use the latest stable Next.js App Router with `.js`/`.jsx`, as the user chose. Deploy as a Node/Vercel app rather than `output: 'export'`. The reasons:
- legacy-URL redirects (spec: site-routing) need `next.config.js` `redirects()`, which static export doesn't support
- Strapi will later want ISR/`revalidate`

*Alternative:* static export with host-level redirects. It's cheaper to host, but it moves required behaviour into host config and blocks ISR.

### D2. Folder structure

```
app/                      routes only: compose sections, fetch data, metadata
  layout.js               fonts, global CSS, <SiteHeader/>, <SiteFooter/>, <RevealObserver/>, intro script
  page.js                 home (no route skeleton, as in legacy)
  not-found.js
  products/page.js  products/loading.js
  products/[slug]/page.js          generateStaticParams -> denim, woven; dynamicParams = false
  manufacturing/page.js  manufacturing/loading.js
  sustainability/page.js  about/page.js  quote/page.js
  news/page.js  news/[slug]/page.js  news/[slug]/not-found.js
components/
  layout/   Header/ Footer/ Logo/         site chrome (one component per file)
  ui/       Button.jsx, icons/*.jsx, Eyebrow.jsx ...   tiny shared primitives
  shared/   PageTitle/ PoCta/ ContentRow/ ProcessFlow/ BrandReach/ CategoryCarousel/
  home/     Hero/ ProofStats/ SwatchStudio/ Certifications/ LatestNews/ QuoteBand/
  products/ Lookbook/
  product-builder/ Showcase/ Panel/ Calculator/ StyleBar/ utils.js pricing.js
  manufacturing/   MfgIntro/ FactoryGlance/ Partners/
  about/    CeoLetter/ Journey/ Team/ Locations/
  sustainability/  SeeMore/
  news/     PostCard/ PostGrid/ StoryArticle/
  quote/    QuoteForm/ QuoteSide/ utils.js
  loading/  skeletons (ProductsSkeleton, PageSkeleton, CardSkeleton)
hooks/      useReducedMotion.js, useInView.js, useInterval.js   (global hooks only)
services/   settings.js home.js catalog.js products.js manufacturing.js company.js
            sustainability.js news.js quote.js
data/       Strapi-shaped local content (one file per collection/single type)
utils/      cn.js motion.js media.js format.js query.js dom.js   (cross-feature helpers)
app/globals.css           @import "tailwindcss"; @theme tokens; custom variants; @layer base
styles/     components/*.css   (component-layer rules utilities can't express; few, small)
public/     images/ media/ products/ (webp, mp4, svg only)
scripts/    check-lines.mjs  parity/ (screenshot diff)  assets/ (moved *.py)
legacy/     the untouched original site, served for parity checks
```

Each feature folder holds:
- its parent component (`Hero/Hero.jsx`)
- its child components, one per file (`Hero/HeroSlide.jsx`, `Hero/HeroDots.jsx`, `Hero/PlayPause.jsx`)
- an optional `classes.js` holding the feature's longer Tailwind class strings as named constants (`heroClasses.glass`), so JSX stays readable and files stay under 250 lines
- an optional feature-only `utils.js` or `useX.js`

A helper moves from a feature `utils.js` to root `utils/` the moment a second feature needs it.

*Alternative:* page-first folders (`components/home/*` for everything on Home). Rejected, because sections reused across pages would then live under one page. Those go in `shared/`.

### D3. Styling: Tailwind v4 with the legacy design as the theme
Use Tailwind CSS v4 (CSS-first configuration through `@tailwindcss/postcss`). Everything lives in `app/globals.css`:

- **`@theme` tokens from legacy `:root`:**
  - colours `green-900…100`, `leaf`, `orange`, `soft`, `text`, `muted`, `border`
  - shadows `shadow` and `shadow-lg`
  - radii `r-lg` 28px, `r` 20px, `r-sm` 14px
  - `--container-max: 1280px`
  - fonts `--font-head` and `--font-body` on the legacy stack with the `next/font` variables
  - named easing curves (`ease-out-soft: cubic-bezier(.23,1,.32,1)` and the others in use)

  The base set is the most common legacy variant (Home, News, Quote, Products). Differences are handled in D4.
- **Exact breakpoints as custom variants.** Legacy uses `max-width` queries (640, 860, 900, 960/961 and the others found during the inventory). Tailwind's `max-*` variants compile to `width < N`, which is off by one pixel at exactly N. Each legacy query is therefore declared verbatim, for example `@custom-variant phone (@media (max-width:640px))` and `@custom-variant desk (@media (min-width:961px))`.
- **Hover parity.** Tailwind v4 limits `hover:` to `(hover:hover)` devices, but legacy `:hover` also applies on touch. Redefine it with `@custom-variant hover (&:hover)`.
- **No Preflight; the legacy reset is the base.** Tailwind is imported as theme plus utilities only (`tailwindcss/theme.css` and `tailwindcss/utilities.css`), without `preflight.css`. Legacy markup relies on browser defaults that Preflight would change: unstyled `h1–h5` sizes, list bullets, `<small>` sizing, inline `svg`, and content-box `::before`/`::after`. Instead, `@layer base` holds exactly the legacy resets (`*{box-sizing:border-box;margin:0;padding:0}`, body, `img`/`video`, `a`, `button`, headings, `section` padding, `.lead`, reduced motion). Page-level differences (heading weight 500 vs 600, the product pages' compact base and green tokens) are switched with `html:has(main[data-…])` selectors from the page's `<main>`. That way the header and footer, which sit outside `<main>`, follow the page too.
- **Shared foundations as utilities or components:**
  - `.wrap` becomes `@utility wrap`.
  - The buttons (`.btn`, `.btn-primary`, `.btn-glass`, `.btn-sm`, `.btn-outline`) become a `ui/Button.jsx` with variant class maps.
  - The reveal effect (`.rv`/`.in` with `--d` delays and reduced motion) becomes `@utility rv` plus an `in` variant, so the global observer (D5) still just toggles `in`.
- **Translation rule.** Each legacy declaration maps one-for-one to a utility with the same value:
  - a theme token when one exists (`bg-green-800`, `rounded-big`)
  - otherwise an exact arbitrary value (`py-[112px]`, `text-[clamp(34px,4.6vw,72px)]`, `[--d:.08s]`)
  - spacing that is a multiple of 4 px can use the scale (`p-8` = 32px), assuming a 16 px root

  Nothing is rounded.
- **Escape hatch.** The few rules utilities cannot express cleanly go in `styles/components/<feature>.css` inside `@layer components`, using legacy selectors and values verbatim. These are keyframes (zipper, shimmer, `ssPulse`/`ssSweep`, drape/turn), decorative `::before`/`::after` art, `:nth-child` chains, and the flow-chart SVG marker styles. Each file stays ≤ 250 lines and is imported from `globals.css`.
- **Runtime state** (`on`, `active`, `open`, `scrolled`, `bad`, `sent`): React applies the state's class set via `cn()` (`clsx` + `tailwind-merge`), or uses `data-*` attributes with `data-[state=on]:` variants. JS-driven CSS variables (`--x`, `--cw`, `--tx`/`--ty`, `--rx`/`--ry`) are set through `style` and read by arbitrary-value utilities.
- Class names must appear as complete strings in source; no string-built names. Tailwind only generates classes it can find, so variant maps hold full class strings.
- `css/typography.css` (process-section weights) becomes `font-medium` and tracking utilities on the `ProcessFlow` headings.

*Alternatives:*
- CSS Modules with verbatim legacy CSS: lowest parity risk, but the user chose Tailwind.
- Tailwind v3 with `tailwind.config.js`: works too, but v4 is current, configured in CSS, and has native custom variants for the exact media queries.
- Snapping values to Tailwind's default scale: rejected, because the design must stay 100% identical.

### D4. Shared chrome and cross-page variants
1. Build a variant inventory by diffing the header, footer, token and button blocks across all legacy pages. This happens as a task before any chrome is written.
2. Implement the most common version as the base.
3. Express every difference as an explicit `variant` prop that selects a complete class set from the component's `classes.js` variant map. For example, `<SiteHeader variant="overlay|solid">` picks `headerClasses.overlay` or `headerClasses.solid`.
4. The root layout reads the variant from the route through a small client `usePathname` check in `HeaderShell`, so pages don't each render their own header.

Page-specific token values are overridden by setting the CSS variables on the page's `<main>` with arbitrary properties (for example `[--muted:#…]`). The theme tokens reference those variables, which reproduces what the legacy pages effectively did. The same variant-map pattern applies to shared sections (`PoCta`, `PageTitle`, `ContentRow`, `BrandReach`) when their CSS differs between pages.

### D5. Server/client boundary
Rule: the server renders all markup and content, and a client component owns only behaviour. Two patterns:
- **Client shell + server children.** For example, `HeaderShell` ('use client') owns the `<header>` element, the scroll state and the menu state, and receives the server-rendered nav as `children`. The certification marquee's logo rows are server-rendered, and only the market-filter bar is client.
- **Client leaf.** Example leaves: `HeroSlideshow`, `CategoryCarousel`, `Lookbook`, `ProcessFlow` (its connector geometry needs layout measurement), `FactorySlider`, `CountUp`, `SeeMore`, `CeoLetter` (paragraph reveal), `LocationSwitcher`, `QuoteForm`, the product builder tree, and `SwatchStudio`.

Server-only modules (`data/*` and every `services/*` file except `services/quote.js`, which the client form calls) import `server-only`, so they can't leak into client bundles.

Reveal-on-scroll is one global client component (`RevealObserver`) in the root layout. It observes `.rv` and adds `in`, and re-scans on `usePathname()` changes. This mirrors legacy exactly, instead of wrapping hundreds of elements in client components.

### D6. Data layer for the later Strapi swap
- `data/*.js` holds plain objects in normalized Strapi shape: `{ id, ...attributes }`, media as `{ url, alt, width, height }`. Content is copied from the legacy hard-coded arrays and markup, including "SAMPLE / to be confirmed" notes as fields or comments.
- `services/*.js` exports async functions (`getHeroSlides()`, `getBrands()`, `getCertifications()`, `getNewsStories()`, `getStory(slug)`, `getProductBuilder(slug)`, `getSiteSettings()` and so on). Each is wrapped in React `cache()`, and each returns the data file contents today. Later, each body becomes a `fetchStrapi('/api/...')` plus a normalizer.
- Pages call services, then pass data down as props. Client components never import services.
- The quote submission goes through `services/quote.js#submitQuote` (the email hand-off today). It's a plain module the client form imports, and its only side effect is building the `mailto:`. Later it becomes a server action or API call.

*Alternative:* fetch inside each section component. That's also valid with RSC, but passing from the page keeps components presentational and makes Suspense placement explicit.

### D7. Loading and Suspense
- `products/loading.js` and `manufacturing/loading.js` port the two legacy `js/skeleton.js` layouts. Home gets no `loading.js`, matching the committed legacy site. A route `loading.js` only appears during client-side navigation; on a full page load the server-rendered page arrives complete, so the skeleton's old job (covering a slow full load) is mostly taken by streaming.
- In pages, each data-driven section below the fold (latest news, certifications, reach, lookbook) gets its own `<Suspense fallback={<XSkeleton/>}>` with an async server child. The hero and header are never suspended.
- `error.js` at the route level, plus per-section error boundaries around optional sections (certifications, brands, news), satisfy the content-data-layer failure requirement.
- **Intro preloader.** `public/scripts/intro.js` is the legacy `preloader.js`, unchanged apart from paths. It loads with `next/script strategy="beforeInteractive"` in the root layout. The script returns immediately unless `location.pathname === '/'`, so it still covers the page before first paint. `window.ssPreloader.hold()` stays the integration point. `utils/intro.js` wraps it for client components.
- The clip loader becomes `useClipReady(video)` plus `<ClipLoader/>` in `CategoryCarousel/`, keeping the 250 ms delay and the 8 s cap.

### D7a. A clip on every category card
- Each category entry in `data/` gets a required `clip` media field (`{ url, mime }`). The values are:
  - Lingerie: `media/clips/woven.mp4` (placeholder, marked `placeholder: true` in data)
  - Denim: `media/clips/denim.mp4`
  - Sweater: `products/denim/jacketVideo/jacket.mp4`
  - Woven: `media/clips/woven.mp4`
  - Knit: `products/denim/look.mp4`
- Playback is unchanged: one `<video>` per card, created the same way and at the same moment as the legacy carousel creates it. Only the active (centred or hovered) card plays; the others pause and show the still photo. The extra Lingerie clip is the 0.5 MB `woven.mp4`, the lightest existing clip.
- The legacy CSS hides the "play" overlay and the "3D avatar clip" tag on every card (`display:none!important`), so neither is rendered. The "no clip" branch stays as a defensive fallback: if `clip` is missing or fails, the card shows the still photo (spec: loading-experience).
- *Alternative:* all visible cards playing at once. Rejected by the user; it would also mean up to 5 parallel video downloads on mobile.

### D8. Fonts, images, media
- **Fonts.** Self-host the exact files the legacy pages load from Google Fonts: Jost, Fraunces, and Cormorant Garamond (the About page's CEO letter). They live in `public/fonts/`, with `@font-face` rules generated from the legacy `fonts.googleapis.com` CSS where only the URLs are made local (`styles/fonts-*.css`). The Jost Latin file is preloaded. The legacy stacks stay literal (`Futura, "Futura PT", "Century Gothic", "Jost", system-ui, sans-serif`).
  - *Why not `next/font/google`:* it was tried first. It downloads its own copy of Jost at build time, and that copy is a different build from the one Google serves browsers. It measured 6 px narrower at weight 400 and wider at 500–700 over the same 20 px line, about a 3.5% pixel diff on text. The exact files give a 0% glyph diff, still remove the Google round trip, and avoid the `next/font` fallback face.
- **Images.** Use `next/image` for content photography (hero, categories, news, about, sustainability, team), with `sizes` matching the CSS and `quality` set high enough to pass the parity diff. Keep the first hero slide `priority`. Use plain `<img>` (through a tiny `ui/Img.jsx`) for SVG logos, marquee logos, swatches and builder renders, because those are transformed or swapped by JS and gain nothing from optimisation. Any image that fails the parity diff under `next/image` falls back to `Img`.
- **Video** stays as `<video>` with the legacy attributes. Clips are created lazily, as in legacy.

### D9. Routing and redirects
`next.config.js` `redirects()` maps every legacy `.html` path to its clean route, permanently. `/article.html` uses a `has: [{type:'query', key:'story'}]` rule to `/news/:story`. Hash fragments survive redirects in the browser. `products/[slug]` sets `dynamicParams = false`, so `sweater`, `lingerie` and `knit` return 404 through `not-found.js`.

### D10. Porting imperative widgets
Each legacy widget algorithm is moved into pure functions in its feature `utils.js`. Examples:
- carousel `slot()` and the fit math
- flow-chart connector geometry
- lookbook ring angles
- `calcPrice()`
- look-image path builders
- quote `buildMailto()`

React components hold state and refs, and call those functions from effects. DOM measurement stays in `useLayoutEffect` plus `ResizeObserver`.

`product-builder/pricing.js` gets a small Node test (`node --test`) that checks results against legacy calculator outputs captured once from `legacy/products/woven.html`. That's the one place where a silent numeric drift would not show up in screenshots.

### D11. Enforcing the code rules
- ESLint (`eslint-config-next`) with `max-lines: [error, 250]` and `react/no-multi-comp: [error, { ignoreStateless: false }]`.
- `scripts/check-lines.mjs` covers `.css` files (`globals.css` and `styles/components/*.css`) and anything ESLint skips.
- Tailwind class order is kept consistent with `prettier-plugin-tailwindcss` (dev-only), so long class strings stay reviewable against legacy declarations.
- Both run in `npm run lint`. `data/` is exempt from the line limit; collections that grow are split into multiple files anyway.

### D12. Parity verification
`scripts/parity/` holds a Playwright (dev-only) script. It:
1. serves `legacy/` statically and runs `next start`
2. disables the intro (via `sessionStorage`) and animations, and waits for fonts
3. captures every page at 375, 768, 1280 and 1440 px
4. writes pixel diffs with a small threshold

It produces an HTML report used as the sign-off gate before `legacy/` is deleted. Interactive states (an open menu, a selected flow step, a calculator result) get scripted captures too.

## Risks / Trade-offs

- **[Risk] Hidden per-page CSS differences cause subtle drift.** The header, footer, tokens and buttons differ by page. → Mitigation: run the D4 variant inventory first, and run the parity diff per page with per-page variant maps and token overrides.
- **[Risk] Translating about 5,000 lines of legacy CSS into utilities by hand drops or alters declarations.** This is the biggest parity risk of the Tailwind choice. → Mitigation: translate section by section with the legacy rule block open, and run the parity diff per section as it lands. Where screenshots can't settle a hotspot, compare computed styles (`getComputedStyle`) between legacy and new for the key elements.
- **[Risk] Tailwind defaults silently differ from legacy.** Examples: preflight resets, `hover:` limited to hover-capable devices, `max-*` breakpoints off by one pixel, rem-based spacing, and the default `line-height` on text utilities (`text-sm` and the like set line-height too). → Mitigation: the D3 overrides (custom variants, base layer, no `text-{size}` presets where legacy sets line-height separately; use `text-[Npx]` with explicit `leading-*`), all verified by parity.
- **[Risk] Cascade order changes.** Legacy relied on source order inside one sheet; utilities have flat specificity and Tailwind-defined order. → Mitigation: complex-selector rules go to the component layer verbatim, and conflicts within a class list are resolved with `tailwind-merge` in `cn()`.
- **[Trade-off] Long class strings.** Mitigation: feature `classes.js` maps (D2) keep JSX and files under 250 lines.
- **[Risk] `next/image` recompression or wrapper markup changes visuals.** → Mitigation: per-image fallback to plain `<img>` (D8) and parity-gated choices.
- **[Risk] Imperative DOM code (carousel clones, marquee duplication, flow-chart SVG) fights React reconciliation.** → Mitigation: render clones and duplicates declaratively in JSX, and confine any direct DOM writes to elements React doesn't re-render: refs on stable nodes, effects-only styling.
- **[Risk] The global reveal observer and React re-renders can drop the added `in` class.** → Mitigation: reveal targets live in server-rendered markup, which doesn't re-render on the client. Client components that contain reveal targets manage `in` through `useInView` instead.
- **[Trade-off]** Legacy skeletons covered full page loads; route `loading.js` skeletons show only during client-side navigation. A full load streams server HTML instead, so visitors see real content sooner rather than a skeleton.
- **[Trade-off]** A server-capable host is required (D1), which costs more than static hosting.
- **[Risk] The 250-line limit fragments large widgets** (the product builder, about 500 legacy lines; the process flow), and fragmentation could obscure the logic. → Mitigation: split along the legacy script's own comment boundaries (view, zoom, calculator, rail, dock, preloading) into hooks and children inside one feature folder.

## Migration Plan

1. On branch `new`, start from a clean working tree (the uncommitted home-skeleton edits were discarded at the user's request).
2. `git mv` the site into `legacy/`, and move the assets into `public/` with their paths kept.
3. Scaffold Next.js at the root, build page by page, and run the parity check per page as it lands.
4. Deploy to a preview environment, verify the redirects and the 404s, and run the full parity report.
5. Switch DNS or production to the Next app. Rollback means redeploying the last static build from the `legacy/` copy, which still works as a static site because paths are unchanged inside it.
6. After sign-off, delete `legacy/` in a separate commit and update `design/system.md` to reference component paths.

## Open Questions

- Production host (Vercel or a Node VPS). This doesn't change the design as long as it runs `next start`.
- Whether the Strapi instance will serve media from its own domain or a CDN. This only affects `images.remotePatterns` later.

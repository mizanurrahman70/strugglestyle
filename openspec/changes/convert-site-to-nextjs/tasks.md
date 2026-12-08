# Tasks

Applies to every component task from group 5 onward: style it with Tailwind following `styles/TAILWIND.md` (task 3.4). Translate the matching legacy rule block one-for-one with exact values. A task is done only when its parity capture matches legacy.

## 1. Preserve the legacy site and scaffold Next.js

- [x] 1.1 Ask the user to commit or stash the uncommitted work (`js/skeleton.js` home skeleton, `index.html`, `sustainability.html`, `design/system.md`) so it is preserved before files move. Verify `git status` shows no modified tracked files outside `openspec/`.
- [x] 1.2 `git mv` all `*.html`, `products/*.html`, `js/` and `css/` into `legacy/`, keeping relative paths. Verify `npx serve legacy` (or `python -m http.server` in `legacy/` with asset symlinks) renders all 11 legacy pages with images.
- [x] 1.3 Move `images/`, `media/`, `outfits/` and the `products/**` media (`.webp`, `.mp4`) under `public/` with identical sub-paths. Move the Python generators (`make_*.py`, `compose_*.py`, `PROMPTS.md`) and `__pycache__` out of `public/` into `scripts/assets/` (deleting `__pycache__`). Verify `find public -name '*.py'` returns nothing.
- [x] 1.4 Point legacy pages at the moved assets: a `legacy/` static server config, or symlinks `legacy/images -> ../public/images` and so on. Verify a legacy page loads with no 404s in the browser network tab.
- [x] 1.5 Scaffold Next.js (App Router, JavaScript, no `src/`) at the repo root with `package.json`, `next.config.js`, `jsconfig.json` (`@/*` alias), `.gitignore`, `app/layout.js` and a placeholder `app/page.js`. Add Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/postcss`, `postcss.config.mjs`) and `app/globals.css` with `@import "tailwindcss"`, plus `clsx` and `tailwind-merge`. Verify `npm run dev` serves `/` with a test utility class applied, and that `npm run build` succeeds.
- [x] 1.6 Create the empty folder skeleton from design D2 (`components/{layout,ui,shared,home,products,product-builder,manufacturing,about,sustainability,news,quote,loading}`, `hooks/`, `services/`, `data/`, `utils/`, `styles/components/`, `scripts/`). Verify the tree matches D2.

## 2. Code-rule enforcement and parity tooling

- [x] 2.1 Configure ESLint (`eslint-config-next`) with `max-lines: [error, {max: 250}]` and `react/no-multi-comp`, ignoring `data/` and `legacy/`. Add Prettier with `prettier-plugin-tailwindcss` (dev-only) for consistent class order. Verify a throw-away 260-line file makes `npm run lint` fail (then delete it), and that `npx prettier --check .` runs.
- [x] 2.2 Write `scripts/check-lines.mjs` covering `.css`/`.js`/`.jsx` under `app components hooks services utils styles`, and wire it into `npm run lint`. Verify it names an oversized test file and exits non-zero.
- [x] 2.3 Add Playwright as a devDependency and write `scripts/parity/run.mjs`. It serves `legacy/` and the Next app, sets `sessionStorage['ss-intro-seen']='1'`, disables animations, waits for fonts, and captures each route at 375, 768, 1280 and 1440 px, then writes pixel diffs plus an HTML report under `scripts/parity/out/` (git-ignored). Verify it runs against the placeholder home and produces a report.
- [x] 2.4 Add a "Working on the Next.js site" section to `README.md`: the dev, build, lint and `npm run parity -- <route>` commands, plus the folder and 250-line rules from D2/D11. Verify each documented command runs as written.

## 3. Global foundations

- [x] 3.1 Build the chrome, token and breakpoint inventory:
  - diff the `:root`, `#hdr`/`header`, `footer` and `.btn*` blocks across all 11 legacy pages
  - list every distinct `@media` query, every easing curve and every keyframe the legacy CSS uses

  Record the base, the per-page deltas and those lists in `styles/VARIANTS.md`. Verify every page is assigned a header, footer and token variant, and that every legacy media query appears in the list (cross-check with `grep -o '@media[^{]*' legacy/**/*.html | sort -u`).
- [x] 3.2 Write the Tailwind theme in `app/globals.css` per design D3:
  - `@theme` colour, shadow, radius, container, font and easing tokens from the base `:root`
  - one `@custom-variant` per legacy media query, written verbatim
  - `@custom-variant hover (&:hover)`
  - Tailwind theme + utilities only (no Preflight), and `@layer base` with the legacy base rules, plus page-level switches via `html:has(main[data-…])`
  - `@utility wrap` and `@utility rv`, plus the `in` variant, `--d` delays and reduced motion

  Verify `globals.css` is ≤ 250 lines (split into imported files under `styles/` if not), and that a test page using `wrap`, a `Button` and `rv` matches legacy in a parity capture, including at exactly 640 px and 961 px.
- [x] 3.3 Self-host the exact legacy Google Fonts files (Jost, Fraunces, Cormorant Garamond) in `public/fonts/` with generated `styles/fonts-*.css`, and wire them into the `@theme` font stacks per design D8. (`next/font` was tried first and rejected: it used a different Jost build, with a 3.5% glyph diff.) Verify there is no request to `fonts.googleapis.com` in the network tab and that the heading glyphs match legacy in parity.
- [x] 3.4 Write `styles/TAILWIND.md`, the translation guide every section task follows:
  - the legacy variable → token table
  - legacy media query → custom variant
  - when to use a scale value vs an exact `[...]` value
  - text size and leading (never a `text-{size}` preset where legacy sets `line-height` separately)
  - state via `cn()` or `data-*`
  - the `classes.js` convention
  - what may go in `styles/components/*.css`

  Verify that translating one sample legacy rule block with the guide yields a pixel-identical parity capture.
- [x] 3.5 Add the root utilities `utils/cn.js` (`clsx` + `tailwind-merge`, extended with the custom theme tokens so merges don't drop them), `motion.js` (prefers-reduced-motion), `media.js` (Strapi media normalizer), `format.js` (number/currency formatting as legacy `toLocaleString('en-US')`), `query.js` (query-string build/parse) and `dom.js`. Verify each exports pure functions and lints clean.
- [x] 3.6 Add the global hooks `hooks/useReducedMotion.js`, `useInView.js` and `useInterval.js`, and the ui primitives `components/ui/Button.jsx` (variant class map for `primary`, `glass`, `outline` and `sm`, matching the legacy `.btn*` rules), `Img.jsx`, `Eyebrow.jsx` and `icons/*.jsx` (one icon per file: Arrow, Mail, Phone, Pin, WhatsApp, Social icons, Play, Pause, Chevron, Leaf). Verify `npm run lint` passes with one component per file.

## 4. Content data layer (Strapi-shaped, local)

- [x] 4.1 Create `data/settings.js` with the contact email, phone, WhatsApp, address, social links, nav items and default SEO (title, description, theme colour), copied from the legacy footer and head. Add `services/settings.js#getSiteSettings` (with `server-only` and React `cache`). Verify it returns the legacy values.
- [x] 4.2 Create the home data files: hero slides, proof stats, product categories (with gallery fields and a required `clip` on all five, per design D7a; Lingerie uses `media/clips/woven.mp4` marked `placeholder: true`), brands (`BRANDS`), certifications (`CERTS`, keep the "DEMO DATA" note), swatches (`SWATCHES`, keep the SAMPLE note) and the latest-news teasers. Expose them via `services/home.js` and `services/catalog.js`. Verify the item counts and order match the legacy arrays and markup.
- [x] 4.3 Create the products and builder data: lookbook looks, and the denim and woven builder catalogues (garments, fabrics, colours, path patterns, MOQ, lead, `use`, `cm`, rates, initial selection, denim styles). Expose them via `services/products.js#getLookbook` and `#getProductBuilder(slug)`, which returns null for unknown slugs. Verify the woven catalogue deep-equals the legacy `WOVEN` object (one-off script comparison).
- [x] 4.4 Create the manufacturing data (process steps and lanes, factory profiles, partners with countries, capability figures, buyers), the company data (CEO letter, journey, team, locations), the sustainability sections, and the news stories (4 slugs with title, category, date, summary, body and figure). Add the matching services. Verify each page's copy is present, by grepping a few distinctive legacy sentences in `data/`.
- [x] 4.5 Document the data layer in `services/README.md`: the service list, the Strapi collection or single-type each maps to, and the swap procedure (replace the body with `fetchStrapi` plus a normalizer). Verify every exported service is listed.

## 5. Site chrome, global behaviour and route shells

- [x] 5.1 Build `components/layout/Header/`: `SiteHeader` (server), `HeaderShell` (client: scroll > 40 px gives `scrolled`, menu open state, `aria-expanded`, variant by pathname), `MainNav`, `MobileNav`, `Burger` and `Logo`, styled with Tailwind, and with a `classes.js` variant map built from the 3.1 inventory. Verify the header parity on Home (overlay) and Quote (solid), and that the burger toggles at 375 px.
- [x] 5.2 Build `components/layout/Footer/` (`SiteFooter`, `FooterColumn`, `ContactList`, `SocialLinks`) from settings, with variants. Verify the footer parity on Home, About and Products.
- [x] 5.3 Add the `RevealObserver` client component (observes `.rv`, adds `in`, re-scans on pathname change, honours reduced motion) to the root layout. Verify that sections reveal on scroll, and that with reduced motion emulated all content is visible immediately.
- [x] 5.4 Port `js/preloader.js` to `public/scripts/intro.js`: fix the asset paths, add an early return unless `pathname === '/'`, and load it with `next/script` `beforeInteractive`. Add `utils/intro.js` wrapping `window.ssPreloader.hold`. Verify the first visit to `/` shows the zipper with no content flash, reload skips it, `/?intro` forces it, and `/about` never shows it.
- [x] 5.5 Add `app/not-found.js` (styled 404 with links to Products and Home), `app/error.js`, and a reusable `components/shared/SectionBoundary.jsx` (an error boundary that hides an optional section). Verify `/nope` returns 404 with the site chrome, and that a section forced to throw is hidden while the page still renders.
- [x] 5.6 Add `generateMetadata`/`metadata` per route from the settings and page data (title, description, theme colour, favicon). Verify each route's `<title>` and description equal legacy.

## 6. Shared sections (used on more than one page)

- [x] 6.1 Build `shared/PageTitle/` with the per-page variants (About, Sustainability, News, Article). Verify title-band parity on all four.
- [x] 6.2 Build `shared/PoCta/` and `shared/ContentRow/` (text + image, `flip`, `soft`). Verify parity on About, Manufacturing and Sustainability.
- [x] 6.3 Build `shared/ProcessFlow/`. The parent is server; the children are `FlowChart` (client: measured SVG connectors via `useLayoutEffect` + `ResizeObserver`, keeping the "later edges on top" order), `FlowNode`, `FlowLane`, `ChipRail` (mobile), `StepDetail` and `utils.js` (geometry). Express the `css/typography.css` weights as `font-medium`/tracking/leading utilities, put the SVG marker and connector rules in `styles/components/process-flow.css`, and support an `h1`/`h2` heading prop. Verify parity on Home and Manufacturing, that step selection colours the connectors, and that a resize keeps the lines attached.
- [x] 6.4 Build `shared/BrandReach/`: server rows rendered twice for a seamless loop (the copy `aria-hidden`), a `MarketFilter` client bar with the empty state, and `BrandTile`. Verify parity on Home and Manufacturing (buyers), and that filtering a market shows only its logos.
- [x] 6.5 Build `shared/CategoryCarousel/`: `CategoryCarousel` (client: endless loop with the cloned set rendered in JSX, 5/3/1 fit, arrows, swipe, centred/hover active card), `CategoryCard`, `clipLoader.js` (`whenReady` + `attachClipLoader`: 250 ms delay via CSS, 8 s cap, `loadeddata` grace, intro hold for `data-hold`; a plain function rather than a hook, because the carousel controller `useCarousel.js` runs it imperatively) and `utils.js` (`slotOf`, fit math). Put the `ssPulse`/`ssSweep` keyframes in `styles/components/clip-loader.css`. Every card renders its clip from data as a `<video data-category-clip>`, and only the active card plays. Verify:
  - parity on Home and Products, and the card counts at 1280/768/375 px
  - a throttled clip shows the mini loader
  - when the Lingerie card is centred, its clip plays with the play-hint shown
  - at any moment exactly one `<video>` is playing (`[...document.querySelectorAll('[data-category-clip]')].filter(v => !v.paused).length === 1`)
  - a broken clip URL falls back to the still photo

## 7. Home page

- [ ] 7.1 Build `home/Hero/`: `Hero` (server), `HeroSlideshow` (client: 6 s timer, dots, pause/play, hover/focus hold, start after the intro opens), `HeroSlide` (responsive `<picture>`, first slide priority), `HeroDots`, `PlayPause` and `utils.js`. Verify hero parity at all widths, that dot 4 shows Energy, and that the timer pauses on hover.
- [ ] 7.2 Build `home/ProofStats/` (`ProofStats`, `StatItem`, `LeafDecor`). Verify parity.
- [ ] 7.3 Build `home/Certifications/` (server section, `CertMarquee`, `CertTile`) and `home/LatestNews/` (`LatestNews`, reusing `news/PostCard`), each wrapped in `Suspense` with a `loading/CardSkeleton` fallback and `SectionBoundary`. Verify parity, and that a 2 s artificial delay in `getCertifications` streams the rest of the page first.
- [ ] 7.4 Build `home/QuoteBand/` (the `#quote` RFQ band with contact from settings). Port `home/SwatchStudio/` (picker, dye/flip animations, loupe, kit with `localStorage` `ss-kit`, fly-to-kit, `utils.js` for the pinked edge and photo paths), rendered with `hidden` as in legacy. Verify the band's parity, and that removing `hidden` locally makes the studio work like legacy.
- [ ] 7.5 Compose `app/page.js` in legacy order (Hero, ProofStats, SwatchStudio[hidden], ProcessFlow, CategoryCarousel, Certifications, BrandReach, LatestNews, QuoteBand) with the anchors `#about`, `#process`, `#products`, `#certifications` and `#quote`. Verify that the full-page parity at 4 widths passes and `/#certifications` scrolls correctly.

## 8. Products page

- [ ] 8.1 Build `products/Lookbook/`: `Lookbook` (server shell), `LookRing` (client: drag/swipe/arrows, `lbWord`, counter), `LookCard`, `InLookPanel` (pieces, MOQ, style code, a quote link via `utils/query.js`) and `utils.js` (ring angles). Verify parity, that a drag advances one look, and that "Request a quote for this look" opens `/quote?look=…&category=…`.
- [ ] 8.2 Compose `app/products/page.js` (CategoryCarousel + Lookbook in a `Suspense` boundary) and `app/products/loading.js` (`loading/ProductsSkeleton`, ported from the legacy `products` skeleton layout, with the shared shimmer keyframe and reduced-motion rule in `styles/components/skeleton.css`). Verify the full-page parity and the skeleton on throttled client navigation.

## 9. Product look builder (denim, woven)

- [ ] 9.1 Write `product-builder/pricing.js` (`calcPrice`, tiers, small-run, margin, freight) as a pure port, plus `pricing.test.js` (`node --test`) with at least 5 cases captured from `legacy/products/woven.html`. Verify `node --test` passes.
- [ ] 9.2 Write `product-builder/utils.js` (look/swatch path builders, the garment-combination rules, colour carry-over, the warm-cache list) with `node --test` cases for the full-garment replacement, the last-garment rule and colour carry-over. Verify the tests pass.
- [ ] 9.3 Build `product-builder/Showcase/`: `Showcase`, `LookStage` (double-buffered layers with turn/drape/fade), `ViewToggle`, `ZoomControls`, `useZoomPan` (wheel/dblclick/drag with bounds; wheel-down at 100% scrolls the page), `Rail` + `RailFlyout`, `Dock`, `InfoChips` and `SwatchCard`. Verify parity of the showcase and each interaction against legacy.
- [ ] 9.4 Build `product-builder/Panel/` (`GarmentPicker`, `FabricPicker`, `ColourRows`, `LookTitle`) and `product-builder/StyleBar/` (denim only: a radio group with arrow keys and side scroll buttons). Verify the `aria-pressed`/`aria-checked` states and that arrow-key navigation works.
- [ ] 9.5 Build `product-builder/Calculator/` (`CalcForm`, `FieldHint`, `PriceSummary`, `LineItems`, `OrderNow`), driven by `pricing.js`. GSM follows the fabric and MOQ follows the garments until edited, and "Order now" builds the legacy quote query. Verify identical totals to legacy for 3 manual configurations and that the quote hand-off is prefilled.
- [ ] 9.6 Add `ProductBuilder` (the client root holding the selection state via `useBuilderState.js`) and `app/products/[slug]/page.js` with `generateStaticParams` (denim, woven) and `dynamicParams = false`. Verify full-page parity for both slugs, and that `/products/sweater` returns 404.

## 10. Manufacturing page

- [ ] 10.1 Build `manufacturing/MfgIntro/` (the `.mfg` section), `manufacturing/FactoryGlance/` (`FactorySlider` client: two slides, arrows, dots, keyboard paging, stage height locked to the tallest panel; plus a new `components/shared/CountUp.jsx` client component porting the legacy count-up, with a 1.4 s ease-out cubic) and `manufacturing/Partners/` (country filter). Verify parity, the slider keyboard paging, and that count-up honours reduced motion.
- [ ] 10.2 Compose `app/manufacturing/page.js` (ProcessFlow as `h1`, MfgIntro, FactoryGlance, BrandReach buyers, PoCta) and `app/manufacturing/loading.js` (`loading/PageSkeleton`). Verify full-page parity at 4 widths.

## 11. Sustainability and About pages

- [ ] 11.1 Build `sustainability/SeeMore/` (client toggle; "See more"/"See less") and compose `app/sustainability/page.js` (PageTitle with four focus links, five ContentRows with alternating `flip`/`soft`, PoCta, a commitment row that is full-height on desktop). Verify parity, and that each toggle expands and relabels.
- [ ] 11.2 Build `about/CeoLetter/` (client paragraph-by-paragraph scroll reveal and reverse), `about/Journey/`, `about/Team/` (`TeamCard`) and `about/Locations/` (`LocationSwitcher` client + `MapFrame`), and compose `app/about/page.js`. Verify parity, the letter's reveal on scroll down and up, and the office switch.

## 12. News and article pages

- [ ] 12.1 Build `news/PostCard/` and `news/PostGrid/`, and compose `app/news/page.js` (PageTitle + grid; cards link to `/news/<slug>`). Verify parity at 4 widths and the link targets.
- [ ] 12.2 Build `news/StoryArticle/` (`StoryFigure`, `StoryCopy`, `StoryBack`) and `app/news/[slug]/page.js` with `generateStaticParams`, `generateMetadata`, and `notFound()` for unknown slugs, plus `app/news/[slug]/not-found.js` using the legacy story-not-found message. Verify all four stories against `legacy/article.html?story=<slug>` in parity, and that `/news/x` returns 404 with the legacy message.

## 13. Quote page

- [ ] 13.1 Write `quote/utils.js` (`readPrefill(searchParams)`, `summaryRows`, `validate`, `buildMailto`) with `node --test` cases. Cover the prefill mapping, the shipping first-word match, the category detection, the validation rules, and that the mailto subject and body match the legacy format for a fixed input. Verify the tests pass.
- [ ] 13.2 Add `services/quote.js#submitQuote` (the email hand-off today) and build `quote/QuoteForm/` (`QuoteForm` client root, `ProductFields`, `OrderFields`, `ContactFields`, `CategoryChips`, `FileDrop`, `FieldError`, `SentState`). Verify that the inline errors and focus behave as in legacy, that drop listing works, and that submit opens the mailto and shows the sent panel.
- [ ] 13.3 Build `quote/QuoteSide/` (`SelectionCard`, rendering values as text only; `NextSteps`; `ContactCard` from settings), and compose `app/quote/page.js`. The prefill reads `searchParams` on the server and passes it to the client form, so there is no client-only flash. Verify parity, and that `?look=<img onerror=alert(1)>` renders as literal text.

## 14. Routing, redirects and integration verification

- [ ] 14.1 Add `redirects()` in `next.config.js` for every legacy URL (`/index.html` → `/`, each page `.html`, `/products/{denim,woven}.html`, `/article.html?story=:s` → `/news/:s`), all permanent. Verify with `curl -sI` that each returns 308/301 to the correct location, and that `/index.html#quote` lands on the quote band in a browser.
- [ ] 14.2 Run the full parity report (every route × 4 widths, plus the scripted interaction states: open menu, flow step 3, filtered market, rotated lookbook, configured builder, quote errors and sent state). Verify zero unexplained diffs. Record any accepted anti-aliasing-only diffs in the report.
- [ ] 14.3 Run `npm run build` and inspect the route output and client bundle sizes. Verify all routes are static (○/●), that static sections (PageTitle, ContentRow, PoCta, Footer) add no client JS, and that `npm run lint` (ESLint max-lines, no-multi-comp, and check-lines) passes. Verify too that the repo has no `*.module.css`, and that every rule in `styles/components/*.css` is a keyframe, pseudo-element, complex selector or SVG rule allowed by `styles/TAILWIND.md`.
- [ ] 14.4 Lighthouse (mobile) on `/`, `/products` and `/products/woven` for both legacy and Next. Verify the Next performance score is ≥ legacy, and that there is no CLS regression.
- [ ] 14.5 Update `design/system.md` to reference the component paths, the Tailwind theme tokens and custom variants (link `styles/TAILWIND.md`) instead of `*.html` line numbers and raw CSS variables. Note the category-card video change, and to note the loading/Suspense mapping. Verify no `*.html:<line>` references remain.

## Workflow follow-up

- Deploy to a preview environment, re-run 14.1–14.2 against it, then switch production.
- After parity sign-off, delete `legacy/` in a separate commit.
- Archive this change, then start a follow-up change for Strapi integration (`services/*` → Strapi REST, `images.remotePatterns`, ISR `revalidate`, quote submission to Strapi).

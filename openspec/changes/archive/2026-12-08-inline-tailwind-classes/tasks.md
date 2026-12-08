# Tasks

## 1. Pilot

- [x] 1.1 Inline `components/news/PostCard` classes into `PostCard.jsx` and delete `classes.js` and `newsClasses.js`. Verify: `npx eslint components/news` and `npx next build` pass.
- [x] 1.2 Review the pilot in the browser (Home "Latest" cards and the News page grid, hover and touch). Verify: the owner confirms it looks the same.

## 2. Rollout (one folder per task; after each, no `classes*.js` remains in it)

- [x] 2.1 Convert `components/news/StoryArticle`, `components/home/*` (Hero, QuoteBand, Certifications, ProofStats, SwatchStudio). Verify: lint and build pass; home parity.
- [x] 2.2 Convert `components/about/*` and `components/sustainability/FocusLinks`. Verify: lint and build pass; about parity.
- [x] 2.3 (except ProcessFlow, see 2.7) Convert `components/manufacturing/*` and `components/shared/*` (ProcessFlow, PoCta, CategoryCarousel, ContentRow, BrandReach, PageTitle). Verify: lint and build pass; manufacturing parity.
- [x] 2.4 Convert `components/product-builder/*` and `components/products/Lookbook`. Verify: lint and build pass; products parity.
- [x] 2.5 (except Button, see 2.7) Convert `components/quote/*`, `components/loading`, `components/ui/Button`. Verify: lint and build pass; quote parity.
- [x] 2.6 Convert `components/layout/Header` (both class files) and `components/layout/Footer`. Verify: lint and build pass; header and menu work on desktop and phone.

- [x] 2.7 Decide how to inline the variant maps that are passed down as a `classes` prop or shared across files: Button (`variants`/`sizes`/`transition`), PageTitle, SiteFooter, ProcessFlow/ProcessWidget (`mode`), Header (5 skins). Verify: owner picks an approach; then no `classes*.js` remains.

## 3. Final check

- [x] 3.1 Run `find components -name 'classes*.js'` and `npm run lint`, `npm test`, `npm run build`, `npm run parity`. Verify: no classes files, all commands pass.

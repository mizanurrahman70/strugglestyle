# Proposal

## Why

The Struggle Style site is 11 hand-written HTML pages (~8,600 lines). Each page carries its own inline `<style>` and `<script>`, and duplicates the header and footer. Content such as brands, certifications, swatches, outfit catalogues and news stories is hard-coded in page scripts. That makes the site hard to maintain and impossible to connect to a CMS. Converting it to a Next.js App Router project, with small single-purpose components and a data layer shaped for Strapi, prepares the site for the planned Strapi backend. The design must not change.

## What Changes

- Replace the static HTML site with a Next.js (App Router, JavaScript) application at the repository root.
- Move the current site (`*.html`, `js/`, `css/`, `products/*.html`) into `legacy/` unchanged, as the visual and behavioral reference until parity is signed off. Media assets move to `public/` with the same relative paths.
- Rebuild every page with pixel-identical markup, CSS and interactions:
  - Pages: Home, Products, Denim and Woven product pages, Manufacturing, Sustainability, About, News, Article, Quote.
  - Every page section becomes its own component.
- Style the whole site with **Tailwind CSS**. The legacy design values (colours, fonts, radii, shadows, spacing, breakpoints, easing curves) become the Tailwind theme, and each component's legacy CSS is translated into utilities with exact values, so the result still looks 100% the same. The few rules utilities cannot express (keyframes, decorative pseudo-elements) live in small feature stylesheets inside Tailwind's component layer.
- Give every card in the "Offering a diverse range of products" category carousel (Home and Products) a video, using only existing clips. Lingerie, which has no clip today, uses `media/clips/woven.mp4` as a placeholder until its own clip exists. Playback stays as today: only the centred or hovered card plays. This is the one intentional behaviour difference from the legacy site.
- Make the shared header, mobile menu, footer and quote CTA one component each, replacing the copies in each page.
- Read all page content through a data service layer (`services/`) backed by local data files shaped like Strapi responses. Strapi itself is **not** implemented in this change; the service functions are the only place that will change when it arrives.
- Use Server Components by default. Client Components are limited to the interactive leaf parts: slideshow, carousels, marquee filters, lookbook ring, builders, calculator, quote form, menus and reveal animations.
- Replace the hand-rolled skeleton scripts with `loading.js` and `<Suspense>` fallbacks that look the same as today's skeletons. Keep the zipper intro preloader, clip loaders and reduced-motion behavior.
- Change URLs to clean routes:
  - `index.html` → `/`
  - `products/denim.html` → `/products/denim`
  - `article.html?story=slug` → `/news/[slug]`

  Old `.html` URLs permanently redirect to the new routes. **BREAKING** for any hard-coded external links, which the redirects mitigate.
- Enforce code-structure rules:
  - No source file over 250 lines.
  - One component per file.
  - Related sub-components grouped in a feature folder under their parent.
  - Global helpers in root `utils/`; feature-only helpers in that feature folder's own `utils.js`.
- Out of scope:
  - Strapi integration code.
  - New pages for sweater, lingerie and knit. Their links resolve to the styled not-found page, as they 404 today.
  - The commented-out home sections. The hidden swatch studio stays hidden.
  - Any visual redesign.

## Capabilities

### New Capabilities
- `site-routing`: Page routes, clean URLs, redirects from legacy `.html` URLs, query-string handoff between builders and the quote page, and not-found handling.
- `design-parity`: The rendered pages match the legacy site exactly: layout, typography, colors, responsive breakpoints, animations, reduced-motion behavior and every interactive widget. The single approved difference is a video on every category card.
- `content-data-layer`: All page content comes from async service functions returning Strapi-shaped data from local files, so Strapi can replace the source without component changes.
- `loading-experience`: The intro preloader, route-level loading skeletons, Suspense boundaries for data-driven sections, and clip/media loading states.
- `quote-request`: The quotation form: prefill from builder and lookbook links, validation, file list, selection summary and the email hand-off.
- `product-look-builder`: The denim and woven product pages: style bar, look composition, swatch/colour selection, price calculator and the hand-off to the quote page.
- `frontend-architecture`: Source organization rules: component separation, file size limit, folder and utility placement, the server/client component boundary, and Tailwind as the styling system.

### Modified Capabilities
<!-- None: the project has no existing specs. -->

## Impact

- **Code**: All current HTML/JS/CSS is superseded and moved to `legacy/`. New `app/`, `components/`, `services/`, `data/`, `utils/`, `styles/` and `public/` trees. The uncommitted home-hero skeleton edits were discarded, so Home keeps no route skeleton, as in the committed site.
- **Dependencies**: `next`, `react` and `react-dom`; `tailwindcss` with `@tailwindcss/postcss`; `clsx` and `tailwind-merge` for composing classes; ESLint with the Next config. No component kit is added, and Tailwind's defaults are overridden wherever they differ from the legacy design.
- **Hosting**: The site now needs a Node/Next-capable host or static export. Static export (`output: 'export'`) is possible because nothing needs a server at request time yet.
- **Assets**: `images/`, `media/`, `outfits/` and `products/**/*.webp|mp4` move under `public/` with the same paths. Python asset scripts (`make_*.py`, `compose_*.py`) move to `scripts/assets/` and stay out of `public/`.
- **Docs**: `design/system.md` must be updated to point at component files instead of `*.html` line numbers.

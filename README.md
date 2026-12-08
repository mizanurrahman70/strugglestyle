# Struggle Style website

## Working on the Next.js site

The site is a Next.js (App Router, JavaScript) app styled with Tailwind CSS. The original static site lives in `legacy/` as the visual reference until the conversion is signed off. Every page must look exactly like its legacy counterpart.

### Commands

| Command                     | What it does                                                               |
| --------------------------- | -------------------------------------------------------------------------- |
| `npm run dev`               | Start the dev server at http://localhost:3000                              |
| `npm run build`             | Production build                                                           |
| `npm start`                 | Serve the production build at http://localhost:3000                        |
| `npm run lint`              | ESLint (250-line limit, one component per file) and the line check for CSS |
| `npx prettier --write .`    | Format code and sort Tailwind classes                                      |
| `npm run parity -- <route>` | Screenshot-compare routes against `legacy/` (needs `npm start` running)    |

Parity options:

- `--widths 375,1440` picks the viewport widths. The default is 375, 768, 1280 and 1440.
- `--next <url>` points at another Next server.
- With no route, every route is compared.

The report is written to `scripts/parity/out/report.html`. A route passes when under 0.1% of pixels differ.

```bash
npm run build && npm start        # in one terminal
npm run parity -- / /about        # in another
```

The first parity run needs the browser: `npx playwright install chromium`.

### Where code goes

```
app/          routes only: compose sections in page order, fetch data, metadata
components/   one folder per feature; one component per file
  layout/     header, footer (site chrome)
  ui/         small shared primitives (Button, Img, icons)
  shared/     sections used on more than one page
  <page>/     sections used by one page (home/, about/, quote/ ...)
hooks/        hooks used by more than one feature
services/     the only way components get content (Strapi-ready, see services/README.md)
data/         local content in Strapi's shape
utils/        helpers used by more than one feature
styles/       Tailwind guide and the few component-layer stylesheets
public/       images, clips and other served media
scripts/      lint and parity tooling; scripts/assets holds the media generators
legacy/       the original static site (reference only)
```

Rules (enforced by `npm run lint`):

- **250 lines max** per hand-written file (`data/` is exempt).
- **One component per file.** Related small components go in their parent's feature folder, for example `components/home/Hero/HeroDots.jsx`.
- **Utilities by scope.** A helper used by one feature goes in that feature folder's `utils.js`. Once a second feature needs it, it moves to root `utils/`.
- **Server Components by default.** Add `'use client'` only to the smallest interactive part.
- **Tailwind for styling**, using the theme tokens. A stylesheet in `styles/components/` only holds what utilities can't express (keyframes, pseudo-element art).

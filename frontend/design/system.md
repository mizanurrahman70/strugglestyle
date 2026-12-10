# Design System: Struggle Style Inc.
_Checked against `sustainability.html` on 2026-12-03._

## Files and typography
- Sustainability page: `sustainability.html`; inline CSS and JavaScript.
- Interior pages, including `news.html` and `article.html`, keep page-specific CSS inline.
- `article.html` uses static story templates selected by the `story` query parameter.
- Google Fonts loads Jost 400–900. Headings and body use the Futura/Century Gothic/Jost system stack.
- News and article pages additionally load Fraunces for the brand wordmark.

## Visual tokens
- Palette: `--green-900` `#1E1915`, `--green-800` `#2B241C`, `--green-700` `#8C6B27`, `--green-600` `#9A7530`, `--green-100` `#F4EBD8`, `--leaf` `#D4AF5F`, `--soft` `#F5F0E6`, `--text` `#211C16`, `--muted` `#6B6357`, `--border` `#ECE4D4`.
- Container: `.wrap`, max-width `1280px`, 32px side padding (16px on phones).
- Sections use 112px vertical padding by default and 80px on phones.
- Interior title bands use `.page-title` with `100px 0 64px` desktop padding and `88px 0 48px` on phones.
- Common radii: 28px large, 20px standard, 14px small. Buttons are rounded pills.

## Components and motion
- Buttons: `.btn`, `.btn-primary`, `.btn-glass`, `.btn-sm`.
- Sustainability content rows use `.row-grid` (two columns, 72px gap), alternating image sides, and a 4:3 rounded image.
- “See more” content uses `.more` and `.more-btn`; facts use `.checks`.
- Reveal uses `.rv` / `.rv.in` with `--d` delays; reduced-motion disables transitions and reveals content immediately.

## Sustainability section map
| Order | Selector | Content | Pattern |
|---|---|---|---|
| 1 | `.page-title` | Page introduction and four focus links | Centered heading and link grid |
| 2 | `.row[aria-labelledby="commit-title"]` | Environmental commitment | Text and image |
| 3 | `#impact` | Environmental impact reduction | Alternating text and image |
| 4 | `#emission` | Lowering emissions | Text and image |
| 5 | `#waste` | Minimizing waste | Alternating text and image |
| 6 | `#efficiency` | Resource efficiency | Text and image |
| 7 | `.po-cta` | Responsible-order contact | Dark call-to-action panel |

## Current viewport treatment
- The commitment row uses a desktop minimum height of `100vh`/`100svh` minus the 85px fixed header and centers its existing content. Smaller stacked layouts remain content-sized.

## News and article section map
| Order | Page / selector | Content | Pattern |
|---|---|---|---|
| 1 | `news.html:808` `.page-title` (styles: `news.html:758–765`) | News introduction | Centered title band, lead and gold rule |
| 2 | `news.html:817` `#news` (grid: `news.html:484`) | Four story teasers | Four-column image cards; two columns at tablet and one on phones |
| 3 | `article.html:163` `.page-title` (styles: `article.html:60–67`) | Story title, category, date and summary | Shared title band |
| 4 | `article.html:172` `.story-section` (grid: `article.html:69`) | Selected article | Image and caption alongside a narrow reading column; stacks on phones |

## News components and routing
- `.post` / `.posts`: the existing news-card component and responsive grid.
- `.story-grid`, `.story-figure`, `.story-copy`: editorial detail layout with captioned photography.
- News cards route to `article.html?story=<slug>`; known stories are `denim-finishing`, `cotton-choices`, `buyer-guide` and `quality-checks`.
- `.story-back`: text link returning to the News page.

## Admin sign-in page (Next.js app, `app/login/page.js`)
- Not part of the public site map: reached only by typing `/login`, noindex, no link anywhere.
- Layout: the header is fixed, so `main` starts below it (`pt-[85px]`, `72px` on phones). Two columns (`1.05fr 1fr`); stacks at `lt-900`. Tailwind here has no `md`/`lg`: use the custom max-width variants in `styles/variants.css`.
- Left: the site's own sewing-line photo (`images/sew-line.jpg`, same alt text as the Manufacturing page) with a plain small-caps caption.
- Right: `bg-soft` paper, small-caps label (`ADMIN`, `text-green-700`), `font-display` (Fraunces) heading, underlined inputs (no boxes, no card), and the gold pill button used by the header "Get a Quote" (`linear-gradient(180deg,#D6B262,#C49B45)` + `ArrowRightIcon`).
- Error text is the one colour outside the palette (`#b3261e`), because the theme removes Tailwind's red.

## Redesign later
- The existing news teaser grid uses four equal cards, rounded image/card corners, tinted pill tags and hover lift (`news.html` `.posts` / `.post`; also `index.html` `.news-grid` / `.news-card`). Retained here to match the established component; consider revisiting under anti-AI rules 9, 16, 24 and 36.

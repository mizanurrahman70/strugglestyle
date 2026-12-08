# Legacy style variants inventory

Source of truth for task 3.1 (design D3/D4). It was generated from the inline `<style>` blocks of the 10 legacy pages in `legacy/` (`article.html` serves all four stories), plus the CSS injected by `legacy/js/*.js`. Whenever a shared component looks different on one page, the reason is listed here.

## Page assignments

| Page (route)                     | Tokens                  | Header                           | Footer        | Buttons           | Base           |
| -------------------------------- | ----------------------- | -------------------------------- | ------------- | ----------------- | -------------- |
| Home `/`                         | gold                    | **overlay + scrim**              | home          | home              | home           |
| Products `/products`             | gold                    | overlay, `z-index:100`           | products      | products          | products       |
| Manufacturing `/manufacturing`   | gold, `--header-h`      | **overlay (base)**               | **base**      | manufacturing     | **base**       |
| Sustainability `/sustainability` | gold, no `--white`      | overlay + scrim (sustainability) | sustain/about | **sustain/about** | sustainability |
| About `/about`                   | gold, no `--white`      | overlay + scrim (about)          | sustain/about | sustain/about     | about          |
| News `/news`                     | gold                    | overlay (base)                   | base          | news              | base           |
| Article `/news/<slug>`           | gold, no `--bg`/shadows | **article**                      | article       | article           | article        |
| Quote `/quote`                   | gold                    | overlay (base)                   | base          | quote             | base           |
| Denim `/products/denim`          | **green (product)**     | **product (solid, blurred)**     | product       | product           | product        |
| Woven `/products/woven`          | **green (product)**     | product                          | product       | product           | product        |

**Bold** marks the base or a substantially different variant. The rest are small deltas; the appendix lists them exactly.

## Tokens

Base (`index`, `products`, `news`, `quote`; the others differ as noted):

| Legacy variable             | Value                                                               | Tailwind token (planned)                        |
| --------------------------- | ------------------------------------------------------------------- | ----------------------------------------------- |
| `--green-900`               | `#1E1915`                                                           | `green-900`                                     |
| `--green-800`               | `#2B241C`                                                           | `green-800`                                     |
| `--green-700`               | `#8C6B27`                                                           | `green-700`                                     |
| `--green-600`               | `#9A7530`                                                           | `green-600`                                     |
| `--green-100`               | `#F4EBD8`                                                           | `green-100`                                     |
| `--leaf`                    | `#D4AF5F`                                                           | `leaf`                                          |
| `--orange`                  | `#C9A24D`                                                           | `orange`                                        |
| `--soft`                    | `#F5F0E6`                                                           | `soft`                                          |
| `--text`                    | `#211C16`                                                           | `text`                                          |
| `--muted`                   | `#6B6357`                                                           | `muted`                                         |
| `--border`                  | `#ECE4D4`                                                           | `border`                                        |
| `--bg`, `--white`           | `#FFFFFF`                                                           | `white`                                         |
| `--shadow`                  | `0 1px 2px rgba(33,28,22,.04),0 8px 24px -12px rgba(33,28,22,.12)`  | `shadow-card`                                   |
| `--shadow-lg`               | `0 2px 4px rgba(33,28,22,.04),0 24px 48px -20px rgba(33,28,22,.25)` | `shadow-lg`                                     |
| `--r-lg` / `--r` / `--r-sm` | `28px` / `20px` / `14px`                                            | `rounded-big` / `rounded-std` / `rounded-small` |
| `--max`                     | `1280px`                                                            | `max-w-site`                                    |
| `--head`, `--body`          | `Futura,"Futura PT","Century Gothic","Jost",system-ui,sans-serif`   | `font-head`, `font-body`                        |
| `--ease`                    | `cubic-bezier(.2,.7,.2,1)`                                          | `ease-site`                                     |

### Product pages: green palette (denim, woven)

The two product pages carry an older **green** brand palette. It is visible on screen: a green logo, a green "Get a Quote" button and green accents. A 1:1 conversion keeps it, as a token override on those pages' `<main>`/body:

| Variable                                       | Base                       | Product pages                                                                   |
| ---------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------- |
| `--green-900`                                  | `#1E1915`                  | `#0C2A1B`                                                                       |
| `--green-800`                                  | `#2B241C`                  | `#11402A`                                                                       |
| `--green-700`                                  | `#8C6B27`                  | `#1A7F4B`                                                                       |
| `--green-600`                                  | `#9A7530`                  | `#1F9457`                                                                       |
| `--green-100`                                  | `#F4EBD8`                  | `#DEF5E7`                                                                       |
| `--leaf`                                       | `#D4AF5F`                  | `#3DDC84`                                                                       |
| `--orange`                                     | `#C9A24D`                  | `#F5A00F`                                                                       |
| `--text`                                       | `#211C16`                  | `#0F1F17`                                                                       |
| `--muted`                                      | `#6B6357`                  | `#55665C`                                                                       |
| `--border`                                     | `#ECE4D4`                  | `#DCEBE1`                                                                       |
| `--ease`                                       | `cubic-bezier(.2,.7,.2,1)` | `cubic-bezier(.23,1,.32,1)`                                                     |
| _(new)_ `--line` `--studio` `--spring` `--hdr` | n/a                        | `#E4E7E5`, `#F3F2EF`, `cubic-bezier(.34,1.56,.64,1)`, `84px` (`72px` at ≤760px) |
| `--max`, `--r*`, `--soft`, `--shadow*`         | defined                    | **not defined** (rules there use literal values)                                |

Other token deltas:

- Manufacturing adds `--header-h: 85px` (`73px` at ≤640px).
- Article has no `--bg`, `--shadow` or `--shadow-lg`.
- Sustainability, About and Article have no `--white`.

## Header variants (summary)

- **Base** (Manufacturing, News, Quote): fixed and transparent over the dark page top, with a white bottom hairline (`rgba(255,255,255,.14)`), `z-index:50` and 84px height. The gold logo uses its on-dark variant, links are white, and the CTA is `--leaf`. After 40px of scroll (`scrolled`) or with the menu `open`, it switches to the light logo, `green-800` links, a gradient gold CTA and a `green-100` burger. Below 1100px, the nav and CTA give way to the burger.
- **Home**: base plus a dark top scrim (`header::before`, gradient `rgba(0,0,0,.55)→transparent`, inset `0 0 -40px`) that fades out when scrolled or open. Links get `text-shadow` until scrolled.
- **Products**: base with `z-index:100`.
- **Sustainability / About**: the scrim as on Home, plus their own trimmed rule set (no `sew` hover animation on the logo, a mobile menu with a translucent `rgba(252,250,245,.97)` panel, `aria-current="page"` underline). About differs slightly from Sustainability; see the appendix.
- **Article**: a smaller, separate header rule set (19 rules); see the appendix.
- **Product pages**: a different header. It is solid (`rgba(251,252,248,.92)` with `backdrop-filter: blur(16px) saturate(1.4)`), has a `--border` bottom line, height `var(--hdr)`, a `60px` logo (`50px` at ≤640px), and a green logo colour.

## Footer, button and base variants

- **Footer**: the base is Manufacturing, News and Quote. Home and Products differ by 1–2 rules. Sustainability and About drop 6 rules. Article and the product pages use their own sets.
- **Buttons**: 8 raw variants, but most of the difference is **section-scoped** button rules (`.po-cta-box .btn`, `.po-nav .btn`, `.inlook .btn`, `.viewer-info .btn`, `.q-submit .btn`) that exist only on pages containing those sections. They belong to those section components, not to `ui/Button`. Genuine `ui/Button` variants: the base set (`.btn`, `.btn-primary`, `.btn-glass`, `.btn-outline`, `.btn-white`, `.btn-sm` with hovers), a trimmed set on Article, and the product-page set (green tokens). The header CTA styling (`header .nav > .btn`) belongs to the header.
- **Base** (`*`, `html`, `body`, headings, `.wrap`, `.rv`, `.sr-only` and so on):
  - **Heading weight differs.** `h1–h4` are `font-weight:600` on Manufacturing, News and Quote (and Article). On Home, Products, Sustainability and About, `h1–h5` are `font-weight:500`. Everything else in the heading rule is identical (`letter-spacing:-.025em`, `line-height:1.1`, `--head` font, `--text` colour).
  - Products adds `scroll-snap-type:y proximity` on `html` at ≥1181px.
  - Sustainability and About use `img{display:block}` (without `video`), and add a print rule.
  - About adds `section[aria-labelledby="ceo-title"]` top padding (72px, 56px on phones), which belongs to the CEO section.
  - The product pages use a compact base: `body` font `400 14px/1.55`, no `section` padding, no `.rv`, `.lead` or `.sr-only`, and `.wrap` padding drops to 16px at ≤760px (≤640px elsewhere).
  - Base (Manufacturing, News, Quote): `html{scroll-behavior:smooth;scroll-padding-top:84px}`, `html,body{overflow-x:clip}`, `section{padding:112px 0}` (`80px` at ≤640px), `.wrap{max-width:var(--max);padding:0 32px}` (16px at ≤640px), `.rv` 24px rise over `.8s var(--ease)` with `--d` delay, and the reduced-motion kill switch.

## Media queries in use → Tailwind custom variants

Legacy `max-width` queries are inclusive. Tailwind's built-in `max-*` variants are exclusive (`width < N`), so each query below becomes its own `@custom-variant`, written verbatim:

| Legacy query                                                        | Pages                                                              | Variant name                               |
| ------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------ |
| `(max-width:1180px)`                                                | index, manufacturing, news, products, quote                        | `lt-1180`                                  |
| `(max-width:1100px)`                                                | all                                                                | `lt-1100`                                  |
| `(max-width:1024px)`                                                | quote                                                              | `lt-1024`                                  |
| `(max-width:1000px)`                                                | index                                                              | `lt-1000`                                  |
| `(max-width:960px)`                                                 | index, about, manufacturing, news, products, quote, sustainability | `lt-960`                                   |
| `(max-width:900px)`                                                 | skeleton.js                                                        | `lt-900`                                   |
| `(max-width:800px)`                                                 | article                                                            | `lt-800`                                   |
| `(max-width:760px)`                                                 | index, manufacturing, product pages                                | `lt-760`                                   |
| `(max-width:640px)`                                                 | all                                                                | `phone`                                    |
| `(max-width:560px)`                                                 | index                                                              | `lt-560`                                   |
| `(min-width:1101px)`                                                | index, manufacturing                                               | `gt-1100`                                  |
| `(min-width:1181px)`                                                | products                                                           | `gt-1180`                                  |
| `(min-width:961px)`                                                 | sustainability                                                     | `gt-960`                                   |
| `(min-width:761px)`                                                 | denim                                                              | `gt-760`                                   |
| `(max-height:760px)`                                                | index                                                              | `short-760`                                |
| `(min-width:641px) and (max-height:760px)`                          | index, products                                                    | `tablet-short`                             |
| `(min-width:1181px) and (max-height:700px)`                         | products                                                           | `wide-short-700`                           |
| `(min-width:1181px) and (max-height:820px)`                         | products                                                           | `wide-short-820`                           |
| `(min-width:1200px) and (min-height:760px) and (max-height:1100px)` | about, manufacturing, sustainability                               | `desk-tall`                                |
| `(min-width:1200px) and (min-height:901px) and (max-height:1100px)` | manufacturing                                                      | `desk-taller`                              |
| `(hover:hover) and (min-width:1001px)`                              | index, news                                                        | `hover-desk`                               |
| `(hover:hover) and (min-width:1001px) and (max-height:800px)`       | index, news                                                        | `hover-desk-short`                         |
| `(hover:none)`                                                      | index, manufacturing, news, products, quote                        | `touch`                                    |
| `(prefers-reduced-motion:reduce)`                                   | all                                                                | Tailwind `motion-reduce` (identical query) |
| `print`                                                             | about, sustainability                                              | Tailwind `print` (identical query)         |

## Easing curves → theme tokens

| Curve                          | Used by                                                                 | Token                        |
| ------------------------------ | ----------------------------------------------------------------------- | ---------------------------- |
| `cubic-bezier(.2,.7,.2,1)`     | all non-product pages (`--ease`)                                        | `ease-site`                  |
| `cubic-bezier(.34,1.56,.64,1)` | index, manufacturing, news, products, quote, product pages (`--spring`) | `ease-spring`                |
| `cubic-bezier(.45,0,.25,1)`    | index, products (carousel)                                              | `ease-carousel`              |
| `cubic-bezier(.2,.6,.3,1)`     | index, products                                                         | `ease-glide`                 |
| `cubic-bezier(.23,1,.32,1)`    | product pages (`--ease` there), outfit builder                          | `ease-out-soft`              |
| `cubic-bezier(.77,0,.175,1)`   | preloader.js (zipper slide)                                             | kept inside the intro script |

## Keyframes → `styles/components/*.css`

| Keyframe                          | Pages                                       | Goes to                                                                           |
| --------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------- |
| `mq`, `mqIn`                      | index, manufacturing, news, products, quote | `marquee.css`                                                                     |
| `pop`, `nudge`, `pieceIn`, `wall` | index, manufacturing, news, products, quote | `lookbook.css` / the owning feature                                               |
| `poFlow`, `poUp`, `poZoom`        | index, manufacturing                        | `process-flow.css`                                                                |
| `swDeal`                          | index (swatch studio)                       | `swatch-studio.css`                                                               |
| `sew`                             | most pages (logo thread on hover)           | `logo.css`                                                                        |
| `glIn`                            | manufacturing                               | `factory-glance.css`                                                              |
| `ceoIn`                           | about                                       | `ceo-letter.css`                                                                  |
| `drape`, `flip`, `flyIn`, `spin`  | product pages                               | `product-builder.css`                                                             |
| `ssPulse`, `ssSweep`              | clip-loader.js                              | `clip-loader.css`                                                                 |
| `sk`                              | skeleton.js                                 | `skeleton.css`                                                                    |
| `plPulse`, `plWiggle`             | preloader.js                                | stay inside `public/scripts/intro.js` (it injects its own CSS before first paint) |

## Known legacy defects and decisions

- `manufacturing.html` references `images/heros/shipping.jpg`, which was deleted in an earlier commit. **Decision (user):** the Next site uses `images/heros/shipping.png` there.
- 12 brand logos were hot-linked from the live site (`https://www.strugglestyle.net/images/license/img1–12.png`). **Decision (user):** they are downloaded to `public/images/brands/` (`hm`, `la-senza`, `etam`, `gisela`, `ica`, `womensecret`, `hema`, `sielei`, `tencate`, `triumph`, `us-polo-assn` (JPEG), `diesel`), so they keep working after the new site replaces the live one.

## Appendix: exact rule differences (generated from legacy CSS)

Each block lists the rules a page group adds (`+`) or drops (`-`) relative to the base group. Declarations inside each rule are sorted alphabetically here, not in source order: check the legacy source for order-sensitive pairs (for example `.rv` sets `transition` and then `transition-delay`).
Media-scoped rules are prefixed with their `@media` condition. Base for every component: Manufacturing, News and Quote.

### Header

Base rules (42), shared by: manufacturing.html, news.html, quote.html

```css
@media (max-width: 1100px) .burger {
  display: block;
}
@media (max-width: 1100px) .mnav .btn {
  border: 0;
  font-size: 15px;
  margin-top: 18px;
  width: 100%;
}
@media (max-width: 1100px) .mnav a {
  border-bottom: 1px solid var(--border);
  display: block;
  font-family: var(--head);
  font-size: 22px;
  font-weight: 600;
  padding: 14px 0;
}
@media (max-width: 1100px) .mnav.open {
  border-top: 1px solid var(--border);
  display: block;
  padding: 8px 32px 24px;
}
@media (max-width: 1100px) .nav ul, .nav .btn {
  display: none;
}
@media (max-width: 640px) .nav {
  height: 72px;
}
@media (max-width: 640px) header .logo-img {
  height: 52px;
}
.burger span {
  background: var(--text);
  border-radius: 2px;
  display: block;
  height: 2px;
  margin: 4px auto;
  width: 18px;
}
.burger {
  background: #fff;
  border-radius: 50%;
  border: 0;
  display: none;
  flex: none;
  height: 46px;
  width: 46px;
}
.logo-img.on-dark {
  display: none;
}
.logo-img {
  display: block;
  height: 46px;
  width: auto;
}
.logo:hover .wm .thread path {
  animation: sew 1.2s linear infinite;
}
.logo {
  align-items: center;
  color: #8c6b27;
  display: inline-flex;
  line-height: 1;
}
.mnav {
  display: none;
}
.nav ul a::after {
  background: var(--orange);
  border-radius: 2px;
  bottom: 4px;
  content: '';
  height: 2px;
  left: 16px;
  position: absolute;
  right: 16px;
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 0.3s var(--ease);
}
.nav ul a:hover::after,
.nav ul a:focus-visible::after {
  transform: scaleX(1);
}
.nav ul a {
  color: var(--green-800);
  display: block;
  font-size: 15px;
  font-weight: 500;
  padding: 10px 16px;
  position: relative;
  transition: color 0.25s;
}
.nav ul {
  display: flex;
  gap: 4px;
  list-style: none;
}
.nav {
  align-items: center;
  display: flex;
  gap: 24px;
  height: 84px;
  justify-content: space-between;
}
footer .logo-img {
  height: 64px;
  width: auto;
}
header .burger span {
  background: #fff;
}
header .burger {
  background: rgba(255, 255, 255, 0.18);
}
header .logo,
footer .logo {
  color: #d4af5f;
}
header .logo-img.on-dark {
  display: block;
}
header .logo-img.on-dark {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45)) drop-shadow(0 2px 10px rgba(0, 0, 0, 0.3));
}
header .logo-img.on-light {
  display: none;
}
header .logo-img {
  height: 64px;
  width: auto;
}
header .nav > .btn:hover {
  background: #f0d9a0;
}
header .nav > .btn {
  background: var(--leaf);
  color: var(--green-900);
}
header .nav ul a {
  color: #fff;
  transition: color 0.35s;
}
header .wm {
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.35);
}
header.scrolled .burger span,
header.open .burger span {
  background: var(--text);
}
header.scrolled .burger,
header.open .burger {
  background: var(--green-100);
}
header.scrolled .logo,
header.open .logo {
  color: #8c6b27;
}
header.scrolled .logo-img.on-dark,
header.open .logo-img.on-dark {
  display: none;
}
header.scrolled .logo-img.on-light,
header.open .logo-img.on-light {
  display: block;
}
header.scrolled .nav > .btn,
header.open .nav > .btn {
  background: linear-gradient(180deg, #d6b262, #c49b45);
  color: var(--green-900);
}
header.scrolled .nav ul a,
header.open .nav ul a {
  color: var(--green-800);
}
header.scrolled .nav ul a:hover {
  color: var(--green-700);
}
header.scrolled .wm,
header.open .wm {
  text-shadow: none;
}
header.scrolled,
header.open {
  backdrop-filter: blur(16px) saturate(1.4);
  background: rgba(252, 250, 245, 0.92);
  border-color: var(--border);
}
header {
  background: transparent;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  transition:
    background 0.35s,
    border-color 0.35s,
    backdrop-filter 0.35s;
  z-index: 50;
}
```

#### Header variant: products/denim.html, products/woven.html

```diff
+ @media (max-width:1100px) .nav ul,.nav > .btn{display:none}
+ @media (max-width:640px) header .logo-img{height:50px}
+ @media (max-width:760px) .mnav.open{padding:8px 16px 24px}
+ #hdr{-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);background:rgba(251,252,248,.92);border-bottom:1px solid var(--border);left:0;position:fixed;right:0;top:0;z-index:50}
+ .burger{background:#fff;border-radius:50%;border:1px solid var(--border);display:none;flex:none;height:46px;width:46px}
+ .logo{align-items:center;color:#1A7F4B;display:inline-flex;line-height:1}
+ .nav ul a:hover::after,.nav ul a:focus-visible::after,.nav ul a[aria-current]::after{transform:scaleX(1)}
+ .nav ul a:hover{color:var(--green-700)}
+ .nav{align-items:center;display:flex;gap:24px;height:var(--hdr);justify-content:space-between}
+ footer .logo{color:#3DDC84}
+ header .logo-img{height:60px}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- @media (max-width:640px) .nav{height:72px}
- @media (max-width:640px) header .logo-img{height:52px}
- .burger{background:#fff;border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
- .logo-img.on-dark{display:none}
- .logo{align-items:center;color:#8C6B27;display:inline-flex;line-height:1}
- .nav ul a:hover::after,.nav ul a:focus-visible::after{transform:scaleX(1)}
- .nav{align-items:center;display:flex;gap:24px;height:84px;justify-content:space-between}
- header .burger span{background:#fff}
- header .burger{background:rgba(255,255,255,.18)}
- header .logo,footer .logo{color:#D4AF5F}
- header .logo-img.on-dark{display:block}
- header .logo-img.on-dark{filter:drop-shadow(0 1px 2px rgba(0,0,0,.45)) drop-shadow(0 2px 10px rgba(0,0,0,.3))}
- header .logo-img.on-light{display:none}
- header .logo-img{height:64px;width:auto}
- header .nav > .btn:hover{background:#F0D9A0}
- header .nav > .btn{background:var(--leaf);color:var(--green-900)}
- header .nav ul a{color:#fff;transition:color .35s}
- header .wm{text-shadow:0 1px 12px rgba(0,0,0,.35)}
- header.scrolled .burger span,header.open .burger span{background:var(--text)}
- header.scrolled .burger,header.open .burger{background:var(--green-100)}
- header.scrolled .logo,header.open .logo{color:#8C6B27}
- header.scrolled .logo-img.on-dark,header.open .logo-img.on-dark{display:none}
- header.scrolled .logo-img.on-light,header.open .logo-img.on-light{display:block}
- header.scrolled .nav > .btn,header.open .nav > .btn{background:linear-gradient(180deg,#D6B262,#C49B45);color:var(--green-900)}
- header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800)}
- header.scrolled .nav ul a:hover{color:var(--green-700)}
- header.scrolled .wm,header.open .wm{text-shadow:none}
- header.scrolled,header.open{backdrop-filter:blur(16px) saturate(1.4);background:rgba(252,250,245,.92);border-color:var(--border)}
- header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:50}
```

#### Header variant: index.html

```diff
+ header .nav ul a{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5),0 1px 12px rgba(0,0,0,.35);transition:color .35s}
+ header.scrolled .nav ul a,header.open .nav ul a{text-shadow:none}
+ header.scrolled::before,header.open::before{opacity:0}
+ header::before{background:linear-gradient(to bottom,rgba(0,0,0,.55) 0%,rgba(0,0,0,.32) 60%,transparent 100%);content:"";inset:0 0 -40px;pointer-events:none;position:absolute;transition:opacity .35s;z-index:-1}
- header .nav ul a{color:#fff;transition:color .35s}
```

#### Header variant: products.html

```diff
+ header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:1000}
- header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:50}
```

#### Header variant: sustainability.html

```diff
+ @media (max-width:1100px) .mnav .btn{border:0;color:#fff;font-size:15px;margin-top:18px;width:100%}
+ @media (max-width:1100px) .mnav a{border-bottom:1px solid var(--border);color:var(--green-800);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
+ @media (max-width:1100px) .nav ul,.nav > .btn{display:none}
+ @media (max-width:640px) .mnav.open{padding:8px 16px 24px}
+ .burger span{border-radius:2px;display:block;height:2px;margin:4px auto;width:18px}
+ .burger{border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
+ .logo{align-items:center;display:inline-flex}
+ .mnav{background:rgba(252,250,245,.97);display:none}
+ .nav ul a:hover::after,.nav ul a[aria-current="page"]::after{transform:scaleX(1)}
+ .nav ul a{display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative}
+ header .nav ul a{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);transition:color .35s}
+ header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800);text-shadow:none}
+ header.scrolled::before,header.open::before{opacity:0}
+ header::before{background:linear-gradient(to bottom,rgba(0,0,0,.55) 0%,rgba(0,0,0,.32) 60%,transparent 100%);content:"";inset:0 0 -40px;pointer-events:none;position:absolute;transition:opacity .35s;z-index:-1}
+ header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s;z-index:50}
- @media (max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
- @media (max-width:1100px) .mnav a{border-bottom:1px solid var(--border);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- .burger span{background:var(--text);border-radius:2px;display:block;height:2px;margin:4px auto;width:18px}
- .burger{background:#fff;border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
- .logo:hover .wm .thread path{animation:sew 1.2s linear infinite}
- .logo{align-items:center;color:#8C6B27;display:inline-flex;line-height:1}
- .mnav{display:none}
- .nav ul a:hover::after,.nav ul a:focus-visible::after{transform:scaleX(1)}
- .nav ul a{color:var(--green-800);display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative;transition:color .25s}
- header .logo,footer .logo{color:#D4AF5F}
- header .nav ul a{color:#fff;transition:color .35s}
- header .wm{text-shadow:0 1px 12px rgba(0,0,0,.35)}
- header.scrolled .logo,header.open .logo{color:#8C6B27}
- header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800)}
- header.scrolled .wm,header.open .wm{text-shadow:none}
- header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:50}
```

#### Header variant: about.html

```diff
+ @media (max-width:1100px) .mnav .btn{border:0;color:#fff;font-size:15px;margin-top:18px;width:100%}
+ @media (max-width:1100px) .mnav a{border-bottom:1px solid var(--border);color:var(--green-800);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
+ @media (max-width:1100px) .nav ul,.nav > .btn{display:none}
+ @media (max-width:640px) .mnav.open{padding:8px 16px 24px}
+ .burger span{border-radius:2px;display:block;height:2px;margin:4px auto;width:18px}
+ .burger{background:var(--green-100);border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
+ .logo{align-items:center;display:inline-flex}
+ .mnav{background:rgba(252,250,245,.97);display:none}
+ .nav ul a:hover::after,.nav ul a[aria-current="page"]::after{transform:scaleX(1)}
+ .nav ul a{display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative}
+ header .nav ul a{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);transition:color .35s}
+ header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800);text-shadow:none}
+ header.scrolled::before,header.open::before{opacity:0}
+ header::before{background:linear-gradient(to bottom,rgba(0,0,0,.55) 0%,rgba(0,0,0,.32) 60%,transparent 100%);content:"";inset:0 0 -40px;pointer-events:none;position:absolute;transition:opacity .35s;z-index:-1}
+ header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s;z-index:50}
- @media (max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
- @media (max-width:1100px) .mnav a{border-bottom:1px solid var(--border);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- .burger span{background:var(--text);border-radius:2px;display:block;height:2px;margin:4px auto;width:18px}
- .burger{background:#fff;border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
- .logo:hover .wm .thread path{animation:sew 1.2s linear infinite}
- .logo{align-items:center;color:#8C6B27;display:inline-flex;line-height:1}
- .mnav{display:none}
- .nav ul a:hover::after,.nav ul a:focus-visible::after{transform:scaleX(1)}
- .nav ul a{color:var(--green-800);display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative;transition:color .25s}
- header .logo,footer .logo{color:#D4AF5F}
- header .nav ul a{color:#fff;transition:color .35s}
- header .wm{text-shadow:0 1px 12px rgba(0,0,0,.35)}
- header.scrolled .logo,header.open .logo{color:#8C6B27}
- header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800)}
- header.scrolled .wm,header.open .wm{text-shadow:none}
- header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:50}
```

#### Header variant: article.html

```diff
+ @media(max-width:1100px) .burger{display:block}
+ @media(max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
+ @media(max-width:1100px) .mnav a{border-bottom:1px solid var(--border);color:var(--green-800);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
+ @media(max-width:1100px) .mnav.open{border-top:1px solid var(--border);display:block;padding:8px 32px 24px}
+ @media(max-width:1100px) .nav ul,.nav>.btn{display:none}
+ @media(max-width:640px) .logo-img{height:52px}
+ @media(max-width:640px) .mnav.open{padding:8px 16px 24px}
+ @media(max-width:640px) .nav{height:72px}
+ .burger{background:var(--green-100);border-radius:50%;display:none;flex:none;height:46px;width:46px}
+ .logo-img{display:block;height:64px;width:auto}
+ .logo{align-items:center;display:inline-flex}
+ .mnav{background:rgba(252,250,245,.97);display:none}
+ .nav ul a:hover::after,.nav ul a[aria-current="page"]::after{transform:scaleX(1)}
+ .nav ul a{color:var(--green-800);display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative}
+ header{backdrop-filter:blur(16px) saturate(1.4);background:rgba(252,250,245,.94);border-bottom:1px solid var(--border);left:0;position:fixed;right:0;top:0;z-index:50}
- @media (max-width:1100px) .burger{display:block}
- @media (max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
- @media (max-width:1100px) .mnav a{border-bottom:1px solid var(--border);display:block;font-family:var(--head);font-size:22px;font-weight:600;padding:14px 0}
- @media (max-width:1100px) .mnav.open{border-top:1px solid var(--border);display:block;padding:8px 32px 24px}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- @media (max-width:640px) .nav{height:72px}
- @media (max-width:640px) header .logo-img{height:52px}
- .burger{background:#fff;border-radius:50%;border:0;display:none;flex:none;height:46px;width:46px}
- .logo-img.on-dark{display:none}
- .logo-img{display:block;height:46px;width:auto}
- .logo:hover .wm .thread path{animation:sew 1.2s linear infinite}
- .logo{align-items:center;color:#8C6B27;display:inline-flex;line-height:1}
- .mnav{display:none}
- .nav ul a:hover::after,.nav ul a:focus-visible::after{transform:scaleX(1)}
- .nav ul a{color:var(--green-800);display:block;font-size:15px;font-weight:500;padding:10px 16px;position:relative;transition:color .25s}
- footer .logo-img{height:64px;width:auto}
- header .burger span{background:#fff}
- header .burger{background:rgba(255,255,255,.18)}
- header .logo,footer .logo{color:#D4AF5F}
- header .logo-img.on-dark{display:block}
- header .logo-img.on-dark{filter:drop-shadow(0 1px 2px rgba(0,0,0,.45)) drop-shadow(0 2px 10px rgba(0,0,0,.3))}
- header .logo-img.on-light{display:none}
- header .logo-img{height:64px;width:auto}
- header .nav > .btn:hover{background:#F0D9A0}
- header .nav > .btn{background:var(--leaf);color:var(--green-900)}
- header .nav ul a{color:#fff;transition:color .35s}
- header .wm{text-shadow:0 1px 12px rgba(0,0,0,.35)}
- header.scrolled .burger span,header.open .burger span{background:var(--text)}
- header.scrolled .burger,header.open .burger{background:var(--green-100)}
- header.scrolled .logo,header.open .logo{color:#8C6B27}
- header.scrolled .logo-img.on-dark,header.open .logo-img.on-dark{display:none}
- header.scrolled .logo-img.on-light,header.open .logo-img.on-light{display:block}
- header.scrolled .nav > .btn,header.open .nav > .btn{background:linear-gradient(180deg,#D6B262,#C49B45);color:var(--green-900)}
- header.scrolled .nav ul a,header.open .nav ul a{color:var(--green-800)}
- header.scrolled .nav ul a:hover{color:var(--green-700)}
- header.scrolled .wm,header.open .wm{text-shadow:none}
- header.scrolled,header.open{backdrop-filter:blur(16px) saturate(1.4);background:rgba(252,250,245,.92);border-color:var(--border)}
- header{background:transparent;border-bottom:1px solid rgba(255,255,255,.14);left:0;position:fixed;right:0;top:0;transition:background .35s,border-color .35s,backdrop-filter .35s;z-index:50}
```

### Footer

Base rules (21), shared by: manufacturing.html, news.html, quote.html

```css
@media (max-width: 640px) .f-grid {
  grid-template-columns: 1fr;
}
@media (max-width: 960px) .f-grid {
  grid-template-columns: 1fr 1fr;
}
.f-about p {
  margin: 20px 0 24px;
  max-width: 320px;
}
.f-bot nav {
  display: flex;
  gap: 24px;
}
.f-bot select option {
  color: var(--text);
}
.f-bot select {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  font-size: 14px;
  font: inherit;
  padding: 8px 14px;
}
.f-bot {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  font-size: 14px;
  gap: 20px;
  justify-content: center;
  padding-top: 28px;
  text-align: center;
}
.f-credit a {
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.f-end {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.f-grid {
  display: grid;
  gap: 40px;
  grid-template-columns: 1.3fr 0.8fr 1.2fr 1.5fr;
  padding-bottom: 48px;
}
.f-loc address {
  font-size: 14px;
  font-style: normal;
  line-height: 1.6;
  padding-left: 0;
}
.f-loc b {
  color: #fff;
  display: block;
  font-weight: 600;
}
.f-loc h5 {
  margin-bottom: 0;
}
.f-loc {
  align-content: start;
  display: grid;
  gap: 18px;
}
footer .logo-img {
  height: 64px;
  width: auto;
}
footer a:hover {
  color: #fff;
}
footer a {
  transition: color 0.2s;
}
footer h5 {
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 18px;
}
footer ul {
  display: grid;
  gap: 11px;
  list-style: none;
}
footer {
  background: var(--green-900);
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
  padding: 80px 0 32px;
}
header .logo,
footer .logo {
  color: #d4af5f;
}
```

#### Footer variant: sustainability.html, about.html

```diff
+ footer h5{color:#fff;font-size:15px;font-weight:500;margin-bottom:18px}
- .f-bot nav{display:flex;gap:24px}
- .f-bot select option{color:var(--text)}
- .f-bot select{background:rgba(255,255,255,.08);border-radius:999px;border:1px solid rgba(255,255,255,.14);color:#fff;font-size:14px;font:inherit;padding:8px 14px}
- .f-end{align-items:center;display:flex;flex-wrap:wrap;gap:20px}
- footer h5{color:#fff;font-size:15px;font-weight:600;margin-bottom:18px}
- header .logo,footer .logo{color:#D4AF5F}
```

#### Footer variant: products/denim.html, products/woven.html

```diff
+ @media (max-width:1100px) .f-grid{grid-template-columns:1fr 1fr}
+ @media (max-width:760px) .f-bot nav{gap:12px 20px}
+ @media (max-width:760px) .f-grid{gap:36px;grid-template-columns:1fr}
+ @media (max-width:760px) footer{padding:56px 0 28px}
+ .f-bot nav{display:flex;flex-wrap:wrap;gap:24px}
+ footer .logo{color:#3DDC84}
+ footer a:hover,footer a[aria-current]{color:#fff}
- @media (max-width:640px) .f-grid{grid-template-columns:1fr}
- @media (max-width:960px) .f-grid{grid-template-columns:1fr 1fr}
- .f-bot nav{display:flex;gap:24px}
- footer a:hover{color:#fff}
- header .logo,footer .logo{color:#D4AF5F}
```

#### Footer variant: index.html

```diff
+ .f-about p{letter-spacing:.04em;margin:20px 0 24px;max-width:320px}
+ .f-loc address{font-size:14px;font-style:normal;letter-spacing:.04em;line-height:1.6;padding-left:0}
- .f-about p{margin:20px 0 24px;max-width:320px}
- .f-loc address{font-size:14px;font-style:normal;line-height:1.6;padding-left:0}
```

#### Footer variant: products.html

```diff
+ footer h5{color:#fff;font-size:15px;font-weight:500;margin-bottom:18px}
- footer h5{color:#fff;font-size:15px;font-weight:600;margin-bottom:18px}
```

#### Footer variant: article.html

```diff
+ @media(max-width:1100px) .f-grid{grid-template-columns:1fr 1fr}
+ @media(max-width:640px) .f-grid{grid-template-columns:1fr}
+ @media(max-width:640px) footer{padding-top:56px}
+ .f-about p{font-size:14px;line-height:1.7;margin-top:18px;max-width:300px}
+ .f-bot{border-top:1px solid rgba(255,255,255,.14);font-size:13px;margin-top:32px;padding-top:24px;text-align:center}
+ .f-grid{display:grid;gap:40px;grid-template-columns:1.2fr .8fr 1fr 1.2fr}
+ footer address b{color:#fff;display:block;font-weight:600}
+ footer address{font-style:normal}
+ footer h5{color:#fff;font-family:var(--body);font-size:15px;font-weight:600;margin-bottom:18px}
+ footer li,footer address{font-size:13px;line-height:1.7;margin-bottom:10px}
+ footer ul{list-style:none}
+ footer{background:var(--green-900);color:rgba(255,255,255,.7);padding:72px 0 28px}
- @media (max-width:640px) .f-grid{grid-template-columns:1fr}
- @media (max-width:960px) .f-grid{grid-template-columns:1fr 1fr}
- .f-about p{margin:20px 0 24px;max-width:320px}
- .f-bot nav{display:flex;gap:24px}
- .f-bot select option{color:var(--text)}
- .f-bot select{background:rgba(255,255,255,.08);border-radius:999px;border:1px solid rgba(255,255,255,.14);color:#fff;font-size:14px;font:inherit;padding:8px 14px}
- .f-bot{align-items:center;display:flex;flex-wrap:wrap;font-size:14px;gap:20px;justify-content:center;padding-top:28px;text-align:center}
- .f-credit a{color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:3px}
- .f-end{align-items:center;display:flex;flex-wrap:wrap;gap:20px}
- .f-grid{display:grid;gap:40px;grid-template-columns:1.3fr .8fr 1.2fr 1.5fr;padding-bottom:48px}
- .f-loc address{font-size:14px;font-style:normal;line-height:1.6;padding-left:0}
- .f-loc b{color:#fff;display:block;font-weight:600}
- .f-loc h5{margin-bottom:0}
- .f-loc{align-content:start;display:grid;gap:18px}
- footer .logo-img{height:64px;width:auto}
- footer a{transition:color .2s}
- footer h5{color:#fff;font-size:15px;font-weight:600;margin-bottom:18px}
- footer ul{display:grid;gap:11px;list-style:none}
- footer{background:var(--green-900);color:rgba(255,255,255,.7);font-size:15px;padding:80px 0 32px}
- header .logo,footer .logo{color:#D4AF5F}
```

### Buttons

Base rules (24), shared by: manufacturing.html

```css
@media (max-width: 1100px) .mnav .btn {
  border: 0;
  font-size: 15px;
  margin-top: 18px;
  width: 100%;
}
@media (max-width: 1100px) .nav ul, .nav .btn {
  display: none;
}
@media (max-width: 760px) .po-nav .btn span {
  display: none;
}
@media (max-width: 760px) .po-nav .btn {
  padding: 0;
  width: 44px;
}
.btn svg {
  height: 16px;
  transition: transform 0.25s var(--ease);
  width: 16px;
}
.btn-glass:hover {
  background: rgba(255, 255, 255, 0.28);
}
.btn-glass {
  backdrop-filter: blur(8px);
  background: rgba(255, 255, 255, 0.18);
  border: 0;
  color: #fff;
}
.btn-outline:hover {
  background: #ebddbb;
}
.btn-outline {
  background: var(--green-100);
  border: 0;
  color: var(--text);
}
.btn-primary:hover {
  background: linear-gradient(180deg, #cba552, #b58c38);
  box-shadow: 0 10px 24px -10px rgba(140, 107, 39, 0.6);
}
.btn-primary {
  background: linear-gradient(180deg, #d6b262, #c49b45);
  color: var(--green-900);
}
.btn-sm {
  font-size: 14px;
  height: 44px;
  padding: 0 20px;
}
.btn-white:hover {
  background: var(--green-100);
}
.btn-white {
  background: #fff;
  color: var(--green-700);
}
.btn:hover svg {
  transform: translateX(3px);
}
.btn {
  align-items: center;
  border-radius: 999px;
  display: inline-flex;
  font-size: 15px;
  font-weight: 600;
  gap: 10px;
  height: 52px;
  justify-content: center;
  padding: 0 26px;
  transition:
    background 0.25s,
    color 0.25s,
    border-color 0.25s,
    transform 0.25s var(--ease),
    box-shadow 0.25s;
  white-space: nowrap;
}
.inlook .btn {
  width: 100%;
}
.po-cta-box .btn:hover {
  background: var(--green-700);
  color: #fff;
}
.po-cta-box .btn {
  background: var(--leaf);
  color: var(--green-900);
  position: relative;
  z-index: 1;
}
.po-nav .btn[disabled] {
  opacity: 0.4;
  pointer-events: none;
}
.viewer-info .btn {
  align-self: flex-start;
  margin-top: 24px;
}
header .nav > .btn:hover {
  background: #f0d9a0;
}
header .nav > .btn {
  background: var(--leaf);
  color: var(--green-900);
}
header.scrolled .nav > .btn,
header.open .nav > .btn {
  background: linear-gradient(180deg, #d6b262, #c49b45);
  color: var(--green-900);
}
```

#### Buttons variant: sustainability.html, about.html

```diff
+ @media (max-width:1100px) .mnav .btn{border:0;color:#fff;font-size:15px;margin-top:18px;width:100%}
+ @media (max-width:1100px) .nav ul,.nav > .btn{display:none}
+ .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,box-shadow .25s;white-space:nowrap}
+ .po-cta-box .btn:hover{background:#fff}
- @media (max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .btn-outline:hover{background:#EBDDBB}
- .btn-outline{background:var(--green-100);border:0;color:var(--text)}
- .btn-white:hover{background:var(--green-100)}
- .btn-white{background:#fff;color:var(--green-700)}
- .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,transform .25s var(--ease),box-shadow .25s;white-space:nowrap}
- .inlook .btn{width:100%}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
- .viewer-info .btn{align-self:flex-start;margin-top:24px}
```

#### Buttons variant: products/denim.html, products/woven.html

```diff
+ @media (max-width:1100px) .nav ul,.nav > .btn{display:none}
+ .btn-ghost:hover{background:var(--text);color:#fff}
+ .btn-ghost{border:1px solid var(--text)}
+ .btn-primary:hover{background:var(--green-800);box-shadow:0 10px 24px -10px rgba(26,127,75,.6)}
+ .btn-primary{background:var(--green-700);color:#fff}
+ .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,box-shadow .25s;white-space:nowrap}
+ .order .btn{font-size:15.5px;height:54px;margin-top:16px;width:100%}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .btn-glass:hover{background:rgba(255,255,255,.28)}
- .btn-glass{backdrop-filter:blur(8px);background:rgba(255,255,255,.18);border:0;color:#fff}
- .btn-outline:hover{background:#EBDDBB}
- .btn-outline{background:var(--green-100);border:0;color:var(--text)}
- .btn-primary:hover{background:linear-gradient(180deg,#CBA552,#B58C38);box-shadow:0 10px 24px -10px rgba(140,107,39,.6)}
- .btn-primary{background:linear-gradient(180deg,#D6B262,#C49B45);color:var(--green-900)}
- .btn-white:hover{background:var(--green-100)}
- .btn-white{background:#fff;color:var(--green-700)}
- .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,transform .25s var(--ease),box-shadow .25s;white-space:nowrap}
- .inlook .btn{width:100%}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
- .viewer-info .btn{align-self:flex-start;margin-top:24px}
- header .nav > .btn:hover{background:#F0D9A0}
- header .nav > .btn{background:var(--leaf);color:var(--green-900)}
- header.scrolled .nav > .btn,header.open .nav > .btn{background:linear-gradient(180deg,#D6B262,#C49B45);color:var(--green-900)}
```

#### Buttons variant: index.html

```diff
+ .btn-outline-fill:hover{background:var(--green-800);box-shadow:0 10px 24px -10px rgba(140,107,39,.6);color:#fff}
+ .btn-outline-fill{background:var(--green-100);border:0;color:var(--text)}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .viewer-info .btn{align-self:flex-start;margin-top:24px}
```

#### Buttons variant: products.html

```diff
+ @media (min-width:1181px) and (max-height:700px) .inlook .btn{padding-bottom:10px;padding-top:10px}
+ @media (min-width:1181px) and (max-height:820px) .inlook .btn{padding-bottom:12px;padding-top:12px}
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
```

#### Buttons variant: news.html

```diff
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
```

#### Buttons variant: article.html

```diff
+ @media(max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
+ @media(max-width:1100px) .nav ul,.nav>.btn{display:none}
+ .btn svg,.story-back svg{flex:none;height:16px;width:16px}
+ .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,box-shadow .25s;white-space:nowrap}
- @media (max-width:1100px) .mnav .btn{border:0;font-size:15px;margin-top:18px;width:100%}
- @media (max-width:1100px) .nav ul,.nav .btn{display:none}
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .btn svg{height:16px;transition:transform .25s var(--ease);width:16px}
- .btn-glass:hover{background:rgba(255,255,255,.28)}
- .btn-glass{backdrop-filter:blur(8px);background:rgba(255,255,255,.18);border:0;color:#fff}
- .btn-outline:hover{background:#EBDDBB}
- .btn-outline{background:var(--green-100);border:0;color:var(--text)}
- .btn-primary:hover{background:linear-gradient(180deg,#CBA552,#B58C38);box-shadow:0 10px 24px -10px rgba(140,107,39,.6)}
- .btn-white:hover{background:var(--green-100)}
- .btn-white{background:#fff;color:var(--green-700)}
- .btn:hover svg{transform:translateX(3px)}
- .btn{align-items:center;border-radius:999px;display:inline-flex;font-size:15px;font-weight:600;gap:10px;height:52px;justify-content:center;padding:0 26px;transition:background .25s,color .25s,border-color .25s,transform .25s var(--ease),box-shadow .25s;white-space:nowrap}
- .inlook .btn{width:100%}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
- .viewer-info .btn{align-self:flex-start;margin-top:24px}
- header .nav > .btn:hover{background:#F0D9A0}
- header .nav > .btn{background:var(--leaf);color:var(--green-900)}
- header.scrolled .nav > .btn,header.open .nav > .btn{background:linear-gradient(180deg,#D6B262,#C49B45);color:var(--green-900)}
```

#### Buttons variant: quote.html

```diff
+ @media (max-width:640px) .q-submit .btn{width:100%}
+ .q-submit .btn{font-size:15px;height:52px;padding:0 28px}
- @media (max-width:760px) .po-nav .btn span{display:none}
- @media (max-width:760px) .po-nav .btn{padding:0;width:44px}
- .po-cta-box .btn:hover{background:var(--green-700);color:#fff}
- .po-cta-box .btn{background:var(--leaf);color:var(--green-900);position:relative;z-index:1}
- .po-nav .btn[disabled]{opacity:.4;pointer-events:none}
```

### Base

Base rules (19), shared by: manufacturing.html, news.html, quote.html

```css
@media (max-width: 640px) .wrap {
  padding: 0 16px;
}
@media (max-width: 640px) section {
  padding: 80px 0;
}
@media (prefers-reduced-motion: reduce) *, *::before, *::after {
  animation: none !important;
  transition: none !important;
}
@media (prefers-reduced-motion: reduce) .rv {
  opacity: 1;
  transform: none;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lead {
  color: var(--muted);
  font-size: 18px;
  max-width: 560px;
}
.rv.in {
  opacity: 1;
  transform: none;
}
.rv {
  opacity: 0;
  transform: translateY(24px);
  transition-delay: var(--d, 0s);
  transition:
    opacity 0.8s var(--ease),
    transform 0.8s var(--ease);
}
.sr-only {
  clip: rect(0 0 0 0);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
.wrap {
  margin: 0 auto;
  max-width: var(--max);
  padding: 0 32px;
}
a {
  color: inherit;
  text-decoration: none;
}
body {
  -webkit-font-smoothing: antialiased;
  background: var(--bg);
  color: var(--text);
  font-family: var(--body);
  line-height: 1.6;
  overflow-x: hidden;
}
button {
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
}
h1,
h2,
h3,
h4 {
  color: var(--text);
  font-family: var(--head);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.1;
}
h2 {
  font-size: clamp(32px, 3.6vw, 48px);
}
html,
body {
  overflow-x: clip;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 84px;
}
img,
video {
  display: block;
  max-width: 100%;
}
section {
  padding: 112px 0;
}
```

#### Base variant: products/denim.html, products/woven.html

```diff
+ @media (max-width:760px) .wrap{padding:0 16px}
+ .eyebrow{color:var(--green-700);font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
+ .wrap{margin:0 auto;max-width:1280px;padding:0 32px}
+ body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font:400 14px/1.55 var(--body)}
+ img{display:block;max-width:100%}
- @media (max-width:640px) .wrap{padding:0 16px}
- @media (max-width:640px) section{padding:80px 0}
- @media (prefers-reduced-motion:reduce) *,*::before,*::after{animation:none!important;transition:none!important}
- @media (prefers-reduced-motion:reduce) .rv{opacity:1;transform:none}
- .lead{color:var(--muted);font-size:18px;max-width:560px}
- .rv.in{opacity:1;transform:none}
- .rv{opacity:0;transform:translateY(24px);transition-delay:var(--d,0s);transition:opacity .8s var(--ease),transform .8s var(--ease)}
- .sr-only{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}
- .wrap{margin:0 auto;max-width:var(--max);padding:0 32px}
- body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6;overflow-x:hidden}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
- h2{font-size:clamp(32px,3.6vw,48px)}
- html,body{overflow-x:clip}
- html{scroll-behavior:smooth;scroll-padding-top:84px}
- img,video{display:block;max-width:100%}
- section{padding:112px 0}
```

#### Base variant: index.html

```diff
+ h1,h2,h3,h4,h5{color:var(--text);font-family:var(--head);font-weight:500;letter-spacing:-.025em;line-height:1.1}
- .sr-only{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
```

#### Base variant: products.html

```diff
+ @media (min-width:1181px) html{scroll-padding-top:84px;scroll-snap-type:y proximity}
+ h1,h2,h3,h4,h5{color:var(--text);font-family:var(--head);font-weight:500;letter-spacing:-.025em;line-height:1.1}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
```

#### Base variant: sustainability.html

```diff
+ @media print body::after{display:none}
+ body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6}
+ h1,h2,h3,h4,h5{color:var(--text);font-family:var(--head);font-weight:500;letter-spacing:-.025em;line-height:1.1}
+ img{display:block;max-width:100%}
- body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6;overflow-x:hidden}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
- img,video{display:block;max-width:100%}
```

#### Base variant: about.html

```diff
+ @media (max-width:640px) section[aria-labelledby="ceo-title"]{padding-top:56px}
+ @media print body::after{display:none}
+ body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6}
+ h1,h2,h3,h4,h5{color:var(--text);font-family:var(--head);font-weight:500;letter-spacing:-.025em;line-height:1.1}
+ img{display:block;max-width:100%}
+ section[aria-labelledby="ceo-title"]{padding-top:72px}
- body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6;overflow-x:hidden}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
- img,video{display:block;max-width:100%}
```

#### Base variant: article.html

```diff
+ @media(max-width:640px) .wrap{padding:0 16px}
+ @media(prefers-reduced-motion:reduce) *,*::before,*::after{animation:none!important;scroll-behavior:auto!important;transition:none!important}
+ body{-webkit-font-smoothing:antialiased;background:#fff;color:var(--text);font-family:var(--body);line-height:1.6;overflow-x:hidden}
+ h1,h2,h3,h4,h5{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
+ img{display:block;max-width:100%}
- @media (max-width:640px) .wrap{padding:0 16px}
- @media (max-width:640px) section{padding:80px 0}
- @media (prefers-reduced-motion:reduce) *,*::before,*::after{animation:none!important;transition:none!important}
- @media (prefers-reduced-motion:reduce) .rv{opacity:1;transform:none}
- .lead{color:var(--muted);font-size:18px;max-width:560px}
- .rv.in{opacity:1;transform:none}
- .rv{opacity:0;transform:translateY(24px);transition-delay:var(--d,0s);transition:opacity .8s var(--ease),transform .8s var(--ease)}
- .sr-only{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}
- body{-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6;overflow-x:hidden}
- h1,h2,h3,h4{color:var(--text);font-family:var(--head);font-weight:600;letter-spacing:-.025em;line-height:1.1}
- h2{font-size:clamp(32px,3.6vw,48px)}
- html,body{overflow-x:clip}
- img,video{display:block;max-width:100%}
- section{padding:112px 0}
```

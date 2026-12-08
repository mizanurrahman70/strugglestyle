# Translating legacy CSS to Tailwind

Every section task follows this guide (design D3, task 3.4). The goal is **identical output**. Each legacy declaration becomes one utility with the same value, and nothing is rounded or "cleaned up". The legacy source is in `legacy/` and the per-page differences are in `styles/VARIANTS.md`.

## Setup facts

- Tailwind v4 is loaded **without Preflight** (`app/globals.css`). The base is the legacy reset in `styles/base.css`: `*{margin:0;padding:0;box-sizing:border-box}`, `body`, `img`, `a`, `button`, headings, `section{padding:112px 0}`, `.lead`. Don't add utilities to undo resets that no longer exist.
- Tailwind's default colours and breakpoints are **removed**. Only legacy colours and legacy breakpoints exist, so a typo like `bg-gray-100` or `md:flex` produces no CSS and shows up in review.
- Theme tokens are CSS variables (`@theme static`), so legacy variable names (`var(--green-700)`, `var(--ease)`, `var(--r-lg)`) also work inside arbitrary values and component-layer CSS.

## Tokens

| Legacy                         | Tailwind                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| `color: var(--green-700)`      | `text-green-700` (also `bg-`, `border-`, `fill-`, `stroke-`, `shadow-`)            |
| `var(--leaf)`, `var(--soft)` … | `leaf`, `soft`, `text`, `muted`, `border`, `bg`, `orange`, `white`                 |
| `border-radius: var(--r-lg)`   | `rounded-big` (`--r` → `rounded-std`, `--r-sm` → `rounded-small`)                  |
| `border-radius: 999px` / `50%` | `rounded-[999px]` / `rounded-full`                                                 |
| `box-shadow: var(--shadow)`    | `shadow-card`                                                                      |
| `box-shadow: var(--shadow-lg)` | `shadow-lg`                                                                        |
| `max-width: var(--max)`        | `max-w-site` (or the `wrap` utility for the full container)                        |
| `font-family: var(--head)`     | `font-head` (`font-body`; `font-display` = Fraunces wordmark)                      |
| `cubic-bezier(.2,.7,.2,1)`     | `ease-site` (also `ease-spring`, `ease-carousel`, `ease-glide`, `ease-out-soft`)   |
| a value with no token          | an exact arbitrary value: `bg-[#fbfcf8]`, `shadow-[0_0_0_4px_rgba(212,175,95,.2)]` |

## Spacing and sizes

- If a px value is a multiple of 4, you **may** use the scale: `p-8` = 32px, `gap-2` = 8px, `mb-10` = 40px. Anything else is exact: `mb-[14px]`, `pt-[calc(84px+56px)]`.
- Keep `clamp()`, `calc()`, `vw` and `svh` as written: `text-[clamp(34px,4vw,52px)]`. Use underscores for spaces inside arbitrary values: `pt-[calc(84px_+_56px)]` or no spaces (`calc(84px+56px)` is valid CSS).
- `width`/`height` pairs: `w-2 h-2` = 8px (or `size-2`).

## Text: size and line-height

**Never use the named text sizes** (`text-sm`, `text-lg` …). Each one also sets a `line-height`, which legacy rules rarely did. Use the exact size, and add `leading-*` only when the legacy rule sets line-height:

| Legacy                           | Tailwind                                            |
| -------------------------------- | --------------------------------------------------- |
| `font-size:17px`                 | `text-[17px]`                                       |
| `font-size:15px;line-height:1.5` | `text-[15px] leading-[1.5]`                         |
| `font:600 15px/1.2 var(--head)`  | `font-head text-[15px] leading-[1.2] font-semibold` |
| `letter-spacing:.08em`           | `tracking-[.08em]`                                  |
| `font-weight:500/600/700`        | `font-medium/font-semibold/font-bold`               |

## Breakpoints

Use **only** the custom variants in `styles/variants.css`. They reproduce each legacy `@media` verbatim, inclusive `max-width` included. The full table is in `styles/VARIANTS.md`.

| Legacy `@media`                   | Variant          |
| --------------------------------- | ---------------- |
| `(max-width:640px)`               | `phone:`         |
| `(max-width:760px)`               | `lt-760:`        |
| `(max-width:960px)`               | `lt-960:`        |
| `(max-width:1100px)`              | `lt-1100:`       |
| `(min-width:961px)`               | `gt-960:`        |
| `(hover:none)`                    | `touch:`         |
| `(prefers-reduced-motion:reduce)` | `motion-reduce:` |

`hover:` is plain `:hover` here, like legacy, not limited to hover-capable devices.

## States

- **Pseudo-classes:** `hover:`, `focus-visible:`, `active:`, `disabled:`, `first:`, `last:`, `[&:nth-child(2)]:`.
- **Parent state** (legacy `.card:hover .go`): put `group` on the parent and use `group-hover:` on the child. For a named group (legacy `.hdr.scrolled .logo`): use `group/hdr` and `group-[.scrolled]/hdr:`, or better, a data attribute (below).
- **Runtime state from React** (legacy JS toggling `on`, `active`, `open`, `scrolled`, `bad`, `sent`): set a `data-*` attribute and use `data-[state=open]:` / `data-open:`, or switch class sets with `cn()` (`utils/cn.js`). Don't build class names from strings: Tailwind only generates classes it can find written out in full.
- **Scroll reveal:** add `rv` (and `style={{ '--d': '.08s' }}` for the stagger). The global observer adds `in`. Use `in:` for anything else that should change once revealed.
- **JS-driven CSS variables** (`--x`, `--cw`, `--tx`): set them through `style`, and read them in arbitrary values: `translate-x-[calc(var(--x)*100%)]`.
- **`!important`:** add `!` at the end: `opacity-100!`.
- **`transform` stays `transform`.** Tailwind v4's `translate-*`, `scale-*` and `rotate-*` set the separate CSS `translate`/`scale`/`rotate` properties, not `transform`. A legacy `transition: transform …` then no longer animates them, and they stack with a legacy `transform` instead of replacing it. Write `[transform:translateX(3px)]`, `[transform:none]` and so on.
- **Mixed transition timings** (legacy `transition: background .25s, transform .25s var(--ease)`): one arbitrary property, `[transition:background_.25s,transform_.25s_var(--ease)]`.
- **`hidden` attribute vs `display` utilities.** Without Preflight, `[hidden]` has no override, so `grid`/`flex` utilities beat it and a "hidden" element shows. Elements toggled with the `hidden` attribute need `[&[hidden]]:hidden` next to their `display` utility (legacy: `.po-panel[hidden]{display:none}`).
- **Write every class out literally.** Tailwind only generates classes it finds as complete strings in source. A class built from a variable or template (`[mask-image:${gradient}]`) is silently dropped.
- **Borders: no `border-solid` for one side.** Tailwind's `border-b` / `border-t` already set a solid style, so `border-b border-solid` also draws the other three sides at the browser's default 3px (there is no Preflight to reset them). Use `border-b`, `border-t` or `border` alone.
- **Conflicting classes need `cn()`.** When a component composes a base string with overrides (`h-[52px]` then `h-[44px]`), merge them with `cn()`: plain string concatenation leaves both in the output, and which one wins then depends on Tailwind's generated order.
- **Token names that differ from legacy:** `--r-lg/--r/--r-sm` become `rounded-big/std/small`, because `rounded-r-*` already means "right corners". `--shadow` becomes `shadow-card`, because `shadow-soft` would read as a shadow in the colour `soft`.

## Page-level switches

Some legacy differences belong to a whole page. These are set on the page's `<main>` and read by `styles/base*.css`:

- `data-headings="500"` (Home, Products, Sustainability, About): `h1–h5` weight 500, and `h5` gets the heading style.
- `data-theme="product"` (Denim, Woven): the green palette, a compact body font, no global `section` padding and no reduced-motion kill switch.

## Long class lists: `classes.js`

When a class string gets long, or a component switches between class sets, keep the strings in the feature folder's `classes.js`:

```js
// components/quote/QuoteHead/classes.js
export const qhead = {
  root: 'mb-10 max-w-[720px]',
  eyebrow: 'inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[.08em] uppercase text-green-700',
};
```

Variant maps hold complete strings (`{ overlay: '…', solid: '…' }`) so Tailwind can find every class.

## What may go in `styles/components/*.css`

Only what utilities can't express cleanly, copied **verbatim** from legacy inside `@layer components`:

- `@keyframes` (and the `animation` shorthands that use them)
- decorative `::before`/`::after` art with several properties, such as the header scrim or the logo thread
- `:nth-child` chains and sibling selectors across components (`.a + .b + .a`)
- SVG marker and stroke rules for the process-flow connectors
- rules injected by legacy scripts (clip loader, skeleton shimmer)

One file per feature, each ≤ 250 lines, imported from `app/globals.css`. Ordinary layout, spacing, colour and type always go in utilities.

## Worked example (checked pixel-identical)

Legacy (`quote.html`):

```css
.q-page {
  padding: calc(84px + 56px) 0 96px;
  background: linear-gradient(180deg, var(--soft) 0, #fff 420px);
}
.q-head {
  max-width: 720px;
  margin-bottom: 40px;
}
.q-head .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--green-700);
}
.q-head .eyebrow i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--leaf);
  box-shadow: 0 0 0 4px rgba(212, 175, 95, 0.2);
}
.q-head h1 {
  margin: 12px 0 14px;
  font-size: clamp(34px, 4vw, 52px);
}
.q-head p {
  font-size: 17px;
  color: var(--muted);
  max-width: 600px;
}
@media (max-width: 640px) {
  .q-page {
    padding-top: calc(72px + 32px);
  }
}
```

Tailwind:

```jsx
<main className="bg-[linear-gradient(180deg,var(--soft)_0,#fff_420px)] px-0 pt-[calc(84px+56px)] pb-[96px] phone:pt-[calc(72px+32px)]">
  <div className="wrap">
    <div className="mb-10 max-w-[720px]">
      <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-[.08em] text-green-700 uppercase">
        <i className="size-2 rounded-full bg-leaf shadow-[0_0_0_4px_rgba(212,175,95,.2)]" />
        Reply within one business day
      </span>
      <h1 className="mt-3 mb-[14px] text-[clamp(34px,4vw,52px)]">Request a quotation</h1>
      <p className="max-w-[600px] text-[17px] text-muted">Tell us what you'd like to make. …</p>
    </div>
  </div>
</main>
```

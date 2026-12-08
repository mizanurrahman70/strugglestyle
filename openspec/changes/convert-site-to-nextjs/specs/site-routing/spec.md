# Spec Delta

## Purpose

Defines which URLs the Struggle Style site serves, how legacy `.html` URLs keep working, how pages hand data to each other through the address, and what visitors see for unknown pages.

## ADDED Requirements

### Requirement: Clean page routes
The site SHALL serve each page at a clean path:
- `/` (Home)
- `/products`
- `/products/denim`
- `/products/woven`
- `/manufacturing`
- `/sustainability`
- `/about`
- `/news`
- `/news/<slug>`
- `/quote`

#### Scenario: Visiting a page by its clean path
- **WHEN** a visitor opens `/manufacturing`
- **THEN** the Manufacturing page is shown with HTTP status 200

#### Scenario: Main navigation targets
- **WHEN** a visitor uses any header, mobile-menu or footer link
- **THEN** the link points to the clean path of the target page, and the current page's link is marked `aria-current="page"`

### Requirement: Legacy URL redirects
Every URL the legacy site served SHALL permanently redirect (308 or 301) to its clean equivalent, so existing bookmarks and external links keep working.

#### Scenario: Legacy page URL
- **WHEN** a visitor requests `/manufacturing.html`
- **THEN** they are permanently redirected to `/manufacturing`

#### Scenario: Legacy product URL
- **WHEN** a visitor requests `/products/woven.html`
- **THEN** they are permanently redirected to `/products/woven`

#### Scenario: Legacy article URL with query
- **WHEN** a visitor requests `/article.html?story=denim-finishing`
- **THEN** they are permanently redirected to `/news/denim-finishing`

#### Scenario: Legacy home URL keeps its hash
- **WHEN** a visitor follows a link to `/index.html#quote`
- **THEN** they land on `/` scrolled to the `#quote` section

### Requirement: News article routes
Each news story SHALL have its own route `/news/<slug>`, generated from the stories the content layer returns. The legacy slugs are `denim-finishing`, `cotton-choices`, `buyer-guide` and `quality-checks`.

#### Scenario: Known story
- **WHEN** a visitor opens `/news/cotton-choices`
- **THEN** that story's title band and article body are shown

#### Scenario: Unknown story
- **WHEN** a visitor opens `/news/does-not-exist`
- **THEN** the site responds with HTTP 404 and shows the story-not-found message with a link back to News

### Requirement: Quote prefill through query parameters
The quote page SHALL accept the query parameters the legacy builders send and use them to prefill the form and its selection summary:
- `look`, `style`, `category`, `fabric`, `wash`
- `quantity`, `size`, `gsm`, `moq`, `cm`
- `shipping`, `swatches`

#### Scenario: Hand-off from the lookbook
- **WHEN** a visitor clicks "Request a quote for this look" on `/products`
- **THEN** they arrive at `/quote` with `look` and `category` in the query and the matching fields filled in

### Requirement: Not-found page
Any unknown path SHALL return HTTP 404 with a not-found page that uses the site header, footer and visual style. This includes the not-yet-built `/products/sweater`, `/products/lingerie` and `/products/knit`.

#### Scenario: Category without a detail page
- **WHEN** a visitor clicks the Sweater card on `/products`
- **THEN** a styled 404 page is shown with links to Products and Home

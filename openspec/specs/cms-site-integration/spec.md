# cms-site-integration Specification

## Purpose

Defines how the Next.js website gets its content from the CMS: same page output, unchanged components, a local fallback for offline work and tests, and fast publishing of edits.

## Requirements

### Requirement: Same service contract
Each in-scope content service SHALL keep its function names, arguments and returned data shape when it reads from the CMS. Components SHALL NOT change.

#### Scenario: Page output after the switch
- **WHEN** the site reads from a freshly seeded CMS
- **THEN** every in-scope page renders the same text, images, order and links as when it read the local data files

### Requirement: CMS source selected by configuration
The site SHALL read from the CMS when the CMS URL is configured, and from the local data files when it is not.

#### Scenario: No CMS configured
- **WHEN** the site runs, or the tests run, without a CMS URL in the environment
- **THEN** every page renders from the local data files, and the existing tests pass unchanged

#### Scenario: CMS configured
- **WHEN** the CMS URL and token are set
- **THEN** in-scope pages show content from the CMS, including edits that are not in the local files

### Requirement: Token kept on the server
The CMS API token SHALL be used only in server code and SHALL NOT be sent to the browser.

#### Scenario: Inspecting the client bundle
- **WHEN** the production build's client JavaScript is searched for the token value or its variable name
- **THEN** neither is found

### Requirement: Products page unaffected
The Products page and the product pages SHALL read category cards, product collections with their detail photos, and the builder's options, rates and related cards from the CMS when it is configured, and from the local data files when it is not. The 360° lookbook SHALL keep reading the local data files whether or not the CMS is configured.

#### Scenario: CMS configured
- **WHEN** the CMS URL is set
- **THEN** the `/products` cards, the `/products/[slug]` collection tabs, detail photos, garments, fabrics, washes, size types, rates and related cards show the published CMS content, and the lookbook renders exactly as before

#### Scenario: No CMS configured
- **WHEN** the CMS URL is not set
- **THEN** `/products` and `/products/[slug]` render from the local data files, including the collections' detail photos and the builder options

#### Scenario: Publishing a builder change
- **WHEN** an editor publishes a change to the Product Builder
- **THEN** every product page shows it within one minute, without a redeploy

### Requirement: Published edits appear without a redeploy
When content is published, updated or deleted in the CMS, the affected pages SHALL show the change within one minute, without a rebuild or redeploy.

#### Scenario: Publishing a news article
- **WHEN** the client publishes a new news article
- **THEN** within one minute it appears on the News page and in the Home page's latest stories, and its own article page responds

### Requirement: Protected revalidation endpoint
The endpoint the CMS calls to refresh pages SHALL accept only requests carrying the shared secret.

#### Scenario: Request without the secret
- **WHEN** a request without the correct secret calls the revalidation endpoint
- **THEN** it is rejected with HTTP 401 and no cache is cleared

### Requirement: CMS failure does not break pages
If the CMS is unreachable or returns an error, the site SHALL keep serving the last successfully generated page. When there is no such page, the affected content SHALL fall back to the local default content, and the failure SHALL be logged on the server.

#### Scenario: CMS down after the page was cached
- **WHEN** a cached page is revalidated while the CMS is unreachable
- **THEN** visitors keep getting the previously generated page

#### Scenario: CMS down with nothing cached
- **WHEN** a page is generated for the first time while the CMS is unreachable
- **THEN** the page renders from the local default content, including header and footer, and a server log entry names the failed CMS request

### Requirement: Unknown article returns not found
A news article slug that the CMS does not have, or has not published, SHALL respond with the site's not-found page.

#### Scenario: Unpublished article link
- **WHEN** a visitor opens `/news/<slug>` for a draft-only article
- **THEN** the site responds with the article not-found page and HTTP 404

### Requirement: CMS media served by the site
Images uploaded to the CMS SHALL display through the site's image handling, with their width, height and alternative text.

#### Scenario: Uploaded hero image
- **WHEN** a hero slide uses an image uploaded to the CMS
- **THEN** the home page shows that image with the alternative text set in the CMS

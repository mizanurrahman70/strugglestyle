# Spec Delta

## MODIFIED Requirements

### Requirement: One single type per page
The CMS SHALL model page-specific content as one page document per page: Site Settings, Home, Manufacturing, Sustainability, About, News, Quote and Products. Each page document is an ordered list of typed sections defined in the section registry.

#### Scenario: Editing a page's text
- **WHEN** the client changes the Sustainability page's lead text in the editor and publishes it
- **THEN** only that page document changes, and no other document needs to change

### Requirement: Shared components for repeated structures
Structures used in several places SHALL be defined once as shared field groups in the section registry: link (label and URL), call-to-action band, section intro (title and lead), SEO (title and description), label-and-value pair, highlighted checklist line, and a plain text list item.

#### Scenario: Same CTA shape everywhere
- **WHEN** the client edits the bottom call-to-action on the About, Sustainability or Manufacturing page
- **THEN** each one shows the same fields: title, text, button label and button link

### Requirement: Draft and publish
Every page document and collection entry SHALL have a draft and a published copy. The site SHALL show only published content.

#### Scenario: Unpublished draft
- **WHEN** the client saves a change to a published article without publishing it
- **THEN** the site keeps showing the previously published version

## REMOVED Requirements

### Requirement: Products page content excluded
**Reason**: The whole site is now editable in place, including the Products page.
**Migration**: The Products page, lookbook, product collections and product builders become a page document and collections in the new store, seeded from `data/productBuilder.js`, `data/lookbook.js` and the current Strapi product data.

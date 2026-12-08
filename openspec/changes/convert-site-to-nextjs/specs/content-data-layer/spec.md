# Spec Delta

## Purpose

Separates the site's editable content from its components so a Strapi CMS can later become the content source without changing any page or component.

## ADDED Requirements

### Requirement: Content served through a service layer
Every piece of editable content SHALL be obtained only through asynchronous content service functions. Components SHALL NOT import raw data files directly. The editable content is:
- hero slides, stats, product categories, lookbook looks
- brands, certifications, partners, swatches
- outfit and woven-look catalogues
- news stories, team members, locations
- sustainability sections, manufacturing steps
- footer and contact details

#### Scenario: Swapping the source
- **WHEN** a service function's implementation is changed from reading a local file to calling an API that returns the same shape
- **THEN** no component file needs to change and the pages render the same

### Requirement: Strapi-compatible data shape
Each service SHALL return data in the shape a Strapi REST response yields after normalization:
- collections as arrays of entries, each with an `id`
- media as objects with `url`, `alt`, `width` and `height` where known
- rich text as plain strings or arrays of paragraphs

#### Scenario: Media fields
- **WHEN** a certification entry is returned
- **THEN** its logo is an object with at least `url` and `alt`, not a bare path string

### Requirement: Local content matches legacy content
Until Strapi is connected, the local content files SHALL contain exactly the content currently hard-coded in the legacy pages and scripts. Sample values marked "to be confirmed" SHALL keep that marking.

#### Scenario: Brand list completeness
- **WHEN** the home page brand marquee renders
- **THEN** it contains the same brands, markets and order as the legacy `BRANDS` list

### Requirement: Single place for site settings
Site-wide settings SHALL come from one settings service:
- contact email, phone and WhatsApp
- social links
- navigation items
- default SEO title and description

#### Scenario: Changing the contact email
- **WHEN** the contact email in the settings source changes
- **THEN** the footer, the home quote band, the quote page and every mailto link use the new email

### Requirement: Content fetch failure handling
If a content service fails, the affected section SHALL show a non-breaking fallback or be omitted, and the rest of the page SHALL still render.

#### Scenario: One section's data fails
- **WHEN** the certifications service throws an error
- **THEN** the home page still renders all other sections, and the certifications area shows its error fallback or is hidden

### Requirement: Per-page metadata
Each page SHALL expose the legacy `<title>`, meta description and theme colour through the framework's metadata mechanism, sourced from the content layer. Each news story SHALL get its own title and description.

#### Scenario: Page title
- **WHEN** `/` is loaded
- **THEN** the document title is "Struggle Style | Responsible Apparel Manufacturing"

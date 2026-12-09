# cms-content-model Specification

## Purpose

Defines which website content the CMS models and how it is organised, so that every in-scope page section can be edited from the dashboard without code changes.

## Requirements

### Requirement: One single type per page
The CMS SHALL model page-specific content as one single type per page: Site Settings, Home Page, Manufacturing Page, Sustainability Page, About Page, News Page and Quote Page.

#### Scenario: Editing a page's text
- **WHEN** the client changes the Sustainability Page's lead text and publishes it
- **THEN** that single type holds the new text and no other content type needs to change

### Requirement: Collections for repeating content
Content that repeats, or appears on more than one page, SHALL be modelled as a collection: product categories, brands, markets, certifications, fabrics (swatches), process steps, partner logos, partner countries, factories, team members, offices and news articles.

#### Scenario: Adding a certification
- **WHEN** the client creates and publishes a new certification entry with a name, logo, issuer, category and expiry date
- **THEN** it becomes available to the site without any change to the content model

### Requirement: Ordering control
Every collection whose order is visible on the site SHALL have an explicit order field, and the site SHALL use that order. News articles SHALL be ordered by date, newest first.

#### Scenario: Reordering brands
- **WHEN** the client gives the brand "Next" a lower order number than "H&M"
- **THEN** "Next" appears before "H&M" in the brands marquee

### Requirement: Shared components for repeated structures
Structures used in several places SHALL be modelled once as reusable components: link (label and URL), call-to-action band, section intro (title and lead), SEO (title and description), label-and-value pair, highlighted checklist line, and a plain text list item.

#### Scenario: Same CTA shape everywhere
- **WHEN** the client edits the bottom call-to-action on the About, Sustainability or Manufacturing page
- **THEN** each one shows the same fields: title, text, button label and button link

### Requirement: Editable media
Every image, logo and video the in-scope pages show SHALL be a media field that holds a Media Library file, with alternative text editable in the CMS.

#### Scenario: Replacing a hero photo
- **WHEN** the client replaces the image of a hero slide with a new upload
- **THEN** the slide uses the new file and its alternative text

### Requirement: Emphasised words without markup
Titles that show one word in emphasis (for example "expectation" on the About page) SHALL be modelled as a plain title plus a separate "emphasised words" field, so the client never types HTML or markup.

#### Scenario: Changing the emphasised word
- **WHEN** the client changes the About title's emphasised words from "expectation" to "vision" and updates the title to contain "vision"
- **THEN** the page shows "vision" emphasised in the title

#### Scenario: Emphasised words not found
- **WHEN** the emphasised words do not appear in the title
- **THEN** the title renders as plain text with nothing emphasised

### Requirement: Fixed choices as dropdowns
Fields that select from a fixed set the site knows how to render (stat icons, sustainability focus icons, social networks, factory certificate tile sizes, brand market) SHALL be dropdowns or relations, not free text.

#### Scenario: Choosing a stat icon
- **WHEN** the client edits a proof stat
- **THEN** the icon field offers only the icons the site can draw

### Requirement: Article body as rich text
A news article's body SHALL be a rich-text (blocks) field that supports headings, paragraphs, quotes and bold text.

#### Scenario: Adding a heading to an article
- **WHEN** the client adds a heading and a paragraph to an article body and publishes it
- **THEN** the article page renders the heading and the paragraph in that order

### Requirement: Unique article slugs
Each news article SHALL have a required, unique URL slug generated from its title, which the client can edit.

#### Scenario: Duplicate slug
- **WHEN** the client saves an article with a slug that another article already uses
- **THEN** the CMS rejects the save and shows a uniqueness error

### Requirement: Draft and publish
Content SHALL support drafts. The site SHALL show only published content.

#### Scenario: Unpublished draft
- **WHEN** the client saves a change to a published article without publishing it
- **THEN** the site keeps showing the previously published version

### Requirement: Products page content excluded
The lookbook, the product-builder catalogues and the Products page's own content SHALL NOT be modelled in this change. Product categories and fabrics SHALL be modelled, because the Home page shows them.

#### Scenario: Looking for product builder data
- **WHEN** the client browses the Content Manager
- **THEN** there is no lookbook or product-builder type, and the Products page keeps its current content

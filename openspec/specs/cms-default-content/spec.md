# cms-default-content Specification

## Purpose

Fills a fresh CMS with the website's current content and media, so the site looks the same after switching to the CMS and the client starts from real content instead of empty forms.

## Requirements

### Requirement: Seed from current site content
A seed command SHALL load every in-scope single type and collection with the content currently in the site's local data files, unchanged in text, order and values.

#### Scenario: Seeding an empty database
- **WHEN** a developer runs the seed command against an empty CMS
- **THEN** every in-scope single type and collection has entries, and each text, number and list matches the local data files

### Requirement: Seed uploads media
The seed command SHALL upload every image and video the seeded content refers to from `frontend/public/` into the Media Library and link it to the matching field, keeping its alternative text.

#### Scenario: Brand logos after seeding
- **WHEN** the seed command finishes
- **THEN** every brand entry has its logo linked to a Media Library file whose alternative text is the brand name

#### Scenario: Missing source file
- **WHEN** a referenced file does not exist in `frontend/public/`
- **THEN** the seed reports the missing path, leaves that field empty and continues with the rest

### Requirement: Seed is repeatable
Running the seed command again SHALL NOT create duplicate entries or duplicate media files.

#### Scenario: Second run
- **WHEN** the seed command runs twice in a row
- **THEN** each collection has the same number of entries after the second run as after the first, and no media file is uploaded twice

### Requirement: Seed does not overwrite client edits by default
By default, the seed SHALL only create content that does not exist yet. Overwriting existing entries SHALL need an explicit reset option.

#### Scenario: Client already edited content
- **WHEN** the client has changed the Home Page title and a developer runs the seed without the reset option
- **THEN** the client's title is kept

#### Scenario: Explicit reset
- **WHEN** a developer runs the seed with the reset option
- **THEN** every seeded entry is restored to the local data files' content

### Requirement: Seeded content is published
Seeded entries SHALL be published, so the site shows them right after seeding.

#### Scenario: Site after seeding
- **WHEN** the site is pointed at a freshly seeded CMS
- **THEN** every in-scope page shows the same content as before the switch

### Requirement: Sample-data markers kept
Content that the local files mark as sample or demo data (certifications, fabric swatches) SHALL keep that marking in the CMS, as a field description or an internal note, so the client knows to replace it.

#### Scenario: Demo certifications
- **WHEN** the client opens the Certifications collection
- **THEN** they can see that the seeded entries are demo data that must be replaced with their real certificates

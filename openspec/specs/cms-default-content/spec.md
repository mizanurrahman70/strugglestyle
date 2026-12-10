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

### Requirement: Seed product collections
The seed command SHALL create one product collection entry for each collection tab in the local product data, linked to its category, with its name, tab key, thumbnail, garments, order and detail photos.

#### Scenario: Denim collections after seeding
- **WHEN** the seed command finishes
- **THEN** the "Jacket & jeans" entry has the detail photos `products/denim/{detail,hem,placket,wash}.webp`, and the "Vest & maxi skirt" entry has `products/denim/skirt/{belt,hem,panels,vest}.webp`, each with alternative text

#### Scenario: Products page after seeding
- **WHEN** the site is pointed at a freshly seeded CMS
- **THEN** `/products` and every product page show the same cards, tabs and detail photos as with no CMS configured

### Requirement: Seed category product photos
The seed command SHALL set each category's product photo from the local category data. Categories with no product photo there SHALL keep that field empty.

#### Scenario: Denim category after seeding
- **WHEN** the seed command finishes
- **THEN** the Denim category's product photo is `products/denim/model.webp`

### Requirement: Seed the product builder
The seed command SHALL create the default Product Builder entry, with no category, from the local builder data. It SHALL NOT create category entries. The entry holds: every garment, fabric with its colours, wash, size type, price setting, shipping method, volume tier, sample days and related card.

#### Scenario: Builder after seeding
- **WHEN** the seed command finishes
- **THEN** the default entry holds 5 garments, 2 fabrics with 4 colours each, 5 washes, 4 size types, 4 shipping methods, 3 volume tiers and 4 related cards, with the values from the local data

#### Scenario: Same quote after seeding
- **WHEN** the site is pointed at a freshly seeded CMS
- **THEN** the calculator gives the same price as with no CMS configured

#### Scenario: Running the seed twice
- **WHEN** the seed command runs again without the reset option
- **THEN** the default entry is left as it is and no second default is created

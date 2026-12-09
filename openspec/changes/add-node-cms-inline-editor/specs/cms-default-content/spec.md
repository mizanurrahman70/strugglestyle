# Spec Delta

## MODIFIED Requirements

### Requirement: Seed from current site content
A seed command SHALL load every page document and collection with the content currently in the site's local data files, unchanged in text, order and values, as sections that pass registry validation.

#### Scenario: Seeding an empty database
- **WHEN** a developer runs the seed command against an empty MongoDB database
- **THEN** every page document and collection has published content, and each text, number and list matches the local data files

### Requirement: Seed uploads media
The seed command SHALL copy every image and video the seeded content refers to from `frontend/public/` into the media library and link it to the matching field, keeping its alternative text.

#### Scenario: Brand logos after seeding
- **WHEN** the seed command finishes
- **THEN** every brand entry has its logo linked to a media library file whose alternative text is the brand name

#### Scenario: Missing source file
- **WHEN** a referenced file does not exist in `frontend/public/`
- **THEN** the seed reports the missing path, leaves that field empty and continues with the rest

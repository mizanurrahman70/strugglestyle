# Spec Delta

## ADDED Requirements

### Requirement: Builder pictures are seeded
The seed SHALL create a Look Render entry for every render file the site ships, and attach the swatch, small swatch and tile images to the default builder, so a fresh CMS reproduces today's builder pictures. Running it again SHALL NOT create duplicates.

#### Scenario: Fresh seed
- **WHEN** the seed runs against an empty CMS
- **THEN** the default builder is complete, publishes without a missing-render message, and the builder shows the same pictures as before

#### Scenario: Repeat seed
- **WHEN** the seed runs a second time
- **THEN** no render, swatch or tile is duplicated and edited images are left as they are

#### Scenario: Unparseable file name
- **WHEN** a render file name does not match a known fabric, garment and colour
- **THEN** it is skipped and reported, and the rest still load

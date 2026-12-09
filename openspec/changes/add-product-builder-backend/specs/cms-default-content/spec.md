# Spec Delta

## ADDED Requirements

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

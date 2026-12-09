# Spec Delta

## ADDED Requirements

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

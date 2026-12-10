# product-collections Specification

## Purpose

Defines what the Products page category cards and the product-page collection tabs show, including the detail photos that follow the selected collection, and lets editors manage them in the CMS.

## Requirements

### Requirement: Products page card shows its product photo
Each card in the "Offering a diverse range of products" carousel on `/products` SHALL show that category's product photo. A category with no product photo SHALL show its category image. The Home page carousel SHALL keep showing category images.

#### Scenario: Denim card on the Products page
- **WHEN** a visitor opens `/products` and the Denim category has a product photo
- **THEN** the Denim card shows that photo, and no two cards show the same photo

#### Scenario: Category without a product photo
- **WHEN** a category's product photo is empty
- **THEN** its card on `/products` shows the category image

#### Scenario: Home page unchanged
- **WHEN** a visitor opens `/`
- **THEN** every category card shows its category image, as before

### Requirement: Card links to its product page
Each card on `/products` SHALL link to `/products/<category slug>`.

#### Scenario: Opening the Denim page
- **WHEN** a visitor activates the Denim card
- **THEN** the browser navigates to `/products/denim`

### Requirement: Collection tabs come from the content layer
A product page SHALL show one collection tab for each collection that belongs to its category, in ascending order. Each tab SHALL show the collection's name and portrait thumbnail.

#### Scenario: Denim collections
- **WHEN** a visitor opens `/products/denim`
- **THEN** the tab bar shows "Jacket & jeans" and then "Vest & maxi skirt", each with its thumbnail

#### Scenario: Editor reorders collections
- **WHEN** an editor changes two collections' order in the CMS and publishes
- **THEN** the product page shows the tabs in the new order

### Requirement: Detail photos follow the selected collection
The product page SHALL show the detail photos of the selected collection, in their stored order, each with its alternative text. Selecting a different collection SHALL replace them with that collection's detail photos, without a page reload.

#### Scenario: First load
- **WHEN** a visitor opens `/products/denim`
- **THEN** the detail strip shows the "Jacket & jeans" detail photos

#### Scenario: Switching collection
- **WHEN** the visitor selects "Vest & maxi skirt"
- **THEN** the detail strip shows only the "Vest & maxi skirt" detail photos, and the avatar wears that collection's top and bottom

#### Scenario: Opening a collection by link
- **WHEN** a visitor opens `/products/denim#skirt`
- **THEN** the "Vest & maxi skirt" tab is selected and its detail photos are shown

### Requirement: No detail strip without detail photos
When the selected collection has no detail photos, the product page SHALL NOT show the detail strip or an empty placeholder.

#### Scenario: Woven collection without photos
- **WHEN** a visitor selects a woven collection that has no detail photos
- **THEN** no detail strip is shown, and the rest of the builder works as before

### Requirement: Detail strip is accessible
The detail photos SHALL be announced as a labelled group naming the active collection, and switching collection SHALL keep keyboard focus on the selected tab.

#### Scenario: Screen reader after switching
- **WHEN** a keyboard user selects "Vest & maxi skirt" with the arrow keys
- **THEN** focus stays on that tab, and the detail group's label names "Vest & maxi skirt"

### Requirement: Unknown product pages stay not found
A product page SHALL exist only for the built-in product catalogues. A collection or category in the CMS SHALL NOT create a new product page.

#### Scenario: Collection for an unknown category
- **WHEN** an editor publishes a category with slug `outerwear` and a collection for it
- **THEN** `/products/outerwear` returns not found

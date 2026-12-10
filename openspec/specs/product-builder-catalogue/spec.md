# product-builder-catalogue Specification

## Purpose

Defines what the product-page look builder offers (garments, fabrics and colours, washes, size types, price rates, shipping and related products), which parts an editor can change, and that the content comes from the CMS with a local fallback.

## Requirements

### Requirement: Builder options come from the content layer
Every product page SHALL offer the garments, fabrics with their colours, wash options and size types held in its Product Builder entry: the entry for the page's category when there is one, otherwise the default entry.

#### Scenario: Editing a fabric name
- **WHEN** an editor renames "Cotton poplin" to "Organic poplin" in the default entry and publishes
- **THEN** every product page without its own entry shows "Organic poplin" in the fabric picker, the look title and the info chips

#### Scenario: Editing a wash cost
- **WHEN** an editor changes the Stone wash cost from 0.55 to 0.65 and publishes
- **THEN** a quote that selects Stone wash on any product page without its own entry includes the new cost

### Requirement: Default and per-category builders
The Product Builder SHALL hold one default entry, used by every product page, and MAY hold one entry per product category (Woven, Denim, Lingerie, Sweater, Knit). A category's entry SHALL replace the default whole for that category's page.

#### Scenario: A category without its own entry
- **WHEN** Woven has no entry of its own
- **THEN** `/products/woven` uses the default entry

#### Scenario: A Denim entry
- **WHEN** an editor creates an entry for Denim with a Stone wash cost of 0.80 and publishes
- **THEN** `/products/denim` prices Stone wash at 0.80, and `/products/woven` still uses the default's cost

#### Scenario: Removing a category entry
- **WHEN** an editor deletes the Denim entry
- **THEN** `/products/denim` uses the default entry again

#### Scenario: One default, one entry per category
- **WHEN** an editor tries to save a second default, a second entry for the same category, or to delete the default
- **THEN** the save is refused with a message that says why

#### Scenario: Entry for a category with no product page
- **WHEN** an editor creates an entry for a category that has no product page
- **THEN** no product page is created

### Requirement: Indicative price uses the editable rates
The price calculator SHALL read its fabric price per kg, cut & make cost, wastage, trims, packing, margin, volume discounts, small-run surcharge, GSM range and shipping methods from the Product Builder content. The calculation itself SHALL NOT change.

#### Scenario: Same quote from CMS and local data
- **WHEN** the same look, quantity and shipping method are priced from a freshly seeded CMS and from the local data
- **THEN** both give the same per-piece price, order total and breakdown lines

#### Scenario: Changing a volume discount
- **WHEN** an editor changes the 3,000 piece discount from 8% to 10% and publishes
- **THEN** a quote for 3,000 pieces shows the 10% discount

### Requirement: Garment details are editable
An editor SHALL be able to change each garment's name, minimum order quantity, production lead time, fabric use, cut & make cost and build notes.

#### Scenario: Changing a minimum order
- **WHEN** an editor changes the Blazer minimum order from 200 to 250 and publishes
- **THEN** a look that wears the blazer shows the larger of the worn garments' minimums as its MOQ

### Requirement: Image-bound options are fixed
In every entry, the default and each category's, the CMS SHALL NOT let an editor add, delete or re-identify a garment, a fabric or a colour, or change the zoom focus of a garment. Names, descriptions, numbers and colour codes of the existing ones SHALL stay editable.

#### Scenario: Locked fields
- **WHEN** an editor opens the Product Builder
- **THEN** the garment, fabric and colour identifiers and the garment zoom focus are read-only, and a save that adds, removes or repeats a garment, fabric or colour is refused

#### Scenario: Changing a colour code
- **WHEN** an editor changes the hex code of "Sky" and publishes
- **THEN** the swatch dots and the tint of the look use the new code, and the look image is unchanged

### Requirement: Related products are editable
The "You may also like" cards SHALL come from the Product Builder content: a name, a category, a minimum order, a photo, a hover photo and the product page it links to.

#### Scenario: Replacing a card photo
- **WHEN** an editor replaces the photo of "Cropped denim jacket" and publishes
- **THEN** the card on every product page shows the new photo, and it still links to its product page

#### Scenario: Link target
- **WHEN** an editor picks the Knit category for a card
- **THEN** the card links to `/products/knit`

### Requirement: Builder works without the CMS
When the CMS is not configured, is unreachable, or has no usable entry for a page, the builder and the calculator SHALL work from the local data and look and price exactly as before.

#### Scenario: No CMS configured
- **WHEN** a visitor opens `/products/woven` with no CMS URL set
- **THEN** every option, rate and related card is present and the calculator returns a price

#### Scenario: Unseeded CMS
- **WHEN** the CMS is configured but has no published Product Builder entry
- **THEN** the product pages render from the local data

#### Scenario: A category entry that cannot be used
- **WHEN** the Denim entry holds a value the calculator cannot use, such as a missing margin
- **THEN** `/products/denim` uses the default entry, and the other pages are unaffected

### Requirement: Prices stay labelled as estimates
The calculator SHALL keep labelling the price as an estimate, whatever the source of the rates.

#### Scenario: Price label
- **WHEN** a visitor sees a calculated price
- **THEN** it is labelled "Estimated price"

# Spec Delta

## Purpose

Defines how the Product Builder's pictures (avatar renders, garment tiles and fabric swatches) are held in the CMS, how the builder picks one, and how far an editor may change garments, fabrics and colours.

## ADDED Requirements

### Requirement: Look renders are CMS entries
The CMS SHALL hold one Look Render entry per avatar picture, identified by the garment in the first slot, the garment in the second slot (or none), the fabric, the first colour and the second colour, with the image attached. Draft and publish SHALL apply.

#### Scenario: Adding a render
- **WHEN** an editor creates a render for shirt + skirt, fabric ss-w06, colours white and sky, uploads the image and publishes
- **THEN** a visitor who selects that combination sees the uploaded image on the avatar

#### Scenario: Replacing an image
- **WHEN** an editor replaces the image of a published render
- **THEN** the avatar shows the new image for that combination without a website rebuild

#### Scenario: One render per combination
- **WHEN** an editor saves a second render for a combination that already has one
- **THEN** the save is refused with a message naming the existing entry

### Requirement: Swatches and tiles are CMS images
Each fabric colour SHALL have a swatch image and a small swatch image, and each garment a tile image, that an editor can replace.

#### Scenario: Changing a swatch
- **WHEN** an editor replaces the swatch of Sky in the cotton poplin fabric
- **THEN** the colour picker and the fabric chips show the new swatch

### Requirement: Picture resolution with fallback
For each avatar, tile and swatch the builder SHALL use the CMS image when one exists, and otherwise the local file the site ships for that combination. A combination with neither SHALL keep the previous picture and SHALL NOT show a broken image.

#### Scenario: CMS unreachable
- **WHEN** the CMS cannot be reached
- **THEN** the builder shows the local pictures exactly as before

#### Scenario: Entry without an image for a new colour
- **WHEN** a colour exists in the CMS but has no render and no local file for a combination
- **THEN** the avatar keeps the last picture shown and the colour remains selectable

### Requirement: Garments, fabrics and colours are editable lists
An editor SHALL be able to add, remove and edit garments, fabrics and fabric colours, including key, garment type (top, bottom, full), code, zoom focus, initial selection and the link used by the quote. Keys SHALL be unique within their list and use lowercase letters, digits and dashes.

#### Scenario: Adding a fabric
- **WHEN** an editor adds fabric "Linen" with two colours, supplies the required renders and publishes
- **THEN** the fabric appears in the picker on every product page that uses that builder

#### Scenario: Removing a colour
- **WHEN** an editor removes a colour and publishes
- **THEN** the colour disappears from the picker and a visitor who had it selected is moved to the fabric's first colour

#### Scenario: Duplicate key
- **WHEN** an editor saves two garments with the same key
- **THEN** the save is refused with a message that says why

### Requirement: Publish needs the required renders
A Product Builder entry SHALL NOT be published while any required render is missing. The required renders are, for every fabric, every allowed garment pair and every colour (and, for two-garment pairs, every colour pair) the builder can select. A draft MAY be saved incomplete.

#### Scenario: Missing renders
- **WHEN** an editor publishes an entry whose new fabric lacks renders
- **THEN** publishing is refused and the message lists the missing combinations, grouped by fabric

#### Scenario: Complete set
- **WHEN** every required render exists and is published
- **THEN** the entry publishes

#### Scenario: Unpublishing a render
- **WHEN** an editor unpublishes or deletes a render that a published builder needs
- **THEN** the action is refused with a message naming the builder that depends on it

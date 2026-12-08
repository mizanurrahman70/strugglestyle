# Spec Delta

## Purpose

Lets a buyer compose a look on the denim and woven product pages: garments, fabric, colour, view and zoom. It shows an indicative price and sends the configuration to the quote page.

## ADDED Requirements

### Requirement: Product pages share one builder
`/products/denim` and `/products/woven` SHALL run the same look builder, each driven by its own product catalogue from the content layer. The catalogue defines garments, fabrics, colours, image path patterns, MOQ, lead times and rates. The denim page SHALL additionally show the legacy style bar.

#### Scenario: Different catalogues
- **WHEN** `/products/woven` and `/products/denim` are opened
- **THEN** each shows its own garments and fabrics with the legacy layout, and only the denim page shows the style bar

### Requirement: Look composition
Selecting garments, fabric and colour SHALL show the matching pre-rendered look image, following the legacy rules:
- a full garment replaces a top and bottom
- the avatar always wears something, so deselecting the last garment is ignored
- each worn garment keeps its own colour
- a colour carries over to a new fabric when that fabric offers it, and otherwise the fabric's first colour is used

#### Scenario: Switching fabric
- **WHEN** the visitor wears Shirt and Trousers in W06 White and picks fabric D01
- **THEN** the look image changes to the D01 render with the legacy "drape" transition, and the fabric's first colour is selected because White does not exist in D01

#### Scenario: Last garment
- **WHEN** only one garment is worn and the visitor deselects it
- **THEN** the selection does not change

### Requirement: Look transitions and preloading
Look changes SHALL use the legacy transitions: a turn for a garment change, a drape for a fabric or colour change, and a fade otherwise. They SHALL be double-buffered so the old look stays until the new image has loaded. Looks one click away SHALL be warmed in the cache.

#### Scenario: No blank frame
- **WHEN** the visitor changes colour on a slow connection
- **THEN** the previous look stays visible until the new image is loaded, then transitions

### Requirement: Views and zoom
The showcase SHALL offer:
- the full-look, upper-body and floating-swatch views
- zoom by buttons, mouse wheel and double-click, plus drag-to-pan while zoomed
- the rail flyouts for Colour, Fabric, Wash and Size type

Scrolling down at 100% zoom SHALL scroll the page.

#### Scenario: Wheel at 100%
- **WHEN** the visitor scrolls down over the avatar at 100% zoom
- **THEN** the page scrolls instead of zooming out

#### Scenario: Pan bounds
- **WHEN** the visitor drags a zoomed look far to one side
- **THEN** the render stops before it leaves the frame

### Requirement: Price calculator
The calculator SHALL compute the legacy indicative unit price and order total. It combines fabric cost by GSM and usage, cut-and-make, trims, volume tier, small-run surcharge, margin and freight method. Volume counts a set as one piece. GSM SHALL follow the fabric and MOQ SHALL follow the garments until the buyer edits them. Hints appear only when an input needs fixing.

#### Scenario: Same result as legacy
- **WHEN** the same garments, fabric, quantity, GSM, CM and shipping are entered on the new and legacy pages
- **THEN** both show the same tier, unit price, line items and total

#### Scenario: Below MOQ
- **WHEN** quantity is set below the look's MOQ
- **THEN** the quantity hint shows the legacy MOQ message

### Requirement: Order hand-off to quote
"Order now" and the request buttons SHALL navigate to `/quote` with the look name, style code, category, fabric, colour, wash, size type, quantity, GSM, MOQ, CM, shipping and estimate as query parameters, in the legacy parameter names.

#### Scenario: Order now
- **WHEN** the visitor clicks "Order now" with a configured look
- **THEN** `/quote` opens with those values in its form and selection card

### Requirement: Keyboard access
The style bar SHALL act as a radio group navigable with arrow keys, with side arrows that scroll when styles overflow. Garment, fabric and colour controls SHALL expose their pressed or checked state.

#### Scenario: Arrow keys in style bar
- **WHEN** focus is on a style and the visitor presses the right arrow key
- **THEN** the next style is selected and focused

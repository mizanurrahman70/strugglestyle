# Spec Delta

## Purpose

Lets a buyer describe the garments they want and send a quotation request to Struggle Style, prefilled from whatever they configured elsewhere on the site.

## ADDED Requirements

### Requirement: Prefill from the address
The quote form SHALL prefill these fields from query parameters, as the legacy page does:
- style from `look` and `style`
- fabric from `fabric` or `swatches`
- wash, quantity and size
- GSM, with " g/m²" appended
- shipping, matched by its first word
- the category checkbox, from `category` or a category word in the query

#### Scenario: Builder hand-off
- **WHEN** `/quote?look=Shirt%20%2B%20Trousers&style=SS-SHPT-W06&fabric=Poplin&quantity=500` is opened
- **THEN** Style reads "Shirt + Trousers (SS-SHPT-W06)", Fabric reads "Poplin" and Quantity reads 500

### Requirement: Selection summary card
When any builder parameter is present, the side card SHALL list it in the legacy order and format:
- Look, Style code, Fabric, Wash
- Size type, Quantity (in pcs), GSM, MOQ
- CM charge (in dollars), Shipping, Swatches

When `estimate` is present, the card SHALL also show the estimate per piece. Values SHALL be inserted as text, never as HTML.

#### Scenario: No parameters
- **WHEN** `/quote` is opened without a query
- **THEN** the selection card stays in its empty state

#### Scenario: Unsafe input
- **WHEN** a query value contains `<img onerror=...>`
- **THEN** it is displayed as literal text and no markup is injected

### Requirement: Required-field validation
On submit, the form SHALL require quantity ≥ 1, a non-empty name and a valid-looking email. It SHALL mark each failing field with its inline error, focus the first failing input, and clear a field's error as soon as it is edited.

#### Scenario: Missing email
- **WHEN** a visitor submits with name and quantity filled but an empty email
- **THEN** the email field shows "Enter a valid email.", gets focus, and no email hand-off happens

### Requirement: Attachment names
The tech-pack drop zone SHALL accept files by picker or drag-and-drop, highlight while a file is dragged over it, and list the chosen file names. Files SHALL NOT be uploaded; their names are added to the request as "(will send)".

#### Scenario: Dropping files
- **WHEN** a visitor drops `techpack.pdf` on the drop zone
- **THEN** "techpack.pdf" is listed under the drop zone

### Requirement: Email hand-off
A valid submission SHALL open the visitor's email app addressed to the settings contact email. The subject SHALL follow the legacy format "Quote request — <company> — <style>", and the body SHALL list every filled field plus builder MOQ, CM and estimate. The form SHALL then switch to the "Request ready to send" state and scroll it into view, with smooth scrolling unless reduced motion is preferred.

#### Scenario: Successful submit
- **WHEN** a visitor submits a valid form with company "Acme"
- **THEN** a `mailto:` link opens with subject starting "Quote request — Acme", and the confirmation panel replaces the form

### Requirement: Backend-ready submission seam
The submit step SHALL go through a single submission function. That way the later Strapi integration (or an API route) can store the request without changing the form's fields or validation.

#### Scenario: Future backend
- **WHEN** the submission function is switched from the email hand-off to an API call
- **THEN** the form UI, prefill and validation behave the same

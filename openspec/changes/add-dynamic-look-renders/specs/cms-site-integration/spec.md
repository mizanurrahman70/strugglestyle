# Spec Delta

## ADDED Requirements

### Requirement: Renders read once and refreshed on change
The website SHALL read all published renders in one request, cache them, and refresh them when a render, swatch or tile changes in the CMS.

#### Scenario: Render published
- **WHEN** an editor publishes or replaces a render
- **THEN** the next visit after the refresh shows the new picture

#### Scenario: Fewer requests
- **WHEN** a visitor opens a product page
- **THEN** the builder's pictures come from the one cached renders request, not one request per picture

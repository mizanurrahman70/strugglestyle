# Spec Delta

## MODIFIED Requirements

### Requirement: Products page unaffected
The Products page and the product pages SHALL read category cards and product collections, including detail photos, from the CMS when it is configured, and from the local data files when it is not. The 360° lookbook and the builder's garments, fabrics and pricing SHALL keep reading the local data files whether or not the CMS is configured.

#### Scenario: CMS configured
- **WHEN** the CMS URL is set
- **THEN** the `/products` cards and the `/products/[slug]` collection tabs and detail photos show the published CMS content, and the lookbook and builder options render exactly as before

#### Scenario: No CMS configured
- **WHEN** the CMS URL is not set
- **THEN** `/products` and `/products/[slug]` render from the local data files, including each collection's detail photos

#### Scenario: Publishing a collection change
- **WHEN** an editor publishes a change to a product collection's detail photos
- **THEN** the matching product page shows the new photos within one minute, without a redeploy

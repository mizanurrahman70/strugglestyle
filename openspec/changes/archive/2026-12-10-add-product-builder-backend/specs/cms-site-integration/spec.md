# Spec Delta

## MODIFIED Requirements

### Requirement: Products page unaffected
The Products page and the product pages SHALL read category cards, product collections with their detail photos, and the builder's options, rates and related cards from the CMS when it is configured, and from the local data files when it is not. The 360° lookbook SHALL keep reading the local data files whether or not the CMS is configured.

#### Scenario: CMS configured
- **WHEN** the CMS URL is set
- **THEN** the `/products` cards, the `/products/[slug]` collection tabs, detail photos, garments, fabrics, washes, size types, rates and related cards show the published CMS content, and the lookbook renders exactly as before

#### Scenario: No CMS configured
- **WHEN** the CMS URL is not set
- **THEN** `/products` and `/products/[slug]` render from the local data files, including the collections' detail photos and the builder options

#### Scenario: Publishing a builder change
- **WHEN** an editor publishes a change to the Product Builder
- **THEN** every product page shows it within one minute, without a redeploy

# Spec Delta

## MODIFIED Requirements

### Requirement: CMS source selected by configuration
The site SHALL read from the content API when the API URL (`CMS_API_URL`) is configured, and from the local data files when it is not.

#### Scenario: No CMS configured
- **WHEN** the site runs, or the tests run, without a CMS API URL in the environment
- **THEN** every page renders from the local data files, the admin bar and edit routes are disabled, and the existing tests pass unchanged

#### Scenario: CMS configured
- **WHEN** the CMS API URL is set
- **THEN** pages show published content from the API, including edits that are not in the local files

### Requirement: Token kept on the server
No secret (revalidation secret, JWT secrets, database URI) SHALL be sent to the browser. The admin's session tokens SHALL travel only in httpOnly cookies.

#### Scenario: Inspecting the client bundle
- **WHEN** the production build's client JavaScript is searched for secret values or their variable names
- **THEN** none is found

### Requirement: Products page unaffected
The Products page and the product pages SHALL read their content from the content API when it is configured, and SHALL render exactly as before from freshly seeded content.

#### Scenario: CMS configured
- **WHEN** the CMS API URL is set and the database is freshly seeded
- **THEN** `/products` and `/products/[slug]` render the same output as from the local data files

### Requirement: Protected revalidation endpoint
The endpoint the content server calls after a publish to refresh pages SHALL accept only requests carrying the shared secret.

#### Scenario: Request without the secret
- **WHEN** a request without the correct secret calls the revalidation endpoint
- **THEN** it is rejected with HTTP 401 and no cache is cleared

## ADDED Requirements

### Requirement: Pages render from sections
Each editable page SHALL render its sections in the stored order, skipping hidden sections, by looking up each section type's component. A section of a type the site does not know SHALL be skipped and logged, not break the page.

#### Scenario: Reordered sections
- **WHEN** an admin moves Quote Band above Latest News and publishes
- **THEN** the public home page shows Quote Band first

#### Scenario: Unknown type
- **WHEN** the published home page contains a section type the deployed site has no component for
- **THEN** the rest of the page renders and the server logs the unknown type

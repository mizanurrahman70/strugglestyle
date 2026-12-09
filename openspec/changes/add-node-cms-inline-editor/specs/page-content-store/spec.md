# Spec Delta

## Purpose

Stores each website page and content collection as a JSON document of typed sections, with a draft copy for editing, a published copy for visitors, and a version history.

## ADDED Requirements

### Requirement: Page as an ordered list of sections
Each page SHALL be stored as one document identified by a unique key (for example `home`, `about`, `settings`) and holding an ordered list of sections. Each section has a stable id, a registered type and its props.

#### Scenario: Reading the home page
- **WHEN** the website requests the published `home` page
- **THEN** it receives its sections in display order, each with `id`, `type` and `props`

### Requirement: Draft and published copies
Each page and collection entry SHALL keep a draft and a published copy. Saving edits SHALL change only the draft. Visitors SHALL only ever see the published copy.

#### Scenario: Draft not visible to visitors
- **WHEN** an admin changes the hero title in the draft but has not published
- **THEN** visitors still see the old title

### Requirement: Publish makes the draft live
Publishing SHALL validate the draft, copy it to the published copy, record who published and when, and notify the website to refresh the affected pages.

#### Scenario: Publish succeeds
- **WHEN** an admin publishes a valid draft
- **THEN** the published copy equals the draft and the public page shows the change within one minute

#### Scenario: Invalid draft
- **WHEN** an admin publishes a draft in which a required field is empty
- **THEN** publishing is refused with the list of invalid fields, by section and field path, and the published copy is unchanged

### Requirement: Content validated against the section registry
Every saved draft SHALL be checked against the registry schema of each section's type. Unknown section types, unknown fields and values of the wrong kind SHALL be rejected.

#### Scenario: Unknown section type
- **WHEN** a draft contains a section of type `notARealSection`
- **THEN** the save is rejected with a message naming that section

### Requirement: Version history and restore
Each publish SHALL store a version. The system SHALL keep at least the last 20 versions per document and SHALL let an admin restore any stored version as the new draft.

#### Scenario: Restore an earlier version
- **WHEN** an admin restores the version published yesterday
- **THEN** the draft becomes that content, and the site changes only after it is published

### Requirement: Discard draft
An admin SHALL be able to discard the draft, which resets it to the current published copy.

#### Scenario: Discard
- **WHEN** an admin discards unpublished hero changes
- **THEN** the draft equals the published copy again

### Requirement: Concurrent edit protection
Each draft save SHALL include the draft revision it was based on. A save based on an older revision SHALL be rejected with a conflict, not silently overwrite newer work.

#### Scenario: Two tabs editing
- **WHEN** an admin saves in tab A and then saves stale changes in tab B
- **THEN** tab B is told the page changed and is offered a reload

### Requirement: Collections as JSON entries
Repeating content (news articles, categories, certifications, brands, fabrics, team members, offices, product collections, product builders) SHALL be stored as entries of named collections, each entry validated by its collection schema, with draft, publish and an explicit order.

#### Scenario: Unique slug
- **WHEN** an admin saves a news article whose slug is already used by another article
- **THEN** the save is rejected with a message naming the slug

### Requirement: Public read API returns published content only
The public API SHALL return only published copies, and SHALL return 404 for a page key, collection or entry slug that does not exist or has never been published.

#### Scenario: Unpublished article
- **WHEN** a visitor requests an article that exists only as a draft
- **THEN** the API responds 404

### Requirement: Draft read for admins
A signed-in admin SHALL be able to read the draft copy of any page or entry. Draft reads SHALL require an admin and SHALL never be cached by the website.

#### Scenario: Draft read without login
- **WHEN** a request for the `home` draft has no admin token
- **THEN** the API responds 401

### Requirement: Linked sections
A page section SHALL be able to link to a section on another page instead of holding its own content. Reads SHALL fill in the linked content from the source page: the published copy for visitors and the draft for admins. Publishing the source page SHALL refresh every page that links to it.

#### Scenario: Home shows Manufacturing's process
- **WHEN** the website reads the published `home` page, whose process section links to the Manufacturing procurement section
- **THEN** the section comes back with Manufacturing's published process content

#### Scenario: Publishing the source refreshes home
- **WHEN** an admin publishes a change to the Manufacturing process section
- **THEN** both the Manufacturing page and the home page are refreshed

### Requirement: Link integrity
A link to a missing page or section, to a section type that cannot be linked, or to another link SHALL be rejected on save. A section that other pages link to SHALL NOT be removable, and the refusal SHALL name the linking pages.

#### Scenario: Link to a missing section
- **WHEN** an admin saves a home draft whose process section links to a Manufacturing section id that does not exist
- **THEN** the save is rejected with a message naming that section

#### Scenario: Removing a linked source
- **WHEN** an admin removes the procurement section from the Manufacturing draft while home links to it
- **THEN** the save is refused with a message naming the home page

# Spec Delta

## Purpose

Lets a signed-in admin edit any website page in place: open the page's edit view, click a section, change it in a side panel, preview it, and publish it, while edit views stay private and out of search engines.

## ADDED Requirements

### Requirement: Admin bar on every page
When a signed-in admin views any public page, a bar SHALL be shown along the top with the admin's name, an Edit button for the current page and a Log out button. Visitors SHALL never receive the bar's markup or its script.

#### Scenario: Admin visits About
- **WHEN** a signed-in admin opens `/about`
- **THEN** the admin bar is shown and its Edit button links to `/edit/about`

#### Scenario: Visitor visits About
- **WHEN** a visitor who is not signed in opens `/about`
- **THEN** the page has no admin bar and loads no editor code

### Requirement: Edit route per page
Each editable public page at path `P` SHALL have an edit view at `/edit` + `P` (home at `/edit`). The edit view renders the page from its draft using the same components as the public page.

#### Scenario: Opening the home editor
- **WHEN** an admin presses Edit on the home page
- **THEN** `/edit` opens and shows the home page built from its draft, looking the same as the live page

### Requirement: Edit routes require sign-in
Requests for `/edit/*` and `/admin/*` from anyone who is not signed in SHALL redirect to `/login`, with the original path kept so the admin returns there after signing in.

#### Scenario: Visitor guesses the edit URL
- **WHEN** a visitor opens `/edit/about`
- **THEN** they are redirected to `/login?next=/edit/about`

### Requirement: Edit routes not indexed
`/edit/*`, `/admin/*` and `/login` SHALL respond with an `X-Robots-Tag: noindex, nofollow` header and a robots `noindex, nofollow` meta tag, SHALL be listed as `Disallow` in `robots.txt`, SHALL never appear in the sitemap, and SHALL be sent with `Cache-Control: no-store`.

#### Scenario: Crawler fetches the edit route
- **WHEN** a search crawler requests `/edit`
- **THEN** it receives a redirect to `/login`, and `/login` carries the noindex header and meta tag

#### Scenario: robots.txt
- **WHEN** anyone requests `/robots.txt`
- **THEN** it contains `Disallow: /edit`, `Disallow: /admin` and `Disallow: /login`

### Requirement: Selecting a section
In the edit view, every section SHALL show an outline and its label on hover. Clicking a section SHALL select it and open its side panel. Links and buttons inside sections SHALL NOT navigate while editing.

#### Scenario: Clicking the hero
- **WHEN** the admin clicks the hero in `/edit`
- **THEN** the hero is outlined as selected and the side panel opens titled "Hero"

### Requirement: Side panel generated from the schema
The side panel SHALL show one input per field of the selected section, using the section's registry definition, with labels, help text, required markers and validation messages next to the field.

#### Scenario: Required field emptied
- **WHEN** the admin clears a hero slide title
- **THEN** the field shows "Required" and Save is disabled until it is fixed

### Requirement: Editing repeater items
For a repeater field the panel SHALL list the items, each one collapsible and labelled by its first text field. The admin SHALL be able to add an item with +, remove it (with confirmation), duplicate it and reorder it by dragging or with move up and down buttons.

#### Scenario: Hero with five slides
- **WHEN** the admin opens the hero panel
- **THEN** it lists 5 slides, each with image, mobile image, label, title lines and text

#### Scenario: Add a sixth slide
- **WHEN** the admin presses + under the slides
- **THEN** a sixth slide with default content is added at the end, opened for editing, and shown in the canvas slideshow

### Requirement: Live canvas updates
Changes in the side panel SHALL appear on the canvas within half a second, without reloading the page.

#### Scenario: Typing a title
- **WHEN** the admin types a new title for slide 2
- **THEN** slide 2 on the canvas shows the new title as it is typed

### Requirement: Manage page sections
The admin SHALL be able to add a section of any type allowed on the page, remove a section, hide a section without deleting it, and reorder sections.

#### Scenario: Hide a section
- **WHEN** the admin hides Proof Stats and publishes
- **THEN** the public home page no longer shows Proof Stats, and it can still be shown again from the editor

### Requirement: Autosaved draft
Edits SHALL be saved to the draft automatically within a few seconds of the last change, and the editor SHALL show whether the draft is saved, saving or has unsaved changes. Leaving with unsaved changes SHALL ask for confirmation.

#### Scenario: Browser closed and reopened
- **WHEN** the admin edits the hero, waits for "Saved", closes the tab and reopens `/edit`
- **THEN** the edits are still there in the draft and are not live

### Requirement: Preview
A Preview button SHALL show the page from the current draft full screen, without editor outlines, panels or toolbar, at desktop, tablet and mobile widths, with a way back to editing.

#### Scenario: Preview on mobile width
- **WHEN** the admin presses Preview and picks Mobile
- **THEN** the draft page is shown in a mobile-width frame exactly as visitors would see it after publishing

### Requirement: Save publishes the page
A Save button SHALL publish the draft. When it succeeds the editor SHALL confirm "Published" and the public page SHALL show the change. When it fails the editor SHALL show the reasons and keep the draft.

#### Scenario: Save
- **WHEN** the admin changes slide 1's image and presses Save
- **THEN** "Published" is confirmed and the public home page shows the new image within one minute

### Requirement: Discard and history in the editor
The editor SHALL offer Discard changes (reset the draft to published) and a version history list from which a version can be restored into the draft.

#### Scenario: Discard
- **WHEN** the admin presses Discard changes and confirms
- **THEN** the canvas shows the published content again

### Requirement: Linked section opens its source page
In the edit view, a section whose content belongs to another page SHALL be marked with the name of that page and SHALL NOT be edited in place. Clicking it SHALL open the source page's edit view with that section selected, scrolled into view and its side panel open, with a link back to the page the admin came from. Unsaved draft changes SHALL be saved before leaving.

#### Scenario: Process flow on the home editor
- **WHEN** the admin clicks "From purchase order to shipped cartons" in `/edit`
- **THEN** the section is labelled "From Manufacturing", the editor opens `/edit/manufacturing?section=<procurement section id>`, that section is selected with its panel open, and "Back to Home" returns to `/edit`

#### Scenario: Categories on the home editor
- **WHEN** the admin clicks the categories carousel in `/edit`
- **THEN** the editor opens the Products edit view with the categories section selected

#### Scenario: Edit at the source shows on home
- **WHEN** the admin changes the process title in the Manufacturing editor and presses Save
- **THEN** both the public `/manufacturing` and the public home page show the new title within one minute

### Requirement: Deep link to a section
An edit view opened with `?section=<id>` SHALL select that section, scroll it into view and open its panel. An id that is not on the page SHALL open the page with nothing selected.

#### Scenario: Unknown section id
- **WHEN** the admin opens `/edit/manufacturing?section=missing`
- **THEN** the Manufacturing editor opens with no section selected and no error

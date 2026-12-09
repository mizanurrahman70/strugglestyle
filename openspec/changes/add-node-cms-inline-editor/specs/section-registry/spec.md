# Spec Delta

## Purpose

Defines each kind of page section once, giving its editable fields, defaults and rules, so the server, the editor and the website agree, and a new section type can be added without changing the backend or the editor.

## ADDED Requirements

### Requirement: One definition per section type
Each section type SHALL have exactly one registry definition with a type name, a plain-language label, its fields, default props and the pages it may appear on. Both the server validation and the editor form SHALL use this same definition.

#### Scenario: Same rules on both sides
- **WHEN** the registry marks the hero slide title as required
- **THEN** the editor shows the field as required and the server rejects a draft without it

### Requirement: Supported field kinds
The registry SHALL support these field kinds: short text, multi-line text, rich text, number, boolean, select (fixed options), link (label and URL), image (media reference and alt text), list of text lines, repeater (a list of items with their own fields), and a group of nested fields.

#### Scenario: Hero slides as a repeater
- **WHEN** the hero definition declares `slides` as a repeater of image, mobile image, label, title lines and text
- **THEN** the editor renders a list of slides, each editable with those inputs

### Requirement: Repeater limits
A repeater field SHALL be able to declare a minimum and maximum number of items. The editor SHALL prevent going outside the limits and the server SHALL reject drafts that do.

#### Scenario: Last slide
- **WHEN** the hero requires at least 1 slide and only 1 remains
- **THEN** its remove control is disabled

### Requirement: Adding a new section type
Adding a section type SHALL need only a new registry definition and a matching website component. No backend route, database migration or editor code change SHALL be needed.

#### Scenario: New testimonials section
- **WHEN** a developer adds a `testimonials` definition and component and deploys
- **THEN** an admin can add a Testimonials section to an allowed page, edit it and publish it

### Requirement: Defaults for new sections and items
Each definition SHALL provide default props, and each repeater SHALL provide a default item, so a newly added section or item is valid to render at once.

#### Scenario: Adding a slide
- **WHEN** an admin presses + on the hero slides
- **THEN** a new slide appears with placeholder text and image and the canvas renders it without errors

### Requirement: Schema version and migration
Each definition SHALL carry a version number. When a definition changes shape, it SHALL provide a migration from the previous version, and stored sections SHALL be migrated when they are read.

#### Scenario: Field renamed
- **WHEN** the hero definition moves to version 2, which renames `text` to `body`, with a migration
- **THEN** pages saved with version 1 still render and open in the editor with `body` filled

### Requirement: Linkable section types
A definition SHALL be able to declare that other pages may link to its sections. Only linkable types SHALL be accepted as link targets. The process flow and categories types SHALL be linkable.

#### Scenario: Linking a non-linkable type
- **WHEN** a draft links to a section whose type is not linkable
- **THEN** the save is rejected with a message naming that section

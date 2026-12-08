# component-styling Specification

## Purpose

Defines where component styling lives so each component can be read and changed in one file.

## Requirements

### Requirement: Classes live in the component
A component's Tailwind classes SHALL be written in its own JSX `className` props. The project SHALL NOT keep component class strings in separate `classes` files.

#### Scenario: No classes files
- **WHEN** the `components/` folder is searched for `classes*.js` files
- **THEN** none exist

#### Scenario: Reading a component
- **WHEN** a developer opens a component file
- **THEN** every Tailwind class that styles it is visible in that file

### Requirement: Rendering is unchanged
Moving classes SHALL NOT change the rendered output of any page.

#### Scenario: Parity
- **WHEN** the parity comparison runs on a converted page
- **THEN** it shows no visual differences beyond the existing tolerance

### Requirement: Tailwind stays
The project SHALL keep Tailwind CSS, its PostCSS config and the class-merging helper.

#### Scenario: Tooling
- **WHEN** `package.json` and `postcss.config.mjs` are inspected
- **THEN** Tailwind, `@tailwindcss/postcss` and `tailwind-merge` are still present

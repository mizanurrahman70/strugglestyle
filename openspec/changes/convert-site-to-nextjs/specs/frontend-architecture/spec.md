# Spec Delta

## Purpose

Sets the source-organization rules the Struggle Style frontend must keep: small single-purpose files, predictable folders, utilities placed by scope, and a minimal client-side JavaScript footprint.

## ADDED Requirements

### Requirement: File size limit
No hand-written source file (JavaScript, JSX or CSS) SHALL exceed 250 lines. Generated files, lockfiles and content data files are exempt.

#### Scenario: Line-count check
- **WHEN** the line-count check script runs over `app/`, `components/`, `services/`, `utils/` and `styles/`
- **THEN** it reports no file over 250 lines and exits successfully

#### Scenario: Oversized file
- **WHEN** a developer adds a 260-line component
- **THEN** the check fails and names that file

### Requirement: One component per file
Each file SHALL define and export at most one React component. Related small components SHALL live as separate files inside their parent feature's folder. They are not bundled into the parent's file.

#### Scenario: Feature folder
- **WHEN** the certifications section is inspected
- **THEN** its section component, its tile component and its marquee-row component are each in their own file under the same feature folder

### Requirement: Section-per-component pages
Each page route file SHALL only compose section components in page order, plus fetch or pass data. Each visual section of a page SHALL be its own component.

#### Scenario: Home page file
- **WHEN** the home route file is read
- **THEN** it consists of section components (hero, proof stats, products, process, certifications, reach, latest, quote band) in legacy order, with no section markup inline

### Requirement: Utility placement by scope
Helpers used by more than one feature SHALL live in the root `utils/` folder. Helpers used by only one feature SHALL live in that feature folder's own `utils.js`. A feature utility used by a second feature SHALL be moved to root `utils/`.

#### Scenario: Feature-only helper
- **WHEN** a helper builds look-image paths only for the product builder
- **THEN** it lives in the product builder folder's `utils.js`, not in root `utils/`

#### Scenario: Shared helper
- **WHEN** the reduced-motion check is used by the hero, the carousels and the count-up
- **THEN** it lives in root `utils/` and is imported from there

### Requirement: Server components by default
Components SHALL be Server Components unless they need browser-only features: state, effects, event handlers, browser APIs, observers or storage. Client Components SHALL be the smallest interactive leaf. Static markup and data SHALL stay on the server and be passed in as props or children.

#### Scenario: Static section
- **WHEN** the sustainability content rows render
- **THEN** they ship no component JavaScript to the browser, and only the "See more" toggle is a Client Component

#### Scenario: Interactive section
- **WHEN** the certifications marquee renders
- **THEN** the section heading and logo markup are rendered on the server, and only the behaviour that needs the browser runs client-side

### Requirement: Tailwind CSS as the styling system
Components SHALL be styled with Tailwind CSS utility classes. A component-layer stylesheet is allowed only for rules utilities cannot express, such as keyframes, decorative pseudo-elements and complex sibling or descendant selectors. Plain CSS files SHALL NOT be used for ordinary layout, spacing, colour or typography. No component kit (such as Bootstrap or a UI library) SHALL be added.

#### Scenario: Ordinary section styling
- **WHEN** the proof-stats section is inspected
- **THEN** its layout, spacing, colours and typography come from Tailwind classes in its JSX, with no section stylesheet

#### Scenario: Dependency review
- **WHEN** `package.json` dependencies are reviewed
- **THEN** they contain the framework, React and Tailwind CSS, but no Bootstrap or component library

### Requirement: Legacy design values as the Tailwind theme
The Tailwind theme SHALL define the legacy design values: colour palette, font stacks, radii, shadows, container width, breakpoints and easing curves. Components SHALL use these named tokens rather than raw values wherever a token exists. Tailwind defaults that would change the legacy look SHALL be overridden.

#### Scenario: Brand colour
- **WHEN** a component needs the legacy `--green-700` colour
- **THEN** it uses the theme's colour token (for example `bg-green-700`), which resolves to `#8C6B27`

#### Scenario: Breakpoint matches legacy exactly
- **WHEN** the viewport is exactly 640 px wide
- **THEN** the phone styles apply, as the legacy `max-width:640px` media query does

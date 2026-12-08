# Spec Delta

## Purpose

Guarantees that the Next.js site looks and behaves exactly like the legacy static site. The legacy pages in `legacy/` are the reference for every visual and interactive detail.

## ADDED Requirements

### Requirement: Pixel-identical rendering
Each page SHALL render identically to its legacy counterpart at 375, 768, 1280 and 1440 px viewport widths. This covers layout, spacing, typography, colors, radii, shadows, images and copy. Screenshot comparison against `legacy/` SHALL show no visible difference beyond anti-aliasing noise.

#### Scenario: Desktop comparison
- **WHEN** `/about` and `legacy/about.html` are captured as full-page screenshots at 1440 px after animations settle
- **THEN** the two screenshots show no visible layout, color or text difference

#### Scenario: Phone comparison
- **WHEN** `/quote` and `legacy/quote.html` are captured at 375 px
- **THEN** the form, side cards, header and footer match the legacy layout

### Requirement: Identical copy, semantics and accessibility attributes
Pages SHALL keep the legacy text content, heading levels, landmark elements, `id` anchors, `alt` text and ARIA attributes.

#### Scenario: In-page anchors still work
- **WHEN** a visitor opens `/#certifications`
- **THEN** the page scrolls to the certifications section, as the legacy page does

#### Scenario: Screen reader labels
- **WHEN** the hero slide dots are inspected
- **THEN** they expose `role="tab"`, the slide labels and `aria-selected` exactly as the legacy markup does

### Requirement: Shared chrome behavior
The header SHALL keep its legacy behavior. It is transparent over a dark hero and becomes solid (`scrolled`) after 40 px of scroll. The logo variant switches between dark and light. The burger toggles the mobile menu and updates `aria-expanded`.

#### Scenario: Scroll state
- **WHEN** a visitor scrolls more than 40 px on any page
- **THEN** the header switches to its solid style, as in the legacy site

#### Scenario: Mobile menu
- **WHEN** a visitor on a 375 px viewport taps the burger button
- **THEN** the mobile menu opens, the button's `aria-expanded` becomes `true`, and tapping again closes it

### Requirement: Scroll reveal and count-up motion
Elements marked for reveal SHALL fade in once when they enter the viewport, using their legacy stagger delays. Count-up numbers SHALL animate to their target values over the legacy duration.

#### Scenario: Reveal on scroll
- **WHEN** a revealable card scrolls into view
- **THEN** it animates in once and stays visible when scrolled away and back

#### Scenario: Count-up
- **WHEN** a factory-capability number enters the viewport
- **THEN** it counts from 0 to its target with the legacy ease-out curve over about 1.4 s

### Requirement: Reduced-motion support
When the visitor prefers reduced motion, the site SHALL show every reveal and count-up end state immediately and stop autoplay and shimmer animations, matching the legacy site.

#### Scenario: Reduced motion enabled
- **WHEN** a visitor with `prefers-reduced-motion: reduce` opens `/`
- **THEN** all sections are visible without transitions, and count-ups show final values immediately

### Requirement: Home page interactions
The home page SHALL reproduce the legacy hero slideshow:
- 6 s auto-advance in a fixed slide order
- the dots jump to a slide
- a pause/play button
- the slideshow pauses on hover or focus
- it starts only after the intro preloader opens

The page SHALL also reproduce the endless category carousel, the two-row brand and certification marquees with the market filter, and the latest-news cards.

#### Scenario: Slideshow dots
- **WHEN** a visitor clicks the fourth hero dot
- **THEN** the Energy slide, its title and its text are shown, and the auto-advance timer restarts

#### Scenario: Market filter
- **WHEN** a visitor selects a market pill in the "Trusted by brands" section
- **THEN** only that market's logos stay in the marquee, and the empty-state message appears if none match

### Requirement: Products page interactions
The products page SHALL reproduce the legacy endless category carousel and the 360° lookbook ring:
- the carousel shows 5, 3 or 1 visible cards by width, with arrows and swipe, and the centred card plays its clip
- the ring rotates by drag, swipe or arrow, with the in-look panel updating its name, pieces, MOQ and style code

#### Scenario: Carousel fit
- **WHEN** the products page is viewed at 1280 px, 768 px and 375 px
- **THEN** exactly 5, 3 and 1 category cards are fully visible, respectively

#### Scenario: Lookbook rotation
- **WHEN** a visitor drags the lookbook ring one step
- **THEN** the next look moves to the front and the side panel shows that look's details

### Requirement: Video on every category card
Every card in the "Offering a diverse range of products" carousel, on Home and on Products, SHALL have a video clip. This is the one approved difference from the legacy site, where Lingerie has none. Clips come from the content layer, so each can be replaced without code changes. Until Lingerie has its own clip, it SHALL use the existing `media/clips/woven.mp4`. Playback SHALL stay as in legacy: only the centred or hovered card plays its clip, and the other cards show their still photo.

#### Scenario: Lingerie card becomes active
- **WHEN** the Lingerie card becomes the centred card
- **THEN** its clip plays over the card, with the same loading state as the other categories

#### Scenario: Only the active card plays
- **WHEN** the carousel shows five cards at 1280 px
- **THEN** only the centred (or hovered) card's video is playing, and the other four show still photos

#### Scenario: Clip replaced in content
- **WHEN** the Lingerie clip URL in the content source is changed to a new file
- **THEN** the card plays the new clip with no component change

### Requirement: Manufacturing page interactions
The manufacturing page SHALL reproduce the legacy interactions:
- the order-procurement flow chart, with live-measured connectors on desktop and a chip rail on mobile, both driving one detail card
- the factory-profile two-slide carousel, with arrows, dots and keyboard paging
- the partner-logo country filter
- the count-up figures

#### Scenario: Flow chart step
- **WHEN** a visitor selects step 3 in the flow chart
- **THEN** the connectors up to step 3 take the progressed colour and the detail card shows step 3's content

#### Scenario: Resize keeps connectors aligned
- **WHEN** the window is resized while the flow chart is visible
- **THEN** the connector lines are re-measured and stay attached to their nodes

### Requirement: About and Sustainability interactions
The About page SHALL reproduce the CEO letter's paragraph-by-paragraph reveal on scroll and the office-location map switcher. The Sustainability page SHALL reproduce the "See more / See less" toggles.

#### Scenario: Location switch
- **WHEN** a visitor selects a different office on `/about`
- **THEN** the map and address switch to that office, as in the legacy page

#### Scenario: See more
- **WHEN** a visitor clicks "See more" in a sustainability section
- **THEN** the longer description expands and the button reads "See less"

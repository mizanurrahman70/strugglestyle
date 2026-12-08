# Spec Delta

## Purpose

Defines what visitors see while pages, data and media load: the first-visit intro, route skeletons, section fallbacks and video-clip loading states. All of them match the legacy visuals.

## ADDED Requirements

### Requirement: First-visit intro preloader
On a visitor's first arrival at the home page in a browser session, the site SHALL show the legacy denim-zipper intro before first paint, then open it once the page is ready. It SHALL be shown at least 1.5 s and at most 8 s.

#### Scenario: First visit
- **WHEN** a visitor opens `/` in a new session from an external referrer
- **THEN** the zipper covers the page with no flash of content, and unzips once the page is ready

#### Scenario: Skipped intro
- **WHEN** the visitor reloads, uses back/forward, arrives from another page of the site, or has already seen the intro this session
- **THEN** no intro is shown

#### Scenario: Forcing the intro
- **WHEN** the URL contains `?intro`
- **THEN** the intro is shown even if it was already seen

### Requirement: Intro hold for critical media
Interactive sections SHALL be able to keep the intro closed until a critical clip can play, but never beyond the 8 s maximum.

#### Scenario: Held by the carousel clip
- **WHEN** the active home carousel card is marked to hold and its clip is still loading
- **THEN** the intro stays closed until the clip can play or 8 s pass, whichever is first

### Requirement: Route loading skeletons
While a route segment is loading, the site SHALL show a skeleton matching the legacy shimmer design for that layout. The variants are:
- products: stage and grid
- manufacturing: generic layout

The home page has no route skeleton, as in the committed legacy site. Skeletons SHALL respect reduced motion.

#### Scenario: Navigating to Products
- **WHEN** a visitor clicks Products in the header and the page is not yet ready
- **THEN** the products skeleton (stage plus cards) is shown in the legacy cream shimmer until the page renders

#### Scenario: No home skeleton
- **WHEN** a visitor navigates to Home from another page of the site
- **THEN** no route skeleton is shown; the home page appears as soon as it is ready (the intro preloader rules still apply on first arrival)

### Requirement: Section-level suspense fallbacks
Sections that depend on content-service data SHALL stream in behind their own fallback. A slow section SHALL NOT block the header, the hero or sections above it.

#### Scenario: Slow latest-news data
- **WHEN** the latest-news data takes 2 s to resolve
- **THEN** the rest of the home page is already visible, and the latest-news area shows its card skeleton until the data arrives

### Requirement: Clip loading state
While a category card's clip is loading, the active card SHALL show the small gold logo with a shimmer line over its photo after a 250 ms delay. The delay avoids a flash for cached clips. Each clip SHALL give up after 8 s and fall back to the photo.

#### Scenario: Slow clip
- **WHEN** the centred card's clip has not loaded after 250 ms
- **THEN** the mini loader appears over the card, and it disappears when the clip starts playing

#### Scenario: Clip error
- **WHEN** a clip fails to load
- **THEN** the card keeps showing its still photo without a loader

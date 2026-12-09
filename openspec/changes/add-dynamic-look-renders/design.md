# Design

## Context

Pictures are found by file-name templates in `frontend/components/product-builder/utils.js` (`lookUrl`, `tileUrl`, `swatchUrl`, `swatchSmallUrl`, `warmUrls`). `add-product-builder-backend` made the options CMS-driven but locked keys to a known list (`backend/src/api/product-builder/validate.js`) because every key needs a picture. Assets today: 84 renders per fabric (9 one-garment-or-pair slots × 4 colours + 4 two-garment pairs × 12 colour pairs) for ss-w06, ss-s07 and the unused ss-d01 (252 files), and 32 colours × normal + `-sm` swatches (64 files, 8 used). Colour ids can contain dashes (`mid-wash`), so a file name cannot be parsed reliably without knowing the colour ids.

## Goals / Non-Goals

**Goals:**
- Every builder picture is replaceable from the CMS; options are editable without developer help.
- A published builder is always complete: no combination a visitor can select lacks a picture.
- Site keeps working with no CMS and with a partly filled CMS.

**Non-Goals:**
- Generating renders (they are produced outside the CMS and uploaded).
- Changing pricing, washes, sizes, shipping or the look-page layout.
- The unused `views` toggle.

## Decisions

**D1. Render entries use structured fields, not a file name.** Fields: `first`, `second` (optional), `fabric`, `colourFirst`, `colourSecond` (optional), `image`. Keys are plain text checked against the builder, not relations, because builders are entries with components (no stable target). Alternative: parse file names at runtime, rejected for the dash ambiguity. Alternative: relations to components, not possible in Strapi 5.

**D2. Look Render is a collection with draft and publish.** An editor can upload a render as draft and publish it with the builder. A unique compound key (`first|second|fabric|colourFirst|colourSecond`) is checked in a document-service middleware, like the builder check.

**D3. Swatches and tiles are media fields on the existing components.** `swatch`, `smallSwatch` on `builder.fabric-colour`; `tile` on `builder.garment`. Alternative: more render-like entries, rejected as heavier with no benefit.

**D4. One lookup, template fallback.** The frontend normalizer returns a map keyed by the compound key; `lookUrl` and friends take the map first and fall back to the template. They remain the only seams, so components do not change. Colour pair order follows the existing rule (same colour → `a`, else `a-b`) for the key.

**D5. Required set is computed from the builder.** For each fabric: every garment pair the builder allows (top+bottom, or a full garment alone) × colour (same colour per slot) plus mixed pairs for two-garment looks. The check runs on publish of the builder only, so drafts stay free. The message groups missing keys by fabric and caps the list.

**D6. Remove the known-key lock, keep uniqueness.** `KNOWN` and `COLOURS` become: keys unique and matching `^[a-z0-9-]+$`; at least one garment, one fabric, one colour per fabric; garment type in top/bottom/full. The permission `lock` list for key/type/code/focus loses those paths. New garment fields: `initial` (starting selection) and `quoteLink`; the reducer's initial state and the quote link read them, with today's values as defaults.

**D7. Dependent protection.** Unpublishing or deleting a render a published builder needs is refused (middleware on `look-render`), so the check cannot be bypassed afterwards. Alternative: warn only, rejected because it allows broken pages.

**D8. Cache.** One request `/api/look-renders?pagination[pageSize]=100` paged and merged, tag `look-renders`, webhook map entry `look-render: 'look-renders'`; media changes already refresh via `media.update`. 250+ small rows is acceptable payload; fields limited to keys and image url.

**D9. Seed.** Parse local files by trying the known fabric and colour ids (longest match first). Files that do not parse are skipped and logged. Seed includes ss-d01 renders only if that fabric exists in the builder; otherwise skipped (see Open Questions).

## Risks / Trade-offs

- Required-set rule too strict (some pairs are intentionally absent) → compute it from the same function the frontend uses to decide selectable pairs, and cover it with a parity test.
- Large media upload by hand is slow → Editor can bulk-upload in the media library; each render still needs an entry, so a bulk-create path is provided by the seed script for a folder.
- Editors can break the quote link or type → validation limits type to the enum and link to a known route prefix.
- Removing a colour a visitor selected → reducer falls back to the fabric's first colour.

## Migration Plan

Archive the two earlier changes, deploy the backend, run the seed (creates renders and attaches swatches and tiles), tick `find`/`findOne` on Look Render in the Website API token, publish the default builder, deploy the frontend. Rollback: frontend falls back to templates, so reverting the backend leaves the site working.

## Open Questions

- Seed the 84 ss-d01 renders? Default: yes only if the editor adds that fabric.

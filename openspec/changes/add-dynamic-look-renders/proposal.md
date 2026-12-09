# Proposal

## Why

The Product Builder's text and prices come from Strapi, but its pictures and structure do not. The avatar shown for a garment pair, fabric and colour is found by building a file name (`products/woven/looks/shirt-skirt-ss-w06-white.webp`) and the swatch and tile images the same way. Because of that, garments, fabrics and colours are locked to a fixed list: an editor cannot add a fabric, a colour or a garment, because no picture would exist for it. The editor should control every image and the full option list from the CMS.

## What Changes

- New **Look Render** collection: one entry per picture of the avatar wearing a garment pair in a fabric and colour (garment in the first slot, garment in the second slot, fabric, first colour, second colour, image). Draft and publish.
- Fabric colours gain a **swatch** image and a **small swatch** image (media fields). Garments gain a **tile** image.
- The builder reads pictures from these entries. Where no entry exists, it falls back to today's file-name templates, so the site never shows a broken picture and works without the CMS.
- **BREAKING (editor rules from `add-product-builder-backend`)**: the known-key lock is removed. An editor can add, remove and re-key garments, fabrics and colours, and edit garment type, code, zoom focus, initial selection and the quote link. The permission lock list for those fields is removed.
- **Publish check**: a Product Builder entry cannot be published while a required render is missing; the message lists the missing combinations.
- Garment, fabric and colour keys must be unique within their list and match a safe pattern; the old fixed-key list is replaced by this rule.
- Website loads all renders in one cached request, with a new revalidate tag so a render change shows without a rebuild.
- Seed loads today's renders (including the 84 for the unused fabric ss-d01), swatches and tiles from `frontend/public`, idempotently.

## Capabilities

### New Capabilities
- `look-renders`: render entries, swatch and tile images, how the builder resolves a picture, completeness check before publish, and what an editor may add or change.

### Modified Capabilities
- `cms-default-content`: seed loads existing renders, swatches and tiles.
- `cms-site-integration`: website reads renders with a fallback and refreshes on change.

## Impact

- Backend: new `look-render` collection, `swatch`/`smallSwatch` on `builder.fabric-colour`, `tile` on `builder.garment`, extra garment fields (initial selection, quote link), validation (`validate.js` rewritten from fixed keys to uniqueness + completeness), permission matrix and lock list, seed mappers.
- Frontend: `components/product-builder/utils.js` (`lookUrl`, `tileUrl`, `swatchUrl`, `swatchSmallUrl`, `warmUrls`), `services/products/` (renders query, normalizer, tag), `utils/revalidate.js`, builder reducer initial state, quote link.
- Depends on `add-products-collections-backend` and `add-product-builder-backend`; archive both first.
- Media: about 250 renders and 64 swatch files move into the Strapi media library.

# Design

## Context

See proposal.md (Why) for the motivation and specs/ for the required behavior.

How it works today:
- `data/productBuilder.js` defines one `woven` object (look and swatch path templates, `sampleDays`, `initial` selection, `garments`, `fabrics`, `related`, `washes`, `sizeTypes`, `pricing`) and spreads it into all five `productBuilders` entries. After the previous change, only `styles` differs per page and comes from Strapi.
- `getProductBuilder(slug)` returns the local entry with `styles` replaced by `getCollections(slug)`.
- The builder reads `garments`, `fabrics`, `washes`, `sizeTypes`, `pricing`, `quoteUrl`, `look`, `swatch` and `views`. `RelatedLooks` reads `related`. `pricing.js` and `utils.js` expect today's shapes, including tuples: `washes` as `[id, label, note, cost]`, `sizeTypes` as `[id, label, run, extra]`, `fabric.colours` as `[id, name, hex, tint?]`, `volume` as `[qty, discount]`, `lead` as `[lo, hi]`.
- Look images are named by ids: `{first}-{second}-{fabric}-{colour}.webp`. Only the two fabrics and their four colours each have renders, for the five garments' combinations.
- Rates are marked SAMPLE in the data and need client confirmation.

## Goals / Non-Goals

**Goals:**
- Let the editor change every name, number, hex code and description the builder shows, with the same fallback pattern as other content.
- Keep the calculator, reducer and components untouched: the normalizer returns exactly today's catalogue shape.

**Non-Goals:**
- Adding garments, fabrics or colours (they need renders), per-page builders, changing the price formulas, moving the lookbook.

## Decisions

### D1. A collection, "Product Builder", with components
`api::product-builder.product-builder` (collection type, API path `product-builders`, draft & publish). Fields on each entry: `name` (the list label, e.g. "Default" or "Denim") and an optional `category` (relation to Category). An entry with no category is the default. Components under `src/components/builder/`:
- `garment`: `key` (locked), `label`, `type` (locked enum `top | bottom | full`), `code` (locked), `moq`, `leadMin`, `leadMax`, `use`, `cm`, `focusY` and `focusZoom` (locked), `build` (text, one note per line).
- `fabric`: `key` (locked), `label`, `short`, `code` (locked), `composition`, `gsm` (text, e.g. "115 GSM"), `grams` (integer), `pricePerKg`, `weave`, `care`, `colours` (repeatable `fabric-colour`).
- `fabric-colour`: `key` (locked), `name`, `hex` (it is also the tint behind the look).
- `wash`: `key` (locked), `label`, `note`, `costPerPiece`. `size-type`: `key` (locked), `label`, `sizeRun`, `extraFabric` (fraction).
- `shipping-method`: `key` (locked), `label`, `perKg`, `minimum`, `days`.
- `volume-tier`: `fromQty`, `discount`.
- `related-look`: `label`, `category` (relation to Category, which gives the link), `moq` (text, as shown), `photo`, `hoverPhoto`. The normalizer returns the photos as URL strings, as the card already takes.
- Plain fields on the type: `sampleDaysMin`, `sampleDaysMax`, price settings `wastage`, `trims`, `packing`, `packKg`, `margin`, `smallRunStep`, `smallRunCap`, `gsmMin`, `gsmMax`.
- **Why one collection of whole builders, not a collection per kind**: a builder is one small configuration read together; a collection per garment, fabric, wash and so on would be many entries with no useful independent publishing. The existing `fabric` collection (swatch studio) is a different list with different fields and is left alone.
- **Why a collection with a category relation**: the data is identical for the five pages today, but the client wants to be able to give any page its own garments, fabrics and rates. One default plus optional per-category entries covers both without duplicating anything until the editor needs it.
- **A category entry replaces the default whole, with no field-by-field merge.** To customise a page the editor duplicates the default entry, sets its category and edits the copy. This keeps what a page shows predictable (it is one entry, never a mix), and keeps the shape the normalizer returns unchanged. Alternative: merge the category entry over the default so only changed fields are filled in. It is shorter to edit, but arrays of garments and fabrics make "empty means inherit" ambiguous, and an edit to the default could silently change a customised page. Rejected.
- Image-bound and code-bound values (`key`, `type`, `code`, focus) are read-only for the Editor through the permission matrix's `lock` list (field-level permission, nested paths such as `garments.key`), like Category's `slug`. Locking fields does not stop the editor adding or removing a repeatable entry, so a lifecycle validation on the type (before create and update) rejects a save whose garments, fabrics, colours, washes, size types or shipping methods do not match the known keys exactly once each, with a message the editor can read. The same validation keeps the entries consistent: at most one entry without a category (the default), at most one entry per category, and no deleting the default. It looks the other entries up through the document service, and excludes the entry being saved. The `key` fields are required strings, checked against the known list by that validation.
- **Alternative**: store the whole catalogue as one JSON field. It is simple, but the editor would hand-edit JSON and nothing would be validated. Rejected.

### D2. Normalizer returns today's shape
`normalizeBuilder(res)` maps one Product Builder entry back to the exact `woven` shape, including tuples and the nested `pricing` block, so `pricing.js`, `utils.js` and every component stay as they are. Path templates (`look`, `swatch`), `quoteUrl`, `initial` and `views` are not editable and are merged from the local data, like other "code defaults" in the other normalizers. A round-trip test (local data → seed mapper → fake Strapi response → normalizer → deep-equal local data) guards both directions.

### D3. Service
`getProductBuilder(slug)` stays the entry point and the only one components use. One request reads every published builder (there are at most six), tagged `product-builders` and shared by all pages; the page then picks its entry:
```
getBuilders = cache(() => fromCms(
  async () => rows(await fetchStrapi(Q.builders, { tags: ['product-builders'] })),
  () => []))
getBuilderBase(slug) = first of [entry whose category.slug = slug, entry without category]
  that normalizeBuilder accepts, else the local base
getProductBuilder(slug) = { ...local identity (slug, name, category, seoKey), ...(await getBuilderBase(slug)), styles: await getCollections(slug) }
```
Fallback order for a page: its category entry, then the default entry, then the local data. A category entry that the normalizer rejects (a missing or non-numeric value) falls back to the default, not to the local data, so one bad entry only affects its own page. An unseeded CMS (no entries) gives the local base. `dynamicParams = false` and the slug list stay local, so a CMS entry never creates a page.

### D4. Related cards link through Category
A `related-look` points at a Category, and the normalizer builds `href` as `/products/<slug>` and takes the category name for `cat`. This keeps the link valid by construction. The local data keeps its plain `href`.

### D5. Revalidation and permissions
`product-builder` joins the collection tags as `product-builders`, so publishing any entry revalidates every product page (one request serves all of them). In the matrix it is a collection row (Editor: create, read, update, delete, publish; Writer: read; token: `find` and `findOne`) with the locked fields from D1. The Editor needs create and delete to add or remove a category entry; the save check (D1) protects the default. The Editor is the client, who confirms the SAMPLE rates, so the rates must be editable by them.

### D6. Seed
A `productBuilder` mapper in `scripts/seed/mappers/catalog.js` (or a new `builder.js`) reads `productBuilders.woven`, maps each array to its component list, uploads the related photos, and writes one entry, named "Default" and with no category, matched by that name (skip when present, overwrite with `--reset`). It creates no category entries. Related cards point at categories by slug (`rel`). Unknown ids fail the mapper loudly.

## Risks / Trade-offs

- [The editor enters a rate that makes prices wrong, such as a margin of 12 instead of 0.12] → Fields have `min`/`max` and a description with the unit (percent as a fraction); discounts and margin are decimals between 0 and 1, GSM range is validated, and the normalizer rejects non-finite numbers so the page falls back to the local data instead of showing NaN.
- [A locked field is not really locked] → The matrix test already checks that locked fields exist in the schema; add a seed/schema test that the key fields are enumerations and required.
- [The CMS and local data drift apart] → The local data stays the seed source and the fallback; the round-trip test fails when they stop mapping to each other.
- [Hex or tint changes make a look unreadable] → Only colours are editable, not the renders; the regex on hex fields avoids invalid values.
- [One extra Strapi request per product page] → One cached request, tag-revalidated, shared by all five pages.

## Migration Plan

1. Deploy the backend (new collection and components). Strapi auto-migrates. The matrix grants the Editor and the website token their access on start. If an earlier version of this change (a single type, `product-builder`) was already deployed, its table is no longer used and its content is not carried over: run the seed to create the default entry.
2. Run the seed (without reset) to create the default Product Builder entry.
3. Add `find` and `findOne` on Product Builder to the Website API token (it is created by hand per environment).
4. Deploy the frontend. Until the seed runs, the local fallback keeps the pages unchanged.
5. To customise a page, the editor duplicates the default entry, sets its category and edits it.
6. Rollback: redeploy the previous frontend. The extra type is harmless.

## Open Questions

- Should the seed also create one entry per category, as copies of the default, so the editor edits them in place? Default: no, only the default is seeded, and the editor duplicates it when a page needs its own.
- Should the SAMPLE note be shown to the editor in the admin description of each rate field? Default: yes, one line on the type's description.

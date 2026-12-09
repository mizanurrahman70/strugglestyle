'use strict';

/**
 * Who may do what in the CMS, as data. This is the table from design D4b.
 * `src/permissions/sync.js` applies it on every start; `matrix.test.js` fails when a
 * content type under src/api has no row.
 *
 * Admin actions: C create, R read, U update, D delete, P publish.
 * `own` = only entries the user created (the "Is creator" condition).
 * `lock`  = fields the role can read but not change (field-level permission).
 * Website token: `find` (list or single) and `findOne` (collections only).
 * Public: nothing, so there is no column for it; sync empties that role.
 */

const PAGE = { editor: { actions: ['R', 'U', 'P'] }, writer: { actions: ['R'] }, token: ['find'] };
const COLLECTION_FULL = { editor: { actions: ['C', 'R', 'U', 'D', 'P'] }, writer: { actions: ['R'] }, token: ['find', 'findOne'] };
const FIXED_LIST = (lock) => ({ editor: { actions: ['R', 'U', 'P'], lock }, writer: { actions: ['R'] }, token: ['find', 'findOne'] });

const CONTENT_TYPES = {
  // Single types
  'api::home-page.home-page': PAGE,
  'api::manufacturing-page.manufacturing-page': PAGE,
  'api::sustainability-page.sustainability-page': PAGE,
  'api::about-page.about-page': PAGE,
  'api::news-page.news-page': PAGE,
  'api::quote-page.quote-page': PAGE,
  'api::site-setting.site-setting': {
    editor: { actions: ['R', 'U', 'P'], lock: ['nav', 'headerCta', 'themeColor', 'productThemeColor', 'logoOnDark', 'logoOnLight'] },
    writer: { actions: ['R'] },
    token: ['find'],
  },

  // Collections
  'api::article.article': {
    editor: { actions: ['C', 'R', 'U', 'D', 'P'] },
    writer: { actions: ['C', 'R', 'U'], own: ['U'] },
    token: ['find', 'findOne'],
  },
  'api::brand.brand': COLLECTION_FULL,
  'api::certification.certification': COLLECTION_FULL,
  'api::partner.partner': COLLECTION_FULL,
  'api::team-member.team-member': COLLECTION_FULL,
  'api::office.office': COLLECTION_FULL,
  'api::factory.factory': COLLECTION_FULL,
  'api::fabric.fabric': COLLECTION_FULL,
  // A builder per product page, plus the default (no category). Garments, fabrics and colours are the Editor's to add,
  // remove and re-key; a publish check needs a Look Render for every selectable combination. Washes, sizes and shipping
  // keep their keys: the calculator names them. A save check keeps the default and one entry per category.
  'api::product-builder.product-builder': {
    editor: {
      actions: ['C', 'R', 'U', 'D', 'P'],
      lock: ['washes.key', 'sizeTypes.key', 'shippingMethods.key'],
    },
    writer: { actions: ['R'] },
    token: ['find', 'findOne'],
  },
  // One picture per garment pair, fabric and colours; the builder reads them all in one request.
  'api::look-render.look-render': COLLECTION_FULL,
  // Product page collection tabs; a tab for an unknown category creates no page.
  'api::product-collection.product-collection': COLLECTION_FULL,
  'api::look.look': COLLECTION_FULL,

  // Each slug maps to a /products/<slug> page in code.
  'api::category.category': FIXED_LIST(['slug']),
  // Flag images live in frontend/public/images/flags.
  'api::market.market': FIXED_LIST(['code', 'flags']),
  'api::partner-country.partner-country': FIXED_LIST(['code', 'flags']),
  // The flow chart is built for 8 stages in 3 phases.
  'api::order-process-step.order-process-step': FIXED_LIST([]),
};

// Media Library: Editor everything, News Writer read, upload and update their own.
const MEDIA = {
  editor: ['read', 'configure-view', 'assets.create', 'assets.update', 'assets.download', 'assets.copy-link'],
  writer: [{ action: 'read' }, { action: 'assets.create' }, { action: 'assets.update', own: true }],
};

// Roles managed by sync. The Editor is Strapi's built-in role, found by its code.
const ROLES = {
  editor: { code: 'strapi-editor', name: 'Editor', description: 'The client. Keeps every page current.' },
  writer: { code: 'news-writer', name: 'News Writer', description: 'Drafts news stories for the Editor to review and publish.' },
};

const ACTION_IDS = {
  R: 'plugin::content-manager.explorer.read',
  C: 'plugin::content-manager.explorer.create',
  U: 'plugin::content-manager.explorer.update',
  D: 'plugin::content-manager.explorer.delete',
  P: 'plugin::content-manager.explorer.publish',
};

module.exports = { CONTENT_TYPES, MEDIA, ROLES, ACTION_IDS };

'use strict';

/**
 * Content-manager view settings, committed as code and applied on every bootstrap
 * (see applyContentManagerConfig). Field order and descriptions come from each schema,
 * so the schema stays the single source; only the list view is described here.
 */

const BY_ORDER = { defaultSortBy: 'order', defaultSortOrder: 'ASC' };

// uid -> { mainField, sort, list }. Single types have no list view, so they are not listed.
const COLLECTIONS = {
  'api::article.article': { mainField: 'title', sort: { defaultSortBy: 'date', defaultSortOrder: 'DESC' }, list: ['title', 'date', 'tag', 'slug'] },
  'api::brand.brand': { mainField: 'name', sort: BY_ORDER, list: ['name', 'market', 'order'] },
  'api::category.category': { mainField: 'name', sort: BY_ORDER, list: ['name', 'slug', 'order'] },
  'api::certification.certification': { mainField: 'name', sort: BY_ORDER, list: ['name', 'issuer', 'validUntil', 'order'] },
  'api::fabric.fabric': { mainField: 'name', sort: BY_ORDER, list: ['name', 'code', 'category', 'order'] },
  'api::factory.factory': { mainField: 'name', sort: BY_ORDER, list: ['name', 'title', 'order'] },
  'api::market.market': { mainField: 'label', sort: BY_ORDER, list: ['label', 'code', 'order'] },
  'api::office.office': { mainField: 'name', sort: BY_ORDER, list: ['name', 'place', 'order'] },
  'api::order-process-step.order-process-step': { mainField: 'title', sort: BY_ORDER, list: ['title', 'phase', 'order'] },
  'api::partner-country.partner-country': { mainField: 'label', sort: BY_ORDER, list: ['label', 'code', 'order'] },
  'api::partner.partner': { mainField: 'name', sort: BY_ORDER, list: ['name', 'country', 'row', 'order'] },
  'api::product-builder.product-builder': { mainField: 'name', sort: { defaultSortBy: 'name', defaultSortOrder: 'ASC' }, list: ['name', 'category'] },
  'api::product-collection.product-collection': { mainField: 'name', sort: BY_ORDER, list: ['name', 'key', 'category', 'order'] },
  'api::look-render.look-render': { mainField: 'fabric', sort: { defaultSortBy: 'fabric', defaultSortOrder: 'ASC' }, list: ['first', 'second', 'fabric', 'colourFirst', 'colourSecond'] },
  'api::look.look': { mainField: 'name', sort: BY_ORDER, list: ['name', 'code', 'category', 'order'] },
  'api::team-member.team-member': { mainField: 'name', sort: BY_ORDER, list: ['name', 'role', 'order'] },
};

// Short inputs sit two to a row; everything else takes the full width.
const HALF_WIDTH = new Set(['string', 'integer', 'biginteger', 'float', 'decimal', 'date', 'datetime', 'time', 'enumeration', 'boolean', 'uid', 'email']);

const SCHEMA_ONLY = ['createdAt', 'updatedAt', 'publishedAt', 'createdBy', 'updatedBy', 'id', 'documentId', 'locale'];

function buildConfiguration(model, current, view) {
  const attributes = Object.entries(model.attributes).filter(([name]) => !SCHEMA_ONLY.includes(name));

  // Descriptions come from the schema, so editors see the same hints the schema files hold.
  const metadatas = {};
  for (const [name, attr] of attributes) {
    const existing = current.metadatas?.[name] || {};
    metadatas[name] = { ...existing, edit: { ...(existing.edit || {}), description: attr.description || '' } };
  }

  // Edit layout: schema order, which is the order of the page from top to bottom.
  const edit = [];
  let row = [];
  const flush = () => { if (row.length) edit.push(row); row = []; };
  for (const [name, attr] of attributes) {
    if (attr.type === 'relation' && attr.target?.startsWith('admin::')) continue;
    if (HALF_WIDTH.has(attr.type)) {
      row.push({ name, size: 6 });
      if (row.length === 2) flush();
    } else {
      flush();
      edit.push([{ name, size: 12 }]);
    }
  }
  flush();

  const settings = { ...current.settings };
  const layouts = { ...current.layouts, edit };
  if (view) {
    settings.mainField = view.mainField;
    Object.assign(settings, view.sort);
    layouts.list = view.list;
    for (const name of view.list) {
      metadatas[name] = { ...metadatas[name], list: { ...(metadatas[name].list || {}), sortable: true } };
    }
  }
  return { settings, metadatas, layouts };
}

async function applyContentManagerConfig(strapi) {
  const service = strapi.plugin('content-manager').service('content-types');
  for (const [uid, model] of Object.entries(strapi.contentTypes)) {
    if (!uid.startsWith('api::')) continue;
    const view = COLLECTIONS[uid];
    if (!view && model.kind !== 'singleType') {
      strapi.log.warn(`[admin-config] no list view configured for ${uid}`);
    }
    const current = await service.findConfiguration(model);
    await service.updateConfiguration(model, buildConfiguration(model, current, view));
  }
}

module.exports = { COLLECTIONS, applyContentManagerConfig, buildConfiguration };

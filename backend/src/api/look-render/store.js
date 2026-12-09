'use strict';

const RENDER = 'api::look-render.look-render';
const BUILDER = 'api::product-builder.product-builder';
const FIELDS = ['first', 'second', 'fabric', 'colourFirst', 'colourSecond'];
const PAGE = 500;

// Every render with the given status, in pages: -> [{ documentId, key, ... }].
async function allRenders(strapi, { status = 'published', filters } = {}) {
  const { renderKey } = require('./renders');
  const out = [];
  for (let start = 0; ; start += PAGE) {
    const page = await strapi.documents(RENDER).findMany({ status, filters, fields: FIELDS, start, limit: PAGE });
    out.push(...page.map((r) => ({ documentId: r.documentId, key: renderKey(r) })));
    if (page.length < PAGE) return out;
  }
}

const publishedRenderKeys = async (strapi) => new Set((await allRenders(strapi)).map((r) => r.key));

module.exports = { allRenders, publishedRenderKeys, RENDER, BUILDER, FIELDS };

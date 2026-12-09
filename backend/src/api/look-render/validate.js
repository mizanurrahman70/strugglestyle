'use strict';

const { renderKey, requiredKeys } = require('./renders');
const { allRenders, RENDER, BUILDER, FIELDS } = require('./store');

const refuse = (message) => {
  const { ValidationError } = require('@strapi/utils').errors;
  throw new ValidationError(message);
};

const label = (r) => `${r.first || 'none'} + ${r.second || 'none'}, ${r.fabric}, ${[r.colourFirst, r.colourSecond].filter(Boolean).join(' + ')}`;

// Published builders that need a render with this key -> their names.
async function dependents(strapi, key) {
  const builders = await strapi.documents(BUILDER).findMany({
    status: 'published',
    fields: ['name'],
    populate: { garments: { fields: ['key', 'type'] }, fabrics: { fields: ['key'], populate: { colours: { fields: ['key'] } } } },
    limit: 100,
  });
  return builders.filter((b) => requiredKeys(b).includes(key)).map((b) => b.name);
}

// Document service middleware for Look Render (design D2, D7): one render per combination, and a render a published
// builder needs cannot be unpublished or deleted. Runs for the seed too.
function registerRenderValidation(strapi) {
  const docs = () => strapi.documents(RENDER);

  strapi.documents.use(async (context, next) => {
    if (context.uid !== RENDER) return next();
    const { action, params = {} } = context;

    if (action === 'create' || action === 'update') {
      const touches = action === 'create' || FIELDS.some((f) => f in (params.data || {}));
      if (touches) {
        const self = action === 'update' ? await docs().findOne({ documentId: params.documentId, status: 'draft' }) : {};
        const merged = { ...self, ...params.data };
        if (merged.first && merged.fabric) {
          const key = renderKey(merged);
          const clash = (await allRenders(strapi, { status: 'draft', filters: { fabric: merged.fabric } })).find(
            (r) => r.key === key && r.documentId !== params.documentId,
          );
          if (clash) refuse(`Look Render not saved. A render for ${label(merged)} already exists (entry ${clash.documentId}). Edit that one instead`);
        }
      }
      return next();
    }

    if (action === 'unpublish' || action === 'delete') {
      const render = await docs().findOne({ documentId: params.documentId, status: 'published' });
      if (render) {
        const key = renderKey(render);
        const twin = (await allRenders(strapi, { filters: { fabric: render.fabric } })).some((r) => r.key === key && r.documentId !== render.documentId);
        const names = twin ? [] : await dependents(strapi, key);
        if (names.length) {
          refuse(`This render (${label(render)}) is needed by the published Product Builder: ${names.join(', ')}. Unpublish that entry or add another render for the combination first`);
        }
      }
    }
    return next();
  });
}

module.exports = { registerRenderValidation };

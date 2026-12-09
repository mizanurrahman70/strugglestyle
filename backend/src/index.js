'use strict';

const { applyContentManagerConfig } = require('./admin-config/content-manager');
const { syncPermissions } = require('./permissions/sync');
const { syncRevalidateWebhook } = require('./webhooks/revalidate');
const { registerBuilderValidation } = require('./api/product-builder/validate');
const { registerRenderValidation } = require('./api/look-render/validate');

module.exports = {
  register({ strapi }) {
    registerBuilderValidation(strapi);
    registerRenderValidation(strapi);
  },

  async bootstrap({ strapi }) {
    await applyContentManagerConfig(strapi);
    await syncPermissions(strapi);
    await syncRevalidateWebhook(strapi);
  },
};

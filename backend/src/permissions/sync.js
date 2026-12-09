'use strict';

const { CONTENT_TYPES, MEDIA, ROLES, ACTION_IDS } = require('./matrix');

const OWN = 'admin::is-creator';
const UPLOAD = (name) => `plugin::upload.${name}`;

const isLocked = (field, lock = []) => lock.some((l) => field === l || field.startsWith(`${l}.`));

/** Admin permissions for one role, computed from the matrix. */
function permissionsFor(strapi, roleKey) {
  const contentTypeService = strapi.service('admin::content-type');
  const actionProvider = strapi.service('admin::permission').actionProvider;
  const permissions = [];

  for (const [uid, row] of Object.entries(CONTENT_TYPES)) {
    const model = strapi.contentTypes[uid];
    if (!model) continue;
    const rule = row[roleKey];
    const allFields = contentTypeService.getNestedFields(model, { components: strapi.components });
    for (const letter of rule.actions) {
      const action = ACTION_IDS[letter];
      const usesFields = actionProvider.get(action)?.options?.applyToProperties?.includes('fields');
      const own = (rule.own || []).includes(letter);
      const writes = letter === 'C' || letter === 'U';
      const fields = writes ? allFields.filter((f) => !isLocked(f, rule.lock)) : allFields;
      permissions.push({
        action,
        subject: uid,
        properties: usesFields ? { fields } : {},
        conditions: own ? [OWN] : [],
      });
    }
  }

  const media = MEDIA[roleKey];
  for (const item of media) {
    const { action, own } = typeof item === 'string' ? { action: item, own: false } : item;
    permissions.push({ action: UPLOAD(action), subject: null, properties: {}, conditions: own ? [OWN] : [] });
  }
  return permissions;
}

async function findOrCreateRole(strapi, def) {
  const roleService = strapi.service('admin::role');
  const existing = (await roleService.find({ code: def.code }))[0] || (await roleService.find({ name: def.name }))[0];
  if (existing) return existing;
  return roleService.create({ code: def.code, name: def.name, description: def.description });
}

/** Delete repeated rows (same action and subject) that an interrupted or overlapping first start can leave. */
async function removeDuplicatePermissions(strapi, roleId) {
  const permissionService = strapi.service('admin::permission');
  const rows = await permissionService.findMany({ where: { role: { id: roleId } } });
  const seen = new Set();
  const extra = [];
  for (const row of rows.sort((a, b) => a.id - b.id)) {
    const key = `${row.action}|${row.subject}|${JSON.stringify(row.conditions)}`;
    if (seen.has(key)) extra.push(row.id);
    seen.add(key);
  }
  if (extra.length) await permissionService.deleteByIds(extra);
}

/** Make the Editor and News Writer roles equal to the matrix: add what is missing, remove everything else. */
async function syncAdminRoles(strapi) {
  const roleService = strapi.service('admin::role');
  for (const [roleKey, def] of Object.entries(ROLES)) {
    const role = await findOrCreateRole(strapi, def);
    await removeDuplicatePermissions(strapi, role.id);
    await roleService.assignPermissions(role.id, permissionsFor(strapi, roleKey));
  }
}

/** Anonymous visitors get nothing: delete every permission of the Public role. */
async function emptyPublicRole(strapi) {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
  if (!role) return;
  await strapi.db.query('plugin::users-permissions.permission').deleteMany({ where: { role: role.id } });
}

async function syncPermissions(strapi) {
  await syncAdminRoles(strapi);
  await emptyPublicRole(strapi);
}

module.exports = { permissionsFor, syncAdminRoles, emptyPublicRole, syncPermissions };

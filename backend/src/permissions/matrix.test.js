'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { CONTENT_TYPES, ACTION_IDS } = require('./matrix');

const apiDir = path.join(__dirname, '..', 'api');
const compDir = path.join(__dirname, '..', 'components');

// Field paths of a schema, with components expanded: `garments`, `garments.key`, `fabrics.colours.key`...
function fieldPaths(attributes, prefix = '') {
  return Object.entries(attributes).flatMap(([name, a]) => {
    const here = `${prefix}${name}`;
    if (a.type !== 'component') return [here];
    const [group, file] = a.component.split('.');
    const comp = JSON.parse(fs.readFileSync(path.join(compDir, group, `${file}.json`), 'utf8'));
    return [here, ...fieldPaths(comp.attributes, `${here}.`)];
  });
}
const apiUids = fs
  .readdirSync(apiDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => {
    const ctDir = path.join(apiDir, d.name, 'content-types');
    if (!fs.existsSync(ctDir)) return [];
    return fs.readdirSync(ctDir).map((name) => {
      const schema = JSON.parse(fs.readFileSync(path.join(ctDir, name, 'schema.json'), 'utf8'));
      return { uid: `api::${d.name}.${schema.info.singularName}`, kind: schema.kind, fields: fieldPaths(schema.attributes) };
    });
  });

test('every content type under src/api has a matrix row', () => {
  const missing = apiUids.map((c) => c.uid).filter((uid) => !CONTENT_TYPES[uid]);
  assert.deepEqual(missing, [], `add a row to src/permissions/matrix.js for: ${missing.join(', ')}`);
});

test('every matrix row names a content type that exists', () => {
  const known = new Set(apiUids.map((c) => c.uid));
  const stale = Object.keys(CONTENT_TYPES).filter((uid) => !known.has(uid));
  assert.deepEqual(stale, []);
});

test('rows use known actions, real locked fields and valid token scopes', () => {
  for (const { uid, kind, fields } of apiUids) {
    const row = CONTENT_TYPES[uid];
    if (!row) continue;
    for (const role of ['editor', 'writer']) {
      for (const a of row[role].actions) assert.ok(ACTION_IDS[a], `${uid}: unknown action ${a}`);
      for (const a of row[role].own || []) assert.ok(row[role].actions.includes(a), `${uid}: own ${a} is not granted`);
    }
    for (const f of row.editor.lock || []) assert.ok(fields.includes(f), `${uid}: locked field ${f} is not in the schema`);
    for (const t of row.token) assert.ok(t === 'find' || (t === 'findOne' && kind === 'collectionType'), `${uid}: bad token scope ${t}`);
  }
});

test('page types give the Editor no create or delete', () => {
  for (const { uid, kind } of apiUids) {
    if (kind !== 'singleType') continue;
    const a = CONTENT_TYPES[uid].editor.actions;
    assert.ok(!a.includes('C') && !a.includes('D'), `${uid}: single types cannot be created or deleted`);
  }
});

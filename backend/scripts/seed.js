'use strict';
/* Seed Strapi with the site's default content (design D5).
 *   npm run seed            create what is missing, leave existing entries alone
 *   npm run seed -- --reset overwrite existing entries from frontend/data
 */
const path = require('node:path');

const HELP = `Usage: npm run seed [-- options]

Fills Strapi with the content from frontend/data/*.js, published.

Options:
  --reset   Overwrite entries that already exist (default: skip them)
  --help    Show this message

Entries are matched by slug, code, name or title (see design D5), so running it twice
does not create duplicates. Images are uploaded once and reused (matched by source path).`;

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) return console.log(HELP);
  const reset = args.includes('--reset');

  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const { loadData } = require('./seed/lib/load-data');
  const { buildPlan } = require('./seed/mappers');
  const { createUploader } = require('./seed/lib/upload');
  const { resolve } = require('./seed/lib/resolve');

  const data = await loadData();
  const plan = buildPlan(data);

  const appContext = await compileStrapi();
  const strapi = await createStrapi(appContext).load();
  strapi.log.level = 'warn';

  const publicDir = path.resolve(__dirname, '../../frontend/public');
  const uploader = createUploader({
    publicDir,
    findByName: (name) => strapi.db.query('plugin::upload.file').findOne({ where: { name } }),
    upload: async ({ name, alternativeText, ...file }) => {
      const [f] = await strapi.plugin('upload').service('upload').upload({
        data: { fileInfo: { name, alternativeText } },
        files: file,
      });
      return f;
    },
    updateAlt: (id, alternativeText) => strapi.db.query('plugin::upload.file').update({ where: { id }, data: { alternativeText } }),
    log: (m) => console.warn(m),
  });

  const docIds = new Map();
  const getDocumentId = async (uid, field, value) => {
    const k = `${uid}|${field}|${value}`;
    if (!docIds.has(k)) {
      const found = await strapi.documents(uid).findFirst({ filters: { [field]: value }, status: 'published' });
      docIds.set(k, found?.documentId ?? null);
    }
    return docIds.get(k);
  };
  const ctx = { getMedia: (src, alt) => uploader.get(src, alt), getDocumentId };

  const counts = { created: 0, updated: 0, skipped: 0 };
  for (const item of plan) {
    const body = await resolve(item.data, ctx);
    const docs = strapi.documents(item.uid);
    let existing;
    if (item.kind === 'single') existing = await docs.findFirst({ status: 'published' }) || (await docs.findFirst());
    else existing = await docs.findFirst({ filters: { [item.keyField]: item.key } });

    if (existing && !reset) { counts.skipped++; continue; }
    try {
      if (existing) {
        await docs.update({ documentId: existing.documentId, data: body, status: 'published' });
        counts.updated++;
      } else {
        await docs.create({ data: body, status: 'published' });
        counts.created++;
      }
    } catch (e) {
      const why = (e.details?.errors || []).map((x) => `${(x.path || []).join('.')}: ${x.message}`).join('; ') || e.message;
      throw new Error(`[seed] ${item.uid} "${item.key ?? 'single'}" failed: ${why}`);
    }
    if (item.kind === 'collection') docIds.delete(`${item.uid}|${item.keyField}|${item.key}`);
  }

  console.log(`[seed] created ${counts.created}, updated ${counts.updated}, skipped ${counts.skipped}`);
  if (uploader.missing.size) console.log(`[seed] ${uploader.missing.size} missing file(s): ${[...uploader.missing].join(', ')}`);
  await strapi.destroy();
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });

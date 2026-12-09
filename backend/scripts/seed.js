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
  const { runPlan } = require('./seed/lib/run');

  const data = await loadData();
  const plan = buildPlan(data);
  const { skipped } = require('./seed/mappers/renders').parseRenders(data);
  if (skipped.length) console.warn(`[seed] ${skipped.length} render file(s) skipped (fabric not in the builder, or name not understood): ${skipped.slice(0, 3).join(', ')}${skipped.length > 3 ? ', ...' : ''}`);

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

  const counts = await runPlan(plan, {
    documents: (uid) => strapi.documents(uid),
    ctx,
    reset,
    onWritten: (item) => docIds.delete(`${item.uid}|${item.keyField}|${item.key}`),
  });

  // A builder seeded before pictures lived in the CMS: add the tiles, swatches and fields it lacks, keep the rest.
  if (!reset) {
    const { fillBuilderPictures } = require('./seed/lib/fill');
    const { resolve } = require('./seed/lib/resolve');
    for (const item of plan.filter((p) => p.uid === 'api::product-builder.product-builder')) {
      const docs = strapi.documents(item.uid);
      const existing = await docs.findFirst({
        filters: { name: item.key },
        populate: { garments: { populate: ['tile'] }, fabrics: { populate: { colours: { populate: ['swatch', 'smallSwatch'] } } } },
      });
      const patch = existing && fillBuilderPictures(existing, await resolve(item.data, ctx));
      if (patch) {
        await docs.update({ documentId: existing.documentId, data: patch, status: 'published' });
        console.log(`[seed] builder "${item.key}": added missing tiles, swatches and fields`);
      }
    }
  }

  console.log(`[seed] created ${counts.created}, updated ${counts.updated}, skipped ${counts.skipped}`);
  if (uploader.missing.size) console.log(`[seed] ${uploader.missing.size} missing file(s): ${[...uploader.missing].join(', ')}`);
  await strapi.destroy();
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });

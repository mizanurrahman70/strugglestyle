'use strict';
const { resolve } = require('./resolve');

// Applies a plan (from mappers/) to Strapi. Kept apart from seed.js so the create/skip/update
// rules can be tested with a fake document store.
// `documents(uid)` -> Strapi's document service (findFirst, create, update).
// An entry is matched by `item.find(docs)` when the mapper has one, else by `item.filters` when the mapper sets one (a key that is only unique together
// with a relation, such as a product collection's category slug + key), else by `keyField = key`.
async function runPlan(plan, { documents, ctx, reset = false, onWritten = () => {} }) {
  const counts = { created: 0, updated: 0, skipped: 0 };
  for (const item of plan) {
    const body = await resolve(item.data, ctx);
    const docs = documents(item.uid);
    let existing;
    if (item.kind === 'single') existing = (await docs.findFirst({ status: 'published' })) || (await docs.findFirst());
    else if (item.find) existing = await item.find(docs);
    else existing = await docs.findFirst({ filters: item.filters ?? { [item.keyField]: item.key } });

    if (existing && !reset) {
      counts.skipped++;
      continue;
    }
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
    if (item.kind === 'collection') onWritten(item);
  }
  return counts;
}

module.exports = { runPlan };

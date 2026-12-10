// Turns collection requests into content-service calls. Reads req.params / req.body (already validated) and answers JSON.
import { getPublishedEntry, listPublishedEntries } from '#modules/content/index.js';

/** @param {{ content?: { entries: object } }} [deps] `content` is only needed for the admin handlers. */
export function createCollectionsController({ content } = {}) {
  return {
    listPublished: async (req, res) => res.json(await listPublishedEntries(req.params.name)),
    getPublished: async (req, res) => res.json(await getPublishedEntry(req.params.name, req.params.slug)),

    list: async (req, res) => res.json({ entries: await content.entries.list(req.params.name) }),
    create: async (req, res) => {
      const { slug, data } = req.body;
      res.status(201).json(await content.entries.create(req.params.name, { slug, data }));
    },
    remove: async (req, res) => res.json(await content.entries.delete(req.params.name, req.params.slug)),
    getDraft: async (req, res) => res.json(await content.entries.getDraft(req.params.name, req.params.slug)),
    saveDraft: async (req, res) => {
      const { data, baseRev } = req.body;
      res.json(await content.entries.saveDraft(req.params.name, req.params.slug, { data, baseRev }));
    },
    publish: async (req, res) => res.json(await content.entries.publish(req.params.name, req.params.slug)),
  };
}

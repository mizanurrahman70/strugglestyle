// Turns page requests into content-service calls. Reads req.params / req.body (already validated) and answers JSON.
import { HttpError } from '#common/errors/http-error.js';
import { getPublishedPage } from '#modules/content/index.js';

/** @param {{ content?: { pages: object } }} [deps] `content` is only needed for the admin handlers. */
export function createPagesController({ content } = {}) {
  return {
    getPublished: async (req, res) => res.json(await getPublishedPage(req.params.key)),

    getDraft: async (req, res) => res.json(await content.pages.getDraft(req.params.key)),
    saveDraft: async (req, res) => {
      const { sections, baseRev } = req.body;
      res.json(await content.pages.saveDraft(req.params.key, { sections, baseRev }));
    },
    publish: async (req, res) => res.json(await content.pages.publish(req.params.key)),
    discard: async (req, res) => res.json(await content.pages.discard(req.params.key)),
    versions: async (req, res) => res.json({ versions: await content.pages.versions(req.params.key) }),
    restore: async (req, res) => res.json(await content.pages.restore(req.params.key, req.params.id)),

    // A page is part of the site's structure: it can be edited, never deleted.
    remove: (_req, res) => {
      res.set('Allow', 'GET, PATCH, POST');
      throw new HttpError(405, 'method_not_allowed', 'Pages cannot be deleted');
    },
  };
}

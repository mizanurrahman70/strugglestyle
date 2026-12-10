// /collections: published entries of a collection for visitors, and "Manage items" for the editor.
// Admin routes need a signed-in admin and writes need the CSRF token. They come first, and `_list` cannot be a slug,
// so it never shadows a public entry.
import { Router } from 'express';
import { validate } from '#common/middleware/validate.js';
import { createCollectionsController } from './collections.controller.js';
import { createEntryBody, saveDraftBody } from './collections.schemas.js';

/** @param {{ admin?: { content: object, guard: import('express').RequestHandler[] } }} [options] Admin routes are added when `admin` is given. */
export function createCollectionsRouter({ admin } = {}) {
  const router = Router();
  const c = createCollectionsController({ content: admin?.content });

  if (admin) {
    const { guard } = admin;
    router.get('/:name/_list', ...guard, c.list);
    router.post('/:name', ...guard, validate({ body: createEntryBody }), c.create);
    router.delete('/:name/:slug', ...guard, c.remove);
    router.get('/:name/:slug/draft', ...guard, c.getDraft);
    router.patch('/:name/:slug/draft', ...guard, validate({ body: saveDraftBody }), c.saveDraft);
    router.post('/:name/:slug/publish', ...guard, c.publish);
  }

  router.get('/:name', c.listPublished);
  router.get('/:name/:slug', c.getPublished);
  return router;
}

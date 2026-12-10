// /pages: the published copy of a page for visitors, and the admin draft routes for the editor (spec admin-auth).
// Admin routes need a signed-in admin and writes need the CSRF token. The guards sit on each route, not on the router,
// and the admin routes come first, so `/pages/:key/draft` is never taken by the public `/pages/:key`.
import { Router } from 'express';
import { validate } from '#common/middleware/validate.js';
import { createPagesController } from './pages.controller.js';
import { saveDraftBody } from './pages.schemas.js';

/** @param {{ admin?: { content: object, guard: import('express').RequestHandler[] } }} [options] Admin routes are added when `admin` is given. */
export function createPagesRouter({ admin } = {}) {
  const router = Router();
  const c = createPagesController({ content: admin?.content });

  if (admin) {
    const { guard } = admin;
    router.get('/:key/draft', ...guard, c.getDraft);
    router.patch('/:key/draft', ...guard, validate({ body: saveDraftBody }), c.saveDraft);
    router.post('/:key/publish', ...guard, c.publish);
    router.post('/:key/discard', ...guard, c.discard);
    router.get('/:key/versions', ...guard, c.versions);
    router.post('/:key/versions/:id/restore', ...guard, c.restore);
    router.delete('/:key', ...guard, c.remove);
  }

  router.get('/:key', c.getPublished);
  return router;
}

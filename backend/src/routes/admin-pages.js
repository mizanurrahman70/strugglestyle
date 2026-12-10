// Admin routes for page drafts (spec admin-auth, task 3.6). Every route needs a signed-in admin, and writes need the CSRF token.
// The guards sit on each route, not on the router, so the public `GET /pages/:key` after this router is never affected.
import { Router } from 'express';
import { HttpError } from '#common/errors/http-error.js';

export function adminPagesRouter(content, guard = []) {
  const router = Router();
  router.get('/:key/draft', ...guard, async (req, res) => res.json(await content.pages.getDraft(req.params.key)));
  router.patch('/:key/draft', ...guard, async (req, res) => {
    const { sections, baseRev } = req.body ?? {};
    if (!Array.isArray(sections)) throw new HttpError(400, 'invalid_request', 'sections must be a list');
    res.json(await content.pages.saveDraft(req.params.key, { sections, baseRev }));
  });
  router.post('/:key/publish', ...guard, async (req, res) => res.json(await content.pages.publish(req.params.key)));
  router.post('/:key/discard', ...guard, async (req, res) => res.json(await content.pages.discard(req.params.key)));
  router.get('/:key/versions', ...guard, async (req, res) => res.json({ versions: await content.pages.versions(req.params.key) }));
  router.post('/:key/versions/:id/restore', ...guard, async (req, res) =>
    res.json(await content.pages.restore(req.params.key, req.params.id)),
  );
  // A page is part of the site's structure: it can be edited, never deleted.
  router.delete('/:key', ...guard, (_req, res) => {
    res.set('Allow', 'GET, PATCH, POST');
    throw new HttpError(405, 'method_not_allowed', 'Pages cannot be deleted');
  });
  return router;
}

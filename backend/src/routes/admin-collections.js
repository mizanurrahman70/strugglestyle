// Admin routes for collection entries ("Manage items" in the editor). Like the admin page routes, every route needs a
// signed-in admin and writes need the CSRF token. `_list` cannot be a slug, so it never shadows a public entry.
import { Router } from 'express';
import { HttpError } from '#common/errors/http-error.js';

export function adminCollectionsRouter(content, guard = []) {
  const router = Router();
  const { entries } = content;
  router.get('/:name/_list', ...guard, async (req, res) => res.json({ entries: await entries.list(req.params.name) }));
  router.post('/:name', ...guard, async (req, res) => {
    const { slug, data } = req.body ?? {};
    if (data !== undefined && (typeof data !== 'object' || data === null || Array.isArray(data)))
      throw new HttpError(400, 'invalid_request', 'data must be an object');
    res.status(201).json(await entries.create(req.params.name, { slug, data }));
  });
  router.delete('/:name/:slug', ...guard, async (req, res) => res.json(await entries.delete(req.params.name, req.params.slug)));
  router.get('/:name/:slug/draft', ...guard, async (req, res) => res.json(await entries.getDraft(req.params.name, req.params.slug)));
  router.patch('/:name/:slug/draft', ...guard, async (req, res) => {
    const { data, baseRev } = req.body ?? {};
    if (typeof data !== 'object' || data === null || Array.isArray(data))
      throw new HttpError(400, 'invalid_request', 'data must be an object');
    res.json(await entries.saveDraft(req.params.name, req.params.slug, { data, baseRev }));
  });
  router.post('/:name/:slug/publish', ...guard, async (req, res) => res.json(await entries.publish(req.params.name, req.params.slug)));
  return router;
}

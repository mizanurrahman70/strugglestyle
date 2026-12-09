// Admin routes for collection entries ("Manage items" in the editor). Mounted like the admin page routes
// (DEV_ADMIN_BYPASS only, until task 3.6). `_list` cannot be a slug, so it never shadows a public entry.
import { Router } from 'express';
import { HttpError } from '../lib/http-error.js';

export function adminCollectionsRouter(content) {
  const router = Router();
  const { entries } = content;
  router.get('/:name/_list', async (req, res) => res.json({ entries: await entries.list(req.params.name) }));
  router.get('/:name/:slug/draft', async (req, res) => res.json(await entries.getDraft(req.params.name, req.params.slug)));
  router.patch('/:name/:slug/draft', async (req, res) => {
    const { data, baseRev } = req.body ?? {};
    if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new HttpError(400, 'invalid_request', 'data must be an object');
    res.json(await entries.saveDraft(req.params.name, req.params.slug, { data, baseRev }));
  });
  router.post('/:name/:slug/publish', async (req, res) => res.json(await entries.publish(req.params.name, req.params.slug)));
  return router;
}

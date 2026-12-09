// Admin routes for page drafts (task 3.6 puts them behind requireAdmin and CSRF; until then they are mounted only
// when DEV_ADMIN_BYPASS is on, never in production).
import { Router } from 'express';
import { HttpError } from '../lib/http-error.js';

export function adminPagesRouter(content) {
  const router = Router();
  router.get('/:key/draft', async (req, res) => res.json(await content.pages.getDraft(req.params.key)));
  router.patch('/:key/draft', async (req, res) => {
    const { sections, baseRev } = req.body ?? {};
    if (!Array.isArray(sections)) throw new HttpError(400, 'invalid_request', 'sections must be a list');
    res.json(await content.pages.saveDraft(req.params.key, { sections, baseRev }));
  });
  router.post('/:key/publish', async (req, res) => res.json(await content.pages.publish(req.params.key)));
  router.post('/:key/discard', async (req, res) => res.json(await content.pages.discard(req.params.key)));
  router.get('/:key/versions', async (req, res) => res.json({ versions: await content.pages.versions(req.params.key) }));
  router.post('/:key/versions/:id/restore', async (req, res) => res.json(await content.pages.restore(req.params.key, req.params.id)));
  return router;
}

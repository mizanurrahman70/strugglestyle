// GET /pages/:key: the published copy of a page. Admin draft routes are added with admin authentication.
import { Router } from 'express';
import { getPublishedPage } from '../services/public-content.js';

export function pagesRouter() {
  const router = Router();
  router.get('/:key', async (req, res) => {
    res.json(await getPublishedPage(req.params.key));
  });
  return router;
}

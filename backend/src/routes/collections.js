// GET /collections/:name and /collections/:name/:slug: published entries of a collection.
import { Router } from 'express';
import { getPublishedEntry, listPublishedEntries } from '../services/public-content.js';

export function collectionsRouter() {
  const router = Router();
  router.get('/:name', async (req, res) => {
    res.json(await listPublishedEntries(req.params.name));
  });
  router.get('/:name/:slug', async (req, res) => {
    res.json(await getPublishedEntry(req.params.name, req.params.slug));
  });
  return router;
}

// GET /health: a liveness and readiness check for hosting and uptime monitors.
import { Router } from 'express';

/** @param {{ dbReady?: () => boolean }} checks */
export function createHealthRouter({ dbReady } = {}) {
  const router = Router();
  router.get('/health', (_req, res) => {
    const db = dbReady ? (dbReady() ? 'up' : 'down') : 'unchecked';
    res
      .status(db === 'down' ? 503 : 200)
      .set('Cache-Control', 'no-store')
      .json({ status: db === 'down' ? 'degraded' : 'ok', db });
  });
  return router;
}
